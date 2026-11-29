'use strict';
const { scanTableCells, unescapeMarkdownPunctuation } = require('./markdown-table-cells');
const { LEGACY_PERSON_FIELD_POLICY, CONTENT_PERSON_FIELD_POLICY, personFieldContextForConsumer, personFieldPattern, isPersonFieldLabel } = require('../core/person-field-policy');
const { RESOURCE_LIMITS } = require('../resource-limits');

const {
  URL_RE,
  NB,
  NA,
  normalizeText,
  identifierDetectionText,
  canonicalizeRenderedText,
  normalizeSpaces,
  key,
  hashShort,
  escapeRegExp,
  ORG_SUFFIX_TAIL_RE,
  DATE_OF_BIRTH_LABEL_RE,
  PHONE_LABEL_RE,
  PHONE_LABEL_WINDOW,
  ID_LABEL_HEADER_RE,
  hasLabelBefore,
  plausibleCalendarDate,
  hasAmbiguousSensitiveTable,
  assertPersonFieldStructure,
  isResolvedSensitiveTableHeader,
  isAllowedOrg,
  orgAlias,
  titleCase,
  isStopToken,
  looksName,
  looksSurname,
  tableHeaderAt
} = require('./base');
const {
  PERSON_LABEL,
  HONORIFIC,
  GENDERED_SALUTATION,
  ACADEMIC_HONORIFIC,
  markdownTableCells,
  markdownTableColumnValues,
  collectPersonAnchors,
  collectPersonSeeds,
  collectContextualNameCandidates,
  collectNestedMarkdownPersonCandidates,
  collectNameSeeds,
  collectOrganizations,
  isRoleFieldLabel,
  isStandaloneEmptyPersonField,
  isStandaloneRoleDescription,
  makeRegistry
} = require('./entities');
const { anonymizePersonnel } = require('./personnel');
const { reviewedPersonRanges, importedSourceMarkerCandidates } = require('./residual-person-review');
const { findStructuredSpans, scanStructured, replaceStructured } = require('./structured');
const { scanNumericIdentifierResiduals } = require('./numeric-identifier-residual');
const { placeholderSpans, maskPlaceholders, applySpans, sourceVariableTokens } = require('./spans');
const {
  credentialContextSpans,
  credentialContextDetails,
  inCredentialContext,
  isCredentialIssuerDomain,
  isCatalogTechnologyTerm,
  credentialOrganizationRole,
  isTechnologyOrganizationSpan
} = require('./credentials');

// Entity priorities. Structured identifiers (80-90) always win over entity
// names so that a surname alias can never eat part of an e-mail address, and a
// longer organisation always wins over a shorter location.
const PRIORITY = {
  PERSON: 72,
  PERSON_ALIAS: 71,
  ORGANIZATION: 70,
  PROJECT: 68,
  LOCATION: 60,
  URL: 58
};

function uppercasePresentationHypothesis(seed) {
  return ['caps_line', 'caps_dash', 'header_block', 'header_comma', 'header_particle', 'header_tab',
    'profile_structure', 'markdown_structure', 'markdown_link_label', 'markdown_metadata'].includes(seed.confidence) &&
    /\p{Lu}/u.test(seed.value) && !/\p{Ll}/u.test(seed.value);
}

const { credentialIntervals: sortedCredentialIntervals, overlapsCredential } = require('./credential-interval-coverage');

function isProtectedProfessionalDomain(text, start, end, credentialRanges) {
  const visibleCredentialLabel = text[start - 1] === '[' && text[end] === ']' &&
    inCredentialContext(text, start, end, credentialRanges);
  return visibleCredentialLabel || isCredentialIssuerDomain(text, start, end, credentialRanges) ||
    isCatalogTechnologyTerm(text, start, end);
}

// "Herr Weiß" must collapse into a single pseudonym instead of leaving
// "Herr [PERSON_001]": the honorific is a gender quasi-identifier and carries
// no information the released text needs.
const HONORIFIC_PREFIX_RE = new RegExp(`(?:^|[\\s(«"'–—-])(${HONORIFIC}[ \\t]+)$`, 'iu');
const GENDERED_PREFIX_RE = new RegExp(
  `(?:^|[\\s(«"'–—-])(${GENDERED_SALUTATION}[ \\t]+)(${ACADEMIC_HONORIFIC}[ \\t]+)?$`,
  'iu'
);

// "Hr. Müller" and "Fr. Müller" in front of an already known person. The
// abbreviation is only evaluated at such an occurrence, never as a discovery
// anchor: "Mo.-Fr. Sprechzeiten" must not turn a noun into a person. After a
// weekday range ("Mo. bis Fr. Müller erreichbar") "Fr." is the Friday and
// stays in the text.
const ABBREVIATED_SALUTATION_PREFIX_RE =
  /(?:^|[\s(«"'])(?<!(?<![\p{L}])(?:Mo|Di|Mi|Do|Sa|So)(?:\.[ \t]*(?:bis|und|[-–,/])|[ \t]*(?:bis|[-–]))[ \t]*)((?:Hr|Fr)\.[ \t]*)$/u;

function growOverHonorific(text, span) {
  const before = text.slice(Math.max(0, span.start - 192), span.start);
  const m = before.match(GENDERED_PREFIX_RE);
  if (!m) {
    const abbreviated = before.match(ABBREVIATED_SALUTATION_PREFIX_RE);
    return abbreviated ? { ...span, start: span.start - abbreviated[1].length } : span;
  }
  // Anrede/Geschlecht entfernen, die fachliche akademische Qualifikation nach
  // DS-012 jedoch unverändert vor dem Personenpseudonym erhalten.
  return { ...span, start: span.start - m[1].length - (m[2]?.length || 0), replacement: `${m[2] || ''}${span.replacement}` };
}

function growOverMarkdownLabel(text, span) {
  if (span.start > 0 && span.end < text.length && text[span.start - 1] === '[' &&
      text[span.end] === ']' && (text[span.end + 1] === '(' || text[span.end + 1] === '[')) {
    return { ...span, start: span.start - 1, end: span.end + 1 };
  }
  return span;
}

// The residual gate intentionally does not reuse PHONE_RE or
// DATE_OF_BIRTH_RE. These broader shapes stay behind a strong local/table label,
// so a future redactor regression cannot silently become the gate's blind spot.
const RESIDUAL_DATE_CANDIDATE_RE = /(?:\d{4}[ \t]*[./-][ \t]*\d{1,2}[ \t]*[./-][ \t]*\d{1,2}|\d{1,2}[ \t]*[./-][ \t]*\d{1,2}[ \t]*[./-][ \t]*\d{2,4})/gu;
const RESIDUAL_PHONE_CANDIDATE_RE = /(?:\+|00)?\d[\d() \t\u00A0\u202F\u2007./\-\u2010\u2011\u2012\u2013\u2212]{4,28}\d/gu;
const RESIDUAL_TABLE_ID_CANDIDATE_RE = /(?=[A-Z0-9./\- ]{3,40}\d)[A-Z0-9][A-Z0-9./\- ]{1,38}[A-Z0-9]/giu;
// Deliberately independent from PERSON_LABEL: a defect in the redactor's
// catalogue must not also blind the final release gate. This literal shape is
// emitted by the local conversion corpus and is narrow enough to avoid
// guessing names from unlabelled prose.
const RESIDUAL_PERSON_TABLE_CANDIDATE_RE = /^\|?[ \t]*person[ \t]*:?[ \t]*\|[ \t]*([^|\n]{1,160})\|/gimu;
const PROFESSIONAL_TABLE_COLUMN_RE = /^(?:Zertifizierungen?|Zertifikate?|Bescheinigungen?|Credentials?|Certifications?|Certificates?|Certificering|Certificación(?:es)?|Licenses?(?:\s+(?:and|&|und)\s+certifications?)?)\s*:?$/iu;
const PROFESSIONAL_MATRIX_RATING_RE = /^(?:(?:[●○◐◑◒◓◔★☆◆◇■□]\s*){2,10}|(?:[0-5](?:[.,]\d)?\s*\/\s*5)|(?:[0-9]{1,3}\s*%))$/u;
const PROFESSIONAL_PHRASE_RE = /\b(?:Administration|Analysis|Architecture|Assurance|Automation|Collaboration|Communication|Consulting|Delivery|Design|Development|Engineering|Excellence|Governance|Informatics|Integration|Leadership|Learning|Management|Migration|Modeling|Optimierung|Optimization|Planning|Programmierung|Resolution|Research|Security|Skills?|Strategy|Success|Testing|Transformation|Verwaltung)\b/iu;
// Independent from the redactor's credential catalogue. If that catalogue is
// accidentally narrowed, a clearly labelled secret must still stop release.
const RESIDUAL_CREDENTIAL_LABEL_RE = /^(?:Pass[ \t]*wort|Kenn[ \t]*wort|Pass[ \t]*word|Pass[ \t]*phrase|Secret|Token|API(?:[ \t-]+)?Key|Zugangs[ \t]*daten|Zugangs[ \t]*code|PIN|Benutzer[ \t]*name|Nutzer[ \t]*name|User[ \t]*name|Login(?:[ \t]*name)?|Anmelde[ \t]*name|Konto[ \t]*kennung)\s*:?$/iu;
const RESIDUAL_CREDENTIAL_FIELD_RE = /^[ \t]*(?:>[ \t]*)?(?:[-*+][ \t]+)?(?:Pass[ \t]*wort|Kenn[ \t]*wort|Pass[ \t]*word|Pass[ \t]*phrase|Secret|Token|API(?:[ \t-]+)?Key|Zugangs[ \t]*daten|Zugangs[ \t]*code|PIN|Benutzer[ \t]*name|Nutzer[ \t]*name|User[ \t]*name|Login(?:[ \t]*name)?|Anmelde[ \t]*name|Konto[ \t]*kennung)[ \t]*(?::|=|：|＝)[ \t]*\S[^\r\n]*$/gimu;
const RESIDUAL_CREDENTIAL_FRAGMENT_PAIRS = [
  ['pass', 'wort'], ['kenn', 'wort'], ['pass', 'word'], ['pass', 'phrase'],
  ['api', 'key'], ['zugangs', 'daten'], ['zugangs', 'code'],
  ['benutzer', 'name'], ['nutzer', 'name'], ['user', 'name'], ['login', 'name'],
  ['anmelde', 'name'], ['konto', 'kennung']
];

function residualCredentialCandidates(text) {
  const source = String(text || '');
  const findings = [];
  for (const match of source.matchAll(RESIDUAL_CREDENTIAL_FIELD_RE)) {
    const lineEnd = source.indexOf('\n', match.index);
    const nextEnd = lineEnd < 0 ? -1 : source.indexOf('\n', lineEnd + 1);
    const nextLine = lineEnd < 0 ? '' : source.slice(lineEnd + 1, nextEnd < 0 ? source.length : nextEnd).replace(/\r$/u, '');
    if (/^[ \t]*(?:={3,}|-{3,})[ \t]*$/u.test(nextLine)) continue;
    findings.push({ type: 'CREDENTIAL', text: '' });
  }
  const rows = source.split(/\r?\n/u);
  for (let index = 0; index + 2 < rows.length; index++) {
    const immediateHeaders = markdownTableCells(rows[index]);
    const separator = markdownTableCells(rows[index + 1]);
    if (!immediateHeaders || !separator || immediateHeaders.length !== separator.length ||
        !separator.every((cell) => /^:?-{3,}:?$/u.test(cell))) continue;
    const headerBlock = [];
    for (let cursor = index; cursor >= 0; cursor--) {
      const candidate = markdownTableCells(rows[cursor]);
      if (!candidate || candidate.length !== separator.length ||
          candidate.every((cell) => /^:?-{3,}:?$/u.test(cell))) break;
      headerBlock.unshift(candidate);
    }
    const headers = immediateHeaders.map((header, column) => {
      if (RESIDUAL_CREDENTIAL_LABEL_RE.test(header)) return header;
      for (let count = 2; count <= Math.min(3, headerBlock.length); count++) {
        const combined = normalizeSpaces(headerBlock.slice(-count).map((row) => row[column]).join(' '));
        if (RESIDUAL_CREDENTIAL_LABEL_RE.test(combined)) return combined;
      }
      return header;
    });
    // A fragmented compound that cannot be bound as one supported (maximum
    // three-row) label must stop fail-closed. Requiring both lexical parts in
    // one column keeps ordinary technical columns named "API" or "User"
    // harmless.
    const unboundCredentialPair = separator.some((_, column) => {
      const parts = headerBlock.map((row) => normalizeSpaces(row[column]).toLowerCase());
      return RESIDUAL_CREDENTIAL_FRAGMENT_PAIRS.some(([first, last]) =>
        parts.includes(first) && parts.includes(last)) &&
        !RESIDUAL_CREDENTIAL_LABEL_RE.test(headers[column]);
    });
    if (unboundCredentialPair) findings.push({ type: 'CREDENTIAL', text: '' });
    index += 2;
    while (index < rows.length) {
      const values = markdownTableCells(rows[index]);
      if (!values || values.length !== headers.length) {
        index--;
        break;
      }
      for (let column = 0; column < values.length; column++) {
        if (RESIDUAL_CREDENTIAL_LABEL_RE.test(headers[column]) && normalizeSpaces(values[column])) {
          findings.push({ type: 'CREDENTIAL', text: '' });
        }
      }
      index++;
    }
  }
  return findings;
}

function visibleTableCellValue(value) {
  let visible = normalizeSpaces(value).replace(/<\/?[A-Za-z][^>\n]{0,1000}>/gu, '').trim();
  const inlineLink = visible.match(/^!?\[([^\n]{1,500}?)\]\([^\n)]{1,2000}\)$/u);
  if (inlineLink) visible = inlineLink[1];
  const referenceLink = visible.match(/^!?\[([^\n]{1,500}?)\]\[[^\n]{0,500}\]$/u);
  if (referenceLink) visible = referenceLink[1];
  return normalizeSpaces(visible.replace(/^(?:\*\*|__|~~|`{1,3})(.*?)(?:\*\*|__|~~|`{1,3})$/u, '$1'));
}

function residualTablePersonCandidates(text, personFieldPolicy = LEGACY_PERSON_FIELD_POLICY) {
  const source = String(text || '');
  const all = source.split(/\r?\n/u);
  const lineOffsets = [0];
  // Review coordinates belong to the unchanged canonical text. CRLF consumes
  // two code units; treating it as LF can bind a cell to an earlier namesake.
  for (const separator of source.matchAll(/\r?\n/gu)) {
    lineOffsets.push(separator.index + separator[0].length);
  }
  const findings = [];
  const seen = new Set();
  for (let index = 0; index + 2 < all.length; index++) {
    const headers = markdownTableCells(all[index]);
    const separator = markdownTableCells(all[index + 1]);
    if (!headers || !separator || headers.length !== separator.length ||
        !separator.every((cell) => /^:?-{3,}:?$/u.test(cell))) continue;
    // A plain cell in a table without any sensitive identity header can be
    // bound to an exact local-review span. Identity-labelled tables and
    // transformed/escaped cells retain the strict gate.
    const generatedColumns = headers.every((header, column) => header === `Spalte ${column + 1}`);
    const reviewableColumns = generatedColumns || !headers.some(header => isResolvedSensitiveTableHeader(header, personFieldPolicy));
    index += 2;
    while (index < all.length) {
      const row = markdownTableCells(all[index]);
      if (!row || row.length !== headers.length) {
        index--;
        break;
      }
      for (let column = 0; column < row.length; column++) {
        if (PROFESSIONAL_TABLE_COLUMN_RE.test(headers[column]) ||
            RESIDUAL_CREDENTIAL_LABEL_RE.test(headers[column])) continue;
        const value = row[column];
        const candidate = visibleTableCellValue(value);
        // This is a weak name-shape check. A complete role description can be
        // distinguished in a non-person field. Explicit person fields and the
        // original-source, dictionary and structured checks are independent.
        if (personFieldPolicy === CONTENT_PERSON_FIELD_POLICY &&
            !isResolvedSensitiveTableHeader(headers[column], personFieldPolicy) &&
            isStandaloneRoleDescription(candidate, isRoleFieldLabel(headers[column]))) continue;
        const candidateKey = key(candidate);
        const words = candidate.split(/\s+/u).filter(Boolean);
        const ratedProfessionalPhrase = row.some((cell, index) => index !== column &&
          PROFESSIONAL_MATRIX_RATING_RE.test(visibleTableCellValue(cell))) &&
          PROFESSIONAL_PHRASE_RE.test(candidate);
        if (words.length === 2 && candidate.length <= 160 && looksName(candidate) && !ratedProfessionalPhrase) {
          const raw = all[index];
          const cells = raw.trim().replace(/^\|/u, '').replace(/\|$/u, '').split('|');
          const neutralContentColumn = personFieldPolicy === CONTENT_PERSON_FIELD_POLICY && headers[column] === `Spalte ${column + 1}`;
          if ((reviewableColumns || neutralContentColumn) && !raw.includes('\\|') && value === candidate && cells.length === row.length &&
              !cells[column].includes('\\') && raw.trim().startsWith('|')) {
            const start = lineOffsets[index] + raw.indexOf('|') + 1 +
              cells.slice(0, column).reduce((sum, cell) => sum + cell.length + 1, 0) + cells[column].indexOf(candidate);
            if (String(text).slice(start, start + candidate.length) === candidate) {
              findings.push({ type: 'PERSON_CANDIDATE', text: candidate, start, end: start + candidate.length });
              continue;
            }
          }
          if (!seen.has(candidateKey)) {
            seen.add(candidateKey);
            findings.push({ type: 'PERSON_CANDIDATE', text: candidate });
          }
        }
      }
      index++;
    }
  }
  return findings;
}

function residualSensitiveListPersons(text) {
  // Independent release check: if the redactor's explicit-column rule ever
  // regresses, a semicolon-delimited name must not quietly ship in Markdown.
  const label = /^(?:Muss ersetzt werden|Personenbezogene Daten|Personennamen|Sensitive data|PII):?$/iu;
  const findings = [];
  for (const value of markdownTableColumnValues(text, label)) {
    for (const part of value.split(';')) {
      const candidate = normalizeSpaces(part);
      if (looksName(candidate)) findings.push({ type: 'PERSON_CANDIDATE', text: candidate });
    }
  }
  return findings;
}

function conservativeLabelledResiduals(text, credentialSpans = []) {
  const findings = [];
  for (const match of text.matchAll(RESIDUAL_PERSON_TABLE_CANDIDATE_RE)) {
    const candidate = normalizeSpaces(match[1]);
    if (looksName(candidate)) findings.push({ type: 'PERSON_CANDIDATE', text: candidate });
  }
  for (const match of text.matchAll(RESIDUAL_DATE_CANDIDATE_RE)) {
    if (plausibleCalendarDate(match[0]) && hasLabelBefore(text, match.index, DATE_OF_BIRTH_LABEL_RE, 80)) {
      findings.push({ type: 'DATE_OF_BIRTH', text: match[0] });
    }
  }
  const phoneView = identifierDetectionText(text);
  for (const match of phoneView.matchAll(RESIDUAL_PHONE_CANDIDATE_RE)) {
    // Credential values are classified without echoing their original bytes.
    // An international-shaped PIN must not leak as a second PHONE finding;
    // the independent credential gate already prevents its publication.
    if (overlapsCredential(credentialSpans, match.index, match.index + match[0].length)) continue;
    const digits = match[0].replace(/\D/gu, '');
    // An excessive digit count is not proof of safety: it can be an OCR
    // error or extension. Block strong labelled/international leftovers
    // independently of the normal redactor's telephone-shape policy.
    if (digits.length >= 6 && !plausibleCalendarDate(match[0]) &&
        (match[0].startsWith('+') || hasLabelBefore(phoneView, match.index, PHONE_LABEL_RE, PHONE_LABEL_WINDOW))) {
      findings.push({ type: 'PHONE', text: text.slice(match.index, match.index + match[0].length) });
    }
  }
  for (const match of text.matchAll(RESIDUAL_TABLE_ID_CANDIDATE_RE)) {
    if (hasLabelBefore(text, match.index, ID_LABEL_HEADER_RE, 80)) {
      findings.push({ type: 'LABELED_ID', text: match[0].trim() });
    }
  }
  return findings;
}

function isExplicitPersonOccurrence(text, span, coveringOrganizations = [], personFieldPolicy = LEGACY_PERSON_FIELD_POLICY) {
  const personLabel = personFieldPattern(personFieldPolicy);
  const before = text.slice(Math.max(0, span.start - 180), span.start);
  const linePrefix = before.slice(before.lastIndexOf('\n') + 1);
  // Use the same bounded quote/list prefixes as collectPersonAnchors. Their
  // label applies only at this occurrence, not to every matching company alias.
  const labelledPrefix = linePrefix.replace(/^[ \t]*(?:>[ \t]*)?(?:[-*+][ \t]+)?/u, '');
  if (new RegExp(`(?:^|\\|)\\s*${personLabel}\\s*(?::|\\|)\\s*$`, 'iu').test(labelledPrefix)) {
    // "Kunde" is intentionally accepted as a person label for documents such
    // as "Kunde: Max Mustermann", but it is also a strong organisation label.
    // A legal-form organisation at this exact position wins; otherwise the
    // same words would be emitted twice as ORGANIZATION and PERSON spans and
    // OCR would over-redact company names. Suffixless values keep the person
    // interpretation, while an explicit person occurrence elsewhere remains
    // independent from this position-bound decision.
    const ambiguousCustomerLabel = /(?:^|\|)[ \t]*(?:Kunde|Kundin)[ \t]*(?::|\|)[ \t]*$/iu.test(labelledPrefix);
    if (ambiguousCustomerLabel && coveringOrganizations.some((org) => org.provenCompany === true || ORG_SUFFIX_TAIL_RE.test(org.text))) return false;
    return true;
  }
  if (HONORIFIC_PREFIX_RE.test(before) || ABBREVIATED_SALUTATION_PREFIX_RE.test(before)) return true;
  return /(?:Zertifikat|Bescheinigung|certificate|credential)\s+(?:für|for)\s*$/iu.test(linePrefix);
}

function isPersistedPersonAliasOccurrence(text, span, coveringOrganizations = [], personFieldPolicy = LEGACY_PERSON_FIELD_POLICY) {
  // A persisted surname proves which pseudonym to reuse, but not that an
  // equal word in a later document denotes the person. Decide at the exact
  // source position. For a Markdown link label, move the context boundary
  // over the opening bracket while leaving the replacement span unchanged;
  // growOverMarkdownLabel consumes the brackets after this decision.
  const contextSpan = span.start > 0 && text[span.start - 1] === '['
    ? { ...span, start: span.start - 1 }
    : span;
  if (isExplicitPersonOccurrence(text, contextSpan, coveringOrganizations, personFieldPolicy)) return true;

  const header = tableHeaderAt(text, span.start, personFieldPolicy);
  if (header && isPersonFieldLabel(normalizeSpaces(header), personFieldPolicy)) return true;

  const before = text.slice(Math.max(0, span.start - 80), span.start);
  // The periods also in their escaped Markdown form "\." (RC178 review R-033).
  if (/(?:z\\?\.\s*hd(?:\\?\.)?|zu\s+händen)\s*:?\s*$/iu.test(before)) return true;
  // A genitive without a determiner ("Wüstenhagens Büro") is how a person is
  // named; the season or trade of the same spelling takes an article or an
  // inflected adjective ("des Sommers", "letzten Sommers"). The bare
  // nominative stays undecided here and is documented as a residual risk.
  const genitive = span.text.length > String(span.identity_value || '').length && /^\p{Lu}/u.test(span.text);
  return genitive && !/(?:^|[^\p{L}])\p{Ll}*(?:es|en|er|em)[ \t]+$/u.test(before);
}

// German and English attach the genitive directly to a personal name
// ("Müllers Auto", "Müller's Auto"). The exact word boundary alone lets such a
// known name pass both the redactor and the residual gate. The suffix is only
// accepted directly at the name and directly before a word boundary, so
// "Müllerstraße" or "Müllersche" still do not match. Names ending in a sibilant
// take no "s" and already match before their apostrophe.
function personGenitiveSuffix(needle) {
  return /[\p{L}]$/u.test(needle) && !/[sßxz]$/iu.test(needle) ? "(?:['’]?s)?" : '';
}

// A name written as one file-name token ("Marlene_Österreicher_Lebenslauf")
// is bounded by underscores, which the Unicode word boundary treats as part
// of a word. Slug entries therefore use a boundary without the underscore.
const SLUG_NB = '(?<![\\p{L}\\p{N}])';
const SLUG_NA = '(?![\\p{L}\\p{N}])';
const INVERTED_NAME_RE = /(?<![\p{L}\p{N}_])(\p{Lu}[\p{L}'’-]{1,40}),[ \t]+(\p{Lu}[\p{L}'’-]{1,40})(?![\p{L}\p{N}_])/gu;

// Where umlauts are unavailable (file names, logins, correspondence in
// English) "Hans Müller" is written "Hans Mueller" or "Hans Muller". Only
// Latin-script names have such a spelling; a name without diacritics has none.
function asciiNameSpellings(name) {
  if (!/^[\p{Script=Latin}'’ \t-]+$/u.test(name)) return [];
  const strip = (value) => value.replace(/ß/gu, 'ss').normalize('NFKD').replace(/\p{M}+/gu, '');
  const german = name.replace(/Ä/gu, 'Ae').replace(/Ö/gu, 'Oe').replace(/Ü/gu, 'Ue')
    .replace(/ä/gu, 'ae').replace(/ö/gu, 'oe').replace(/ü/gu, 'ue');
  return [...new Set([strip(german), strip(name)])].filter((spelling) => key(spelling) !== key(name));
}

// Inside a link target a known full name is written joined, with a separator,
// percent-encoded or without umlauts, in either order
// ("…/in/marlene-oesterreicher", "…/u/stein.laura", "?name=Laura%20Stein").
// Only that name part is replaced, in place, exactly as the dictionary has
// always replaced "…/in/laura-stein". The link as a whole keeps the treatment
// its profile gives it, so no other detector is displaced. A single surname
// is not used here: one path word equal to a common word proves nothing.
const LINK_TOKEN_START = '(?:(?<![\\p{L}\\p{N}])|(?<=%[0-9A-Fa-f]{2}))';
const LINK_TOKEN_END = '(?![\\p{L}\\p{N}])';
const LINK_NAME_SEPARATOR = '(?:[-_.+,]|%20)?';
const LINK_ENCODED_EMAIL_RE = /(?<![A-Za-z0-9._+-])[A-Za-z0-9._+-]{1,64}%40[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,24}(?![A-Za-z0-9-])/gu;
function linkNamePattern(name) {
  const parts = normalizeSpaces(name).split(/[ \t]+/u);
  if (parts.length !== 2 || parts.some((part) => part.length < 2 || !/^[\p{L}'’-]+$/u.test(part)) || parts[1].length < 3) return null;
  const forms = (part) => {
    const cased = [part, part[0].toLocaleUpperCase('de-DE') + part.slice(1)];
    const spellings = cased.flatMap((form) => [form, ...asciiNameSpellings(form)]);
    return [...new Set(spellings.flatMap((form) => [form, encodeURIComponent(form)]))]
      .sort((left, right) => right.length - left.length).map(escapeRegExp).join('|');
  };
  const [given, surname] = parts.map(forms);
  return new RegExp(LINK_TOKEN_START + `(?:(?:${given})${LINK_NAME_SEPARATOR}(?:${surname})|(?:${surname})${LINK_NAME_SEPARATOR}(?:${given}))` +
    LINK_TOKEN_END, 'giu');
}
// Occurrences of the given full names, and of an e-mail address hidden behind
// percent-encoding, inside the links of a text. Each hit is {start, end,
// text, name}; name is null for the e-mail address. Redaction and the
// residual gate both use this one function.
function linkIdentityHits(text, names) {
  const patterns = [...new Set(names)].map((name) => [name, linkNamePattern(name)]).filter(([, pattern]) => pattern);
  const hits = [];
  URL_RE.lastIndex = 0;
  for (let link; (link = URL_RE.exec(text));) {
    for (const [name, pattern] of patterns) {
      pattern.lastIndex = 0;
      for (let hit; (hit = pattern.exec(link[0]));) {
        hits.push({ start: link.index + hit.index, end: link.index + hit.index + hit[0].length, text: hit[0], name });
      }
    }
    LINK_ENCODED_EMAIL_RE.lastIndex = 0;
    for (let hit; (hit = LINK_ENCODED_EMAIL_RE.exec(link[0]));) {
      hits.push({ start: link.index + hit.index, end: link.index + hit.index + hit[0].length, text: hit[0], name: null });
    }
  }
  return hits;
}

function findLiteralSpans(text, needle, replacement, type, priority, options = {}) {
  if (!needle) return [];
  // identifierJoin: the tokens of one full name may also be joined the way a
  // file name or login joins them ("hans_mueller", "Hans-Mueller").
  const joiner = options.identifierJoin === true ? '(?:[ \\t\\r\\n]+|[-_.])' : '[ \\t\\r\\n]+';
  const literal = String(needle).split(/\s+/u).map(escapeRegExp).join(joiner);
  const suffix = options.personGenitive === true ? personGenitiveSuffix(String(needle)) : '';
  const [before, after] = options.slugBoundary === true || options.identifierJoin === true ? [SLUG_NB, SLUG_NA] : [NB, NA];
  const re = new RegExp(`${before}${literal}${suffix}${after}`, 'giu');
  const spans = [];
  let m;
  while ((m = re.exec(text))) {
    spans.push({
      type,
      start: m.index,
      end: m.index + m[0].length,
      text: m[0],
      // A widened spelling names the person it stands for, not itself: the
      // local mapping groups the occurrences of one pseudonym by this value.
      identity_value: typeof options.identityValue === 'string' ? options.identityValue : String(needle),
      // Capture the registry's actual identity binding at the real operation,
      // not by interpreting marker-looking text in a later document diff.
      ...(['PERSON', 'PERSON_ALIAS'].includes(type) && typeof replacement === 'string' && replacement.startsWith('[PERSON_')
        ? { identity_key: `registry:PERSON:${replacement}` } : {}),
      replacement,
      priority
    });
    if (m[0].length === 0) re.lastIndex++;
  }
  return spans;
}

function distinctiveOrganizationAlias(value) {
  const alias = orgAlias(value);
  const distinctive = /\s/u.test(alias) || /^(?=.*[A-ZÄÖÜ])[A-ZÄÖÜ0-9&.+\-]{3,}$/u.test(alias);
  return alias.length >= 5 && alias !== value && distinctive && !isAllowedOrg(alias) ? alias : null;
}

// The dictionary is the single source of truth for "which literal maps to which
// pseudonym". It also feeds the verifier, which asserts that none of these
// literals survive in the released text.
function buildPersonDictionary(seeds, reg) {
  const entries = [];
  const surnameToPlaceholder = new Map();

  const multi = seeds.filter((s) => normalizeSpaces(s.value).split(/\s+/).length >= 2);
  const single = seeds.filter((s) => normalizeSpaces(s.value).split(/\s+/).length === 1);
  const seedKeys = new Set(multi.map((s) => key(titleCase(s.value))));

  for (const seed of multi) {
    const canonical = titleCase(seed.value);
    const ph = reg.assign('PERSON', canonical);
    entries.push({ value: seed.value, placeholder: ph, type: 'PERSON', priority: PRIORITY.PERSON });
    // A spreadsheet or filename can spell the already anchored full identity
    // as a slug. Match the whole two-token name before the surname alias does,
    // otherwise "Laura-Stein" becomes the leaking "Laura-[PERSON]".
    if (/^[\p{L}][\p{L}'’]+[ \t]+[\p{L}][\p{L}'’]+$/u.test(canonical)) {
      entries.push({ value: canonical.replace(/[ \t]+/u, '-'), placeholder: ph, type: 'PERSON', priority: PRIORITY.PERSON });
    }
    const identifierParts = canonical.split(/[ \t]+/u);
    if (identifierParts.length >= 2 && identifierParts.length <= 6 &&
        identifierParts.every((part) => /^[\p{L}][\p{L}\p{M}'’-]+$/u.test(part))) {
      for (const separator of ['_', '.']) {
        entries.push({ value: identifierParts.join(separator), placeholder: ph, type: 'PERSON',
          priority: PRIORITY.PERSON, slugBoundary: true, matchOnly: true, identity: canonical });
      }
    }
    // The same full name without umlauts. Never the surname alone, and not
    // when that spelling is a person of its own in this document or batch.
    for (const spelling of asciiNameSpellings(canonical)) {
      if (seedKeys.has(key(spelling))) continue;
      const other = typeof reg.lookup === 'function' ? reg.lookup('PERSON', spelling) : null;
      if (other && other !== ph) continue;
      entries.push({ value: spelling, placeholder: ph, type: 'PERSON', priority: PRIORITY.PERSON, identifierJoin: true, matchOnly: true,
        identity: canonical });
    }
    if (seed.matchValue && seed.matchValue !== seed.value) {
      entries.push({ value: seed.matchValue, placeholder: ph, type: 'PERSON', priority: PRIORITY.PERSON });
    }
    if (canonical !== seed.value) {
      entries.push({ value: canonical, placeholder: ph, type: 'PERSON', priority: PRIORITY.PERSON });
    }
    const toks = canonical.split(/\s+/);
    const surname = toks[toks.length - 1];
    if (!seed.noSurnameAlias && looksSurname(surname) && surname.length >= 3 &&
        (reg.readable === true || !surnameToPlaceholder.has(key(surname)))) {
      surnameToPlaceholder.set(key(surname), ph);
      if (typeof reg.remember === 'function') reg.remember('PERSON', surname, ph);
      if (reg.readable === true) surnameToPlaceholder.set(key(surname), reg.lookup('PERSON', surname));
    }
  }

  // A bare "Müller" must resolve to the same pseudonym as "Herr Müller" and
  // "Thomas Müller" instead of creating a third identity.
  for (const seed of single) {
    const canonical = titleCase(seed.value);
    const existing = surnameToPlaceholder.get(key(canonical));
    const ph = existing || reg.assign('PERSON', canonical);
    if (!existing) surnameToPlaceholder.set(key(canonical), ph);
    entries.push({ value: seed.value, placeholder: ph, type: 'PERSON', priority: PRIORITY.PERSON });
    if (seed.matchValue && seed.matchValue !== seed.value) {
      entries.push({ value: seed.matchValue, placeholder: ph, type: 'PERSON', priority: PRIORITY.PERSON });
    }
    if (canonical !== seed.value) {
      entries.push({ value: canonical, placeholder: ph, type: 'PERSON', priority: PRIORITY.PERSON });
    }
  }

  for (const [surnameKey, ph] of surnameToPlaceholder) {
    if (isStopToken(surnameKey)) continue;
    entries.push({
      value: surnameKey,
      placeholder: ph,
      type: 'PERSON_ALIAS',
      priority: PRIORITY.PERSON_ALIAS
    });
  }

  return entries;
}

function buildOrgDictionary(text, reg, profile, findings, personKeys = new Set()) {
  const entries = [];
  const orgs = collectOrganizations(text).filter((org) =>
    ORG_SUFFIX_TAIL_RE.test(org) || !personKeys.has(key(org))
  );

  for (const org of orgs) {
    const existing = reg.lookup('ORG', org);
    const ph = existing || reg.assign(profile === 'personnel_profile' ? 'CUSTOMER' : 'ORG', org);
    if (!existing) {
      if (typeof reg.rememberOrganizationAlias === 'function') reg.rememberOrganizationAlias(org, org, ph);
      else if (typeof reg.remember === 'function') reg.remember('ORG', org, ph);
      else reg.map.set(`ORG:${key(org)}`, ph);
    }
    findings.push({ type: 'ORGANIZATION', value_hash: hashShort(org) });
  }

  // Includes organisations registered by the personnel line rules.
  const orgPairs = typeof reg.entriesForKind === 'function' ? reg.entriesForKind('ORG').map(({ value, placeholder }) => [`ORG:${value}`, placeholder]) : reg.map;
  const aliases = new Map();
  for (const [mapKey, ph] of orgPairs) {
    if (!mapKey.startsWith('ORG:')) continue;
    const value = mapKey.slice(4);
    if (!ORG_SUFFIX_TAIL_RE.test(value) && personKeys.has(key(value))) continue;
    entries.push({
      value,
      placeholder: ph,
      type: 'ORGANIZATION',
      priority: PRIORITY.ORGANIZATION
    });
    const alias = distinctiveOrganizationAlias(value);
    if (alias) {
      const aliasKey = key(alias);
      if (!aliases.has(aliasKey)) aliases.set(aliasKey, { value: alias, identities: new Map() });
      aliases.get(aliasKey).identities.set(key(value), ph);
    }
  }

  // A short name shared by two legal entities is not proof that they are the
  // same company. Resolve aliases once, after all full names are registered,
  // instead of letting equal-priority span order silently choose the first.
  const resolvedAliases = [];
  for (const { value, identities } of aliases.values()) {
    let placeholder = identities.values().next().value;
    if (typeof reg.rememberOrganizationAlias === 'function') {
      for (const [identity, ph] of identities) reg.rememberOrganizationAlias(value, identity, ph);
      placeholder = reg.lookup('ORG', value);
    } else if (reg.readable === true) {
      for (const ph of identities.values()) reg.remember('ORG', value, ph);
      placeholder = reg.lookup('ORG', value);
    } else if (identities.size > 1) {
      // Legacy personnel employers use a role placeholder that is deliberately
      // not a persistent entity reservation. Do not pretend its alias names a
      // specific employer/customer, or write it into the HMAC registry.
      placeholder = '[ORGANISATION_UNKLAR]';
    }
    resolvedAliases.push({ value, placeholder, type: 'ORGANIZATION', priority: PRIORITY.ORGANIZATION });
  }

  const projectPairs = typeof reg.entriesForKind === 'function' ? reg.entriesForKind('PROJECT').map(({ value, placeholder }) => [`PROJECT:${value}`, placeholder]) : reg.map;
  for (const [mapKey, ph] of projectPairs) {
    if (!mapKey.startsWith('PROJECT:')) continue;
    entries.push({
      value: mapKey.slice(8),
      placeholder: ph,
      type: 'PROJECT',
      priority: PRIORITY.PROJECT
    });
  }

  return entries.filter((entry) => entry.type !== 'ORGANIZATION' || !aliases.has(key(entry.value)))
    .concat(resolvedAliases);
}

function anonymize(text, profile = 'general', options = {}) {
  const { policy: personFieldPolicy } = personFieldContextForConsumer(options);
  const src = canonicalizeRenderedText(text, personFieldPolicy);
  assertPersonFieldStructure(src, personFieldPolicy);
  const trace = options.captureTransformPlan === true ? require('./transform-plan').createTransformTrace(String(text)) : null;
  if (trace && src !== String(text)) trace.append('canonicalization', String(text), src,
    [{ start: 0, end: String(text).length, original: String(text), replacement: src, kind: 'NORMALIZATION' }]);
  // Entity discovery must never reinterpret a credential value as a person,
  // organisation or project and then retain its raw value/hash in the batch
  // registry. Mask only the already label-bound value spans, preserving every
  // coordinate for the later replacement pass over the real source.
  const sourceCredentialSpans = findStructuredSpans(src).filter((span) => span.type === 'CREDENTIAL');
  const analysisSrc = applySpans(src, sourceCredentialSpans.map((span) => ({
    ...span,
    replacement: ' '.repeat(span.end - span.start)
  })));
  const findings = [];
  const reg = options.registry || makeRegistry();
  const knownAliases = typeof reg.matchKnownAliases === 'function' ? reg.matchKnownAliases(analysisSrc) : [];
  const sourceCredentialRanges = credentialContextSpans(analysisSrc);
  const sourceOrganizations = collectOrganizations(analysisSrc);
  const sourceOrgSpans = sourceOrganizations.flatMap((org) =>
    findLiteralSpans(analysisSrc,org,'','ORGANIZATION',PRIORITY.ORGANIZATION)
  );
  const legalOrganizationNames = [...new Set([...sourceOrganizations
    .filter((org) => ORG_SUFFIX_TAIL_RE.test(org)).flatMap((org) =>
      [org, distinctiveOrganizationAlias(org)].filter(Boolean)
    ), ...knownAliases.filter((entry) => entry.kind === 'ORG').map((entry) => entry.value)])];
  // V2 aliases are privately retained across resume. A typed company already
  // known in this batch must not turn into a new person merely because the
  // following document uses its customer label without the legal suffix.
  if (reg.readable === true) {
    for (const org of sourceOrganizations) {
      if (reg.lookup('ORG', org) && !legalOrganizationNames.includes(org)) legalOrganizationNames.push(org);
    }
  }
  const legalOrganizationSpans = legalOrganizationNames.flatMap((org) =>
    findLiteralSpans(analysisSrc, org, '', 'ORGANIZATION', PRIORITY.ORGANIZATION)
      .map((span) => ({ ...span, provenCompany: true }))
  );
  const organizationOnlySeed = (seed) => {
    const occurrences = findLiteralSpans(analysisSrc, seed.value, '', 'PERSON', PRIORITY.PERSON);
    return occurrences.length > 0 && occurrences.every((span) => {
      const covering = legalOrganizationSpans.filter((org) => span.start >= org.start && span.end <= org.end);
      return covering.length > 0 && !isExplicitPersonOccurrence(analysisSrc, span, covering, personFieldPolicy);
    });
  };

  // "Kunde" can introduce a person, but a proven legal company (including
  // its repeated short name) must not create a global PERSON/surname alias.
  // Explicit Name/Herr/holder occurrences remain independent evidence.
  const strongPersonAnchors = collectPersonAnchors(analysisSrc, profile, personFieldPolicy).filter((seed) => !organizationOnlySeed(seed));
  const persistedSinglePersonAliases = knownAliases.filter((alias) =>
    alias.kind === 'PERSON' && normalizeSpaces(alias.value).split(/\s+/u).length === 1
  );
  // A one-word alias retained from an earlier document is not a global seed:
  // "Sommer" and "Einkauf" are ordinary German words as well as surnames.
  // Their concrete occurrences are handled position-by-position below. Exact
  // multi-token identities keep the established batch-wide behaviour.
  const persistedSinglePersonKeys = new Set(persistedSinglePersonAliases.map((alias) => key(alias.value)));
  const explicitPersonKeys = new Set(strongPersonAnchors
    .filter((seed) => ['label', 'honorific', 'credential_holder'].includes(seed.confidence))
    .map((seed) => key(seed.value)));
  // Preserve that context on subsequent privacy passes after the explicit
  // name itself became a placeholder (readable and legacy batch labels).
  // An unlabelled full identity actually matched in this document is still
  // anchored by the batch. A lone surname is not: it can be ordinary prose.
  const knownPersonAnchor = knownAliases.some((alias) =>
    alias.kind === 'PERSON' && normalizeSpaces(alias.value).split(/\s+/u).length > 1);
  const otherPersonEvidence = explicitPersonKeys.size > 0 || /\[PERSON(?:_UNKLAR)?_[A-Z0-9]+\]/u.test(analysisSrc) ||
    knownPersonAnchor;
  const deferredTypographyKeys = new Set();
  const candidates = collectPersonSeeds(analysisSrc, profile, strongPersonAnchors, otherPersonEvidence ? true : null, personFieldPolicy)
    .filter((seed) => {
      if (persistedSinglePersonKeys.has(key(seed.value))) return false;
      // A separately anchored person does not prove an unrelated all-caps
      // title is another name. Keep that competing typographic hypothesis for
      // the existing occurrence-bound local review,
      // before assigning either a person identity or a global surname alias.
      // Explicit labels, honorifics, holders and established batch
      // identities are independent evidence and retain normal redaction.
      if (otherPersonEvidence && !explicitPersonKeys.has(key(seed.value)) && uppercasePresentationHypothesis(seed)) {
        deferredTypographyKeys.add(key(seed.value));
        return false;
      }
      return true;
    });
  const candidateKeys = new Set(candidates.map((seed) => key(seed.value)));
  for (const alias of knownAliases) {
    if (alias.kind !== 'PERSON' || persistedSinglePersonKeys.has(key(alias.value)) ||
        candidateKeys.has(key(alias.value))) continue;
    // Existing aliases are already identity decisions. Do not infer another
    // surname from them, and do not renumber them when this document has no label.
    candidates.push({ value: alias.value, confidence: 'batch_alias', noSurnameAlias: true });
    candidateKeys.add(key(alias.value));
  }
  const seeds = candidates.filter((seed) => {
    if (organizationOnlySeed(seed)) return false;
    const occurrences=findLiteralSpans(analysisSrc,seed.value,'','PERSON',PRIORITY.PERSON);
    if(!occurrences.length) return true;
    // A capitalised organisation alias such as "Deutsche Telekom" can look
    // exactly like a person's full name. If every occurrence is contained in
    // a longer legal-form organisation, the organisation interpretation is
    // unambiguous and must win before person priorities are applied.
    if (!['label', 'honorific', 'credential_holder'].includes(seed.confidence) && occurrences.every((span) =>
      sourceOrgSpans.some((org) => span.start >= org.start && span.end <= org.end)
    )) return false;
    // A certification section is professional content in every document type.
    // Keep explicit holders ("Certificate for Anna Beispiel") detectable, but
    // never reinterpret a title such as "Azure Fundamentals" as a person.
    if (occurrences.every((span) => inCredentialContext(analysisSrc, span.start, span.end, sourceCredentialRanges)) &&
        !['label', 'honorific', 'credential_holder'].includes(seed.confidence)) return false;
    return !occurrences.every((span) =>
      inCredentialContext(analysisSrc,span.start,span.end,sourceCredentialRanges) &&
      sourceOrgSpans.some((org) => span.start >= org.start && span.end <= org.end)
    );
  });
  const personKeys = new Set();
  for (const seed of seeds) {
    personKeys.add(key(seed.value));
    personKeys.add(key(titleCase(seed.value)));
  }

  let out = src;
  // Applicant profiles contain the same direct employment and residence
  // fields as personnel profiles.  Applying the bounded label/table path to
  // both prevents a labelled applicant location from surviving the release.
  if (profile === 'personnel_profile' || profile === 'applicant') {
    const knownDashCompanyRanges = knownAliases.filter((alias) => alias.kind === 'ORG' && /\s-\s/u.test(alias.value))
      .flatMap((alias) => findLiteralSpans(analysisSrc, alias.value, '', 'ORGANIZATION', PRIORITY.ORGANIZATION));
    out = anonymizePersonnel(out, reg, findings, personKeys, knownDashCompanyRanges, deferredTypographyKeys,
      trace ? (input, output, edits) => trace.append('personnel', input, output, edits) : undefined);
  }
  const credentialRanges = credentialContextDetails(out);

  const dictionary = [
    ...buildPersonDictionary(seeds, reg),
    ...buildOrgDictionary(analysisSrc, reg, profile, findings, personKeys)
  ];

  for (const seed of seeds) findings.push({ type: 'PERSON', value_hash: hashShort(seed.value) });

  // "Österreicher, Marlene" is the same identity as "Marlene Österreicher".
  // Only an inversion of a full name this document or the batch already
  // knows is added; an arbitrary "Word, Word" pair is never a new person.
  // The name under which a pseudonym was introduced. Spellings added to widen
  // the replacement record this name as their identity.
  const introducedNames = new Map();
  for (const entry of dictionary) {
    if (entry.type === 'PERSON' && entry.matchOnly !== true && /\s/u.test(normalizeSpaces(entry.value)) &&
        !introducedNames.has(entry.placeholder)) introducedNames.set(entry.placeholder, normalizeSpaces(entry.value));
  }
  const fullNamePlaceholders = new Map(dictionary
    .filter((entry) => entry.type === 'PERSON' && /^[\p{L}][\p{L}'’-]+[ \t]+[\p{L}][\p{L}'’-]+$/u.test(normalizeSpaces(entry.value)))
    .map((entry) => [key(normalizeSpaces(entry.value)), entry.placeholder]));
  INVERTED_NAME_RE.lastIndex = 0;
  const invertedSeen = new Set();
  for (let inverted; (inverted = INVERTED_NAME_RE.exec(out));) {
    const full = `${inverted[2]} ${inverted[1]}`;
    if (invertedSeen.has(key(inverted[0]))) continue;
    invertedSeen.add(key(inverted[0]));
    const known = fullNamePlaceholders.get(key(full)) ||
      (typeof reg.lookup === 'function' ? reg.lookup('PERSON', titleCase(full)) : null);
    if (typeof known !== 'string' || !known.startsWith('[PERSON')) continue;
    dictionary.push({ value: inverted[0], placeholder: known, type: 'PERSON', priority: PRIORITY.PERSON, inverted: true, matchOnly: true,
      identity: introducedNames.get(known) || titleCase(full) });
    fullNamePlaceholders.set(key(full), known);
  }

  if (profile === 'personnel_profile' || profile === 'applicant') {
    for (const loc of [...new Set(reg.locations.filter(Boolean))]) {
      dictionary.push({
        value: loc,
        placeholder: '[LOCATION_REDACTED]',
        type: 'LOCATION',
        priority: PRIORITY.LOCATION
      });
    }
  }

  // Single resolved pass: structured identifiers and entity literals are
  // collected first and conflicts are settled by priority, so no rule can
  // corrupt the input of another rule.
  const detectedStructuredSpans = findStructuredSpans(out);
  const spans = [...detectedStructuredSpans].filter((span) =>
    !(span.type === 'URL' && isProtectedProfessionalDomain(out,span.start,span.end,credentialRanges))
  );
  const outputCredentialSpans = detectedStructuredSpans.filter((span) => span.type === 'CREDENTIAL');
  const outputAnalysis = applySpans(out, outputCredentialSpans.map((span) => ({
    ...span,
    replacement: ' '.repeat(span.end - span.start)
  })));
  const organizationCoverage = collectOrganizations(outputAnalysis).filter((org) =>
    ORG_SUFFIX_TAIL_RE.test(org) || !personKeys.has(key(org))
  ).flatMap((org) =>
    findLiteralSpans(outputAnalysis, org, '', 'ORGANIZATION', PRIORITY.ORGANIZATION)
  );
  organizationCoverage.push(...legalOrganizationNames.flatMap((org) =>
    findLiteralSpans(out, org, '', 'ORGANIZATION', PRIORITY.ORGANIZATION)
      .map((span) => ({ ...span, provenCompany: true }))
  ));
  for (const alias of persistedSinglePersonAliases) {
    let matched = false;
    // Registering this document's full names may have made a previously
    // unique surname ambiguous. The earlier alias snapshot is not authority
    // for its final replacement or the private transformation identity.
    const finalPlaceholder = typeof reg.lookup === 'function' ? reg.lookup('PERSON', alias.value) : alias.placeholder;
    if (!finalPlaceholder) continue;
    const found = findLiteralSpans(out, alias.value, finalPlaceholder, 'PERSON_ALIAS', PRIORITY.PERSON_ALIAS,
      { personGenitive: true });
    for (const span of found) {
      const coveringOrganizations = organizationCoverage.filter((org) =>
        span.start >= org.start && span.end <= org.end
      );
      if (!isPersistedPersonAliasOccurrence(out, span, coveringOrganizations, personFieldPolicy)) continue;
      spans.push(growOverMarkdownLabel(out, growOverHonorific(out, span)));
      matched = true;
    }
    if (matched) findings.push({ type: 'PERSON', value_hash: hashShort(alias.value) });
  }
  // In an enumeration "Anna Müller, Hans Müller" the comma separates two
  // people. "Müller, Hans" is an inverted name only where it does not cut
  // through a full name written in the usual order; otherwise the given name
  // in front of it would stay behind.
  const literalOptions = (entry) => ({ personGenitive: entry.slugBoundary !== true && (entry.type === 'PERSON' || entry.type === 'PERSON_ALIAS'),
    slugBoundary: entry.slugBoundary === true, identifierJoin: entry.identifierJoin === true, identityValue: entry.identity });
  const forwardFullNames = dictionary.some((entry) => entry.inverted === true)
    ? dictionary.filter((entry) => entry.type === 'PERSON' && entry.inverted !== true && /\s/u.test(normalizeSpaces(entry.value)))
      .flatMap((entry) => findLiteralSpans(out, entry.value, entry.placeholder, entry.type, entry.priority, literalOptions(entry)))
    : [];
  for (const entry of dictionary) {
    const found = findLiteralSpans(out, entry.value, entry.placeholder, entry.type, entry.priority, literalOptions(entry));
    for (const span of found) {
      if (entry.inverted === true && forwardFullNames.some((full) => full.start < span.end && span.start < full.end)) continue;
      const coveringOrganizations = organizationCoverage.filter((org) =>
        span.start >= org.start && span.end <= org.end
      );
      if ((entry.type === 'PERSON' || entry.type === 'PERSON_ALIAS') &&
          coveringOrganizations.length > 0 &&
          !isExplicitPersonOccurrence(out, span, coveringOrganizations, personFieldPolicy)) continue;
      if ((entry.type === 'ORGANIZATION' || entry.type === 'PROJECT') &&
          (credentialOrganizationRole(out, span.start, span.end, credentialRanges) !== 'private' ||
           isTechnologyOrganizationSpan(out, span.start, span.end))) continue;
      spans.push(
        span.type === 'PERSON' || span.type === 'PERSON_ALIAS'
          ? growOverMarkdownLabel(out, growOverHonorific(out, span))
          : span
      );
    }
  }
  if (profile !== 'personnel_profile' && profile !== 'applicant' && profile !== 'customer') {
    // These profiles keep links. The name part inside a link is replaced in
    // place; a hit that an existing span already covers needs nothing.
    for (const hit of linkIdentityHits(out, [...fullNamePlaceholders.keys()])) {
      if (spans.some((span) => span.start <= hit.start && span.end >= hit.end)) continue;
      const placeholder = hit.name === null ? '[EMAIL_REDACTED]' : fullNamePlaceholders.get(hit.name);
      spans.push(hit.name === null
        // Same rank as the e-mail detector.
        ? { type: 'EMAIL', start: hit.start, end: hit.end, text: hit.text, replacement: placeholder, priority: 90 }
        : { type: 'PERSON', start: hit.start, end: hit.end, text: hit.text, identity_value: introducedNames.get(placeholder) || hit.name,
          ...(placeholder.startsWith('[PERSON_') ? { identity_key: `registry:PERSON:${placeholder}` } : {}),
          replacement: placeholder, priority: PRIORITY.PERSON });
    }
  }
  if (profile === 'personnel_profile' || profile === 'applicant' || profile === 'customer') {
    URL_RE.lastIndex = 0;
    let m;
    while ((m = URL_RE.exec(out))) {
      if(isProtectedProfessionalDomain(out,m.index,m.index+m[0].length,credentialRanges)) continue;
      const end = m.index + m[0].length;
      // These profiles replace every such link as a whole. Name literals that
      // lie completely inside it ("…/in/laura-stein", "…/laura_stein.pdf")
      // used to win over the link; its remainder stayed behind and stopped the
      // document. They yield only when nothing else touches the link: an
      // e-mail address around it, a name reaching beyond its end or any other
      // detector keeps the previous resolution.
      const touching = spans.filter((span) => span.start < end && m.index < span.end);
      if (touching.length && touching.every((span) => span.start >= m.index && span.end <= end &&
          (span.type === 'PERSON' || span.type === 'PERSON_ALIAS' || span.type === 'URL'))) {
        for (const span of touching) if (span.type !== 'URL') spans.splice(spans.indexOf(span), 1);
      }
      spans.push({
        type: 'URL',
        start: m.index,
        end,
        text: m[0],
        replacement: '[URL_REDACTED]',
        priority: PRIORITY.URL
      });
    }
  }

  const reserved = placeholderSpans(out);
  const protectedHeaders = require('./field-value-coverage').protectedHeaderRanges(out, personFieldPolicy);
  const usable = spans.filter(s => !require('./field-value-coverage').isWithinProtectedHeader(protectedHeaders, s))
    .filter((s) => !reserved.some((r) => s.start < r.end && r.start < s.end &&
    // A label-bound credential span owns the entire sensitive value, including
    // forged/misplaced marker inside it. A marker must not shield neighbouring
    // password text. Pure credential/manual-redaction values were excluded by
    // the structural detector and therefore remain idempotent.
    !(s.type === 'CREDENTIAL' && s.start <= r.start && s.end >= r.end)));
  const usableCredentials = sortedCredentialIntervals(usable);

  // Person and organisation findings are recorded when the dictionary is built;
  // everything else is recorded from the spans that actually matched.
  for (const span of usable) {
    if (span.type === 'PERSON' || span.type === 'PERSON_ALIAS') continue;
    if (span.type === 'ORGANIZATION' || span.type === 'PROJECT') continue;
    const credentialCoverage = overlapsCredential(usableCredentials, span.start, span.end);
    if (span.type !== 'CREDENTIAL' && credentialCoverage) continue;
    findings.push(span.type === 'CREDENTIAL'
      ? { type: span.type }
      : { type: span.type, value_hash: hashShort(span.text) });
  }

  out = applySpans(out, usable, trace ? (input, output, edits) => trace.append('entities', input, output, edits) : undefined);

  const fieldRemainders = require('./field-value-coverage').uncoveredFieldSpans(out, personFieldPolicy, src);
  if (fieldRemainders.length) {
    out = applySpans(out, fieldRemainders, trace ? (input, output, edits) => trace.append('field-coverage', input, output, edits) : undefined);
    for (const span of fieldRemainders) findings.push({ type: span.type, value_hash: hashShort(span.text) });
  }

  return {
    text: out,
    ...(trace ? { transform_trace: trace.finish(out) } : {}),
    findings,
    counts: reg.counts,
    // Typed entries travel through the existing gateway gate unchanged. They
    // let the verifier distinguish a private person alias from a vendor with
    // a separate, position-bound professional role. No registry is persisted.
    // Spellings added only to widen the replacement (file-name forms, the
    // inverted form, the form without umlauts) are not part of this list: the
    // gate keeps judging exactly the literals it judged before, so a spelling
    // that an open review choice still holds cannot become a hard stop.
    dictionary: dictionary.filter((entry) => entry.matchOnly !== true).map(({value,type}) => ({value,type})),
    strongPersonAnchor: strongPersonAnchors.length > 0 || knownPersonAnchor,
    reidentification_risk: profile === 'personnel_profile' ? 'high' : 'context_dependent'
  };
}

// The verifier must not share the redactor's allowlists, otherwise it can only
// ever confirm the redactor's own blind spots. It checks two independent
// things: that no direct identifier pattern is left, and that no literal the
// redactor claimed to have replaced survives in the output.
function scanResidual(text, profile = 'general', knownValues = [], options = {}) {
  const { policy: personFieldPolicy } = personFieldContextForConsumer(options);
  const rendered = canonicalizeRenderedText(text, personFieldPolicy);
  // Keep UTF-16 coordinates in the canonical view. A local human decision is
  // occurrence-bound; shrinking placeholders would move its reviewed span.
  const clean = maskPlaceholders(rendered);
  // Discovery needs blank placeholder-only lines to retain late name context.
  // Literal occurrence matching, however, must not bridge those blanks: they
  // stand for already replaced text, not whitespace in an intact source name.
  // Keep the exact UTF-16 coordinates and an opaque, non-whitespace barrier.
  const personOccurrenceText = maskPlaceholders(rendered, '\uFFFC');
  const protectedHeaders = require('./field-value-coverage').protectedHeaderRanges(rendered, personFieldPolicy);
  const isActualFieldHeader = span => require('./field-value-coverage').isWithinProtectedHeader(protectedHeaders, span);
  const reviewedRanges = reviewedPersonRanges(options.reviewedPersonCandidates, rendered);
  const reviewedLiterals = require('./residual-person-review').reviewedLiteralRanges(options.reviewedPersonCandidates, rendered);
  const credentialRanges = credentialContextDetails(clean);
  const structured = scanStructured(clean);
  const credentialSpans = sortedCredentialIntervals(structured);
  const insideCredentialValue = (start, end) => overlapsCredential(credentialSpans, start, end);
  const out = structured
    .filter((f) => !(f.type === 'URL' && isProtectedProfessionalDomain(clean,f.start,f.end,credentialRanges)))
    .filter((f) => f.type === 'CREDENTIAL' || !insideCredentialValue(f.start, f.end))
    .map((f) => ({ type: f.type, text: f.type === 'CREDENTIAL' ? '' : f.text }));
  const proseDiscoveryBreaks = new Set(), qualifierScopes = [];
  // Independent complete-value check, not the replacement span enumerator:
  // parse whole GFM columns again and inspect their decoded visible values.
  // Keep/review choices cannot waive an explicitly source-bound field. The
  // redactor's dictionary and its guessed name length play no role here.
  if (personFieldPolicy === CONTENT_PERSON_FIELD_POLICY) {
    const { isProtectedFieldHeader } = require('./field-value-coverage');
    const values = markdownTableColumnValues(rendered, { test: label => isProtectedFieldHeader(label, personFieldPolicy) });
    // Independently inspect complete, actually parsed data cells for their
    // own explicit field label. This does not reuse the redactor's span list
    // or its dictionary. A positional column cannot waive "Name: <value>".
    const inlineValue = value => {
      let from = 0; const ignored = require('./base').structuredLabelSeparators(value);
      for (let index = 0; index < value.length; index++) if (value[index] === ':' || value[index] === '=') {
        if (ignored.has(index)) continue;
        if (isProtectedFieldHeader(value.slice(from, index).trim(), personFieldPolicy)) return value.slice(index + 1);
        from = index + 1;
      }
      return null;
    };
    const allTableValues = text => {
      const values = markdownTableColumnValues(text, { test: () => true }), rows = text.split('\n');
      for (let index = 0; index + 1 < rows.length; index++) {
        const headers = markdownTableCells(rows[index], true), separator = markdownTableCells(rows[index + 1], true);
        if (headers && separator && headers.length === separator.length && separator.every(value => /^:?-{3,}:?$/u.test(value)))
          for (const value of headers) values.push(value);
      }
      return values;
    };
    for (const cell of allTableValues(rendered)) {
      const value = inlineValue(cell);
      if (value !== null) values.push(value);
    }
    // Independent complete-value check for actual closed prose-line fields.
    // Do not use the redactor's remainder spans/dictionary/review ranges.
    // A sentence containing "Name:" is not itself a closed field prefix;
    // the next source line retains its independent factual context.
    const proseValues = (text, discoveryBreaks = null, qualifiers = null) => {
      const result = [], rows = text.split('\n'); let position = 0;
      const container = /[ \t]*(?:>[ \t]*|(?:[-*+]|\d{1,9}[.)])[ \t]+(?:\[[ xX]\][ \t]+)?|#{1,6}[ \t]+)/uy;
      const grammar = require('./base'), unanchor = pattern => pattern.replace(/^\^/u, '').replace(/\$$/u, '');
      const labelEnd = new RegExp('(?:' + [personFieldPattern(personFieldPolicy), ...[
        grammar.DATE_OF_BIRTH_LABEL_RE, grammar.PHONE_LABEL_RE, grammar.DE_TAX_LABEL_RE,
        grammar.ID_LABEL_HEADER_RE, grammar.CREDENTIAL_LABEL_HEADER_RE,
        /^(?:Firma|Unternehmen|Organisation|Organization|Company(?:\s+Name)?|Employer|Arbeitgeber)$/iu
      ].map(pattern => unanchor(pattern.source)), 'Geschützter Tabellenwert', grammar.STRUCTURED_LABEL_VALUE_PATTERN].join('|') + ')$', 'giu');
      const unescapeLabel = unescapeMarkdownPunctuation;
      const rawPoints = (raw, requested) => {
        const mapped = new Map(); let at = 0, logicalAt = 0;
        for (const point of [...new Set(requested)].sort((a,b) => a-b)) {
          while (logicalAt < point && at < raw.length) {
            at += raw[at] === '\\' && /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/u.test(raw[at+1] || '') ? 2 : 1;
            logicalAt++;
          }
          if (logicalAt === point) mapped.set(point, at);
        }
        return mapped;
      };
      const rawSlotSeparators = raw => {
        if (!raw.includes('(')) return new Set();
        const ignored = grammar.structuredLabelSeparators(unescapeLabel(raw));
        const mapped = rawPoints(raw, [...ignored].map(point => point+1));
        return new Set([...ignored].map(point => mapped.get(point+1)-1));
      };
      const prefixLength = value => {
        let start = 0;
        while (start < value.length) {
          container.lastIndex = start; const match = container.exec(value);
          if (!match) break;
          start = container.lastIndex;
        }
        return start + /^[ \t]*/u.exec(value.slice(start))[0].length;
      };
      const completePrefix = (value, ignored, base = 0) => {
        const start = prefixLength(value); let boundary = -1;
        for (let at = start; at < value.length; at++) if ((value[at] === ':' || value[at] === '=') && !ignored.has(base+at)) { boundary = at; break; }
        return boundary >= 0 && isProtectedFieldHeader(unescapeLabel(value.slice(start, boundary + 1)).slice(0, -1).trim(), personFieldPolicy);
      };
      const rememberQualifier = (raw, start, logical = unescapeLabel(raw)) => {
        if (!isProtectedFieldHeader(logical.trim(), personFieldPolicy)) return;
        const role = grammar.structuredLabelRole(logical);
        if (role?.slots.length) {
          const mapped = rawPoints(raw, role.slots.flatMap(slot => [slot.start,slot.end]));
          for (const slot of role.slots) {
            const from = mapped.get(slot.start), to = mapped.get(slot.end);
            if (from === undefined || to === undefined || unescapeLabel(raw.slice(from,to)) !== logical.slice(slot.start,slot.end)) {
              result.push(raw); continue; // A missing raw binding is never proof of safe label content.
            }
            const slotValue = unescapeLabel(raw.slice(from,to));
            // Independently inspect the complete actual callee slot. A
            // partial pseudonym is not proof that its remaining name/title
            // bytes are safe, and a Keep cannot waive this field obligation.
            // Source-view calls only gather imported marker payloads here;
            // they never donate offsets or redactor coverage to this gate.
            if (slot.kind === 'callee') result.push(slotValue);
            if (qualifiers) qualifiers.push({start:start+from,end:start+to,fallbackEnd:start+to,
              comparison:slotValue.replace(/\s+/gu,' '),role:slot.kind});
          }
        }
        if (!qualifiers) return;
        const comparison = grammar.effectiveTableFieldLabel(logical).replace(/\s+/gu, ' ');
        labelEnd.lastIndex = 0; const match = labelEnd.exec(comparison);
        if (!match || match.index === 0) return;
        const leading = raw.length - raw.trimStart().length, end = raw.trimEnd().length;
        // A comparison-only name may not have a literal raw occurrence.
        // Preserve the real technical suffix when it can be proved exactly:
        // replacing that suffix as PERSON would destroy the field's later
        // whole-value/Keep duty. No normalized offset is adopted as raw.
        let labelEndAt = logical.trimEnd().length;
        while (logical[labelEndAt - 1] === ')') {
          let digit = labelEndAt - 2;
          while (digit >= 0 && logical.charCodeAt(digit) >= 48 && logical.charCodeAt(digit) <= 57) digit--;
          if (digit === labelEndAt - 2 || logical[digit] !== '(' || digit < 1 || !/\s/u.test(logical[digit - 1])) break;
          labelEndAt = digit;
          while (labelEndAt > 0 && /\s/u.test(logical[labelEndAt - 1])) labelEndAt--;
        }
        let fallbackEnd = null, qualifierEnd = labelEndAt - match[0].length;
        if (qualifierEnd > 0 && logical.slice(qualifierEnd, labelEndAt) === match[0]) {
          while (qualifierEnd > 0 && /\s/u.test(logical[qualifierEnd - 1])) qualifierEnd--;
          let rawAt = 0, logicalAt = 0;
          for (; logicalAt < qualifierEnd && rawAt < raw.length; logicalAt++) {
            rawAt += raw[rawAt] === '\\' && /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/u.test(raw[rawAt + 1] || '') ? 2 : 1;
          }
          if (logicalAt === qualifierEnd && rawAt > leading &&
              unescapeLabel(raw.slice(0, rawAt)) === logical.slice(0, qualifierEnd)) fallbackEnd = start + rawAt;
        }
        if (end > leading) qualifiers.push({start: start + leading, end: start + end, fallbackEnd,
          comparison: comparison.slice(0, match.index).trim()});
      };
      for (let row = 0; row < rows.length; row++) {
        const line = rows[row], cells = markdownTableCells(line, true), separator = markdownTableCells(rows[row + 1] || '', true);
        const ignored = rawSlotSeparators(line);
        const tableHeader = cells && separator && cells.length === separator.length && separator.every(value => /^:?-{3,}:?$/u.test(value));
        const table = grammar.tableHeadersAt(text, position, personFieldPolicy);
        if (tableHeader || table) {
          const ranges = [];
          scanTableCells(line, (start, end) => ranges.push([start, end]));
          if (cells && ranges.length === cells.length && (!table || ranges.length === table.headers.length)) {
            for (const [start, end] of ranges) {
              const raw = line.slice(start, end);
              if (tableHeader) { rememberQualifier(raw, position + start); continue; }
              // A data cell can contain its own explicit field after a
              // producer prefix. Reconstruct that prefix independently,
              // retaining its actual cell and UTF16 owner. CR remains part
              // of this one cell; it never starts another prose field here.
              let from = 0;
              const slotSeparators = rawSlotSeparators(raw);
              for (let boundary = 0; boundary < raw.length; boundary++) {
                if (raw[boundary] !== ':' && raw[boundary] !== '=') continue;
                if (slotSeparators.has(boundary)) continue;
                const logical = unescapeLabel(raw.slice(from, boundary + 1)).slice(0, -1);
                if (isProtectedFieldHeader(logical.trim(), personFieldPolicy)) {
                  rememberQualifier(raw.slice(from, boundary), position + start + from, logical);
                  break;
                }
                from = boundary + 1;
              }
            }
          } else if (cells?.some(cell => {
            let from = 0; const slotSeparators = grammar.structuredLabelSeparators(cell);
            for (let boundary = 0; boundary < cell.length; boundary++) if (cell[boundary] === ':' || cell[boundary] === '=') {
              if (slotSeparators.has(boundary)) continue;
              if (isProtectedFieldHeader(cell.slice(from, boundary).trim(), personFieldPolicy)) return true;
              from = boundary + 1;
            }
            return false;
          })) result.push(line); // Proven field, unbound cell owner: no absence proof.
        }
        if (!tableHeader && !table) {
          // Independent separator-bound reconstruction. A CR inside the old
          // complete label grammar is not an end of that label. Only another
          // actual closed source prefix ends an already established value.
          // No redactor ranges/spans/dictionary or Keep waiver is used here.
          let valueStart = -1, groupStart = 0;
          for (let boundary = 0; boundary < line.length; boundary++) {
            if (line[boundary] !== ':' && line[boundary] !== '=') continue;
            if (ignored.has(boundary)) continue;
            let owner = groupStart === 0 && completePrefix(line.slice(0, boundary + 1),ignored) ? 0 : -1;
            {
              const group = line.slice(groupStart, boundary), pieces = [], allowed = new Map();
              let at = 0, length = 0;
              while (at <= group.length) {
                const carriage = group.indexOf('\r', at), end = carriage < 0 ? group.length : carriage;
                const raw = group.slice(at, end), last = end === group.length;
                const comparable = grammar.normalizeSensitiveLabel(last ? unescapeLabel(raw + line[boundary]).slice(0, -1) : unescapeLabel(raw));
                if (groupStart + at === 0 || line[groupStart + at - 1] === '\r') {
                  const prefix = grammar.normalizeSensitiveLabel(unescapeLabel(raw.slice(0, prefixLength(raw))));
                  allowed.set(length + prefix.length, groupStart + at);
                }
                pieces.push(comparable); length += comparable.length;
                if (last) break;
                pieces.push('\r'); length++; at = end + 1;
              }
              // Bounded comparison corridors. Remap only the real owner
              // positions; source text/UTF16 coordinates remain untouched.
              const positions = [...allowed], owners = new Map(); let next = 0, reduction = 0;
              const comparable = pieces.join('').replace(/\s+/gu, (space, offset) => {
                while (next < positions.length && positions[next][0] <= offset) {
                  const [point, raw] = positions[next++]; owners.set(point - reduction, raw);
                }
                while (next < positions.length && positions[next][0] < offset + space.length) {
                  const [, raw] = positions[next++]; owners.set(offset - reduction + 1, raw);
                }
                reduction += space.length - 1;
                return ' ';
              });
              while (next < positions.length) {
                const [point, raw] = positions[next++]; owners.set(point - reduction, raw);
              }
              const starts = [...owners.keys()]; let end = comparable.length;
              while (end > 0 && /\s/u.test(comparable[end - 1])) end--;
              // Resolve the already supported repeated numeric ordinal suffix
              // once, backwards, before searching the actual policy patterns.
              while (comparable[end - 1] === ')') {
                let digit = end - 2;
                while (digit >= 0 && comparable.charCodeAt(digit) >= 48 && comparable.charCodeAt(digit) <= 57) digit--;
                if (digit === end - 2 || comparable[digit] !== '(' || digit < 1 || !/\s/u.test(comparable[digit - 1])) break;
                end = digit;
                while (end > 0 && /\s/u.test(comparable[end - 1])) end--;
              }
              const label = comparable.slice(0, end); labelEnd.lastIndex = 0;
              for (let match; (match = labelEnd.exec(label)); labelEnd.lastIndex = match.index + 1) {
                let left = 0, right = starts.length - 1, previous = -1;
                while (left <= right) {
                  const middle = (left + right) >>> 1;
                  if (starts[middle] <= match.index) { previous = middle; left = middle + 1; } else right = middle - 1;
                }
                if (previous >= 0) {
                  const start = owners.get(starts[previous]);
                  if (completePrefix(line.slice(start, boundary + 1),ignored,start)) { if (owner < 0) owner = start; break; }
                }
              }
            }
            if (owner >= 0) {
              if (valueStart >= 0) result.push(line.slice(valueStart, owner - 1));
              valueStart = boundary + 1;
              if (discoveryBreaks && owner > 0 && line[owner - 1] === '\r') discoveryBreaks.add(position + owner - 1);
              const labelStart = owner + prefixLength(line.slice(owner, boundary));
              rememberQualifier(line.slice(labelStart, boundary), position + labelStart,
                unescapeLabel(line.slice(labelStart, boundary + 1)).slice(0, -1));
            }
            groupStart = boundary + 1;
          }
          if (valueStart >= 0) result.push(line.slice(valueStart));
        }
        position += line.length + 1;
      }
      return result;
    };
    for (const value of proseValues(rendered, proseDiscoveryBreaks, qualifierScopes)) values.push(value);
    const sourceView = canonicalizeRenderedText(options.originalSourceText || '', personFieldPolicy);
    const imported = sourceVariableTokens(sourceView);
    for (const sourceValue of proseValues(sourceView))
      for (const token of sourceVariableTokens(sourceValue)) imported.add(token);
    // Literal Markdown cell escapes are intentionally retained by general
    // canonicalisation. Decode only actual protected source cells through the
    // same GFM cell reader used for this independent whole-value check, never
    // by globally unescaping arbitrary TXT/prose or trusting token syntax.
    for (const sourceValue of markdownTableColumnValues(sourceView,
      { test: label => isProtectedFieldHeader(label, personFieldPolicy) }))
      for (const token of sourceVariableTokens(sourceValue)) imported.add(token);
    for (const sourceCell of allTableValues(sourceView)) {
      const sourceValue = inlineValue(sourceCell);
      if (sourceValue !== null) for (const token of sourceVariableTokens(sourceValue)) imported.add(token);
    }
    for (const value of values) if (/[\p{L}\p{M}\p{N}\p{S}]/u.test(maskPlaceholders(value)) ||
        [...sourceVariableTokens(value)].some(token => imported.has(token))) {
      out.push({ type: 'SENSITIVE_FIELD', text: '' });
      break;
    }
  }
  for (const finding of scanNumericIdentifierResiduals(clean)) {
    if (insideCredentialValue(finding.start, finding.end)) continue;
    if (!out.some((current) => current.type === finding.type && current.text === finding.text))
      out.push({ type: finding.type, text: finding.text });
  }
  // This dependency is internal and is always the actual canonical parser
  // source in the publication workflow, never a user/MCP provenance claim.
  // Inspect imported variable-payload labels (numeric IDs as well as HMACs)
  // before opaque marker masking.
  // Exact reviewed bytes/ranges may waive only their explicit Keep choice.
  for (const finding of importedSourceMarkerCandidates(options.originalSourceText || '', rendered)) {
    if (reviewedRanges.some(range => range.start === finding.start && range.end === finding.end)) continue;
    out.push(options.includePersonCandidateSpans === true ? finding : { type: finding.type, text: finding.text });
  }
  if (residualCredentialCandidates(clean).length && !out.some((finding) => finding.type === 'CREDENTIAL')) {
    out.push({ type: 'CREDENTIAL', text: '' });
  }
  for (const finding of conservativeLabelledResiduals(clean, credentialSpans)) {
    if (!out.some((current) => current.type === finding.type && current.text === finding.text)) out.push(finding);
  }
  for (const finding of residualSensitiveListPersons(clean)) {
    if (!out.some((current) => current.type === finding.type && current.text === finding.text)) out.push(finding);
  }
  // This structural final gate is intentionally independent from PERSON_LABEL.
  // A missing operational column label may prevent redaction, but it must not
  // make a remaining name-shaped table value releasable.
  const residualKeys = new Set(out.map((finding) => `${finding.type}:${key(finding.text)}`));
  for (const finding of residualTablePersonCandidates(clean, personFieldPolicy)) {
    const located = Number.isSafeInteger(finding.start) && Number.isSafeInteger(finding.end);
    if (located && reviewedRanges.some((range) => range.start === finding.start && range.end === finding.end)) continue;
    const findingKey = `${finding.type}:${key(finding.text)}` +
      (located && options.includePersonCandidateSpans === true ? `:${finding.start}:${finding.end}` : '');
    if (!residualKeys.has(findingKey)) {
      residualKeys.add(findingKey);
      out.push(located && options.includePersonCandidateSpans !== true ? { type: finding.type, text: finding.text } : finding);
    }
  }
  // Structure is an independent release condition. A shifted/merged table row
  // cannot be assigned to a sensitive header by position without guessing.
  // Whitespace masking can make a final replaced cell look like a closing
  // pipe in tables whose outer pipes are optional. Preserve opaque marker
  // boundaries for STRUCTURE, while discovery above still uses blank masks.
  if (hasAmbiguousSensitiveTable(personOccurrenceText, personFieldPolicy) || hasAmbiguousSensitiveTable(identifierDetectionText(personOccurrenceText), personFieldPolicy)) {
    out.push({ type: 'TABLE_STRUCTURE_AMBIGUOUS', text: '' });
  }
  const residualOrgKeys=new Set();
  const residualOrgSpans=[];
  for(const org of collectOrganizations(clean)) {
    const orgOccurrences = findLiteralSpans(clean,org,'','ORGANIZATION',PRIORITY.ORGANIZATION)
      .filter((span) => !insideCredentialValue(span.start, span.end));
    if (!orgOccurrences.length) continue;
    residualOrgKeys.add(key(org));
    residualOrgKeys.add(key(orgAlias(org)));
    residualOrgSpans.push(...orgOccurrences);
  }

  const proseDiscoveryView = value => {
    if (!proseDiscoveryBreaks.size) return value;
    // This view uses only current rendered-reader boundaries. Each proven
    // source CR becomes one LF for discovery; output and occurrence matching
    // retain the original bytes/UTF16 coordinates. Qualifiers remain visible.
    const parts = []; let cursor = 0;
    for (const offset of proseDiscoveryBreaks) if (offset >= cursor && value[offset] === '\r') {
      parts.push(value.slice(cursor, offset), '\n'); cursor = offset + 1;
    }
    parts.push(value.slice(cursor)); return parts.join('');
  };
  const strongPersonAnchor = options.strongPersonAnchor === true;
  // Explicit person context also makes an unrelated uppercase Markdown title
  // or link label ambiguous in the general profile. Use the existing bounded
  // presentation detector, but only its uppercase hypotheses: no automatic
  // profile change, redaction, or broad Title-Case rule is introduced here.
  const presentationCandidates = (source) => strongPersonAnchor && !['personnel_profile', 'applicant'].includes(profile)
    ? collectPersonSeeds(source, 'personnel_profile', null, true, personFieldPolicy).filter(uppercasePresentationHypothesis) : [];
  // Both views are necessary: intact placeholders preserve actual Markdown
  // boundaries, but masking them exposes adjacent names and prevents already
  // redacted lines from exhausting the bounded profile-header window.
  const intactPersonText = proseDiscoveryView(rendered);
  const intactPersonSeeds = [
    ...collectPersonSeeds(intactPersonText, profile, null, strongPersonAnchor, personFieldPolicy),
    ...presentationCandidates(intactPersonText),
    ...collectContextualNameCandidates(intactPersonText, profile, { includeNegation: true, personFieldPolicy }),
    ...collectNestedMarkdownPersonCandidates(intactPersonText, profile)
  ];
  const intactPersonKeys = new Set(intactPersonSeeds.map((seed) => key(seed.value)));
  const residualPersonSeeds = [...intactPersonSeeds];
  const leadingQualifierEmoji = /^(?:\p{RGI_Emoji}[ \t]*)+/v;
  for (const scope of qualifierScopes) {
    const caption = rendered.slice(scope.start, scope.end), seen = new Set();
    // These are hypotheses from a proven current caption's qualifier, never
    // proof that a caption is PII-free. Bind every actual raw occurrence in
    // this same caption; no first-index guess, dictionary or review waiver.
    const qualifierViews = [scope.comparison, maskPlaceholders(scope.comparison)];
    // RGI strings include the runtime's complete VS/ZWJ/modifier/flag/keycap
    // sequences, not arbitrary symbols, punctuation or bare numbers. This
    // one additional discovery view is confined to an already bound caption;
    // original views, raw occurrence ownership and review duties still apply.
    const emojiPrefix = leadingQualifierEmoji.exec(scope.comparison);
    if (emojiPrefix && emojiPrefix[0].length < scope.comparison.length)
      qualifierViews.push(scope.comparison.slice(emojiPrefix[0].length));
    for (const view of qualifierViews) {
      for (const seed of [...collectPersonSeeds(view, profile, null, strongPersonAnchor, personFieldPolicy),
        ...collectContextualNameCandidates(view, profile, { includeNegation: true, personFieldPolicy }),
        ...collectNestedMarkdownPersonCandidates(view, profile)]) {
        const identity = key(seed.value); if (seen.has(identity)) continue; seen.add(identity);
        const raw = findLiteralSpans(caption, seed.value, '', 'PERSON', PRIORITY.PERSON);
        if (raw.length) residualPersonSeeds.push({...seed, qualifier_occurrences: raw.map(span => ({...span,
          start: scope.start + span.start, end: scope.start + span.end}))});
        else if (scope.fallbackEnd !== null) {
          const qualifier = rendered.slice(scope.start, scope.fallbackEnd);
          residualPersonSeeds.push({value: qualifier, confidence: 'qualified_caption_unbound',
            qualifier_occurrences: [{start: scope.start, end: scope.fallbackEnd, text: qualifier}]});
        } else out.push({type: 'SENSITIVE_FIELD', text: ''}); // Unproved raw suffix ownership is not a release.
      }
    }
  }
  // Masking the value of "Name: [PERSON_001]" into spaces must not
  // turn it into an empty field. Keep its original shape for name discovery
  // so neither nearby headings nor cells inherit the label.
  const discoveryPieces = []; let discoveryCursor = 0;
  for (const line of rendered.matchAll(/[^\r\n]+/gu)) {
    if (!placeholderSpans(line[0]).length) continue;
    if (!(personFieldPolicy === CONTENT_PERSON_FIELD_POLICY &&
        isStandaloneEmptyPersonField(maskPlaceholders(line[0])))) {
      const headers = markdownTableCells(line[0], true);
      if (!headers?.length) continue;
      const tail = rendered.slice(line.index + line[0].length);
      const nextLine = /^(?:\r\n|\r|\n)([^\r\n]*)/u.exec(tail)?.[1];
      const separator = nextLine === undefined ? null : markdownTableCells(nextLine, true);
      if (separator?.length !== headers.length || !separator.every(value => /^:?-{3,}:?$/u.test(value))) continue;
    }
    discoveryPieces.push(clean.slice(discoveryCursor, line.index), line[0]);
    discoveryCursor = line.index + line[0].length;
  }
  discoveryPieces.push(clean.slice(discoveryCursor));
  const personDiscoveryText = proseDiscoveryView(discoveryPieces.join('').replace(/^([ \t]*)[–—](?=[ \t])/gmu, '$1-'));
  for (const seed of [...collectPersonSeeds(personDiscoveryText, profile, null, strongPersonAnchor, personFieldPolicy),
    ...presentationCandidates(personDiscoveryText),
    ...collectContextualNameCandidates(personDiscoveryText, profile, { includeNegation: true, personFieldPolicy }),
    ...collectNestedMarkdownPersonCandidates(personDiscoveryText, profile)]) {
    if (intactPersonKeys.has(key(seed.value))) continue;
    // Do not waive a candidate based on a negation or an apparent disclaimer:
    // those clauses can themselves contain names. Ambiguity must stop release.
    residualPersonSeeds.push(seed);
  }
  for (const seed of residualPersonSeeds) {
    const occurrences=(seed.qualifier_occurrences || findLiteralSpans(personOccurrenceText,seed.value,'','PERSON',PRIORITY.PERSON))
      .filter((span) => !insideCredentialValue(span.start, span.end) && !isActualFieldHeader(span));
    if (!occurrences.length) continue;
    const issuerOnly=occurrences.length>0 && occurrences.every((span) =>
      inCredentialContext(clean,span.start,span.end,credentialRanges) &&
      residualOrgSpans.some((org) => span.start >= org.start && span.end <= org.end)
    );
    const certificationOnly = occurrences.length > 0 && occurrences.every((span) =>
      inCredentialContext(clean, span.start, span.end, credentialRanges)
    ) && !['label', 'honorific', 'credential_holder'].includes(seed.confidence);
    if(issuerOnly || certificationOnly) continue;
    // An explicit person field/holder/honorific is not an ambiguous structural
    // guess. Neither it, a sensitive table value, nor known literal evidence
    // below can be waived by the residual-person reviewer.
    const reviewable = !['label', 'honorific', 'credential_holder'].includes(seed.confidence);
    const remaining = reviewable ? occurrences.filter((span) => !reviewedRanges.some((range) =>
      range.start === span.start && range.end === span.end)) : occurrences;
    if (options.includePersonCandidateSpans === true && reviewable) {
      for (const span of remaining) {
        if (!out.some((finding) => finding.type === 'PERSON_CANDIDATE' && finding.start === span.start && finding.end === span.end)) {
          out.push({ type: 'PERSON_CANDIDATE', text: span.text, start: span.start, end: span.end });
        }
      }
    } else if (remaining.length && !out.some((finding) => finding.type === 'PERSON_CANDIDATE' && key(finding.text) === key(seed.value))) {
      out.push({ type: 'PERSON_CANDIDATE', text: seed.value });
    }
  }

  if (profile === 'personnel_profile' || profile === 'applicant' || profile === 'customer') {
    URL_RE.lastIndex = 0;
    let match;
    while ((match = URL_RE.exec(clean))) {
      if(!insideCredentialValue(match.index, match.index + match[0].length) &&
          !isProtectedProfessionalDomain(clean,match.index,match.index+match[0].length,credentialRanges)) {
        out.push({ type: 'URL', text: match[0] });
      }
    }
  }

  if (profile === 'personnel_profile') {
    for (const org of collectOrganizations(clean)) {
      const occurrences=findLiteralSpans(clean,org,'','ORGANIZATION',PRIORITY.ORGANIZATION)
        .filter((span) => !insideCredentialValue(span.start, span.end));
      if (occurrences.some((s)=>credentialOrganizationRole(clean,s.start,s.end,credentialRanges)==='private' &&
          !isTechnologyOrganizationSpan(clean,s.start,s.end))) {
        out.push({ type: 'ORGANIZATION_CANDIDATE', text: org });
      }
    }
  }

  // Any iterable is accepted here, exactly as by the loop below.
  const knownPersonNames = [...(knownValues || [])].filter((value) => value && typeof value === 'object' && value.type === 'PERSON')
    .map((value) => normalizeSpaces(value.value));
  if (knownPersonNames.length) {
    for (const hit of linkIdentityHits(clean, knownPersonNames)) {
      if (insideCredentialValue(hit.start, hit.end) ||
          reviewedLiterals.some((reviewed) => hit.start >= reviewed.start && hit.end <= reviewed.end)) continue;
      out.push({ type: 'URL', text: hit.text });
    }
  }

  let knownValueDetails = 0;
  for (const value of knownValues || []) {
    const typed = value && typeof value === 'object';
    const v = normalizeSpaces(typed ? value.value : value);
    if (v.length < 3) continue;
    // The gate recognizes the same inflected person form as the redactor, but
    // only for entries the dictionary typed as a person.
    const occurrences=findLiteralSpans(clean,v,'','RESIDUAL_ENTITY',0,
      { personGenitive: typed && ['PERSON','PERSON_ALIAS'].includes(value.type) });
    const credentialOrg=typed ? ['ORGANIZATION','PROJECT'].includes(value.type) : residualOrgKeys.has(key(v));
    const remaining = occurrences.filter((s)=>!isActualFieldHeader(s) && !reviewedLiterals.some(range => s.start >= range.start && s.end <= range.end) &&
        !insideCredentialValue(s.start, s.end) && !(credentialOrg &&
        (credentialOrganizationRole(clean,s.start,s.end,credentialRanges)!=='private' ||
         isTechnologyOrganizationSpan(clean,s.start,s.end))));
    if (remaining.length) {
      // Internal review preparation may need every actual dictionary-hit
      // coordinate. Default/final gates keep their unchanged hard verdict.
      if (options.includeKnownValueSpans === true &&
          remaining.length <= RESOURCE_LIMITS.MAX_STANDALONE_REVIEW_FINDINGS - knownValueDetails) {
        knownValueDetails += remaining.length;
        for (const span of remaining) out.push({ type: 'RESIDUAL_ENTITY', text: span.text,
          start: span.start, end: span.end, dictionary_type: typed ? value.type : null });
      } else out.push({ type: 'RESIDUAL_ENTITY', text: v });
    }
  }

  return out;
}

// Verification of a pixel redaction asks a narrow question: did the strings we
// blacked out disappear, and is no direct identifier left? Re-running the full
// candidate heuristics on the redacted OCR text would be circular - after the
// name is gone the next capitalised words shift into its position and the
// heuristic flags them, so a correct redaction could never be confirmed.
function verifyRedactedText(afterText, redactedValues = []) {
  const text = normalizeText(afterText);
  const findings = scanStructured(text).map((finding) => ({ type: finding.type, text: finding.text }));
  for (const value of redactedValues) {
    const v = normalizeSpaces(value);
    if (v.length < 3) continue;
    const re = new RegExp(`${NB}${escapeRegExp(v)}${NA}`, 'iu');
    if (re.test(text)) findings.push({ type: 'RESIDUAL_REDACTION', text: v });
  }
  return findings;
}

// Character spans used to map OCR text back to pixel rectangles.
function sensitiveSpans(text, profile = 'general', options = {}) {
  const { policy: personFieldPolicy } = personFieldContextForConsumer(options);
  const src = normalizeText(text);
  // OCR locators need original UTF-16 positions, not a canonical Markdown
  // rewrite. No new consumer may silently report empty/different spans when
  // entity decoding or Unicode normalization requires a source-coordinate map.
  if (personFieldPolicy === CONTENT_PERSON_FIELD_POLICY &&
      (typeof text !== 'string' || src !== text || canonicalizeRenderedText(src, personFieldPolicy) !== src))
    throw Object.assign(new Error('Die Fundstellen benötigen eine positionsgetreue Quelltextdarstellung.'), { code: 'SOURCE_EXTRACTION_INVALID' });
  const structured = scanStructured(src);
  const credentialValueSpans = sortedCredentialIntervals(structured);
  const credentialRanges = profile === 'personnel_profile' || profile === 'applicant'
    ? credentialContextSpans(src)
    : [];
  const sourceOrgSpans = collectOrganizations(src).flatMap((org) =>
    findLiteralSpans(src,org,'','ORGANIZATION',PRIORITY.ORGANIZATION)
  );
  const out = [];
  const seen = new Set();

  function add(type, start, end, value) {
    if (start < 0 || end <= start) return;
    if (type !== 'CREDENTIAL' && overlapsCredential(credentialValueSpans, start, end)) return;
    const k = `${start}:${end}:${type}`;
    if (seen.has(k)) return;
    seen.add(k);
    out.push({ type, start, end, text: value });
  }

  for (const f of structured) {
    if(f.type === 'URL' && isProtectedProfessionalDomain(src,f.start,f.end,credentialRanges)) continue;
    add(f.type, f.start, f.end, f.type === 'CREDENTIAL' ? '' : f.text);
  }

  for (const seed of collectPersonSeeds(src, profile, null, null, personFieldPolicy)) {
    for (const span of findLiteralSpans(src, seed.value, '', 'PERSON', PRIORITY.PERSON)) {
      // Keep OCR/image span classification aligned with the text engine: a
      // name-shaped substring inside a longer legal-form organisation is not
      // a second person finding. A separate occurrence outside that company
      // span remains detectable as a person.
      const coveringOrganizations = sourceOrgSpans.filter((org) =>
        span.start >= org.start && span.end <= org.end
      );
      if (coveringOrganizations.length > 0 &&
          !isExplicitPersonOccurrence(src, span, coveringOrganizations, personFieldPolicy)) continue;
      add('PERSON', span.start, span.end, span.text);
    }
  }

  for (const org of collectOrganizations(src)) {
    for (const span of findLiteralSpans(src, org, '', 'ORGANIZATION', PRIORITY.ORGANIZATION)) {
      if (inCredentialContext(src,span.start,span.end,credentialRanges)) continue;
      add('ORGANIZATION', span.start, span.end, span.text);
    }
  }

  if (profile === 'personnel_profile' || profile === 'applicant' || profile === 'customer') {
    URL_RE.lastIndex = 0;
    let m;
    while ((m = URL_RE.exec(src))) {
      if(isProtectedProfessionalDomain(src,m.index,m.index+m[0].length,credentialRanges)) continue;
      add('URL', m.index, m.index + m[0].length, m[0]);
    }
  }

  return out.sort((a, b) => a.start - b.start || b.end - a.end);
}

module.exports = {
  anonymize,
  scanResidual,
  verifyRedactedText,
  scanStructured,
  replaceStructured,
  collectNameSeeds,
  collectOrganizations,
  sensitiveSpans,
  PRIORITY
};
