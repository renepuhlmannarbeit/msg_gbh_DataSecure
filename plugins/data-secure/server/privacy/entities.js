'use strict';
const { scanTableCells, unescapeMarkdownPunctuation } = require('./markdown-table-cells');
const { CONTENT_PERSON_FIELD_POLICY, LEGACY_PERSON_FIELD_POLICY, isPersonFieldLabel,
  personFieldPattern } = require('../core/person-field-policy');

const { lineBoundsAt } = require('./spans');
const {
  NAME_TOKEN,
  CAPS_TOKEN,
  NAME_PARTICLE,
  PERSON_LABEL,
  ORG_SUFFIX,
  COMPANY_RE,
  normalizeSpaces,
  key,
  lines,
  titleCase,
  isStopToken,
  looksName,
  looksSurname,
  ROLE_WORDS
} = require('./base');

// Some brands and their registered legal forms are intentionally written in
// lower case (for example "msg systems ag"). The general COMPANY_RE stays
// capitalization-sensitive to avoid interpreting arbitrary prose as a company.
// Lower/mixed-case variants are accepted only as a whole labelled value, a
// party-list segment, or a complete standalone line. In particular, ordinary
// prose connectors such as "und" never establish company context themselves.
const COMPANY_WORD = "[\\p{L}\\p{M}\\p{N}&.'’+\\-/]+";
const SEGMENT_COMPANY_RE = new RegExp(
  `^[ \\t]*(?:die[ \\t]+)?(${COMPANY_WORD}(?:[ \\t]+${COMPANY_WORD}){0,7}[ \\t]+${ORG_SUFFIX})` +
    `(?=[ \\t]*(?:$|[.,;:]|\\(|[-–—]|vertreten\\b|nachfolgend\\b))`,
  'iu'
);
const PARTY_COMPANY_RE = new RegExp(
  `(?:^|[,;][ \\t]*(?:und|sowie|als[ \\t]+auch|and)[ \\t]+|\\b(?:und|sowie|als[ \\t]+auch|and)[ \\t]+)(?:die[ \\t]+)?` +
  `(${COMPANY_WORD}(?:[ \\t]+${COMPANY_WORD}){0,7}?[ \\t]+${ORG_SUFFIX})` +
    `(?=[ \\t]*(?:$|[.,;:]|\\(|[-–—]|\\b(?:und|sowie|als[ \\t]+auch|and)\\b|vertreten\\b|represented\\b|nachfolgend\\b))`,
  'giu'
);
const COMPANY_LABEL_RE =
  /^(?:Vertragspartei|Vertragspartner(?:in)?|Auftraggeber(?:in)?|Auftragnehmer(?:in)?|Kunde|Arbeitgeber|Unternehmen|Firma|Organisation|Company|Organization|Employer(?:\s+Name)?|Customer(?:\s+Organization)?|Contract\s+party|Client|Vendor|Supplier|Entreprise|Employeur|Société|Empresa|Empleador|Compañía|Bedrijf|Werkgever)\s*:\s*(.+)$/iu;
const COMPANY_TABLE_RE =
  /^\|?\s*(?:Vertragspartei|Vertragspartner(?:in)?|Auftraggeber(?:in)?|Auftragnehmer(?:in)?|Kunde|Arbeitgeber|Unternehmen|Firma|Organisation|Company|Organization|Employer(?:\s+Name)?|Customer(?:\s+Organization)?|Contract\s+party|Client|Vendor|Supplier|Entreprise|Employeur|Société|Empresa|Empleador|Compañía|Bedrijf|Werkgever)\s*:?\s*\|\s*([^|]+)\|?/iu;
const PARTY_CLAUSE_RE =
  /\b(?:Vertragsparteien?\s+(?:sind|:)|(?:Vertrag|Vereinbarung)\s+zwischen|Parties\s+(?:are|:)|(?:Service\s+)?Agreement\s+between)\s+(.+)$/iu;
// A role before "für/bei" is professional content, not the first words of a
// legal-form organisation. Without this boundary a complete standalone line
// such as "Testmanager für Fiktive Gesundheit GmbH" could be consumed as one
// organisation by the deliberately broad standalone-line matcher.
const PROFESSIONAL_ORG_PREFIX_RE = /^(?:(?:Senior\s+|Lead\s+)?(?:Product\s+Owner|Scrum\s+Master|Software\s+Engineer|Softwareentwickler(?:in)?|Entwickler(?:in)?|Entwicklung|Softwareentwicklung|Architektur|Konzeption|Beratung|Testmanager(?:in)?|Testmanagement|Tester(?:in)?(?:\s+im\s+Projekt)?|Training|Aufgaben|Projekt|Business\s+Analyst(?:in)?|QA\s+Engineer|IT-?Projektleiter(?:in)?|FHIR-(?:Entwickler(?:in)?|Entwicklung))|Worked|Employed|Working)\s+(?:für|bei|at|for|with)\s+/iu;
// The permissive standalone-line matcher is needed for legitimately lower-case
// brands, but it must not absorb a named sentence subject into the company.
// Keep this rule semantic and bounded: strip the prefix only when the subject
// itself has a person-name shape and an explicit employment connector follows.
// This prevents "Max Mustermann arbeitet bei Nordstern GmbH" from becoming one
// giant organisation and leaving a later occurrence of the person in clear.
const PERSON_EMPLOYMENT_ORG_PREFIX_RE =
  /^(.{2,100}?)\s+(?:arbeitet(?:e)?|wirkt(?:e)?|ist\s+tätig|war\s+tätig|works?|worked|is\s+employed|was\s+employed)\s+(?:bei|für|at|for|with)\s+(.+)$/iu;
const STRONG_SUFFIXLESS_ORG_LABEL_RE =
  /^(?:Vertragspartei|Vertragspartner(?:in)?|Auftraggeber(?:in)?|Auftragnehmer(?:in)?|Kunde|Unternehmen|Firma|Organisation|Company|Organization|Employer(?:\s+Name)?|Customer(?:\s+Organization)?|Contract\s+party|Client|Vendor|Supplier)\s*:/iu;
const LABELLED_PROPER_NAME_PREFIX_RE = new RegExp(
  `^((?:${NAME_TOKEN}|${CAPS_TOKEN})` +
    `(?:[ \\t]+(?:(?:${NAME_PARTICLE})[ \\t]+){0,3}(?:${NAME_TOKEN}|${CAPS_TOKEN})){0,3})`,
  'u'
);

function labelledOrganizationValue(value) {
  const clean = normalizeSpaces(value).replace(/[.,;:]\s*$/u, '');
  if (!clean || clean.length > 160 || clean.startsWith('[') || /[<>]/u.test(clean)) return null;
  return clean;
}

function stripOrganizationContextPrefix(value) {
  let candidate = String(value || '').replace(PROFESSIONAL_ORG_PREFIX_RE, '');
  const employment = candidate.match(PERSON_EMPLOYMENT_ORG_PREFIX_RE);
  if (employment && looksName(stripHonorifics(employment[1]))) candidate = employment[2];
  // A numbered prose sentence may contain a person followed by a legal-form
  // company. The permissive line matcher must not consume the whole sentence
  // as the company merely because every word precedes its legal suffix.
  const personAtCompany = candidate.match(
    /^.{0,100}?\bvon[ \t]+([\p{Lu}][\p{L}'’-]+[ \t]+[\p{Lu}][\p{L}'’-]+)[ \t]+(?:bei|für|at|for)[ \t]+(.+)$/iu
  );
  if (personAtCompany && looksName(personAtCompany[1]) && SEGMENT_COMPANY_RE.test(personAtCompany[2])) {
    candidate = personAtCompany[2];
  }
  return candidate;
}

const CLAUSE_ABBREVIATIONS = new Set([
  'dr', 'prof', 'nr', 'hd', 'str', 'bzw', 'ca', 'ggf', 'inkl', 'zzgl', 'u', 'a'
]);

// A party clause may contain abbreviations and address components before the
// next party ("Dr.", "z. Hd.", "Musterstr.", "Nr. 7"). Only a real sentence
// stop between two company matches ends the proven party context. The scan is
// line-local and bounded by the already matched clause.
function hasPartySentenceBoundary(gap, followedByPartyConnector = false) {
  const value = String(gap || '');
  for (let index = 0; index < value.length; index++) {
    if (value[index] !== '.') continue;
    const before = value.slice(0, index);
    const word = before.match(/([\p{L}]+)$/u)?.[1]?.toLocaleLowerCase('de-DE') || '';
    const previous = index > 0 ? value[index - 1] : '';
    if (/\d/u.test(previous)) {
      const after = value.slice(index + 1);
      if (/^\d/u.test(after) || (followedByPartyConnector && /^[ \t]*$/u.test(after))) continue;
    }
    if (word.length === 1 || CLAUSE_ABBREVIATIONS.has(word) || word.endsWith('str')) continue;
    return true;
  }
  return false;
}

function collectContextOrganizations(text) {
  const out = [];
  for (const line of entityDiscoveryView(text).lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const table = trimmed.match(COMPANY_TABLE_RE);
    const labelText = trimmed.replace(/^[-*+]\s+/u, '');
    const labelled = labelText.match(COMPANY_LABEL_RE);
    const clause = trimmed.match(PARTY_CLAUSE_RE);
    const candidates = [];
    if (table && STRONG_SUFFIXLESS_ORG_LABEL_RE.test(trimmed.replace(/^\|\s*/u, ''))) {
      const value = labelledOrganizationValue(table[1]);
      if (value) out.push(value);
    }
    if (table) candidates.push(table[1]);
    if (labelled && STRONG_SUFFIXLESS_ORG_LABEL_RE.test(labelText)) {
      const value = labelledOrganizationValue(labelled[1]);
      if (value) out.push(value);
    }
    if (labelled) candidates.push(labelled[1]);
    if (clause) {
      PARTY_COMPANY_RE.lastIndex = 0;
      let party;
      let previousEnd = 0;
      while ((party = PARTY_COMPANY_RE.exec(clause[1]))) {
        if (hasPartySentenceBoundary(clause[1].slice(previousEnd, party.index), party.index > 0)) break;
        out.push(normalizeSpaces(party[1]));
        previousEnd = party.index + party[0].length;
      }
    }
    if (!table && !labelled && !clause &&
        !/^(?:Zertifikat|Bescheinigung|Certificate|Credential)\s+(?:für|for)\s+/iu.test(trimmed)) candidates.push(trimmed);
    for (const candidate of candidates) {
      const organizationCandidate = (!table && !labelled && !clause)
        ? stripOrganizationContextPrefix(candidate)
          // A compact credential followed by "bei" names a separate party,
          // not one very long legal-form company including the title.
          .replace(/^[^,;\n]{0,100}\b(?:Expert|Professional|Tester|Practitioner|Zertifikat)\s+bei\s+/iu, '')
        : candidate;
      const match = organizationCandidate.match(SEGMENT_COMPANY_RE);
      if (match) out.push(normalizeSpaces(match[1]));
    }
  }
  for (const value of markdownTableColumnValues(text, /^(?:Vertragspartei|Vertragspartner(?:in)?|Auftraggeber(?:in)?|Auftragnehmer(?:in)?|Kunde|Unternehmen|Firma|Organisation|Company|Organization|Employer(?:\s+Name)?|Customer(?:\s+Organization)?|Contract\s+party|Client|Vendor|Supplier):?$/iu)) {
    const labelled = labelledOrganizationValue(value); if (labelled) out.push(labelled);
  }
  for (const value of markdownTableColumnValues(text, /^(?:Vertragspartei|Vertragspartner(?:in)?|Auftraggeber(?:in)?|Auftragnehmer(?:in)?|Kunde|Arbeitgeber|Unternehmen|Firma|Organisation|Company|Organization|Employer(?:\s+Name)?|Customer(?:\s+Organization)?|Contract\s+party|Client|Vendor|Supplier|Entreprise|Employeur|Société|Empresa|Empleador|Compañía|Bedrijf|Werkgever):?$/iu)) {
    const match = value.match(SEGMENT_COMPANY_RE);
    if (match) out.push(normalizeSpaces(match[1]));
  }
  return out;
}

// Titles may chain ("Prof. Dr.") and carry lower-case degree qualifiers
// ("Dr. med.", "Dr. rer. nat.", "Dr. h. c."). Review rc91 (F2): the qualifier
// broke the honorific anchor, so "Dr. med. Anna Beispiel" stayed in clear and
// the residual gate, sharing the anchor, agreed.
// The title and qualifier vocabularies are disjoint and the chain is a flat
// repetition, so the pattern stays linear (no nested optional groups that
// could backtrack exponentially on long title-like runs).
// English salutations are gendered as well; without them "Mrs. Erika Beispiel"
// carried neither a name anchor nor a salutation removal (counter-review rc93).
// The period of an abbreviation. Markdown from Office and PDF sources writes
// every literal period as "\.", so "Dr\. Anna Meier" has to anchor the name
// exactly as "Dr. Anna Meier" does; without the optional backslash the name
// behind a title stayed in documents converted from Word (RC178 review R-033).
const DOT = '\\\\?\\.';
const GENDERED_SALUTATION = `(?:Herrn?|Frau|(?<![\\p{L}])M(?:rs|r|s|x)(?:${DOT})?)`;
// "Dr.-Ing." is one title token; "Dr." followed by "-Ing." broke the anchor and
// left the whole name in clear (counter-review rc93).
const ACADEMIC_TITLE = `(?:Dr(?:${DOT})?(?:-Ing(?:${DOT})?)?|Prof(?:${DOT})?|PD|Priv${DOT}-Doz(?:${DOT})?|Dipl(?:${DOT})?-?(?:Ing|Inf|Kfm|Psych|Päd)(?:${DOT})?|Mag(?:${DOT})?)`;
const HONORIFIC_TITLE = `(?:${GENDERED_SALUTATION}|${ACADEMIC_TITLE})`;
const HONORIFIC_QUALIFIER = `(?:med|dent|vet|jur|phil|theol|oec|habil|h${DOT}\\s?c|rer${DOT}\\s?(?:nat|pol|soc|medic))(?:${DOT})?`;
const HONORIFIC = `(?:${HONORIFIC_TITLE}(?:\\s+(?:${HONORIFIC_TITLE}|${HONORIFIC_QUALIFIER})){0,5})`;
const ACADEMIC_HONORIFIC = `(?:${ACADEMIC_TITLE}(?:\\s+(?:${ACADEMIC_TITLE}|${HONORIFIC_QUALIFIER})){0,5})`;

function markdownTableCells(line, allowSingleColumn = false) {
  const source = String(line || '').trim();
  if (!source.includes('|')) return null;
  const cells = [];
  const geometry = scanTableCells(source, (start, end) => {
    cells.push(unescapeMarkdownPunctuation(source.slice(start, end)).trim());
  });
  if (!geometry.separators) return null;
  // Preserve the explicit sole empty-cell contract of the opt-in reader.
  if (!cells.length && geometry.leadingPipe && geometry.trailingPipe) cells.push('');
  // Full-table validators alone opt into a single column.
  return cells.length >= (allowSingleColumn ? 1 : 2) ? cells : null;
}

// CR is a prose line boundary, but may also be literal data inside an existing
// LF-delimited GFM cell. Establish that original table ownership before making
// a discovery-only line view. The field/table reader keeps its unchanged grammar.
// No document normalization, global text cache or new pure-CR table authority.
function entityDiscoveryView(text) {
  const source = String(text || ''), physical = lines(source);
  if (!/\r(?!\n)/u.test(source)) return { lines: physical, boundsAt: index => lineBoundsAt(source, index) };
  const starts = [0];
  for (const separator of source.matchAll(/\r?\n/gu)) starts.push(separator.index + separator[0].length);
  const parsed = physical.map(line => markdownTableCells(line, true));
  const delimiters = parsed.map(cells => Boolean(cells && cells.every(cell => /^:?-{3,}:?$/u.test(cell))));
  const headerStarts = parsed.map((_cells, index) => index);
  for (let index = 1; index < parsed.length; index++) {
    if (parsed[index] && parsed[index - 1] && !delimiters[index - 1] &&
        parsed[index].length === parsed[index - 1].length) headerStarts[index] = headerStarts[index - 1];
  }
  const protectedRows = new Set(), blocks = [];
  for (let index = 1; index + 1 < physical.length; index++) {
    if (!delimiters[index] || !parsed[index - 1] || delimiters[index - 1] ||
        parsed[index - 1].length !== parsed[index].length) continue;
    let end = index + 1;
    while (end < physical.length && parsed[end]?.length === parsed[index].length) end++;
    if (end === index + 1) continue;
    const first = headerStarts[index - 1];
    for (let row = first; row < end; row++) protectedRows.add(row);
    blocks.push({ from: starts[first], to: starts[end - 1] + physical[end - 1].length });
    index = end - 1;
  }
  const discovery = [];
  for (let index = 0; index < physical.length; index++) {
    if (protectedRows.has(index)) discovery.push(physical[index]);
    else for (const line of physical[index].split('\r')) discovery.push(line);
  }
  return { lines: discovery, boundsAt(index) {
    let from = 0, to = blocks.length;
    while (from < to) {
      const middle = Math.floor((from + to) / 2);
      if (blocks[middle].to <= index) from = middle + 1; else to = middle;
    }
    const block = blocks[from];
    if (block && block.from <= index && index < block.to) {
      // A CR inside this same original cell cannot introduce a new context.
      const start = source.lastIndexOf('\n', Math.max(0, index - 1)) + 1;
      const end = source.indexOf('\n', index);
      return { from: start, to: end < 0 ? source.length : end };
    }
    return lineBoundsAt(source, index);
  } };
}

function markdownTableColumnValues(text, label) {
  const all = lines(text);
  const values = [];
  for (let index = 0; index + 2 < all.length; index++) {
    const headers = markdownTableCells(all[index], true);
    const separator = markdownTableCells(all[index + 1], true);
    if (!headers || !separator || headers.length !== separator.length ||
      !separator.every((cell) => /^:?-{3,}:?$/u.test(cell))) continue;
    const matchedColumns = headers
      .map((header, column) => ({ header: header.replace(/\s+\(\d+\)$/u, ''), column }))
      .filter((item) => label.test(item.header));
    if (!matchedColumns.length) continue;
    index += 2;
    while (index < all.length) {
      const row = markdownTableCells(all[index], true);
      if (!row || row.length !== headers.length) {
        index--;
        break;
      }
      for (const { column } of matchedColumns) values.push(row[column]);
      index++;
    }
  }
  return values;
}

// Markdown structure and label lines are where the old "every title-case
// bigram is a person" rule did its damage: it turned "User Stories" into
// [PERSON_004] and the heading "Zweites Projekt" into [PERSON_005].
function isStructuralLine(line) {
  const s = String(line).trim();
  if (!s) return true;
  if (s.startsWith('#')) return true;
  if (s.startsWith('>')) return true;
  if (s.includes('|')) return true;
  if (/^[-*+]\s/.test(s)) return true;
  if (/^\d+[.)]\s/.test(s)) return true;
  if (/^(?:```|~~~)/.test(s)) return true;
  return false;
}

function isLabelLine(line) {
  return /^[^:\n]{1,40}:/.test(String(line).trim());
}

const HEADER_SECTION_RE =
  /^(?:Qualifikationen|Projekterfahrung|Berufserfahrung|Skillset|Zertifizierungen|Sprachkenntnisse|Branchenkenntnisse|Technologien|Methoden|Kenntnisse|Ausbildung|Werdegang)\s*:?$/iu;

function endsProfileHeader(line) {
  const s = String(line).trim();
  return (
    /^#{1,6}\s+/.test(s) ||
    /^[-*+]\s/.test(s) ||
    /^\d+[.)]\s/.test(s) ||
    HEADER_SECTION_RE.test(s)
  );
}

// Abstract German nouns are common in capability lists but extremely unlikely
// as every component of an unlabelled person line. This shape check scales to
// unseen vocabulary without turning the role-word set into a noun dictionary.
const ABSTRACT_NOUN_ENDING_RE =
  /(?:ung(?:en)?|tion(?:en)?|sion(?:en)?|tät(?:en)?|keit(?:en)?|heit(?:en)?|schaft(?:en)?|nis(?:se)?|ment(?:e)?|lauf|läufe|lyse|wesen)$/iu;

function hasAbstractNounShape(value) {
  return normalizeSpaces(value.replace(',', ' '))
    .split(/\s+/)
    .filter((token) => !/^(?:von|van|de|del|des|der|die|das|dem|den|ein(?:e|er|es|em|en)?|zu|zur|zum)$/iu.test(token))
    .every((token) => ABSTRACT_NOUN_ENDING_RE.test(token));
}

function isDescriptiveDocumentTitle(value) {
  // A declined adjective followed by a document noun is presentation text,
  // not a first/last name. This is a shape check rather than a title allowlist.
  return /^[\p{Lu}][\p{Ll}]{2,}isch(?:e|er|es|en|em)[ \t]+[\p{Lu}][\p{L}]{2,}(?:ment|profil)$/u.test(value);
}

// Match a complete role description, not a word inside a possible name.
// Keep the optional employment code conditional on an actual role field:
// elsewhere those capitals might be someone's initials. These predicates are
// used only by weak presentation recognizers, never by explicit person fields.
const CONTACT_GROUP_HEADING_RE = new RegExp(
  '^(?:(?:(?:feste|benannte|zuständige|verantwortliche|fachliche|technische|zentrale|direkte|interne|externe|ihre)[ \\t]+)?' +
  '(?:Ansprechpersonen|Ansprechpartner(?:innen)?|Kontaktpersonen)|' +
  '(?:(?:primary|secondary|designated|key|technical|your)[ \\t]+)?(?:contacts|contact people|contact persons)|' +
  'contacts? (?:principaux|techniques)|interlocuteurs? (?:dédiés|techniques))$', 'iu');
const ROLE_TITLE_RE = new RegExp(
  '^(?:(?:senior|junior|lead)[ \\t]+)?' +
  '(?:(?:back[- ]?end|front[- ]?end|full[- ]?stack|software|web|devops|qa|test|cloud|system|IT|FHIR)[ \\t-]+)?' +
  '(?:entwickler(?:in)?|architekt(?:in)?|testanalyst(?:in)?|testmanager(?:in)?|engineer|developer|architect|tester|test analyst)$', 'iu');
const ROLE_FIELD = '(?:Rolle(?:[ \\t]+im[ \\t]+Projekt)?|Funktion|Berufsbezeichnung|Job[ \\t]+title|Role|Rôle|Rol|Fonction)';
const ROLE_FIELD_LABEL_RE = new RegExp(`^${ROLE_FIELD}:?$`, 'iu');
const WRAPPED_ROLE_FIELD_RE = new RegExp(
  `^(?:\\p{L}[^:\\n]{0,39}:[^\\n]{0,220}[ \\t]+)?${ROLE_FIELD}:?$`, 'iu');

function isContactGroupHeading(value) {
  return CONTACT_GROUP_HEADING_RE.test(normalizeSpaces(value));
}

function isRoleFieldLabel(value) {
  return ROLE_FIELD_LABEL_RE.test(normalizeSpaces(value));
}

function isStandaloneRoleDescription(value, declaredRole = false) {
  const label = normalizeSpaces(unescapeMarkdownPunctuation(value)).replace(/[‐‑]/gu, '-');
  if (isContactGroupHeading(label) || ROLE_TITLE_RE.test(label)) return true;
  if (!declaredRole) return false;
  const codedTitle = /^(.+?)[ \t]+[A-Z][A-Z0-9]{1,4}$/u.exec(label);
  return Boolean(codedTitle && ROLE_TITLE_RE.test(codedTitle[1]));
}

function presentationFieldLabel(line) {
  return normalizeSpaces(line).replace(/^(?:> *)+/u, '')
    .replace(/^(?:#{1,6}|[-*+]|\d{1,9}[.)]) /u, '')
    .replace(/:$/u, '').replace(/^(\*\*|__)(.*?)\1$/u, '$2');
}

function isStandaloneEmptyPersonField(line) {
  return isPersonFieldLabel(presentationFieldLabel(line), CONTENT_PERSON_FIELD_POLICY);
}

function isStandaloneRoleLine(value, lines, index) {
  const adjacent = presentationFieldLabel(lines[index - 1]);
  if (!isStandaloneRoleDescription(value, WRAPPED_ROLE_FIELD_RE.test(adjacent))) return false;
  // Renderer paragraph spacing and empty quote continuations can separate
  // a person label from its value. The first substantive line stops the
  // search, including an intervening heading or thematic break.
  let previous = adjacent;
  for (let cursor = index - 2; cursor >= 0 && !previous; cursor--)
    previous = presentationFieldLabel(lines[cursor]);
  return !isPersonFieldLabel(previous, CONTENT_PERSON_FIELD_POLICY);
}

function stripHonorifics(value) {
  const toks = normalizeSpaces(value).split(/\s+/);
  while (toks.length && isStopToken(toks[0])) toks.shift();
  return toks.join(' ');
}

function pushPerson(out, value, confidence) {
  const cleaned = stripHonorifics(value);
  if (!cleaned) return;
  if (!looksName(cleaned) && !looksSurname(cleaned)) return;
  out.push({ value: cleaned, confidence });
}

function pushFullPerson(out, value, confidence) {
  const cleaned = stripHonorifics(value);
  if (!cleaned || !looksName(cleaned)) return;
  out.push({ value: cleaned, confidence });
}

function pushExplicitPerson(out, value, confidence) {
  const raw = String(value || '').trim();
  let visible = raw.replace(/<\/?[A-Za-z][^>\n]{0,1000}>/gu, '').trim();
  const link = visible.match(/^!?\[([^\n]{1,500}?)\]\([^\n)]{1,2000}\)$/u);
  if (link) visible = link[1];
  const referenceLink = visible.match(/^!?\[([^\n]{1,500}?)\]\[[^\n]{0,500}\]$/u);
  if (referenceLink) visible = referenceLink[1];
  visible = visible.replace(/^(?:\*\*|__|~~|`{1,3})(.*?)(?:\*\*|__|~~|`{1,3})$/u, '$1');
  // Explicit fields frequently append the professional role on the same line.
  // Keep that role verbatim and restrict the person span to the value before a
  // clear delimiter. A comma is a delimiter only when every following token is
  // known professional vocabulary, so "Mustermann, Dr. Max" remains a name.
  const roleSuffix = (value) => {
    const parts = normalizeSpaces(value).replace(/[.,;:]$/u, '').split(/\s+/u).filter(Boolean);
    return parts.length > 0 && parts.every((part) => ROLE_WORDS.has(part.toLocaleUpperCase('de-DE')));
  };
  let rawMatch = null;
  const visibleBoundary = visible.match(/^(.*?)[ \t]+(?:\||[–—])[ \t]+(.+)$/u);
  if (visibleBoundary && roleSuffix(visibleBoundary[2])) {
    visible = visibleBoundary[1].trim();
    const rawBoundary = raw.match(/^(.*?)[ \t]+(?:\||[–—])[ \t]+(.+)$/u);
    rawMatch = rawBoundary ? rawBoundary[1].trim() : visible;
  } else {
    const commaBoundary = visible.match(/^(.*),[ \t]*([^,]+)$/u);
    if (commaBoundary && roleSuffix(commaBoundary[2])) {
      visible = commaBoundary[1].trim();
      const rawBoundary = raw.match(/^(.*),[ \t]*([^,]+)$/u);
      rawMatch = rawBoundary ? rawBoundary[1].trim() : visible;
    }
  }
  const cleaned = stripHonorifics(visible);
  if (!cleaned || cleaned.length > 80) return;
  const token = new RegExp(`^(?:${NAME_TOKEN}|${CAPS_TOKEN})$`, 'u');
  const labelledToken = /^[\p{L}\p{M}][\p{L}\p{M}'’\-]{1,30}$/u;
  const cjkToken = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]$/u;
  const compactCjkName = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]{2,16}$/u;
  const initialToken = /^[\p{L}\p{M}]\.$/u;
  const particle = /^(?:von|van|de|del|der|den|zu|zur|zum)$/iu;
  const validPart = (item) => token.test(item) || labelledToken.test(item) || cjkToken.test(item) || initialToken.test(item) || particle.test(item);
  let canonical = cleaned;
  const comma = cleaned.match(/^([^,]{1,48}),[ \t]*([^,]{1,48})$/u);
  if (comma) canonical = `${normalizeSpaces(comma[2])} ${normalizeSpaces(comma[1])}`;
  canonical = stripHonorifics(canonical);
  const tokens = canonical.split(/\s+/u);
  const suffixToken = /^(?:Jr|Sr|II|III|IV)\.?$/iu;
  const validIdentityPart = (item) => validPart(item) || suffixToken.test(item);
  if (tokens.length < 1 || tokens.length > 10 || !tokens.every(validIdentityPart)) return;
  const identityTokens = tokens.filter((item) => !particle.test(item) && !initialToken.test(item) && !suffixToken.test(item));
  const compactCjk = tokens.length === 1 && compactCjkName.test(tokens[0]);
  if ((!compactCjk && identityTokens.length < 1) || !identityTokens.some((item) => token.test(item) || labelledToken.test(item) || cjkToken.test(item))) return;
  const seed = { value: canonical, confidence };
  // Keep an exact source spelling when inline markup splits a visible name.
  // The clean value assigns the stable pseudonym; the raw spelling lets the
  // replacement consume the markup-obfuscated identifier in one span. Links
  // are handled separately so their non-PII target/reference can survive.
  if (rawMatch) {
    seed.matchValue = rawMatch;
  } else if ((raw !== canonical || cleaned !== canonical) && !/^!?\[[^\n]+\](?:\([^\n)]*\)|\[[^\n]*\])$/u.test(raw)) {
    seed.matchValue = raw;
  }
  out.push(seed);
}

function pushLabelledPersonValue(out, value, confidence) {
  const raw = String(value || '').trim();
  // A person label may be followed by sentence prose on the same line. The
  // complete explicit-field parser intentionally accepts lower-case names, so
  // first carve out a case-bound proper-name prefix when the next token is a
  // lower-case non-particle. This also covers the no-final-punctuation form.
  const prefix = raw.match(LABELLED_PROPER_NAME_PREFIX_RE);
  if (prefix) {
    const remainder = raw.slice(prefix[1].length);
    const proseOrContactAfterDelimiter = /^[ \t]*[,;][ \t]+(?:[\p{Ll}\p{N}+]|(?:mailto:|tel:))/u.test(remainder);
    const structuralBoundary = /^[ \t]*(?:\||<br[ \t]*\/?[ \t]*>)/iu.test(remainder);
    if (/^[ \t]+[\p{Ll}]/u.test(remainder) || proseOrContactAfterDelimiter || structuralBoundary ||
        /^[.,;:!?)]*$/u.test(remainder)) {
      pushExplicitPerson(out, prefix[1], confidence);
      return;
    }
  }
  pushExplicitPerson(out, raw, confidence);
}

// Markdown containers can nest in either order (quote -> list, list -> quote,
// repeated quotes, ordered/task lists). Inspect their content without changing
// source spelling or span offsets: the returned literal is later located in
// the original text. Consuming one marker at a time also avoids a recursive or
// backtracking-heavy nested-container expression.
function nestedMarkdownValue(line) {
  const source = String(line);
  const marker = /[ \t]*(?:>[ \t]*|(?:[-*+]|\d{1,9}[.)])[ \t]+(?:\[[ xX]\][ \t]+)?)/uy;
  let depth = 0;
  let end = 0;
  while (marker.exec(source)) {
    depth++;
    end = marker.lastIndex;
  }
  return depth >= 2 ? source.slice(end).trim() : '';
}

// This new structural evidence belongs to the independent release gate first:
// an unknown technical phrase can also be name-shaped. Stop for review instead
// of silently rewriting such content as a newly inferred person identity.
function collectNestedMarkdownPersonCandidates(text, profile) {
  const out = [];
  if (profile !== 'personnel_profile' && profile !== 'applicant') return out;
  for (const line of entityDiscoveryView(text).lines) {
    const value = nestedMarkdownValue(line);
    if (value && !hasAbstractNounShape(value)) pushFullPerson(out, value, 'markdown_structure');
  }
  return out;
}

// High-confidence anchors: the document itself says "this is a person".
function collectPersonAnchors(text, profile = 'general', personFieldPolicy = LEGACY_PERSON_FIELD_POLICY) {
  const personLabel = personFieldPattern(personFieldPolicy);
  const src = String(text || '');
  const out = [];
  let m;

  // "Herr Müller", "Frau Dr. Sanchez-Weiß", "Prof. Özdemir"
  // Nobility and origin particles ("von der Heide", "de la Croix", "van den
  // Berg") belong to the anchored name; without them "Dr. med. Anna von der
  // Heide" left the surname in clear behind the pseudonym (review rc91).
  // Tokens are joined by spaces or tabs only: a name never continues on the
  // next line ("Anna Beispiel\nRolle" used to be captured as a three-token name
  // and then rejected as a whole).
  const particle = `(?:(?:von[ \\t]+und[ \\t]+zu|${NAME_PARTICLE})[ \\t]+){0,3}`;
  const honor = new RegExp(
    `${HONORIFIC}[ \\t]+((?:${NAME_TOKEN}|${CAPS_TOKEN})(?:[ \\t]+${particle}(?:${NAME_TOKEN}|${CAPS_TOKEN})){0,3})`,
    'gu'
  );
  while ((m = honor.exec(src))) pushPerson(out, m[1], 'honorific');

  // "Name: Erika Beispiel", also inside markdown tables.
  const linkLabel = new RegExp(`^[ \\t]*(?:>[ \\t]*)?(?:[-*+][ \\t]+)?${personLabel}[ \\t]*:[ \\t]*!?\\[([^\\n]{1,500}?)\\]\\([^\\n)]{1,2000}\\)`, 'gimu');
  while ((m = linkLabel.exec(src))) pushExplicitPerson(out, m[1], 'label');

  const referenceLinkLabel = new RegExp(`^[ \\t]*(?:>[ \\t]*)?(?:[-*+][ \\t]+)?${personLabel}[ \\t]*:[ \\t]*!?\\[([^\\n]{1,500}?)\\]\\[[^\\n]{0,500}\\]`, 'gimu');
  while ((m = referenceLinkLabel.exec(src))) pushExplicitPerson(out, m[1], 'label');

  const partialLinkLabel = new RegExp(
    `^[ \\t]*(?:>[ \\t]*)?(?:[-*+][ \\t]+)?${personLabel}[ \\t]*:[ \\t]*` +
      `!?\\[(${NAME_TOKEN}|${CAPS_TOKEN})\\](?:\\([^\\n)]{0,2000}\\)|\\[[^\\n]{0,500}\\])` +
      `[ \\t]+(${NAME_TOKEN}|${CAPS_TOKEN})[ \\t]*$`,
    'gimu'
  );
  while ((m = partialLinkLabel.exec(src))) {
    const raw = m[0].slice(m[0].indexOf(':') + 1).trim();
    const seed = { value: `${m[1]} ${m[2]}`, confidence: 'label', matchValue: raw };
    out.push(seed);
  }

  // Link labels and quoted titles remain in the Markdown sent to Claude even
  // when they are not rendered as normal body text.
  const profileDocument = profile === 'personnel_profile' || profile === 'applicant';
  if (profileDocument) {
    const markdownLink = /!?\[([^\]\n]{1,120})\](?:\(([^\n)]{0,2000})\)|\[([^\]\n]{0,500})\])/gu;
    while ((m = markdownLink.exec(src))) {
      // Only profile documents make a generic person-shaped label relevant.
      // Explicit person-labelled links above remain strong evidence in every
      // profile, while professional labels are filtered by the term catalog.
      pushFullPerson(out, m[1], 'markdown_link_label');
      const target = m[2] || '';
      const title = target.match(/(?:^|\s)(["'])([^\n]{1,120}?)\1\s*$/u);
      if (title) pushFullPerson(out, title[2], 'markdown_metadata');
    }
  }

  const label = new RegExp(`^[ \\t]*(?:>[ \\t]*)?(?:[-*+][ \\t]+)?${personLabel}[ \\t]*:[ \\t]*(.+)$`, 'gimu');
  while ((m = label.exec(src))) pushLabelledPersonValue(out, m[1], 'label');

  // Additional visible Markdown structures. These are deliberately limited
  // to person-shaped values and profile documents so ordinary prose lists do
  // not become a broad name dictionary.
  if (profileDocument) {
    const structuredValue = /^(?:[ \t]*(?:\d+[.)][ \t]+|[-*+][ \t]+\[[ xX]\][ \t]+|\[\^[^\]\n]{1,100}\]:[ \t]+))(.{1,120})$/gmu;
    while ((m = structuredValue.exec(src))) pushFullPerson(out, m[1], 'markdown_structure');
  }

  // Reference definitions are not rendered as body text, but they remain in
  // the Markdown handed to Claude. A quoted title can therefore carry PII.
  if (profileDocument) {
    const referenceTitle = /^[ \t]*\[[^\]\n]{1,100}\]:[ \t]*\S+(?:[ \t]+|[ \t]*\()(["'])([^\n]{1,120}?)\1\)?[ \t]*$/gmu;
    while ((m = referenceTitle.exec(src))) pushFullPerson(out, m[2], 'markdown_metadata');
  }

  // Keep the label case-insensitive, but never apply that flag to NAME_TOKEN:
  // otherwise its required Unicode upper-case initial also accepts lower-case
  // prose and "Autor: Schmidt schrieb dies" learns "Schmidt schrieb" as a
  // separate person. Scan the label once, then parse a bounded, line-local
  // proper-name prefix without `i`. Complete line/table fields above retain
  // their intentionally tolerant handling of explicitly labelled lower-case
  // names such as "Name: anna beispiel".
  const inlineLabel = new RegExp(
    `(?<![\\p{L}\\p{N}_])${personLabel}(?![\\p{L}\\p{N}_])[ \\t]*:[ \\t]*`,
    'giu'
  );
  while ((m = inlineLabel.exec(src))) {
    const lineEnd = src.indexOf('\n', inlineLabel.lastIndex);
    const value = src.slice(inlineLabel.lastIndex, lineEnd < 0 ? src.length : lineEnd);
    pushLabelledPersonValue(out, value, 'label');
  }

  const table = new RegExp(`^\\|[ \\t]*${personLabel}[ \\t]*:?[ \\t]*\\|[ \\t]*([^|\\n]+)\\|`, 'gimu');
  while ((m = table.exec(src))) {
    // A parser-generated CSV header starts exactly like a two-column
    // key/value table ("| Name | E-Mail |"), but its next line is the
    // Markdown separator.  Never treat a column title as a person's name.
    const lineEnd = src.indexOf('\n', m.index);
    const nextStart = lineEnd < 0 ? src.length : lineEnd + 1;
    const nextEnd = src.indexOf('\n', nextStart);
    const nextLine = src.slice(nextStart, nextEnd < 0 ? src.length : nextEnd);
    if (/^\|\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|\s*$/u.test(nextLine)) continue;
    pushExplicitPerson(out, m[1], 'label');
  }

  const tableLabel = new RegExp(`^${personLabel}:?$`, 'iu');
  for (const value of markdownTableColumnValues(src, tableLabel)) pushExplicitPerson(out, value, 'label');

  // Test manifests and import sheets often group several direct identifiers
  // in one semicolon-separated cell instead of giving the person a dedicated
  // column. The header is explicit sensitivity evidence; only name-shaped
  // individual values become person anchors.
  const sensitiveColumn = /^(?:Muss ersetzt werden|Personenbezogene Daten|Personennamen|Sensitive data|PII):?$/iu;
  for (const value of markdownTableColumnValues(src, sensitiveColumn)) {
    for (const part of value.split(';')) pushPerson(out, part.trim(), 'label');
  }

  // Credential prose often names the holder on the same line as the issuer.
  // The issuer remains professional content, but the holder is still PII.
  const credentialHolder = new RegExp(
    `(?:Zertifikat|Bescheinigung|certificate|credential)\\s+(?:für|for)\\s+` +
      `((?:${NAME_TOKEN}|${CAPS_TOKEN})(?:\\s+(?:${NAME_TOKEN}|${CAPS_TOKEN})){1,2}?)` +
      `(?=[ \\t]*(?:[,;.(]|$)|\\s+(?:ausgestellt|zertifiziert|verliehen|erteilt|issued|awarded|certified)\\b)`,
    'gimu'
  );
  while ((m = credentialHolder.exec(src))) pushPerson(out, m[1], 'credential_holder');

  // CSV is deliberately rendered as inert Markdown. A spreadsheet-style
  // Contact-URI formulas can nevertheless carry a separately visible contact name;
  // the address and display name must both remain eligible for redaction.
  const contactFormulaHolder = new RegExp(
    `(?:mailto|tel|sms|callto|sip|xmpp):[^"')\\s]+[^\\n]{0,200}?["']` +
      `((?:${NAME_TOKEN}|${CAPS_TOKEN})(?:\\s+(?:${NAME_TOKEN}|${CAPS_TOKEN})){1,2})["']`,
    'giu'
  );
  while ((m = contactFormulaHolder.exec(src))) pushPerson(out, m[1], 'label');

  // A standalone all-caps line in a profile header is the person's name.
  const capsLine = new RegExp(`^${CAPS_TOKEN}(?:\\s+${CAPS_TOKEN}){1,3}$`, 'u');
  const discoveryLines = entityDiscoveryView(src).lines;
  for (const [index, line] of discoveryLines.entries()) {
    const s = line.trim();
    if (!s || s.startsWith('#') || !capsLine.test(s) || !looksName(titleCase(s))) continue;
    if (personFieldPolicy === CONTENT_PERSON_FIELD_POLICY &&
        isStandaloneRoleLine(s, discoveryLines, index)) continue;
    pushPerson(out, s, 'caps_line');
  }

  return out;
}

const CONTACT_CONTEXT_RE =
  /(?:\b\d{5}[ \t]+[A-ZÄÖÜ]|(?:straße|strasse|str\.|weg|allee|gasse|platz|ring|damm|ufer|chaussee|stieg)[ \t]+\d|(?:telefon|tel\.?|mobil|handy|fax|e-?mail)[ \t]*:)/iu;

// Medium confidence: a bare title-case name in the structural profile header,
// or in a compact contact/address block. Once a section starts, profile body
// prose no longer inherits implicit person context merely because it occurs in
// the first 40 lines.
//
// The anchor parameter defaults to false, not to the pre-R3 behaviour: with
// true, a caller that forgets it lets noun morphology suppress the document's
// only name clue, and a missed name is the heavier error. collectPersonSeeds
// always supplies the real state.
function collectHeaderNameCandidates(text, profile, maxLines = 40, hasStrongPersonAnchor = false,
  personFieldPolicy = LEGACY_PERSON_FIELD_POLICY) {
  const out = [];
  const bigram = new RegExp(
    `^(?:${NAME_TOKEN}|${CAPS_TOKEN})(?:\\s+(?:${NAME_TOKEN}|${CAPS_TOKEN})){1,3}$`,
    'u'
  );
  const commaName = new RegExp(
    `^(?:${NAME_TOKEN}|${CAPS_TOKEN}),\\s*(?:${NAME_TOKEN}|${CAPS_TOKEN})(?:\\s+(?:${NAME_TOKEN}|${CAPS_TOKEN}))?$`,
    'u'
  );
  const particleName = new RegExp(
    `^(?:${NAME_TOKEN}|${CAPS_TOKEN})(?:\\s+(?:von|van|de|del|der|den|zu|zur|zum)){1,3}` +
      `\\s+(?:${NAME_TOKEN}|${CAPS_TOKEN})$`,
    'u'
  );
  const allLines = entityDiscoveryView(text).lines;
  let seen = 0;
  let inHeader = true;
  let inSecondaryIdentityArea = false;
  for (let index = 0; index < allLines.length; index++) {
    const line = allLines[index];
    const s = line.trim();
    if (!s) continue;
    if (++seen > maxLines) break;
    // Parser-generated story headings mark text which Word renders outside
    // the main body. They are not profile sections such as "Skillset" and
    // must not disable the narrowly scoped tab-field check below.
    if (/^#{1,6}\s+(?:Kopfzeile|Fußzeile|Kommentare|Fußnoten|Endnoten)$/iu.test(s)) {
      inSecondaryIdentityArea = true;
      continue;
    }
    if (/^#{1,6}\s+/u.test(s)) inSecondaryIdentityArea = false;
    if (endsProfileHeader(s)) inHeader = false;
    if (isStructuralLine(s) || isLabelLine(s)) continue;
    let hasContext = inHeader;
    if (!hasContext) {
      // In profile bodies a wide window can turn a section phrase immediately
      // before a labelled contact into a second person. Direct neighbours are
      // enough for an unlabelled address block; other profiles keep the wider
      // customer/contract window used before rc3.
      const radius = profile === 'applicant' || profile === 'personnel_profile' ? 1 : 3;
      const from = Math.max(0, index - radius);
      const nearby = allLines
        .slice(from, Math.min(allLines.length, index + radius + 1))
        .filter((_value, relative) => from + relative !== index)
        .join('\n');
      hasContext = CONTACT_CONTEXT_RE.test(nearby);
    }
    if (!hasContext) continue;
    if (
      inHeader && (profile === 'personnel_profile' || profile === 'applicant') &&
      /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]{2,16}$/u.test(s)
    ) {
      pushPerson(out, s, 'cjk_header');
      continue;
    }
    if (commaName.test(s)) {
      if (!looksName(titleCase(s.replace(',', ' ')))) continue;
      if (hasStrongPersonAnchor && hasAbstractNounShape(s)) continue;
      // In "Surname, Given name" the first token would be the useful alias,
      // but registering an unlabelled leading token is unsafe: comma-shaped
      // domain lists are common, and a false alias would redact prose globally.
      out.push({ value: s, confidence: 'header_comma', noSurnameAlias: true });
      continue;
    }
    if (particleName.test(s)) {
      const withoutParticles = s.replace(/\b(?:von|van|de|del|der|den|zu|zur|zum)\b/giu, ' ');
      if (!looksName(titleCase(withoutParticles))) continue;
      if (hasStrongPersonAnchor && hasAbstractNounShape(s)) continue;
      out.push({ value: s, confidence: 'header_particle' });
      continue;
    }
    // DOCX headers and footers commonly render a label and the profile holder
    // in one paragraph separated by a Word tab (for example
    // "Vertraulich<TAB>Max Mustermann"). The whole line is not a name, but
    // the final tab field is a bounded, profile-header-only name candidate.
    // Do not apply this rule to ordinary prose or non-personnel documents.
    if ((inHeader || inSecondaryIdentityArea) && (profile === 'personnel_profile' || profile === 'applicant')) {
      const fields = s.split(/\t+/u).map((value) => value.trim()).filter(Boolean);
      const candidate = fields.length >= 2 ? fields[fields.length - 1] : '';
      if (candidate && bigram.test(candidate) && looksName(titleCase(candidate))) {
        pushPerson(out, candidate, 'header_tab');
        continue;
      }
    }
    if (!bigram.test(s)) continue;
    if (!looksName(titleCase(s))) continue;
    if (isDescriptiveDocumentTitle(s)) continue;
    if (personFieldPolicy === CONTENT_PERSON_FIELD_POLICY &&
        isStandaloneRoleLine(s, allLines, index)) continue;
    pushPerson(out, s, 'header_block');
  }
  return out;
}

// Groups consecutive capitalised tokens that are separated by spaces only, so
// that a rejected long window cannot hide a valid shorter one inside it. A
// single greedy regex matched "Kunde Max Mustermann", rejected it because of the
// role word, and never tested the "Max Mustermann" it contained.
function capitalisedRuns(text) {
  const tokenRe = new RegExp(`(?:${NAME_TOKEN}|${CAPS_TOKEN})`, 'gu');
  const runs = [];
  let current = [];
  let m;
  while ((m = tokenRe.exec(text))) {
    const token = { text: m[0], start: m.index, end: m.index + m[0].length };
    if (current.length) {
      const gap = text.slice(current[current.length - 1].end, token.start);
      if (!/^[ \t]+$/.test(gap)) {
        runs.push(current);
        current = [];
      }
    }
    current.push(token);
  }
  if (current.length) runs.push(current);
  return runs;
}

// Contextual: a name that is introduced by a person-ish word or immediately
// followed by contact details.
function collectContextualNameCandidates(text, profile, {
  includeNegation = false, personFieldPolicy = LEGACY_PERSON_FIELD_POLICY
} = {}) {
  const src = String(text || '');
  const discovery = entityDiscoveryView(src);
  const out = [];
  const before =
    /(?<![\p{L}\p{N}_])(?:herrn?|frau|dr(?:\\?\.)?|prof(?:\\?\.)?|von|durch|gegenüber|kontakt|person|kunde|kundin|ansprechpartner(?:in)?|bewerber(?:in)?|mitarbeiter(?:in)?|vertreter(?:in)?|vertragspartei|vertreten\s+durch|represented\s+by|signed\s+by|z\\?\.\s?hd(?:\\?\.)?)\s*$/iu;
  // The bracket and the dash also in their escaped Markdown form (R-033).
  const contactAfter = /^\s*(?:,|\\?\(|\\?-|–|—)?\s*(?:e-?mail|telefon|tel\\?\.|mobil|kontakt|geb(?:\\?\.)?|geboren)\b/iu;
  // Employment prose may wrap across lines, but not a paragraph boundary. In
  // the residual view, a masked person in the next paragraph is whitespace,
  // not permission to make the preceding heading the subject.
  const employmentAfter = /^\s*(?:arbeitet(?:e)?|wirkt(?:e)?|ist\s+tätig|war\s+tätig|works?|worked|is\s+employed|was\s+employed)\s+(?:bei|für|at|for|with)\b/iu;
  // Contracts and customer records name the counterparty through connectors
  // rather than honorifics: "Vertrag zwischen Alpha GmbH und Max Mustermann".
  const contractual =
    /(?:zwischen|und|sowie|auftraggeber(?:in)?|auftragnehmer(?:in)?|lieferant(?:in)?|nachfolgend|handelnd\s+für|im\s+namen\s+von|between|and|client|supplier)\s*$/i;
  const useContractual = profile === 'contract' || profile === 'customer';
  // Negated capitalized phrases are ambiguous (names and uppercase disclaimers
  // overlap). Only the independent release gate opts in; the redactor must not
  // silently turn previously unclassified professional text into an identity.
  const useNegatedPerson = includeNegation && (profile === 'personnel_profile' || profile === 'applicant');
  const negationBefore = /(?<![\p{L}\p{N}_])(?:kein(?:e|er|es|em|en)?|nicht)[ \t]+$/iu;

  for (const run of capitalisedRuns(src)) {
    // Two tokens is the normal case. Three are only considered for a run that
    // consists of exactly three tokens, so a middle name is still found without
    // swallowing the next ordinary word of a sentence.
    const sizes = run.length === 3 ? [3, 2] : [2];
    let i = 0;
    while (i < run.length - 1) {
      let taken = 0;
      for (const size of sizes) {
        if (i + size > run.length) continue;
        const window = run.slice(i, i + size);
        const cand = normalizeSpaces(window.map((t) => t.text).join(' '));
        if (!looksName(cand)) continue;
        if (hasAbstractNounShape(cand)) continue;

        const start = window[0].start;
        const end = window[window.length - 1].end;
        const { from, to } = discovery.boundsAt(start);
        const sourceLine = src.slice(from, to);
        const ctxBefore = src.slice(Math.max(0, start - 45), start);
        const ctxAfter = src.slice(end, end + 30);
        const employmentMatch = ctxAfter.match(employmentAfter);
        const employmentContext = employmentMatch &&
          !/\n[ \t]*\n/u.test(employmentMatch[0].replace(/\r\n?/gu, '\n'));
        // A negated reference still identifies its subject. Treat the word as
        // an additional boundary, never as permission to discard the clause;
        // walking shorter windows also finds the name after uppercase KEINE.
        const negatedPerson = useNegatedPerson && negationBefore.test(ctxBefore);
        // A block quote is presentation, not a privacy boundary. Explicit
        // person context inside quoted correspondence must stay detectable.
        // Other Markdown structures remain excluded to avoid reclassifying
        // headings and generic list labels as people.
        const numberedSentence = /^\s*\d+[.)][ \t]+.+[.!?][ \t]*$/u.test(sourceLine);
        const companyAfterName = src.slice(end, to).match(/^[ \t]+(?:bei|für|at|for)[ \t]+(.+)$/iu);
        const numberedPersonCompany = numberedSentence && before.test(ctxBefore) && companyAfterName &&
          SEGMENT_COMPANY_RE.test(companyAfterName[1]);
        if (isStructuralLine(sourceLine) && !/^\s*>/u.test(sourceLine) && !negatedPerson && !numberedPersonCompany) continue;
        // A telephone number after a complete group heading is evidence
        // for the number, not evidence that the heading names its owner.
        // Preserve all stronger context and any separately anchored person.
        const separateRoleHeading = personFieldPolicy === CONTENT_PERSON_FIELD_POLICY &&
          sourceLine.trim() === src.slice(start, end) && isContactGroupHeading(cand);
        const matched =
          before.test(ctxBefore) ||
          (!separateRoleHeading && contactAfter.test(ctxAfter)) ||
          employmentContext ||
          negatedPerson ||
          (useContractual && contractual.test(ctxBefore));
        if (!matched) continue;

        out.push({ value: cand, confidence: 'context' });
        taken = size;
        break;
      }
      i += taken || 1;
    }
  }
  return out;
}

// A person pseudonym already in the text is itself proof that a person was
// identified. Reading the anchor off the text keeps anonymize() idempotent:
// the anchor that suppresses a noun-shaped capability line is destroyed by its
// own replacement, so without this a second pass over released text would
// reclassify that line as a person.
const PERSON_PLACEHOLDER_RE = /\[PERSON_\d{3,}\]/u;

function collectPersonSeeds(
  text,
  profile = 'general',
  precomputedAnchors = null,
  strongPersonAnchorOverride = null,
  personFieldPolicy = LEGACY_PERSON_FIELD_POLICY
) {
  personFieldPattern(personFieldPolicy);
  const discoveryLines = entityDiscoveryView(text).lines;
  const anchors = precomputedAnchors === null ? collectPersonAnchors(text, profile, personFieldPolicy) : precomputedAnchors;
  const anchorInText = anchors.length > 0 || PERSON_PLACEHOLDER_RE.test(String(text || ''));
  const hasStrongPersonAnchor =
    strongPersonAnchorOverride === null ? anchorInText : Boolean(strongPersonAnchorOverride);
  const seeds = [
    ...anchors,
    ...collectHeaderNameCandidates(text, profile, 40, hasStrongPersonAnchor, personFieldPolicy),
    ...collectContextualNameCandidates(text, profile, { personFieldPolicy })
  ];
  if (hasStrongPersonAnchor) {
    // A typographic title followed by a dash is not, by itself, evidence of
    // a customer/project relationship. Keep the left-hand name hypothesis
    // visible to the existing local review and independent residual gate.
    for (const line of discoveryLines) {
      const match = String(line).match(/^\s*(?:#{1,6}\s+|>\s+|[-*+]\s+)?(.{2,120}?)[ \t]+[–—-][ \t]+.{3,180}$/u);
      if (match && /\p{Lu}/u.test(match[1]) && !/\p{Ll}/u.test(match[1]) && looksName(titleCase(match[1]))) {
        pushPerson(seeds, match[1], 'caps_dash');
      }
    }
  }
  if (profile === 'personnel_profile' || profile === 'applicant') {
    let seen = 0;
    for (const [index, line] of discoveryLines.entries()) {
      if (String(line).trim() && ++seen > 12) break;
      const match = String(line).match(/^\s*(?:#{1,6}\s+|>\s+|[-*+]\s+)(.+?)\s*$/u);
      if (match && looksName(match[1]) && !hasAbstractNounShape(match[1]) &&
          !(personFieldPolicy === CONTENT_PERSON_FIELD_POLICY && isStandaloneRoleLine(match[1], discoveryLines, index)))
        pushPerson(seeds, match[1], 'profile_structure');
      if (HEADER_SECTION_RE.test(String(line).replace(/^\s*(?:#{1,6}\s+|>\s+|[-*+]\s+)/u, '').trim())) break;
    }
  }
  const byKey = new Map();
  for (const seed of seeds) {
    const k = key(seed.value);
    if (!k) continue;
    if (!byKey.has(k)) byKey.set(k, seed);
  }
  return [...byKey.values()];
}

// Backwards-compatible view used by the residual gate.
function collectNameSeeds(text, profile = 'general', personFieldPolicy = LEGACY_PERSON_FIELD_POLICY) {
  return collectPersonAnchors(text, profile, personFieldPolicy).map((s) => s.value);
}

function collectOrganizations(text) {
  const out = collectContextOrganizations(text);
  COMPANY_RE.lastIndex = 0;
  let m;
  while ((m = COMPANY_RE.exec(text))) {
    const v = normalizeSpaces(stripOrganizationContextPrefix(m[1]));
    if (v) out.push(v);
  }
  return [...new Set(out.map((value) => value.replace(/^Bei\s+/u, '')))];
}

function makeRegistry() {
  const map = new Map();
  const counts = { PERSON: 0, ORG: 0, CUSTOMER: 0, PROJECT: 0 };
  const prefix = {
    PERSON: 'PERSON',
    ORG: 'ORGANISATION',
    CUSTOMER: 'KUNDE',
    PROJECT: 'PROJEKT'
  };
  return {
    assign(kind, value) {
      const k = `${kind}:${key(value)}`;
      if (map.has(k)) return map.get(k);
      const n = ++counts[kind];
      const label = `[${prefix[kind]}_${String(n).padStart(3, '0')}]`;
      map.set(k, label);
      return label;
    },
    lookup(kind, value) {
      return map.get(`${kind}:${key(value)}`) || null;
    },
    map,
    counts,
    locations: []
  };
}

module.exports = {
  PERSON_LABEL,
  HONORIFIC,
  GENDERED_SALUTATION,
  ACADEMIC_HONORIFIC,
  isStructuralLine,
  isLabelLine,
  markdownTableCells,
  markdownTableColumnValues,
  stripHonorifics,
  capitalisedRuns,
  collectPersonAnchors,
  collectHeaderNameCandidates,
  collectContextualNameCandidates,
  collectNestedMarkdownPersonCandidates,
  hasAbstractNounShape,
  isContactGroupHeading,
  isRoleFieldLabel,
  isStandaloneRoleDescription,
  isStandaloneRoleLine,
  isStandaloneEmptyPersonField,
  collectPersonSeeds,
  collectNameSeeds,
  collectOrganizations,
  makeRegistry
};
