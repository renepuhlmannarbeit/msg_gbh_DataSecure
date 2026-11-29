'use strict';
const { scanTableCells } = require('./markdown-table-cells');
const { isIP } = require('node:net');

const {
  EMAIL_RE,
  CONTACT_URI_RE,
  PHONE_RE,
  PHONE_LABEL_RE,
  PHONE_LABEL_WINDOW,
  FRENCH_PHONE_RE,
  IBAN_RE,
  BIC_RE,
  BIC_LABEL_RE,
  IP_RE,
  IPV6_RE,
  POSTAL_ADDRESS_RE,
  STREET_ADDRESS_RE,
  FRENCH_STREET_ADDRESS_RE,
  DATE_OF_BIRTH_RE,
  DATE_OF_BIRTH_LABEL_RE,
  VEHICLE_PLATE_RE,
  VEHICLE_PLATE_LABEL_RE,
  DE_TAX_RE,
  DE_TAX_LABEL_RE,
  DE_SV_RE,
  CREDIT_RE,
  LABELED_ID_RE,
  ID_LABEL_HEADER_RE,
  TABLE_ID_CELL_RE,
  CREDENTIAL_FIELD_RE,
  CREDENTIAL_INLINE_FIELD_RE,
  CREDENTIAL_LABEL_HEADER_RE,
  tableHeadersAt,
  identifierDetectionText,
  hashShort,
  luhnValid,
  hasLabelBefore,
  plausibleCalendarDate,
  tableHeaderAt,
  sameLineHasIban
} = require('./base');
const { placeholderSpans, maskPlaceholders, applySpans } = require('./spans');
const { ibanBoundaryEnd } = require('./iban-boundary');
const FOLLOWING_EMAIL_RE = new RegExp(EMAIL_RE.source, EMAIL_RE.flags.replace('g', 'y'));
// PDF extraction/OCR can split numbers into irregular groups or misread the
// country code. The plus prefix signals a candidate, regardless of dialability.
// Match the whole line-local digit sequence, never a shorter prefix.
const PHONE_SPACE = '[ \\t\\u00a0\\u202f\\u2007]';
const FRAGMENTED_INTERNATIONAL_PHONE_RE = new RegExp(
  `(?<![\\p{L}\\p{M}\\p{N}_+])\\+\\d{1,3}${PHONE_SPACE}{1,4}\\d(?:${PHONE_SPACE}{0,4}\\d){4,13}` +
  `(?![\\p{L}\\p{M}\\p{N}_]|${PHONE_SPACE}*(?:[./\\-\\u2010\\u2011\\u2012\\u2013\\u2212(]${PHONE_SPACE}*)?\\d)`, 'gu'
);
const COMPLETE_ORDINARY_PHONE_RE = new RegExp(`^(?:${PHONE_RE.source}|${FRENCH_PHONE_RE.source})$`, 'u');
// Five digits followed by a unit are far more likely to be a quantity than a
// German postcode and city. Keep this semantic exclusion beside the detector
// so the postal regex remains line-local and the gate shares the same rule.
const POSTAL_QUANTITY_RE = /^\d{5}[ \t]+(?:Euro|EUR|Stück|Stueck|Punkte|Stunden|Tage|Monate|Jahre|Prozent|Einwohner|Exemplare|Teile|kg|km|qm|m²|Liter)(?:[ \t]|$)/iu;
// Five-digit standard numbers are not German postcodes. The surrounding
// standards marker is intentionally checked outside the matched value so real
// addresses such as "ISO Consult, 20457 Hamburg" remain detectable.
const POSTAL_STANDARD_CONTEXT_RE = /(?:^|[^\p{L}\p{N}_])(?:ISO|IEC|DIN|EN)[ \t]*$/iu;
const MONTH_YEAR_STREET_FALSE_POSITIVE_RE = /^Im[ \t]+(?:Januar|Februar|März|Maerz|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)[ \t]+\d{4}$/iu;
// "Im Zeitraum 2019-2024" or "Am Jahresende 2023" has the shape of a street
// with a house number (range), but a closed temporal noun followed by a year
// between 1900 and 2099 is a period, not an address. The list is deliberately
// closed: an unknown word before a number keeps the address interpretation.
const TEMPORAL_YEAR_STREET_FALSE_POSITIVE_RE = new RegExp('^(?:Im|Am|Zum|Zur)[ \\t]+(?:Zeitraum|Jahr|Jahre|Kalenderjahr|' +
  'Geschäftsjahr|Geschaeftsjahr|Wirtschaftsjahr|Haushaltsjahr|Berichtsjahr|Schuljahr|Vorjahr|Folgejahr|Halbjahr|Quartal|' +
  'Frühjahr|Fruehjahr|Frühling|Fruehling|Sommer|Herbst|Winter|Jahresanfang|Jahresbeginn|Jahresende|Jahreswechsel|Stichtag)' +
  '[ \\t]+(?:19|20)\\d{2}(?:[ \\t]*[–—-][ \\t]*(?:(?:19|20)\\d{2}|\\d{2}))?$', 'iu');

// A Markdown converter may preserve URI punctuation with a preceding
// backslash. Keep it inside the redacted URI token instead of stopping before
// the escaped address.
const ADDRESS_URI_CHARACTER_RE = /[\p{L}\p{N}%+._~:/?&=@\\\-]/u;
const PHONE_PARAMETER_CHARACTER_RE = /[\p{L}\p{N}%+._~:/?&=@;,#\-]/u;
function uriTokenEnd(text, start, characters = ADDRESS_URI_CHARACTER_RE) {
  let end = start;
  while (end < text.length) {
    const character = String.fromCodePoint(text.codePointAt(end));
    if (!characters.test(character)) break;
    end += character.length;
  }
  return end;
}

// Scan once in source coordinates; never decode/evaluate a URI or allocate a
// transformed payload. Only ASCII percent triplets relevant to the telephone
// grammar are interpreted. Unknown encoded payloads retain conservative whole-
// token redaction instead of creating an encoding bypass by trimming them.
const PHONE_VISUAL_ESCAPE_CODES = new Set([0x28, 0x29, 0x2b, 0x2d, 0x2e, 0x2f, 0x5c]);
function contactUriEnd(text, match) {
  const start = match.index + match[0].length;
  const scheme = match[1].toLowerCase();
  // Callto also names users (including 123alice / 123.alice). It is not a
  // telephone-only scheme and must retain its complete address token.
  if (!['tel', 'sms'].includes(scheme)) return uriTokenEnd(text, start);
  let cursor = start, end = start, digits = false, parentheses = 0, previous = '';
  while (cursor < text.length) {
    let character = text[cursor], next = cursor + 1;
    // Consume only actual visual phone escapes, retaining raw offsets.
    // Literal backslashes may separate digits under an explicit tel/sms
    // owner; following letters and prose still end the numeric token.
    if (text.charCodeAt(cursor) === 0x5c && PHONE_VISUAL_ESCAPE_CODES.has(text.charCodeAt(cursor + 1))) {
      character = text[cursor + 1]; next = cursor + 2;
    }
    if (character === '%' && /^[a-f0-9]{2}$/iu.test(text.slice(cursor + 1, cursor + 3))) {
      character = String.fromCharCode(Number.parseInt(text.slice(cursor + 1, cursor + 3), 16));
      next = cursor + 3;
    }
    if (/[0-9]/u.test(character)) { digits = true; end = next; }
    else if (character === '+' && (!digits || (scheme === 'sms' && previous === ','))) { /* dial prefix */ }
    else if (character === '(') { parentheses++; }
    else if (character === ')' && parentheses > 0) { parentheses--; if (digits) end = next; }
    else if (/[.\/\- \t]/u.test(character) || character.charCodeAt(0) === 0x5c || (scheme === 'sms' && character === ',')) { /* internal separator */ }
    else if (digits && (character === ';' || character === '?')) {
      return Math.max(next, uriTokenEnd(text, next, PHONE_PARAMETER_CHARACTER_RE));
    } else if (text[cursor] === '%') {
      return Math.max(end, uriTokenEnd(text, cursor));
    } else break;
    previous = character;
    cursor = next;
  }
  // Non-numeric legacy payloads keep their former conservative token boundary.
  // A recognized number ends at its last digit
  // (or its own closing parenthesis), never at trailing punctuation/prose.
  return digits ? end : uriTokenEnd(text, start);
}

// One declarative table drives both the redactor and the residual gate. The
// previous split between scanStructured() and replaceStructured() meant the
// gate reported identifier classes the redactor never removed (the bare
// 11-digit tax id, and every phone shape without a label), so those documents
// could never pass the gate no matter how often they were processed.
const DETECTORS = [
  {
    type: 'CREDENTIAL',
    re: CREDENTIAL_FIELD_RE,
    identifierView: true,
    placeholder: '[CREDENTIAL_REDACTED]',
    priority: 96,
    valueGroup: 2,
    accept: (_value, text, start) => !isSetextHeadingLine(text, start)
  },
  {
    // The label somewhere inside its line. A line whose first word is the
    // label belongs to the detector above and is not reported twice; a table
    // row belongs to the cell rules. A heading is a title, as it already is
    // for the detector above ("# Token: Aufbau und Validierung"). See
    // credentialLineAt.
    type: 'CREDENTIAL',
    re: CREDENTIAL_INLINE_FIELD_RE,
    identifierView: true,
    placeholder: '[CREDENTIAL_REDACTED]',
    priority: 96,
    // The value is the first token behind the label. A token that begins
    // with a marker was replaced before, or is an open person hint, and is
    // left alone; so is one without any letter or digit. This detector is
    // not part of the ordinary scan: see findStructuredSpans.
    valueGroup: 2,
    inlineField: true,
    accept: (value, text, start) => !/^\[[A-Z][A-Z0-9_]*\]/u.test(value) && /[\p{L}\p{N}]/u.test(value) &&
      !credentialLineAt(text, start).otherRule
  },
  {
    type: 'CONTACT_URI',
    re: CONTACT_URI_RE,
    matchEnd: contactUriEnd,
    identifierView: true,
    placeholder: '[CONTACT_REDACTED]',
    priority: 91
  },
  {
    type: 'EMAIL',
    re: EMAIL_RE,
    identifierView: true,
    placeholder: '[EMAIL_REDACTED]',
    priority: 90
  },
  {
    type: 'IBAN',
    re: IBAN_RE,
    boundaryEnd: ibanBoundaryEnd,
    identifierView: true,
    placeholder: '[BANK_DATA_REDACTED]',
    priority: 88
  },
  {
    type: 'CREDIT_CARD',
    re: CREDIT_RE,
    identifierView: true,
    placeholder: '[BANK_DATA_REDACTED]',
    priority: 87,
    accept: (value) => luhnValid(value)
  },
  {
    type: 'BIC',
    re: BIC_RE,
    identifierView: true,
    placeholder: '[BANK_DATA_REDACTED]',
    priority: 86,
    accept: (value, text, index) =>
      hasLabelBefore(text, index, BIC_LABEL_RE) || sameLineHasIban(text, index)
  },
  {
    type: 'DE_SOCIAL_SECURITY',
    re: DE_SV_RE,
    identifierView: true,
    placeholder: '[ID_REDACTED]',
    priority: 84
  },
  {
    type: 'DE_TAX_ID',
    re: DE_TAX_RE,
    identifierView: true,
    placeholder: '[ID_REDACTED]',
    priority: 83,
    accept: (value, text, index) => hasLabelBefore(text, index, DE_TAX_LABEL_RE)
  },
  {
    type: 'REFERENCE_ID',
    re: LABELED_ID_RE,
    identifierView: true,
    placeholder: '[ID_REDACTED]',
    priority: 82,
    valueGroup: 3,
    trimValue: true
  },
  {
    // The same reference labels as a Markdown table header: every bare
    // identifier cell below "| Personalnummer |" belongs to that label.
    type: 'REFERENCE_ID',
    re: TABLE_ID_CELL_RE,
    identifierView: true,
    placeholder: '[ID_REDACTED]',
    priority: 82,
    accept: (value, text, index) => {
      const header = tableHeaderAt(text, index);
      return header !== null && ID_LABEL_HEADER_RE.test(header);
    }
  },
  {
    type: 'DATE_OF_BIRTH',
    re: DATE_OF_BIRTH_RE,
    identifierView: true,
    placeholder: '[DATE_REDACTED]',
    priority: 81,
    accept: (value, text, index) => hasLabelBefore(text, index, DATE_OF_BIRTH_LABEL_RE)
  },
  {
    type: 'VEHICLE_PLATE',
    re: VEHICLE_PLATE_RE,
    identifierView: true,
    placeholder: '[ID_REDACTED]',
    priority: 81,
    accept: (value, text, index) => hasLabelBefore(text, index, VEHICLE_PLATE_LABEL_RE)
  },
  {
    type: 'PHONE',
    re: PHONE_RE,
    identifierView: true,
    placeholder: '[PHONE_REDACTED]',
    priority: 80,
    accept: (value, text, index) =>
      !plausibleCalendarDate(value.trim()) &&
      (value.trim().startsWith('+') || hasLabelBefore(text, index, PHONE_LABEL_RE, PHONE_LABEL_WINDOW)),
    // Without its own label a number is only taken when the same document
    // already established the same digits as a telephone number.
    repeatOf: (value) => !plausibleCalendarDate(value.trim())
  },
  {
    type: 'PHONE',
    re: FRENCH_PHONE_RE,
    identifierView: true,
    placeholder: '[PHONE_REDACTED]',
    priority: 80,
    accept: (value, text, index) =>
      !plausibleCalendarDate(value.trim()) &&
      (value.trim().startsWith('+') || hasLabelBefore(text, index, PHONE_LABEL_RE, PHONE_LABEL_WINDOW)),
    // Without its own label a number is only taken when the same document
    // already established the same digits as a telephone number.
    repeatOf: (value) => !plausibleCalendarDate(value.trim())
  },
  {
    type: 'PHONE',
    re: FRAGMENTED_INTERNATIONAL_PHONE_RE,
    identifierView: true,
    placeholder: '[PHONE_REDACTED]',
    priority: 80,
    accept(value) {
      const digits = value.replace(/\D/gu, '').length;
      return digits >= 8 && digits <= 15 && value.split(/\s+/u).slice(1, -1).some(group => group.length === 1) &&
        !COMPLETE_ORDINARY_PHONE_RE.test(value);
    }
  },
  {
    type: 'IP',
    re: IP_RE,
    identifierView: true,
    placeholder: '[IP_REDACTED]',
    priority: 78
  },
  {
    type: 'IPV6',
    re: IPV6_RE,
    identifierView: true,
    placeholder: '[IP_REDACTED]',
    priority: 78,
    accept: value => isIP(value) === 6
  },
  {
    type: 'STREET_ADDRESS',
    re: STREET_ADDRESS_RE,
    placeholder: '[LOCATION_REDACTED]',
    priority: 77,
    accept: (value) => !MONTH_YEAR_STREET_FALSE_POSITIVE_RE.test(value) &&
      !TEMPORAL_YEAR_STREET_FALSE_POSITIVE_RE.test(value.trim())
  },
  {
    type: 'POSTAL_ADDRESS',
    re: POSTAL_ADDRESS_RE,
    placeholder: '[LOCATION_REDACTED]',
    priority: 76,
    accept: (value, text, index) => !POSTAL_QUANTITY_RE.test(value) &&
      !POSTAL_STANDARD_CONTEXT_RE.test(text.slice(Math.max(0, index - 12), index))
  },
  {
    type: 'STREET_ADDRESS',
    re: FRENCH_STREET_ADDRESS_RE,
    placeholder: '[LOCATION_REDACTED]',
    priority: 77
  }
];

// Return GFM cells together with exact source coordinates. Unlike a raw pipe
// regex this understands optional outer pipes and escaped `\|` characters, so
// replacing a secret cannot corrupt the table that carried it.
function markdownCellsWithOffsets(line, lineStart) {
  if (!line.includes('|')) return null;
  const cells = [];
  const geometry = scanTableCells(line, (start, end, bounds) => {
    start = Math.max(start, bounds.firstVisible);
    end = Math.min(end, bounds.visibleEnd);
    while (start < end && /[ \t]/u.test(line[start])) start++;
    while (end > start && /[ \t]/u.test(line[end - 1])) end--;
    cells.push({ value: line.slice(start, end), start: lineStart + start, end: lineStart + end });
  });
  if (!geometry.separators) return null;
  // A lone outer pipe has one empty body in this reader, not in raw FVC ranges.
  if (!cells.length && geometry.leadingPipe && geometry.trailingPipe) {
    const at = lineStart + geometry.firstVisible + 1;
    cells.push({ value: '', start: at, end: at });
  }
  return cells.length >= 1 ? cells : null;
}

function findCredentialTableSpans(text) {
  const src = String(text || '');
  const lines = src.split(/\r?\n/u);
  const starts = [];
  let offset = 0;
  for (const line of lines) {
    starts.push(offset);
    offset += line.length + (src.slice(offset + line.length, offset + line.length + 2) === '\r\n' ? 2 : 1);
  }
  const spans = [];
  for (let row = 0; row + 2 < lines.length; row++) {
    const headers = markdownCellsWithOffsets(lines[row], starts[row]);
    const separator = markdownCellsWithOffsets(lines[row + 1], starts[row + 1]);
    if (!headers || !separator || headers.length !== separator.length ||
        !separator.every((cell) => /^:?-{3,}:?$/u.test(cell.value))) continue;
    row += 2;
    while (row < lines.length) {
      const cells = markdownCellsWithOffsets(lines[row], starts[row]);
      if (!cells || cells.length !== headers.length) {
        row--;
        break;
      }
      const resolved = tableHeadersAt(src, starts[row]);
      for (let column = 0; column < cells.length; column++) {
        const cell = cells[column];
        // The general multi-column table index deliberately does not analyse
        // one-column tables. This detector can bind a sole explicit credential
        // header directly: the separator and every row width were just checked.
        // No inference is made for generic headers or person-shaped cell text.
        const header = resolved?.headers[column] ?? (headers.length === 1 ? headers[0].value : null);
        if (header === null || !CREDENTIAL_LABEL_HEADER_RE.test(identifierDetectionText(header))) continue;
        // A marker elsewhere in this credential cell cannot vouch for the
        // remaining source value. Nor is an email/person marker evidence that
        // a password was removed. Only a whole-cell credential/manual redaction
        // may remain opaque on subsequent passes.
        if (!cell.value || /^\[(?:CREDENTIAL_REDACTED|MANUAL_REDACTION)\]$/u.test(cell.value)) continue;
        spans.push({
          type: 'CREDENTIAL',
          start: cell.start,
          end: cell.end,
          text: src.slice(cell.start, cell.end),
          replacement: '[CREDENTIAL_REDACTED]',
          priority: 96
        });
      }
      row++;
    }
  }
  return spans;
}

// One line of the text for the label-inside-a-line detector: its bounds and
// whether the line belongs to another rule. A line whose first word is the
// label belongs to the line-start detector, a table row to the cell rules,
// and a heading is a title. The last line is remembered, so a long line with
// many labels is measured once; findInlineCredentialSpans drops it when it is
// done, also when the scan throws.
const CREDENTIAL_LINE_START_RE = new RegExp(CREDENTIAL_FIELD_RE.source, 'iu');
let inlineCredentialLine = null;
function credentialLineAt(text, index) {
  const src = String(text || '');
  const known = inlineCredentialLine;
  if (known && known.src === src && index >= known.start && index <= known.end) return known;
  const start = src.lastIndexOf('\n', index - 1) + 1;
  const newline = src.indexOf('\n', index);
  const end = newline < 0 ? src.length : newline;
  const line = src.slice(start, end).replace(/\r$/u, '');
  inlineCredentialLine = { src, start, end,
    otherRule: /^[ \t]*(?:\||#{1,6}[ \t])/u.test(line) || CREDENTIAL_LINE_START_RE.test(line) || isSetextHeadingLine(src, index) };
  return inlineCredentialLine;
}

function isSetextHeadingLine(text, index) {
  const src = String(text || '');
  const lineEnd = src.indexOf('\n', index);
  if (lineEnd < 0) return false;
  const nextEnd = src.indexOf('\n', lineEnd + 1);
  const nextLine = src.slice(lineEnd + 1, nextEnd < 0 ? src.length : nextEnd).replace(/\r$/u, '');
  return /^[ \t]*(?:={3,}|-{3,})[ \t]*$/u.test(nextLine);
}

const { credentialIntervals, overlapsCredential: overlapsCredentialRange } = require('./credential-interval-coverage');
function overlapsCredential(intervals, span) { return overlapsCredentialRange(intervals, span.start, span.end); }

function safeStructuredSpans(spans) {
  const intervals = credentialIntervals(spans);
  return spans.filter((span) => span.type === 'CREDENTIAL' || !overlapsCredential(intervals, span));
}

// ASCII dot, hyphen and slash can belong both to IBAN grouping and an email
// local part. After a known fixed-length IBAN the email detector may therefore
// start at the IBAN's final digit group ("... 00-anna@example.de"). Keep the
// complete bank span and move only that overlapping email to the independently
// valid address after the separator. Sorted cursors keep the reconciliation
// linear in the number of candidate spans.
function reconcileIbanEmailOverlaps(spans, identifierView, source) {
  const banks = spans.filter((span) => span.type === 'IBAN')
    .sort((left, right) => left.start - right.start || left.end - right.end);
  const emails = spans.filter((span) => span.type === 'EMAIL')
    .sort((left, right) => left.start - right.start || left.end - right.end);
  let bankIndex = 0;
  for (const email of emails) {
    while (bankIndex < banks.length && banks[bankIndex].end <= email.start) bankIndex++;
    for (let index = bankIndex; index < banks.length && banks[index].start < email.end; index++) {
      const bank = banks[index];
      if (!(email.start < bank.end && bank.end < email.end)) continue;
      if (!/[.\-/]/u.test(identifierView[bank.end] || '')) continue;
      const correctedStart = bank.end + 1;
      FOLLOWING_EMAIL_RE.lastIndex = correctedStart;
      const corrected = FOLLOWING_EMAIL_RE.exec(identifierView);
      if (!corrected || corrected.index !== correctedStart || correctedStart + corrected[0].length !== email.end) continue;
      email.start = correctedStart;
      email.text = source.slice(email.start, email.end);
      break;
    }
  }
}

// A labelled reference number stops at the last space-separated group that
// still contains a digit, so "Kundennummer: 4711 und weitere" yields "4711".
function trimReferenceValue(value) {
  const groups = String(value).split(' ');
  while (groups.length && !/\d/.test(groups[groups.length - 1])) groups.pop();
  const trimmed = groups.join(' ');
  if (trimmed.length < 3 || !/\d/.test(trimmed)) return null;
  return trimmed;
}

// A labelled or international number proves that these digits are a telephone
// number in this document. Further unlabelled occurrences of the same digits,
// also in national versus international spelling, are the same identifier.
// Unrelated unlabelled numbers keep requiring their own label.
function phoneIdentity(value) {
  const text = String(value).trim();
  const digits = text.replace(/\D/gu, '');
  if (text.startsWith('+')) return { international: digits };
  if (digits.startsWith('00')) return { international: digits.slice(2) };
  return { national: digits };
}
function samePhone(left, right) {
  if (left.national !== undefined && right.national !== undefined) {
    return left.national === right.national && left.national.length >= 6;
  }
  if (left.international !== undefined && right.international !== undefined) {
    return left.international === right.international && left.international.length >= 6;
  }
  // "+49 30 1234567" and "030 1234567": the national trunk zero replaces a
  // country code of one to three digits. A bare subscriber number without
  // that zero is not treated as the same identifier.
  const international = left.international ?? right.international;
  const national = left.national ?? right.national;
  if (!national.startsWith('0') || national.length < 8) return false;
  const prefix = international.length - (national.length - 1);
  return prefix >= 1 && prefix <= 3 && international.endsWith(national.slice(1));
}
function acceptRepeatedPhones(spans, candidates) {
  if (!candidates.length) return;
  const known = spans.filter((span) => span.type === 'PHONE').map((span) => phoneIdentity(span.text));
  if (!known.length) return;
  for (const candidate of candidates) {
    const identity = phoneIdentity(candidate.text);
    if (!known.some((value) => samePhone(value, identity))) continue;
    if (spans.some((span) => candidate.start < span.end && span.start < candidate.end)) continue;
    spans.push(candidate);
  }
}

// The ordinary scan does not contain the label-inside-a-line detector. The
// redactor, the residual gate and every other caller therefore see a line
// with such a label as RC178 did. The shared privacy operation asks for those
// tokens separately, after all other rules (prepareTextPrivacyReview in
// gateway/privacy-text-operation.js).
//
// A second look reads the text as the residual gate does, with every
// placeholder as blanks (RC178 review R-033). The gate has always read
// "Tel. [PERSON_001] 030 …" as a label directly in front of its number; the
// redactor saw the placeholder between the two and left the number, so the
// document stopped with RESIDUAL_PII as soon as the name between a label and
// a number was replaced. Coordinates are the same in both views. A span from
// the second look never touches a placeholder and never competes with a span
// of the first.
function findStructuredSpans(text) {
  const src = String(text || '');
  const spans = collectStructuredSpans(src, false);
  const reserved = placeholderSpans(src);
  if (!reserved.length) return spans;
  for (const span of collectStructuredSpans(maskPlaceholders(src), false)) {
    if (reserved.some((r) => span.start < r.end && r.start < span.end) ||
        spans.some((known) => span.start < known.end && known.start < span.end)) continue;
    spans.push({ ...span, text: src.slice(span.start, span.end) });
  }
  return spans;
}

// Only the tokens behind a credential label inside a line.
function findInlineCredentialSpans(text) {
  try { return collectStructuredSpans(text, true); } finally { inlineCredentialLine = null; }
}

function collectStructuredSpans(text, inlineCredentials) {
  const src = String(text || '');
  const identifierView = identifierDetectionText(src);
  const reserved = placeholderSpans(src);
  const spans = inlineCredentials ? [] : findCredentialTableSpans(src);
  const repeatCandidates = [];

  for (const det of DETECTORS) {
    if ((det.inlineField === true) !== inlineCredentials) continue;
    const view = det.identifierView ? identifierView : src;
    det.re.lastIndex = 0;
    let m;
    while ((m = det.re.exec(view))) {
      if (m[0].length === 0) {
        det.re.lastIndex++;
        continue;
      }

      let value = m[0];
      let start = m.index;

      if (det.matchEnd) {
        const end = det.matchEnd(view, m);
        if (end <= m.index + m[0].length) continue;
        value = view.slice(start, end);
        det.re.lastIndex = end;
      }

      if (det.boundaryEnd) {
        const end = det.boundaryEnd(view, m);
        value = view.slice(start, end);
        det.re.lastIndex = end;
      }

      if (det.valueGroup) {
        const raw = m[det.valueGroup];
        if (!raw) continue;
        start = m.index + m.slice(1, det.valueGroup).reduce((n, g) => n + (g || '').length, 0);
        value = raw;
      }
      if (det.trimValue) {
        const trimmed = trimReferenceValue(value);
        if (!trimmed) continue;
        value = trimmed;
      }

      const end = start + value.length;
      // An opaque marker cannot protect extra source material in a labelled
      // credential field. Replacing its entire value is safe even when it
      // contains an unrelated/partial marker; a pure prior redaction remains
      // idempotent. Other detectors still cannot dissect a marker token.
      if (reserved.some((r) => start < r.end && r.start < end &&
          !(det.type === 'CREDENTIAL' && start <= r.start && end >= r.end &&
            !/^\[(?:CREDENTIAL_REDACTED|MANUAL_REDACTION)\]$/u.test(value.trim())))) continue;
      if (det.accept && !det.accept(value, view, start)) {
        if (det.repeatOf && det.repeatOf(value)) {
          repeatCandidates.push({ type: det.type, start, end, text: src.slice(start, end),
            replacement: det.placeholder, priority: det.priority });
        }
        continue;
      }

      spans.push({
        type: det.type,
        start,
        end,
        text: src.slice(start, end),
        replacement: det.placeholder,
        priority: det.priority,
        ...(det.inlineField === true ? { inlineField: true } : {})
      });
    }
  }

  acceptRepeatedPhones(spans, repeatCandidates);

  reconcileIbanEmailOverlaps(spans, identifierView, src);

  // A telephone URI can end inside an email's local part, for example
  // tel:03012345678.anna@example.de. The higher-priority URI would discard
  // that entire EMAIL candidate; some profiles then redact only its domain
  // as a URL, hiding the partial address from the residual gate. Preserve the
  // whole already-detected email in this contact span, without consuming an
  // unrecognized prose tail or changing any global overlap/priority rule.
  // Both detectors emit source-ordered, non-overlapping spans: one monotonic
  // email cursor keeps this targeted coverage check linear.
  const emails = spans.filter((span) => span.type === 'EMAIL');
  let emailIndex = 0;
  for (const contact of spans) {
    if (contact.type !== 'CONTACT_URI') continue;
    while (emailIndex < emails.length && emails[emailIndex].end <= contact.end) emailIndex++;
    const email = emails[emailIndex];
    if (email && email.start >= contact.start && email.start < contact.end) {
      contact.end = email.end;
      contact.text = src.slice(contact.start, contact.end);
    }
  }

  return spans;
}

function scanStructured(text) {
  return safeStructuredSpans(findStructuredSpans(text)).map((s) => ({
    type: s.type,
    // A short PIN or password hash is reversible by enumeration. Credential
    // scanners expose only class and coordinates; the raw span stays inside
    // the replacement operation and is never part of a finding/diagnostic.
    text: s.type === 'CREDENTIAL' ? '' : s.text,
    start: s.start,
    end: s.end
  }));
}

function replaceStructured(text, findings) {
  const src = String(text || '');
  const spans = findStructuredSpans(src);
  for (const s of safeStructuredSpans(spans)) {
    findings.push(s.type === 'CREDENTIAL' ? { type: s.type } : { type: s.type, value_hash: hashShort(s.text) });
  }
  return applySpans(src, spans);
}

module.exports = { DETECTORS, findStructuredSpans, findInlineCredentialSpans, scanStructured, replaceStructured, trimReferenceValue };
