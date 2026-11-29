'use strict';

// Shared text-only privacy operation. Extraction and publication are adapters;
// neither a review draft nor this transient state is publication authority.
const { SafeError } = require('../runtime');
const pii = require('../pii-engine');
const { anonymizeMarkdown } = require('./compliance');
const { personFieldContextForConsumer } = require('../core/person-field-policy');
const { credentialIssuerAmbiguities } = require('../privacy/credentials');
const { personProseCandidateSpans, personProseAmbiguities } = require('../privacy/person-ambiguities');
const { residualPersonAmbiguities, createPersonReviewBinding, reviewedPersonRanges } = require('../privacy/residual-person-review');
const { collectContextualNameCandidates } = require('../privacy/entities');
const { findInlineCredentialSpans } = require('../privacy/structured');
const { canonicalizeRenderedText, escapeRegExp } = require('../privacy/base');
const { canonicalValue: registryComparisonValue } = require('../batch-pseudonym-registry');
const { createTransformTrace, applyEdits } = require('../privacy/transform-plan');
const { PRIVACY_RULESET_VERSION, CREDENTIAL_CONTEXT_POLICY_VERSION } = require('../privacy/policy');
const { LIMITS } = require('./common');
const operations = new WeakMap();
const invalid = () => new SafeError('Die lokale Textprüfung lieferte keine freigabefähige Fassung.');

function reservePersonReviewCandidates(text, registry, allowOrganizationReview = false, profile = 'general', consumerOptions = {}, ocrLineReview = false) {
  const fieldContext = personFieldContextForConsumer(consumerOptions);
  if (Object.hasOwn(fieldContext.consumerOptions, 'contentOptions') && !allowOrganizationReview)
    throw Object.assign(new SafeError('Der Inhaltsvertrag ist für diesen Produktweg nicht erlaubt.'), { code: 'CONTENT_OPTIONS_FORBIDDEN' });
  const original = canonicalizeRenderedText(text, fieldContext.policy);
  const candidates = personProseCandidateSpans(original, { ...fieldContext.consumerOptions,
    productChannel: allowOrganizationReview ? 'standalone' : 'cowork', profile, ocrLineReview });
  // An exact identity independently anchored by person/contact/employment
  // context must remain visible to the redactor. Reserving only its prose
  // occurrences would restore raw names after anonymization and then fail
  // the final dictionary gate. Unanchored attribution stays in local review.
  const contextualIdentities = allowOrganizationReview ? new Set(
    collectContextualNameCandidates(original, profile, { personFieldPolicy: fieldContext.policy })
      .filter(seed => /\p{Ll}/u.test(seed.value))
      .map(seed => registryComparisonValue(seed.value))) : null;
  // A larger uncertain caption must not hide an independently established
  // multi-word identity inside it. Single persisted surnames are deliberately
  // not global source seeds ("Sommer" may be ordinary prose); the engine's
  // existing occurrence/strong-field policy continues to handle those.
  const knownIdentities = allowOrganizationReview && candidates.length > 0 && typeof registry?.matchKnownAliases === 'function'
    ? registry.matchKnownAliases(original).filter(alias => alias.kind === 'ORG' || /\s/u.test(alias.value))
      // Membership already returns its canonical comparison spelling. Do not
      // normalize it again: NFC followed by lowercase is not idempotent for
      // every Unicode sequence (J + caron becomes composable only after case
      // conversion). The raw candidate below receives exactly one such view.
      .map(alias => new RegExp(`(?<![\\p{L}\\p{N}_])${alias.value.split(' ').map(escapeRegExp).join(' ')}(?![\\p{L}\\p{N}_])`, 'u'))
    : [];
  const reservations = candidates
    .filter(span => {
      // A further place of a name that is a candidate elsewhere (R-033) is
      // reserved like the place with the cue. The redactor then reads
      // "Tel. <reservation> 030 …" as the residual gate reads it, with the
      // label directly in front of its number (findStructuredSpans), and
      // replaces the number. Left unreserved, the name was replaced only by
      // the review decision, after the last redaction, and the document
      // stopped at the final gate.
      if (contextualIdentities?.has(registryComparisonValue(span.value))) return false;
      if (registry?.lookup?.('PERSON', span.value) || allowOrganizationReview && registry?.lookup?.('ORG', span.value)) return false;
      if (!knownIdentities.length) return true;
      // Registry comparison can change Unicode length (İ -> i + combining
      // dot), which /iu alone does not reproduce. This is a comparison view
      // only: the source text, reservation and UTF-16 offsets stay untouched.
      const comparison = registryComparisonValue(span.value);
      return !knownIdentities.some(literal => literal.test(comparison));
    })
    .map((span, index) => ({ ...span, token: `[PERSON_REVIEW_${String(index + 1).padStart(6, '0')}]` }));
  const ordered = [...reservations].sort((a, b) => a.start - b.start);
  if (ordered.some((span, index) => original.slice(span.start, span.end) !== span.value ||
      index > 0 && ordered[index - 1].end > span.start) || reservations.some(span => original.includes(span.token)))
    throw Object.assign(new SafeError('Die lokalen Personenhinweise konnten nicht eindeutig rekonstruiert werden.'), { code: 'AMBIGUITY_REVIEW_REQUIRED' });
  let masked = original;
  for (const span of [...reservations].sort((a, b) => b.start - a.start))
    masked = masked.slice(0, span.start) + span.token + masked.slice(span.end);
  return { original, masked,
    mask_edits: ordered.map(span => ({ start: span.start, end: span.end, original: span.value, replacement: span.token, kind: 'RESERVATION' })),
    restore(value, applied) {
      const before = String(value || ''), edits = [];
      for (const span of reservations) {
        const first = before.indexOf(span.token);
        if (first < 0 || before.indexOf(span.token, first + span.token.length) >= 0)
          throw Object.assign(new SafeError('Ein lokaler Personenhinweis konnte nach der Datenschutzprüfung nicht sicher rekonstruiert werden.'), { code: 'AMBIGUITY_REVIEW_REQUIRED' });
        edits.push({ start: first, end: first + span.token.length, original: span.token, replacement: span.value, kind: 'RESERVATION_RESTORE' });
      }
      edits.sort((a, b) => a.start - b.start);
      const restored = applyEdits(before, edits);
      if (applied) applied(before, restored, edits);
      return restored;
    }
  };
}

function prepareTextPrivacyReview({ text, profile, productChannel, consumerOptions = {}, registry, captureTrace = false,
  technicalReviewRequired = false, ocrLineReview = false, sourceRedaction = null }) {
  const fieldContext = personFieldContextForConsumer(consumerOptions), fieldOptions = fieldContext.consumerOptions;
  const personReview = reservePersonReviewCandidates(text, registry, productChannel === 'standalone', profile, fieldOptions, ocrLineReview);
  if (sourceRedaction && (productChannel !== 'standalone' || sourceRedaction.schema !== 'datasecure-automatic-ocr-redaction/1' ||
      typeof sourceRedaction.original_text !== 'string' || sourceRedaction.original_text.length > LIMITS.MAX_TEXT_CHARS ||
      !Array.isArray(sourceRedaction.edits) || sourceRedaction.edits.length > 5000 || sourceRedaction.edits.some(edit =>
        !['EMAIL', 'PHONE', 'CONTACT'].includes(edit?.kind) || edit.replacement !== `[${edit.kind}_REDACTED]`) ||
      applyEdits(canonicalizeRenderedText(sourceRedaction.original_text, fieldContext.policy), sourceRedaction.edits) !== text)) throw invalid();
  const sourceOriginal = sourceRedaction ? sourceRedaction.original_text : personReview.original;
  const canonicalSource = sourceRedaction ? canonicalizeRenderedText(sourceOriginal, fieldContext.policy) : sourceOriginal;
  const transform = captureTrace ? createTransformTrace(canonicalSource) : null;
  if (transform && sourceRedaction) {
    transform.append('automatic-ocr-redaction', canonicalSource, text, sourceRedaction.edits);
    if (text !== personReview.original) transform.append('canonicalization', text, personReview.original,
      [{ start: 0, end: text.length, original: text, replacement: personReview.original, kind: 'NORMALIZATION' }]);
  }
  if (transform) transform.append('reserve', personReview.original, personReview.masked, personReview.mask_edits);
  const anon = anonymizeMarkdown(personReview.masked, profile, { ...fieldOptions, registry, deferPersonReview: true,
    ...(transform ? { captureTransformPlan: true } : {}) });
  if (transform) transform.appendTrace('anonymization', anon.transform_trace);
  anon.text = personReview.restore(anon.text, transform ?
    (before, after, edits) => transform.append('restore-reservation', before, after, edits) : undefined);
  // Everything that is still open or refused for one private text version.
  const reviewOf = (privateText) => {
    const organizationAmbiguities = ['personnel_profile', 'applicant'].includes(profile)
      ? credentialIssuerAmbiguities(personReview.original, privateText) : [];
    const residual = pii.scanResidual(privateText, profile, anon.dictionary, { ...fieldOptions,
      strongPersonAnchor: anon.strongPersonAnchor, includePersonCandidateSpans: true,
      includeKnownValueSpans: productChannel === 'standalone', originalSourceText: personReview.original });
    // The residual scan may see a wider person hint at a further place of a
    // name ("Hans Müller IBAN"); that hint keeps the place, as it did before.
    const proseAmbiguities = personProseAmbiguities(personReview.original, privateText, { ...fieldOptions, productChannel, profile, ocrLineReview,
      residualPersonSpans: residual.filter(finding => finding.type === 'PERSON_CANDIDATE') });
    const personAmbiguities = [...proseAmbiguities, ...residualPersonAmbiguities(personReview.original, privateText,
      residual.filter(finding => finding.type === 'PERSON_CANDIDATE' && (productChannel === 'standalone' ||
        !proseAmbiguities.some(candidate => finding.start >= candidate.anonymized_start && finding.end <= candidate.anonymized_end))),
      { productChannel, ...(productChannel === 'standalone' ? { proseAmbiguities } : {}) })];
    // A known surname alias may survive only inside an already source-bound
    // open choice. This is a private pending draft, NOT an allowlist: Keep still
    // fails the unchanged final dictionary gate unless the alias is really gone.
    const hardResidual = residual.filter(finding => finding.type !== 'PERSON_CANDIDATE');
    if (hardResidual.some(finding => productChannel !== 'standalone' || finding.type !== 'RESIDUAL_ENTITY' ||
        finding.dictionary_type !== 'PERSON_ALIAS' || !Number.isSafeInteger(finding.start) ||
        !Number.isSafeInteger(finding.end) || finding.start < 0 || finding.end <= finding.start ||
        finding.end > privateText.length || privateText.slice(finding.start, finding.end) !== finding.text ||
        !personAmbiguities.some(candidate => finding.start >= candidate.anonymized_start &&
          finding.end <= candidate.anonymized_end)))
      throw Object.assign(new SafeError('Die private Textfassung enthält nicht sicher prüfbare direkte Identifikatoren.'), { code: 'RESIDUAL_PII' });
    return { organizationAmbiguities, personAmbiguities, residual };
  };
  let review = reviewOf(anon.text);
  // RC178 review R-027. A credential label that is not the first word of its
  // line ("WLAN-Passwort: …", "…, Passwort: …") binds the token behind it.
  // The token is replaced here and not in the engine: by now every other rule
  // has read the line as before, and the open person hints are back in the
  // text. The review above is exactly what was computed before this rule
  // existed. A token that belongs to something still open or reported there
  // keeps its text ("Passwort: Hans Müller" with an open hint for that name).
  // And the replacement is kept only if the same review of the new text ends
  // with the same open choices: a marker more can make a person hint on a
  // repeated line impossible to locate, which used to stop the document. In
  // that case the text stays as it was, with the credential as visible as
  // before this rule.
  const inlineCredentials = findInlineCredentialSpans(anon.text);
  if (inlineCredentials.length) {
    const pending = review.personAmbiguities.map(candidate => ({ start: candidate.anonymized_start, end: candidate.anonymized_end }));
    for (const finding of review.residual) {
      if (Number.isSafeInteger(finding.start) && Number.isSafeInteger(finding.end)) pending.push({ start: finding.start, end: finding.end });
      else if (typeof finding.text === 'string' && finding.text) {
        for (let at = anon.text.indexOf(finding.text); at >= 0; at = anon.text.indexOf(finding.text, at + 1))
          pending.push({ start: at, end: at + finding.text.length });
      }
    }
    const free = span => !pending.some(range => range.start < span.end && span.start < range.end);
    // A value in quotation marks can take in an open finding further back in
    // it. Then its first token is replaced, as it was before quoted values
    // were read whole; giving up the value would leave more of it visible.
    const firstToken = span => {
      const token = /^\S+/u.exec(anon.text.slice(span.start, span.end))?.[0] || '';
      return token.length < span.end - span.start && /[\p{L}\p{N}]/u.test(token) ? { ...span, end: span.start + token.length } : null;
    };
    const edits = inlineCredentials.map(span => free(span) ? span : firstToken(span)).filter(span => span && free(span))
      .map(span => ({ start: span.start, end: span.end, original: anon.text.slice(span.start, span.end),
        replacement: span.replacement, kind: 'CREDENTIAL' }));
    if (edits.length) {
      const replaced = applyEdits(anon.text, edits);
      const sameChoices = (left, right) => left.length === right.length && left.every((candidate, index) =>
        candidate.type === right[index].type && candidate.original_start === right[index].original_start &&
        candidate.original_end === right[index].original_end);
      let withCredentials = null;
      try { withCredentials = reviewOf(replaced); } catch (error) {
        if (!['AMBIGUITY_REVIEW_REQUIRED', 'RESIDUAL_PII'].includes(error?.code)) throw error;
      }
      if (withCredentials && sameChoices(review.personAmbiguities, withCredentials.personAmbiguities) &&
          review.organizationAmbiguities.length === withCredentials.organizationAmbiguities.length) {
        if (transform) transform.append('inline-credentials', anon.text, replaced, edits);
        anon.text = replaced;
        review = withCredentials;
      }
    }
  }
  const { organizationAmbiguities, personAmbiguities } = review;
  const ambiguities = [...organizationAmbiguities, ...personAmbiguities];
  const binding = createPersonReviewBinding(anon.text, ambiguities, { productChannel, allowOrganizationReview: productChannel === 'standalone' });
  function confirmReview(decisions, redactions, resultText, phase) {
    binding.confirm(decisions, redactions, resultText);
    if (transform) transform.append(phase, anon.text, resultText,
      [...redactions].sort((a, b) => a.start - b.start || a.end - b.end).map(edit => ({ start: edit.start, end: edit.end,
        original: anon.text.slice(edit.start, edit.end), replacement: edit.replacement || '[MANUAL_REDACTION]',
        kind: /^\[PERSON_/u.test(edit.replacement || '') ? 'PERSON' :
          /^\[(?:UNTERNEHMEN|ORGANISATION)_/u.test(edit.replacement || '') ? 'ORGANIZATION' : 'MANUAL_REDACTION' })));
  }
  const draft = Object.freeze({ original_text: personReview.original, anonymized_text: anon.text, profile,
    detected_identifiers: anon.entityCount, ambiguities,
    ...(productChannel === 'standalone' ? { allowOrganizationReview: true } : {}),
    confirmPersonReview(decisions, redactions, resultText) {
      confirmReview(decisions, redactions, resultText, 'human-review');
    },
    confirmAutomaticReview(decisions, redactions, resultText) {
      if (productChannel !== 'standalone' || decisions.some(choice => choice.decision !== 'redact')) throw invalid();
      confirmReview(decisions, redactions, resultText, 'automatic-review');
    },
    replacementForAmbiguity(candidate, kind = 'PERSON') {
      if (!['person_prose_ambiguous', 'person_residual_ambiguous'].includes(candidate?.type) || candidate.replacement_kind !== 'PERSON')
        throw new SafeError('Die lokale Mehrdeutigkeitsentscheidung ist ungültig.');
      if (kind !== 'PERSON' && !(kind === 'ORG' && productChannel === 'standalone'))
        throw new SafeError('Der gewählte Entitätstyp ist für diesen Produktweg nicht erlaubt.');
      return registry.assign(kind, personReview.original.slice(candidate.original_start, candidate.original_end));
    }, technical_review_required: technicalReviewRequired });
  const value = Object.freeze({ draft, profile, entityCount: anon.entityCount, passes: anon.passes,
    reidentificationRisk: anon.reidentificationRisk, organizationAmbiguities, personAmbiguities, ambiguities });
  operations.set(value, { anon, personReview, transform, binding, fieldContext, fieldOptions, profile, productChannel,
    sourceOriginal, resolved: false });
  return value;
}

async function resolveTextPrivacyReview(value, reviewText, { checkAbort = () => {}, reviewPolicy = 'manual' } = {}) {
  const state = operations.get(value);
  if (!state || state.resolved) throw invalid();
  if (!['manual', 'automatic-conservative'].includes(reviewPolicy) ||
      reviewPolicy === 'automatic-conservative' && state.productChannel !== 'standalone') throw invalid();
  if (reviewPolicy === 'automatic-conservative')
    reviewText = require('./batch-review-policy').conservativelyReviewedBatchText;
  if (value.ambiguities.length && !reviewText)
    throw Object.assign(new SafeError('Mehrdeutige Personen- oder Organisationsnamen benötigen eine lokale Entscheidung vor der Freigabe.'), { code: 'AMBIGUITY_REVIEW_REQUIRED' });
  let text = state.anon.text;
  if (reviewText) {
    const result = await reviewText(value.draft); checkAbort();
    if (!result || typeof result.text !== 'string') throw invalid();
    if (result.text.length > LIMITS.MAX_TEXT_CHARS) throw new SafeError('Die lokal bearbeitete Fassung ist zu groß.');
    text = result.text;
  }
  state.resolved = true; state.reviewedText = text;
  return text;
}

function finalizeTextPrivacyReview(value, reviewedText, { prefix, suffix }) {
  const state = operations.get(value);
  if (!state || !state.resolved || state.reviewedText !== reviewedText || typeof prefix !== 'string' || typeof suffix !== 'string') throw invalid();
  const { anon, personReview, transform, binding, fieldContext, fieldOptions, profile } = state;
  const reviewedPersonCandidates = binding.forPublication(prefix, reviewedText, suffix), markdown = prefix + reviewedText + suffix;
  const residual = pii.scanResidual(markdown, profile, anon.dictionary, { ...fieldOptions,
    strongPersonAnchor: anon.strongPersonAnchor, originalSourceText: personReview.original, reviewedPersonCandidates });
  if (residual.length) throw Object.assign(new SafeError(`Finale Markdown-Datei hat den Residual-Gate nicht bestanden (${[...new Set(residual.map(x => x.type))].sort().join(', ')}).`), { code: 'RESIDUAL_PII' });
  if (transform) transform.append('publication-frame', reviewedText, markdown, [
    ...(prefix ? [{ start: 0, end: 0, original: '', replacement: prefix, kind: 'TECHNICAL' }] : []),
    ...(suffix ? [{ start: reviewedText.length, end: reviewedText.length, original: '', replacement: suffix, kind: 'TECHNICAL' }] : [])]);
  const context = { profile, dictionary: anon.dictionary,
    ...(Object.hasOwn(fieldOptions, 'contentOptions') ? { person_field_policy: fieldContext.policy } : {}),
    strong_person_anchor: anon.strongPersonAnchor === true, ruleset: PRIVACY_RULESET_VERSION, credential_policy: CREDENTIAL_CONTEXT_POLICY_VERSION,
    publication_frame: { prefix, suffix },
    reviewed_ranges: reviewedPersonRanges(reviewedPersonCandidates, canonicalizeRenderedText(markdown, fieldContext.policy)).map(range => ({
      start: range.start + prefix.length - canonicalizeRenderedText(prefix, fieldContext.policy).length,
      end: range.end + prefix.length - canonicalizeRenderedText(prefix, fieldContext.policy).length })) };
  return Object.freeze({ markdown, original_text: state.sourceOriginal, dictionary: anon.dictionary,
    strong_person_anchor: anon.strongPersonAnchor === true, reviewed_person_candidates: reviewedPersonCandidates,
    transform_trace: transform ? transform.finish(markdown) : null, verification_context: context });
}

module.exports = Object.freeze({ reservePersonReviewCandidates, prepareTextPrivacyReview, resolveTextPrivacyReview, finalizeTextPrivacyReview });
