'use strict';

const { createBatchTerminalEvidence, validateMarker } = require('../plugins/data-secure/server/gateway/batch-terminal-evidence');
const { evidenceRecord } = require('../plugins/data-secure/server/gateway/batch-evidence');
const { releasedDocumentResult } = require('../plugins/data-secure/server/gateway/document-result-grade');
const {
  capturePackageIdentity,
  samePackageIdentity
} = require('../plugins/data-secure/server/gateway/package-identity');
const { createSuite } = require('./helpers');

const { test, done, assert } = createSuite('Batch terminal evidence coordinator');
const token = 'a'.repeat(64);

function state(status = 'released') {
  return {
    schema: 'datasecure-batch/1',
    token,
    created_at: '2026-08-26T10:00:00.000Z',
    profile: 'general',
    remove_images: false,
    items: [{ status }]
  };
}

function stateV2() {
  const documentResult = releasedDocumentResult({
    parserWarnings: [], visualResults: [], unreviewedVisualCount: 0, imagesRemovedByExplicitRequest: 0
  });
  return {
    ...state(),
    schema: 'datasecure-batch/2',
    items: [{ status: 'released', package_id: `ds_${'b'.repeat(32)}`, document_result: documentResult }]
  };
}

function identity(seed = '1') {
  const value = String(BigInt(Number.MAX_SAFE_INTEGER) + BigInt(seed));
  const file = { dev: value, ino: value, mtime_ms: value, size: value };
  return { schema: 'datasecure-package-identity/1', manifest: { ...file }, document: { ...file } };
}

function fixture(options = {}) {
  const events = [];
  const records = new Map();
  const outbox = new Map();
  let durable = structuredClone(options.state || state());
  let writeNumber = 0;
  const currentIdentity = options.currentIdentity || identity('2');
  const coordinator = createBatchTerminalEvidence({
    randomBytes: () => Buffer.from('00112233445566778899aabbccddeeff', 'hex'),
    nowIso: () => '2026-08-26T11:00:00.000Z',
    publicProgress(value) { return { complete: value.items.every((item) => ['released', 'stopped'].includes(item.status)) }; },
    publishedPackageRecord(packageId) {
      if (options.publishedPackageRecord) return options.publishedPackageRecord(packageId);
      const item = durable.items.find((candidate) => candidate.package_id === packageId);
      return item ? { state: 'verified', document_result: item.document_result } : { state: 'missing', document_result: null };
    },
    publishedPackageIdentityRecord(item) {
      if (options.publishedPackageIdentityRecord) return options.publishedPackageIdentityRecord(item);
      return samePackageIdentity(item?.package_identity, currentIdentity)
        ? { state: 'verified', document_result: item.document_result }
        : { state: 'unsafe', document_result: null };
    },
    capturePackageIdentity() {
      if (options.capturePackageIdentity) return options.capturePackageIdentity();
      return structuredClone(currentIdentity);
    },
    samePackageIdentity,
    writeState(value) {
      writeNumber++;
      events.push(`write:${value.terminal_evidence?.status || 'none'}`);
      if (options.failWriteBefore === writeNumber) throw new Error('WRITE_FAILED');
      durable = structuredClone(value);
      if (options.failWriteAfter === writeNumber) throw new Error('WRITE_UNCERTAIN');
    },
    evidenceRecord,
    createPendingEvidence(record) {
      events.push(`outbox:${record.receipt_id}`);
      const existing = outbox.get(record.receipt_id);
      if (existing && JSON.stringify(existing) !== JSON.stringify(record)) throw new Error('OUTBOX_CONFLICT');
      outbox.set(record.receipt_id, structuredClone(record));
    },
    listPendingEvidence() { return [...outbox.values()].map((record) => structuredClone(record)); },
    removePendingEvidence(record) {
      events.push(`remove:${record.receipt_id}`);
      if (options.failRemove) throw new Error('REMOVE_FAILED');
      outbox.delete(record.receipt_id);
    },
    appendEvidenceRecord(record) {
      events.push(`append:${record.receipt_id}`);
      if (options.failAppend && records.size === 0) throw new Error('APPEND_FAILED');
      const existing = records.get(record.receipt_id);
      if (existing && JSON.stringify(existing) !== JSON.stringify(record)) throw new Error('RECEIPT_CONFLICT');
      records.set(record.receipt_id, structuredClone(record));
      return existing === undefined;
    }
  });
  return {
    coordinator,
    events,
    records,
    outbox,
    durable: () => structuredClone(durable),
    reload() { return structuredClone(durable); }
  };
}

test('non-terminal batches create no marker, outbox or receipt', () => {
  for (const status of ['pending', 'processing', 'retryable', 'deferred_review', 'mapping_pending',
    'preflight_mapping_pending', 'delivery_pending']) {
    const value = fixture({ state: state(status) });
    const working = value.reload();
    assert.strictEqual(value.coordinator.reconcileTerminalEvidence(working), undefined);
    assert.strictEqual(working.terminal_evidence, undefined);
    assert.deepStrictEqual(value.events, []);
  }
});

test('best-effort writer preserves undefined for a non-terminal batch', () => {
  const value = fixture({ state: state('pending') });
  assert.strictEqual(typeof value.coordinator.writeTerminalEvidence, 'function');
  assert.strictEqual(value.coordinator.writeTerminalEvidence(value.reload()), undefined);
  assert.deepStrictEqual(value.events, []);
});

test('best-effort writer preserves successful and failed export results', () => {
  const successful = fixture();
  assert.strictEqual(successful.coordinator.writeTerminalEvidence(successful.reload()), true);

  const failed = fixture({ failAppend: true });
  assert.strictEqual(failed.coordinator.writeTerminalEvidence(failed.reload()), false);
  assert.strictEqual(failed.durable().items[0].status, 'released');
});

test('best-effort writer contains invalid markers and unexpected coordinator errors', () => {
  const invalid = state();
  invalid.terminal_evidence = { schema: 'bad', status: 'pending', receipt_id: 'f'.repeat(32), record: {} };
  const invalidValue = fixture({ state: invalid });
  const working = invalidValue.reload();
  assert.throws(() => invalidValue.coordinator.reconcileTerminalEvidence(structuredClone(working)), /Status des Batch-Nachweises/);
  assert.strictEqual(invalidValue.coordinator.writeTerminalEvidence(working), false);
  assert.deepStrictEqual(working, invalid);
  assert.deepStrictEqual(invalidValue.durable(), invalid);

  const unexpected = createBatchTerminalEvidence({
    publicProgress() { throw new Error('UNEXPECTED'); }
  });
  assert.strictEqual(unexpected.writeTerminalEvidence(state()), false);
});

test('best-effort writer treats exported evidence as authoritative despite cleanup failure', () => {
  const first = fixture();
  assert.strictEqual(first.coordinator.writeTerminalEvidence(first.reload()), true);
  const restarted = fixture({ state: first.durable(), failRemove: true });
  const eventOffset = restarted.events.length;
  assert.strictEqual(restarted.coordinator.writeTerminalEvidence(restarted.reload()), true);
  assert.ok(restarted.events.slice(eventOffset).every((event) => event.startsWith('remove:')));
  assert.strictEqual(restarted.events.some((event) => event.startsWith('append:')), false);
  assert.strictEqual(restarted.events.some((event) => event.startsWith('write:')), false);
});

test('an exported v2 receipt reuses its verified aggregate without reopening every package', () => {
  let packageReads = 0;
  const initial = stateV2();
  const value = fixture({
    state: initial,
    publishedPackageRecord(packageId) {
      packageReads++;
      const item = initial.items.find((candidate) => candidate.package_id === packageId);
      return item ? { state: 'verified', document_result: item.document_result } : { state: 'missing', document_result: null };
    }
  });
  assert.strictEqual(value.coordinator.writeTerminalEvidence(value.reload()), true);
  assert.strictEqual(packageReads, 1);
  assert.strictEqual(value.coordinator.writeTerminalEvidence(value.reload()), true);
  assert.strictEqual(packageReads, 1);
});

test('an exported v2 receipt fails closed when its current package identity is missing', () => {
  const first = fixture({ state: stateV2() });
  assert.strictEqual(first.coordinator.writeTerminalEvidence(first.reload()), true);
  const restarted = fixture({
    state: first.durable(),
    publishedPackageIdentityRecord: () => ({ state: 'missing', document_result: null })
  });
  assert.strictEqual(restarted.coordinator.writeTerminalEvidence(restarted.reload()), false);
});

test('exact bigint package identities need only bounded metadata reads', () => {
  const packageId = `ds_${'9'.repeat(32)}`;
  const calls = [];
  const stat = (kind) => ({
    dev: 9007199254740993n,
    ino: kind === 'manifest' ? 9007199254740995n : 9007199254740997n,
    size: 42n,
    mtimeMs: 9007199254740999n,
    isFile: () => kind !== 'package',
    isDirectory: () => kind === 'package',
    isSymbolicLink: () => false
  });
  const captured = capturePackageIdentity(packageId, {
    roots: () => ({ output: 'output' }),
    path: require('path'),
    io: {
      lstatSync(target, options) {
        calls.push({ target, options });
        if (String(target).endsWith('manifest.json')) return stat('manifest');
        if (String(target).endsWith('.md')) return stat('document');
        return stat('package');
      },
      readFileSync() { throw new Error('FULL_CONTENT_READ_FORBIDDEN'); }
    }
  });
  assert.strictEqual(captured.manifest.dev, '9007199254740993');
  assert.strictEqual(captured.manifest.ino, '9007199254740995');
  assert.strictEqual(captured.document.ino, '9007199254740997');
  assert.strictEqual(calls.length, 3);
  assert.ok(calls.every((call) => call.options?.bigint === true));
});

test('append failure leaves one durable pending intent and retry reuses its opaque id', () => {
  const first = fixture({ failAppend: true });
  const working = first.reload();
  assert.strictEqual(first.coordinator.reconcileTerminalEvidence(working), false);
  const pending = first.durable().terminal_evidence;
  assert.strictEqual(pending.status, 'pending');
  assert.strictEqual(pending.receipt_id, '00112233445566778899aabbccddeeff');
  assert.strictEqual(first.records.size, 0);
  assert.strictEqual(first.outbox.size, 1);

  const repaired = fixture({ state: first.durable() });
  repaired.outbox.set(pending.receipt_id, structuredClone(pending.record));
  assert.strictEqual(repaired.coordinator.reconcileTerminalEvidence(repaired.reload()), true);
  assert.strictEqual(repaired.records.size, 1);
  assert.strictEqual(repaired.durable().terminal_evidence.status, 'exported');
  assert.strictEqual(repaired.durable().terminal_evidence.receipt_id, pending.receipt_id);
  assert.strictEqual(repaired.outbox.size, 0);
});

test('crash after append but before exported commit deduplicates the same receipt on recovery', () => {
  const first = fixture({ failWriteBefore: 2 });
  assert.strictEqual(first.coordinator.reconcileTerminalEvidence(first.reload()), false);
  assert.strictEqual(first.durable().terminal_evidence.status, 'pending');
  assert.strictEqual(first.records.size, 1);
  const record = [...first.records.values()][0];

  const repaired = fixture({ state: first.durable() });
  repaired.records.set(record.receipt_id, structuredClone(record));
  repaired.outbox.set(record.receipt_id, structuredClone(record));
  assert.strictEqual(repaired.coordinator.reconcileTerminalEvidence(repaired.reload()), true);
  assert.strictEqual(repaired.records.size, 1);
  assert.strictEqual(repaired.durable().terminal_evidence.status, 'exported');
  const noOpEvents = repaired.events.length;
  assert.strictEqual(repaired.coordinator.reconcileTerminalEvidence(repaired.reload()), true);
  assert.ok(repaired.events.slice(noOpEvents).every((event) => event.startsWith('remove:')));
});

test('uncertain exported commit is authoritative after restart and never appends twice', () => {
  const first = fixture({ failWriteAfter: 2 });
  assert.strictEqual(first.coordinator.reconcileTerminalEvidence(first.reload()), false);
  assert.strictEqual(first.durable().terminal_evidence.status, 'exported');
  assert.strictEqual(first.records.size, 1);
  const restarted = fixture({ state: first.durable() });
  const record = [...first.records.values()][0];
  restarted.records.set(record.receipt_id, structuredClone(record));
  assert.strictEqual(restarted.coordinator.reconcileTerminalEvidence(restarted.reload()), true);
  assert.strictEqual(restarted.events.filter((event) => event.startsWith('append:')).length, 0);
  assert.strictEqual(restarted.records.size, 1);
});

test('outbox replay survives a removed journal and remains idempotent', () => {
  const value = fixture();
  const record = evidenceRecord(state(), '2026-08-26T11:00:00.000Z', 'f'.repeat(32));
  value.outbox.set(record.receipt_id, record);
  assert.deepStrictEqual(value.coordinator.repairPendingEvidenceOutbox(), { repaired: 1, failures: 0 });
  assert.strictEqual(value.records.size, 1);
  assert.strictEqual(value.outbox.size, 0);
  assert.deepStrictEqual(value.coordinator.repairPendingEvidenceOutbox(), { repaired: 0, failures: 0 });
  assert.strictEqual(value.records.size, 1);
});

test('invalid or content-bearing markers fail closed without changing terminal state', () => {
  const working = state();
  working.terminal_evidence = { schema: 'bad', status: 'pending', receipt_id: 'f'.repeat(32), record: {} };
  const value = fixture({ state: working });
  assert.throws(() => value.coordinator.reconcileTerminalEvidence(value.reload()), /Status des Batch-Nachweises/);
  assert.strictEqual(value.durable().items[0].status, 'released');
  assert.deepStrictEqual(value.events, []);
  assert.throws(() => validateMarker({ ...working.terminal_evidence, original_name: 'Alice Example' }));
});

test('marker and receipt expose no document, package, token, path or hash identifiers', () => {
  const value = fixture();
  assert.strictEqual(value.coordinator.reconcileTerminalEvidence(value.reload()), true);
  const encoded = JSON.stringify(value.durable().terminal_evidence);
  assert.doesNotMatch(encoded, /Alice|Example|package_id|batch_token|sha256|path|a{64}/iu);
});

// A bound content result (Standalone) has no stat identity; every capture is
// the full verified read. R-042: the receipt is built from the read before it.
function boundState(count = 3) {
  const documentResult = releasedDocumentResult({
    parserWarnings: [], visualResults: [], unreviewedVisualCount: 0, imagesRemovedByExplicitRequest: 0
  });
  return {
    schema: 'datasecure-batch/7', token, created_at: '2026-08-26T10:00:00.000Z', profile: 'general', remove_images: false,
    product_channel: 'standalone', processing_mode: 'markdown-and-anonymize', standalone_document_review: true,
    content_options: { schema: 'datasecure-content-options/1', markdownOutput: 'content-v1', scanOcr: true, imageOcr: false },
    output_naming_mode: 'neutral',
    items: Array.from({ length: count }, (_, index) => ({
      status: 'released', package_id: `ds_${String(index + 1).repeat(32)}`, document_result: structuredClone(documentResult)
    }))
  };
}
function boundReader(initial, change = () => undefined) {
  const reads = new Map();
  return {
    reads,
    total: () => [...reads.values()].reduce((sum, value) => sum + value, 0),
    read(packageId) {
      const number = (reads.get(packageId) || 0) + 1;
      reads.set(packageId, number);
      const item = initial.items.find((candidate) => candidate.package_id === packageId);
      const verified = { state: 'verified', document_result: structuredClone(item.document_result),
        publication_binding: { package_id: packageId, document_sha256: 'a'.repeat(64) } };
      return change(verified, packageId, number) || verified;
    }
  };
}

test('a bound content batch reads every result exactly twice for its receipt and builds it from the first read (R-042)', () => {
  const initial = boundState(3);
  const reader = boundReader(initial);
  const value = fixture({ state: initial, publishedPackageRecord: reader.read });
  assert.strictEqual(value.coordinator.writeTerminalEvidence(value.reload()), true);
  assert.deepStrictEqual([...reader.reads.values()], [2, 2, 2], 'one read before and one after, none while the record is created');
  assert.strictEqual(value.records.size, 1);
  const [record] = value.records.values();
  assert.deepStrictEqual(record.counts, { total: 3, released: 3, stopped: 0, retryable: 0, pending: 0 });
  assert.deepStrictEqual(record.grade_counts, { complete: 3, usable_with_omissions: 0, not_processed: 0, unavailable: 0 });
  assert.strictEqual(value.durable().terminal_evidence.status, 'exported');
  assert.strictEqual(value.durable().items.some((item) => Object.hasOwn(item, 'package_identity')), false, 'no stat identity is stored');
});

test('a bound content receipt still fails closed on every change between or within its two reads (R-042)', () => {
  const omitted = releasedDocumentResult({
    parserWarnings: [], visualResults: [{ status: 'review_required' }], unreviewedVisualCount: 0,
    imagesRemovedByExplicitRequest: 0
  });
  const target = `ds_${'2'.repeat(32)}`;
  const busy = Object.assign(new Error('STANDALONE_BUSY'), { code: 'STANDALONE_BUSY' });
  const cases = {
    'binding changes after the record': (record, packageId, number) => packageId === target && number === 2
      ? { ...record, publication_binding: { ...record.publication_binding, document_sha256: 'b'.repeat(64) } } : undefined,
    'grade changes after the record': (record, packageId, number) => packageId === target && number === 2
      ? { ...record, document_result: omitted } : undefined,
    'grade differs from the journal in the first read': (record, packageId, number) => packageId === target && number === 1
      ? { ...record, document_result: omitted } : undefined,
    'first read is not verified': (record, packageId, number) => packageId === target && number === 1
      ? { state: 'unsafe', document_result: null } : undefined,
    'second read is not verified': (record, packageId, number) => packageId === target && number === 2
      ? { state: 'unsafe', document_result: null } : undefined,
    'first read has no binding': (record, packageId, number) => packageId === target && number === 1
      ? { state: 'verified', document_result: record.document_result } : undefined,
    'the document control is busy': (_record, packageId, number) => { if (packageId === target && number === 2) throw busy; }
  };
  for (const [name, change] of Object.entries(cases)) {
    const initial = boundState(3);
    const reader = boundReader(initial, change);
    const value = fixture({ state: initial, publishedPackageRecord: reader.read });
    assert.strictEqual(value.coordinator.writeTerminalEvidence(value.reload()), false, name);
    assert.strictEqual(value.records.size, 0, name);
    assert.strictEqual(value.outbox.size, 0, name);
    assert.strictEqual(value.durable().terminal_evidence, undefined, name);
    assert.deepStrictEqual(value.events, [], name);
    assert.ok(Math.max(...reader.reads.values()) <= 2, name);
  }
});

test('a pending bound content receipt is re-derived from two reads and refuses a changed result (R-042)', () => {
  const initial = boundState(2);
  const first = fixture({ state: initial, publishedPackageRecord: boundReader(initial).read, failAppend: true });
  assert.strictEqual(first.coordinator.reconcileTerminalEvidence(first.reload()), false);
  const pending = first.durable();
  assert.strictEqual(pending.terminal_evidence.status, 'pending');
  const reader = boundReader(initial);
  const restarted = fixture({ state: pending, publishedPackageRecord: reader.read });
  assert.strictEqual(restarted.coordinator.reconcileTerminalEvidence(restarted.reload()), true);
  assert.deepStrictEqual([...reader.reads.values()], [2, 2]);
  assert.deepStrictEqual([...restarted.records.values()][0], pending.terminal_evidence.record);
  const omitted = releasedDocumentResult({
    parserWarnings: [], visualResults: [{ status: 'review_required' }], unreviewedVisualCount: 0,
    imagesRemovedByExplicitRequest: 0
  });
  for (const changedRead of [1, 2]) {
    const stale = boundReader(initial, (record, _packageId, number) => number === changedRead ? { ...record, document_result: omitted } : undefined);
    const again = fixture({ state: pending, publishedPackageRecord: stale.read });
    assert.strictEqual(again.coordinator.reconcileTerminalEvidence(again.reload()), false);
    assert.strictEqual(again.records.size, 0);
    assert.strictEqual(again.durable().terminal_evidence.status, 'pending');
  }
});

test('the final projection alone refuses a forged, stale or mismatching exported bound receipt (R-042)', () => {
  // The worker boundary no longer reconciles an exported bound receipt a second time; it relies on
  // this projection. Real projection, real marker validation, a reader in place of the result files.
  const { createBatchProgress } = require('../plugins/data-secure/server/gateway/batch-progress');
  const initial = boundState(3);
  const written = fixture({ state: initial, publishedPackageRecord: boundReader(initial).read });
  assert.strictEqual(written.coordinator.writeTerminalEvidence(written.reload()), true);
  const exported = written.durable();
  assert.strictEqual(exported.terminal_evidence.status, 'exported');
  function project(state, change) {
    const reader = boundReader(initial, change);
    const progress = createBatchProgress({ deliveryPendingStatus: 'delivery_pending', deferredReviewStatus: 'deferred_review',
      mappingPendingStatus: 'mapping_pending', observePauseRequested: () => assert.fail('a decided batch observes no pause'),
      publishedPackageRecord: (item) => reader.read(item.package_id) });
    return { facts: progress.publicProgress(state), reads: reader.total() };
  }
  const genuine = project(exported);
  assert.strictEqual(genuine.facts.complete, true); assert.strictEqual(genuine.facts.result_grades_verified, true);
  assert.deepStrictEqual(genuine.facts.result_grade_counts, { complete: 3, usable_with_omissions: 0, not_processed: 0, unavailable: 0 });
  assert.strictEqual(genuine.reads, 3, 'one read per result');
  const omitted = releasedDocumentResult({
    parserWarnings: [], visualResults: [{ status: 'review_required' }], unreviewedVisualCount: 0,
    imagesRemovedByExplicitRequest: 0
  });
  const marker = (change) => { const state = structuredClone(exported); change(state.terminal_evidence, state); return state; };
  const refused = {
    'bare forged marker': [marker((value, state) => { state.terminal_evidence = { status: 'exported' }; })],
    'marker of another receipt id': [marker((value) => { value.receipt_id = 'f'.repeat(32); })],
    'marker with a foreign record schema': [marker((value) => { value.record.schema = 'datasecure-batch-evidence/2'; })],
    'marker counts for fewer results': [marker((value) => { value.record.counts = { ...value.record.counts, total: 2, released: 2 };
      value.record.grade_counts = { ...value.record.grade_counts, complete: 2 }; })],
    'marker grades differ from the results': [marker((value) => { value.record.grade_counts = { complete: 2, usable_with_omissions: 1, not_processed: 0, unavailable: 0 }; })],
    'a result changed its grade after the receipt': [exported, (record, packageId) => packageId === initial.items[1].package_id ? { ...record, document_result: omitted } : undefined],
    'a result is no longer verified': [exported, (_record, packageId) => packageId === initial.items[2].package_id ? { state: 'unsafe', document_result: null } : undefined],
    'the document control is busy': [exported, () => { throw Object.assign(new Error('STANDALONE_BUSY'), { code: 'STANDALONE_BUSY' }); }]
  };
  for (const [name, [state, change]] of Object.entries(refused)) {
    const { facts } = project(state, change);
    assert.strictEqual(facts.complete, true, name);
    assert.strictEqual(facts.result_grades_verified, false, name);
    assert.deepStrictEqual(facts.result_grade_counts, { complete: 0, usable_with_omissions: 0, not_processed: 0, unavailable: 3 }, name);
  }
});

test('a v2 retry re-derives the sealed record and refuses a stale package grade', () => {
  const first = fixture({ state: stateV2(), failAppend: true });
  assert.strictEqual(first.coordinator.reconcileTerminalEvidence(first.reload()), false);
  const pending = first.durable();
  const mismatched = releasedDocumentResult({
    parserWarnings: [], visualResults: [{ status: 'review_required' }], unreviewedVisualCount: 0,
    imagesRemovedByExplicitRequest: 0
  });
  const restarted = fixture({
    state: pending,
    publishedPackageRecord: () => ({ state: 'verified', document_result: mismatched })
  });
  assert.strictEqual(restarted.coordinator.reconcileTerminalEvidence(restarted.reload()), false);
  assert.strictEqual(restarted.records.size, 0);
  assert.strictEqual(restarted.durable().terminal_evidence.status, 'pending');
});

done();
