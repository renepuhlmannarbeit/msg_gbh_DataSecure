'use strict';

const { SafeError } = require('../plugins/data-secure/server/runtime');
const { createBatchExecutorRunner } = require('../plugins/data-secure/server/gateway/batch-executor-runner');
const batchFacade = require('../plugins/data-secure/server/gateway/batch');
const { createSuite } = require('./helpers');

const { test, testAsync, done, assert } = createSuite('Batch executor runner boundary');
const token = 'e'.repeat(64);
const pid = 4242;

test('only explicitly recoverable technical conversion causes belong to the production retry policy', () => {
  assert.deepEqual(
    batchFacade._test.retryableErrorCodes.filter(code => code.startsWith('CONVERSION_')).sort(),
    ['CONVERSION_ARCHITECTURE_INVALID', 'CONVERSION_DEPENDENCY_MISSING',
      'CONVERSION_EXECUTABLE_DENIED', 'CONVERSION_EXECUTABLE_MISSING',
      'CONVERSION_START_FAILED', 'CONVERSION_TIMEOUT']
  );
  for (const code of ['CONVERSION_ISOLATION_UNAVAILABLE', 'CONVERSION_LIMIT_SETUP_FAILED',
    'CONVERSION_TERMINATION_UNCONFIRMED']) {
    assert.ok(!batchFacade._test.retryableErrorCodes.includes(code));
  }
});

function progress(overrides = {}) {
  return {
    completed: 0,
    remaining: 0,
    delivery_pending: 0,
    mapping_pending: 0,
    deferred_review: 0,
    retryable: 0,
    complete: false,
    ...overrides
  };
}

function fixture(options = {}) {
  const events = [];
  const preparedRun = { opaque: true };
  let current = { schema: 'datasecure-batch/4', ...(options.state || {
    token,
    local_executor_pid: pid,
    items: [{}],
    io_summary: {},
    progress: progress()
  }) };
  let reads = 0;
  const projections = [];
  let processCalls = 0;
  let finalizeCalls = 0;
  let stoppedMappings = 0;
  let cleaned = 0;

  const { runLocalBatchExecutor } = createBatchExecutorRunner({
    SafeError,
    currentPid: () => pid,
    readState(value) {
      reads++;
      events.push(`read:${reads}:${value}`);
      if (options.failReadAt === reads) throw new Error(`READ_${reads}_FAILED`);
      return current;
    },
    writeState(value) {
      events.push('write');
      if (options.failWrite) throw new Error('WRITE_FAILED');
      current = value;
    },
    liveLocalExecutor(value) {
      events.push('live');
      return options.live !== false && value.local_executor_pid !== undefined;
    },
    publicProgress(value, projection) {
      events.push('progress');
      projections.push(projection);
      return { ...value.progress };
    },
    ...(options.writeTerminalEvidence ? { writeTerminalEvidence(value) {
      events.push('evidence');
      return options.writeTerminalEvidence(value, current);
    } } : {}),
    prepareProcessingRun(deps) {
      events.push('prepare');
      assert.strictEqual(deps.marker, options.marker);
      if (options.failPrepare) throw options.prepareError || new Error('PREPARE_FAILED');
      return preparedRun;
    },
    incrementPrivateIoSummary(summary, key) {
      events.push(`increment:${key}`);
      assert.strictEqual(summary, current.io_summary);
      return options.incrementChanged !== false;
    },
    async processBatchNext(value, deps) {
      processCalls++;
      events.push(`process:${processCalls}`);
      assert.strictEqual(value, token);
      const conversion = current.schema === 'datasecure-batch/5' && current.processing_mode === 'markdown-only' &&
        current.product_channel === 'standalone';
      assert.strictEqual(deps.preparedRun, conversion ? undefined : preparedRun);
      assert.strictEqual(deps.executorPid, Number(options.executorPid ?? pid));
      if (options.failProcessAt === processCalls) throw options.processError || new Error('PROCESS_FAILED');
      const result = options.process
        ? await options.process(processCalls, current, events)
        : progress();
      current.progress = { ...result };
      return result;
    },
    finalizePublishedPackageLocally(value, packageId, deps) {
      finalizeCalls++;
      events.push(`finalize:${packageId}:${finalizeCalls}`);
      assert.strictEqual(value, token);
      assert.strictEqual(deps.preparedRun, preparedRun);
      assert.strictEqual(deps.executorPid, Number(options.executorPid ?? pid));
      if (options.failFinalizeAt === finalizeCalls) throw new Error('FINALIZE_FAILED');
      const result = options.finalize
        ? options.finalize(finalizeCalls, packageId, current, events)
        : progress();
      current.progress = { ...result };
      return result;
    },
    releaseLocalBatchExecutor(value, executorPid) {
      events.push(`release:${value}:${executorPid}`);
      if (options.failRelease) throw new Error('RELEASE_FAILED');
      if (options.onRelease) options.onRelease(current);
      return options.releaseResult !== false;
    },
    appendMapping() { stoppedMappings++; events.push('stopped-mapping'); },
    cleanupTerminalWorkCopy() { cleaned++; events.push('cleanup'); },
    retryableCodes: options.retryableCodes || new Set(['CONVERSION_TIMEOUT']),
    pauseRequested: options.pauseRequested,
    deliveryPendingStatus: 'delivery_pending',
    maxBatchFiles: options.maxBatchFiles || 100
  });

  return {
    events,
    preparedRun,
    run: () => runLocalBatchExecutor(token, {
      marker: options.marker,
      preparedRun: { forged: true },
      ...(options.executorPid === undefined ? {} : { executorPid: options.executorPid })
    }),
    counts: () => ({ reads, processCalls, finalizeCalls }),
    projections,
    stoppedMappings: () => stoppedMappings,
    cleaned: () => cleaned,
    state: () => current,
    setState(value) { current = value; }
  };
}

testAsync('a pause-control read failure preserves every unstarted source and releases the lease', async () => {
  const value = fixture({
    state: { token, local_executor_pid: pid, product_channel: 'standalone', items: [{ status: 'pending' }],
      io_summary: {}, progress: progress({ remaining: 1 }) },
    pauseRequested() { throw Object.assign(new Error('STANDALONE_PAUSE_CONTROL_FAILED'), { code: 'STANDALONE_PAUSE_CONTROL_FAILED' }); }
  });
  await assert.rejects(value.run(), error => error.code === 'STANDALONE_PAUSE_CONTROL_FAILED');
  assert.equal(value.state().items[0].status, 'pending');
  assert.equal(value.counts().processCalls, 0);
  assert.equal(value.stoppedMappings(), 0);
  assert.equal(value.cleaned(), 0);
  assert.ok(value.events.includes(`release:${token}:${pid}`));
});

testAsync('lease ownership is proven before progress, preparation or release', async () => {
  for (const options of [
    { live: false },
    { state: { token, local_executor_pid: pid + 1, items: [], io_summary: {}, progress: progress() } }
  ]) {
    const value = fixture(options);
    await assert.rejects(value.run(), /keine gültige Ausführungsberechtigung/);
    assert.deepStrictEqual(value.events, [`read:1:${token}`, 'live']);
  }

  const normalized = fixture({
    executorPid: String(pid),
    state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress() }
  });
  await normalized.run();
  assert.ok(normalized.events.includes(`release:${token}:${pid}`));
});

testAsync('preparation and maintenance run once before all batch work', async () => {
  const value = fixture({
    marker: 'caller-marker',
    state: {
      token,
      local_executor_pid: pid,
      items: [{ status: 'pending' }, { status: 'pending' }],
      io_summary: {},
      progress: progress({ remaining: 1 })
    },
    process: () => progress({ remaining: 0, completed: 1 })
  });
  await value.run();
  assert.deepStrictEqual(value.events.slice(0, 6), [
    `read:1:${token}`,
    'live',
    'progress',
    'prepare',
    'increment:batch_maintenance_runs',
    'write'
  ]);
  assert.strictEqual(value.events.filter((event) => event === 'prepare').length, 1);
  assert.strictEqual(value.events.filter((event) => event.startsWith('increment:')).length, 1);

  const unchanged = fixture({
    incrementChanged: false,
    state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress() }
  });
  await unchanged.run();
  assert.strictEqual(unchanged.events.includes('write'), false);
});

testAsync('delivery, mapping and normal work keep their strict priority', async () => {
  const value = fixture({
    state: {
      token,
      local_executor_pid: pid,
      items: [{ status: 'delivery_pending', package_id: 'old-package' }],
      io_summary: {},
      progress: progress({ delivery_pending: 1, mapping_pending: 1, remaining: 1 })
    },
    finalize: (call) => call === 1
      ? progress({ mapping_pending: 1, remaining: 1 })
      : progress({ completed: 1 }),
    process: (call) => call === 1
      ? progress({ remaining: 1 })
      : { ...progress({ completed: 1, delivery_pending: 1 }), package_id: 'new-package' }
  });
  await value.run();
  assert.deepStrictEqual(
    value.events.filter((event) => event.startsWith('finalize:') || event.startsWith('process:')),
    ['finalize:old-package:1', 'process:1', 'process:2', 'finalize:new-package:2']
  );

  const stale = fixture({
    state: {
      token,
      local_executor_pid: pid,
      items: [{ status: 'pending' }],
      io_summary: {},
      progress: progress({ delivery_pending: 1, remaining: 1 })
    }
  });
  await stale.run();
  assert.deepStrictEqual(stale.counts(), { reads: 3, processCalls: 0, finalizeCalls: 0 });
});

testAsync('both no-progress gates stop without a busy loop', async () => {
  const mapping = fixture({
    state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress({ mapping_pending: 1, remaining: 1 }) },
    process: () => progress({ mapping_pending: 1, remaining: 99, completed: 50 })
  });
  await mapping.run();
  assert.strictEqual(mapping.counts().processCalls, 1);

  const normal = fixture({
    state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress({ remaining: 1 }) },
    process: () => progress({ remaining: 1, deferred_review: 7 })
  });
  await normal.run();
  assert.strictEqual(normal.counts().processCalls, 1);
});

testAsync('unconfirmed wide privacy converter termination stops every unstarted item before another process launches', async () => {
  const value = fixture({
    state: {
      schema: 'datasecure-batch/4', processing_mode: 'markdown-and-anonymize', product_channel: 'standalone',
      token, local_executor_pid: pid,
      items: [{ status: 'processing', name: 'first.pdf' }, { status: 'pending', name: 'second.txt' }],
      io_summary: {}, progress: progress({ remaining: 2 })
    },
    process: () => ({ ...progress({ remaining: 1 }), error: 'CONVERSION_TERMINATION_UNCONFIRMED' })
  });
  const result = await value.run();
  assert.equal(result.ok, false);
  assert.equal(result.error, 'CONVERSION_TERMINATION_UNCONFIRMED');
  assert.equal(value.counts().processCalls, 1);
  assert.equal(value.stoppedMappings(), 1);
  assert.equal(value.events.filter(event => event.startsWith('process:')).length, 1);

  const conversion = fixture({
    state: {
      schema: 'datasecure-batch/5', processing_mode: 'markdown-only', product_channel: 'standalone',
      token, local_executor_pid: pid,
      items: [{ status: 'pending', name: 'second.pdf' }],
      io_summary: {}, progress: progress({ remaining: 1 })
    },
    process: () => ({ ...progress({ remaining: 1 }), error: 'CONVERSION_TERMINATION_UNCONFIRMED' })
  });
  await conversion.run();
  assert.strictEqual(conversion.state().items[0].local_mapping_exported, true);
  assert.strictEqual(conversion.stoppedMappings(), 0,
    'a stopped pure conversion has no mapping projection to repair');
});

testAsync('actual converter closure and SafeError cause compose with the two-source executor stop', async () => {
  const { createParentModel, CONTENT_OPTIONS } = require('./lib/conversion-parent-model.cjs');
  const { createMarkdownExtraction } = require('../plugins/data-secure/server/standalone/markdown-contract');
  const { preserveOpaqueErrorCode, classifyPrepublicationError } = require('../plugins/data-secure/server/gateway/prepublication-error');
  for (const platform of ['win32', 'darwin', 'linux']) {
    const value = fixture({ state: { schema: 'datasecure-batch/4', processing_mode: 'markdown-and-anonymize',
      product_channel: 'standalone', token, local_executor_pid: pid, io_summary: {},
      items: [{ status: 'processing', name: 'first.pdf' }, { status: 'pending', name: 'second.txt' }],
      progress: progress({ remaining: 2 }) },
    async process() {
      const parent = createParentModel({ platform });
      parent.send({ schema: 'datasecure-conversion-unit/1', sequence: 1, index: 0,
        result: createMarkdownExtraction({ source_type: 'pdf', content_options: CONTENT_OPTIONS,
          markdown: 'Own synthetic completed unit', coverage: { status: 'incomplete', reason_codes: ['SOURCE_COVERAGE_UNVERIFIED'] } }) });
      parent.tick(1000); parent.child.stderr.emit('data', Buffer.alloc(64 * 1024 + 1));
      parent.close(null, 'SIGTERM');
      let failure; try { await parent.promise; assert.fail('unconfirmed end cannot publish'); } catch (error) { failure = error; }
      const wrapped = preserveOpaqueErrorCode(failure, new SafeError('fixed safe message'));
      assert.deepEqual(wrapped.cause, { code: 'CONVERSION_OUTPUT_LIMIT' });
      const classification = classifyPrepublicationError(wrapped, new Set(['CONVERSION_TIMEOUT']));
      assert.equal(classification.retryable, false);
      return { ...progress({ remaining: 1 }), error: classification.code };
    } });
    const result = await value.run();
    assert.equal(result.error, 'CONVERSION_TERMINATION_UNCONFIRMED');
    assert.equal(value.counts().processCalls, 1); assert.equal(value.stoppedMappings(), 1);
    assert.ok(value.state().items.every(item => item.status !== 'pending'));
  }
});

testAsync('a new package is finalized immediately while zero remaining does no work', async () => {
  const published = fixture({
    state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress({ remaining: 1 }) },
    process: () => ({ ...progress({ completed: 1, delivery_pending: 1 }), package_id: 'published-package' }),
    finalize: () => progress({ completed: 1 })
  });
  await published.run();
  assert.deepStrictEqual(
    published.events.filter((event) => event.startsWith('process:') || event.startsWith('finalize:')),
    ['process:1', 'finalize:published-package:1']
  );

  const finished = fixture({
    state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress() }
  });
  await finished.run();
  assert.deepStrictEqual(finished.counts(), { reads: 2, processCalls: 0, finalizeCalls: 0 });
});

testAsync('the hard item-derived step budget bounds apparent progress', async () => {
  const value = fixture({
    state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress({ mapping_pending: 1 }) },
    process: (call) => progress({ mapping_pending: call + 1 })
  });
  await value.run();
  assert.strictEqual(value.counts().processCalls, 6);
  assert.strictEqual(value.events.filter((event) => event.startsWith('release:')).length, 1);

  const oversized = fixture({
    maxBatchFiles: 1,
    state: { token, local_executor_pid: pid, items: [{}, {}], io_summary: {}, progress: progress({ mapping_pending: 1 }) }
  });
  await assert.rejects(oversized.run(), /Stapelzustand ist ungültig/);
  assert.strictEqual(oversized.counts().processCalls, 0);
  assert.strictEqual(oversized.events.filter((event) => event.startsWith('release:')).length, 1);
});

testAsync('every post-claim failure releases once and success uses fresh final progress', async () => {
  for (const options of [
    { failPrepare: true, expected: 'PREPARE_FAILED' },
    { failWrite: true, expected: 'WRITE_FAILED' },
    {
      state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress({ remaining: 1 }) },
      failProcessAt: 1,
      expected: 'PROCESS_FAILED'
    },
    {
      state: {
        token,
        local_executor_pid: pid,
        items: [{ status: 'delivery_pending', package_id: 'package' }],
        io_summary: {},
        progress: progress({ delivery_pending: 1 })
      },
      failFinalizeAt: 1,
      expected: 'FINALIZE_FAILED'
    }
  ]) {
    const value = fixture(options);
    await assert.rejects(value.run(), new RegExp(options.expected));
    assert.strictEqual(value.events.filter((event) => event.startsWith('release:')).length, 1);
  }

  const unreleased = fixture({
    releaseResult: false,
    state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress() }
  });
  await assert.rejects(unreleased.run(), /nicht sicher freigeben/);
  assert.strictEqual(unreleased.events.filter((event) => event.startsWith('release:')).length, 1);

  const completed = fixture({
    state: { token, local_executor_pid: pid, items: [{}], io_summary: {}, progress: progress({ remaining: 1 }) },
    process: () => ({ ...progress({ remaining: 1 }), secret_name: 'René Beispiel', package_id: null }),
    onRelease: (current) => { current.progress = progress({ completed: 7, complete: true }); }
  });
  const result = await completed.run();
  assert.deepStrictEqual(result, {
    ok: true,
    ...progress({ completed: 7, complete: true }),
    raw_content_sent_to_claude: false
  });
  const releaseIndex = completed.events.findIndex((event) => event.startsWith('release:'));
  assert.ok(releaseIndex >= 0 && completed.events[releaseIndex + 1].startsWith('read:'));
  assert.strictEqual(JSON.stringify(result).includes('René Beispiel'), false);

  assert.strictEqual(typeof batchFacade.runLocalBatchExecutor, 'function');
});

testAsync('active known document failures stabilize but unstarted unknown conversion faults stay pending', async () => {
  const policyError = Object.assign(new Error('private detail'), { code: 'BATCH_PSEUDONYM_CONTEXT_UNAVAILABLE' });
  const anonymization = fixture({
    state: {
      schema: 'datasecure-batch/6', product_channel: 'standalone', token, local_executor_pid: pid,
      items: [{ id: 'a'.repeat(32), name: 'source.docx', status: 'processing' }],
      io_summary: {}, progress: progress({ remaining: 1 })
    },
    failProcessAt: 1,
    processError: policyError
  });
  await assert.rejects(anonymization.run(), (error) => error === policyError);
  const stopped = anonymization.state().items[0];
  assert.strictEqual(stopped.status, 'stopped');
  assert.strictEqual(stopped.checkpoint, 'stopped');
  assert.strictEqual(stopped.error_code, 'BATCH_PSEUDONYM_CONTEXT_UNAVAILABLE');
  assert.strictEqual(stopped.document_result.reason_code, stopped.error_code);
  assert.strictEqual(stopped.local_mapping_exported, true);
  assert.strictEqual(stopped.work_copy_cleanup_pending, false);
  assert.strictEqual(anonymization.stoppedMappings(), 1);
  assert.strictEqual(anonymization.cleaned(), 1);

  const conversion = fixture({
    state: {
      schema: 'datasecure-batch/5', processing_mode: 'markdown-only', product_channel: 'standalone',
      token, local_executor_pid: pid,
      items: [{ id: 'b'.repeat(32), name: 'source.pdf', status: 'pending' }],
      io_summary: {}, progress: progress({ remaining: 1 })
    },
    failProcessAt: 1
  });
  await assert.rejects(conversion.run(), /PROCESS_FAILED/);
  assert.strictEqual(conversion.state().items[0].status, 'pending');
  assert.strictEqual(conversion.state().items[0].local_mapping_exported, undefined,
    'an unstarted source receives no fabricated terminal mapping decision');
  assert.strictEqual(conversion.stoppedMappings(), 0, 'pure conversion never writes a mapping row');
});

testAsync('only catalogued transient worker failures remain resumable and exhaust their retry budget', async () => {
  let state = {
    schema: 'datasecure-batch/5', processing_mode: 'markdown-only', product_channel: 'standalone',
    token, local_executor_pid: pid,
    items: [{ id: 'c'.repeat(32), name: 'source.pdf', status: 'pending' }],
    io_summary: {}, progress: progress({ remaining: 1 })
  };
  for (let attempt = 1; attempt <= 3; attempt++) {
    state.local_executor_pid = pid;
    state.items[0].status = 'processing'; // real item claim, not an unstarted source
    const transient = Object.assign(new Error('timeout detail'), { code: 'CONVERSION_TIMEOUT' });
    const value = fixture({ state, failProcessAt: 1, processError: transient });
    await assert.rejects(value.run(), (error) => error === transient);
    state = value.state();
    assert.strictEqual(state.items[0].retry_failure_count, attempt);
    if (attempt < 3) {
      assert.strictEqual(state.items[0].status, 'retryable');
      state.items[0].status = 'pending';
      state.items[0].checkpoint = 'resumed';
    } else {
      assert.strictEqual(state.items[0].status, 'stopped');
      assert.strictEqual(state.items[0].error_code, 'RETRY_LIMIT_EXCEEDED');
    }
  }
});

testAsync('production start causes need explicit resume and stop after three failures without altering published work', async () => {
  const retryableCodes = new Set(batchFacade._test.retryableErrorCodes);
  for (const code of ['CONVERSION_EXECUTABLE_MISSING', 'CONVERSION_EXECUTABLE_DENIED',
    'CONVERSION_ARCHITECTURE_INVALID', 'CONVERSION_DEPENDENCY_MISSING']) {
    const published = { id: 'd'.repeat(32), name: 'released.md', status: 'completed',
      artifact_id: 'already-published', local_mapping_exported: true };
    const publishedBefore = JSON.stringify(published);
    let state = {
      schema: 'datasecure-batch/5', processing_mode: 'markdown-only', product_channel: 'standalone',
      token, local_executor_pid: pid,
      items: [published, { id: 'c'.repeat(32), name: 'source.pdf', status: 'pending' }],
      io_summary: {}, progress: progress({ remaining: 1 })
    };
    for (let attempt = 1; attempt <= 3; attempt++) {
      state.items[1].status = 'processing'; // explicit resumed item was actually claimed
      const failure = Object.assign(new Error('private native detail'), { code });
      const value = fixture({ state, retryableCodes, failProcessAt: 1, processError: failure });
      await assert.rejects(value.run(), error => error === failure);
      state = value.state();
      assert.strictEqual(value.counts().processCalls, 1, 'the runner never retries automatically');
      assert.strictEqual(JSON.stringify(state.items[0]), publishedBefore, 'committed work is unchanged');
      const item = state.items[1];
      assert.strictEqual(item.retry_failure_code, code);
      assert.strictEqual(item.retry_failure_count, attempt);
      if (attempt < 3) {
        assert.strictEqual(item.status, 'retryable');
        assert.strictEqual(item.error_code, code);
        // This represents the separately tested explicit continuation, not an
        // automatic retry by the executor or an instruction to bypass OS policy.
        item.status = 'pending';
        item.checkpoint = 'resumed';
      } else {
        assert.strictEqual(item.status, 'stopped');
        assert.strictEqual(item.error_code, 'RETRY_LIMIT_EXCEEDED');
        assert.strictEqual(value.cleaned(), 1);
      }
    }
  }
});

testAsync('production safety failures stop immediately and never become a retryable source', async () => {
  for (const code of ['CONVERSION_ISOLATION_UNAVAILABLE', 'CONVERSION_LIMIT_SETUP_FAILED',
    'CONVERSION_TERMINATION_UNCONFIRMED']) {
    const failure = Object.assign(new Error('private native detail'), { code });
    const value = fixture({
      state: { schema: 'datasecure-batch/5', processing_mode: 'markdown-only', product_channel: 'standalone',
        token, local_executor_pid: pid, items: [{ id: 'c'.repeat(32), name: 'source.pdf', status: 'processing' }],
        io_summary: {}, progress: progress({ remaining: 1 }) },
      retryableCodes: new Set(batchFacade._test.retryableErrorCodes), failProcessAt: 1, processError: failure
    });
    await assert.rejects(value.run(), error => error === failure);
    assert.strictEqual(value.counts().processCalls, 1);
    assert.strictEqual(value.state().items[0].status, 'stopped');
    assert.strictEqual(value.state().items[0].error_code, code);
    assert.strictEqual(value.state().items[0].retry_failure_count, undefined);
  }
});

testAsync('the worker boundary projects a bound content batch once and reconciles only a receipt that is not exported (R-042)', async () => {
  const skip = { skipResultProjection: true };
  const bound = (overrides = {}) => ({
    schema: 'datasecure-batch/7', product_channel: 'standalone', processing_mode: 'markdown-and-anonymize',
    standalone_document_review: true,
    content_options: { schema: 'datasecure-content-options/1', markdownOutput: 'content-v1', scanOcr: true, imageOcr: false },
    token, local_executor_pid: pid, items: [{ status: 'released' }], io_summary: {},
    progress: progress({ completed: 1, complete: true }), ...overrides
  });
  const boundary = (value) => {
    const release = value.events.findIndex((event) => event.startsWith('release:'));
    return value.events.slice(release + 1).map((event) => event.startsWith('read:') ? 'read' : event);
  };
  // Exported receipt: no reconcile, no second journal read, one projection.
  const exported = fixture({ state: bound({ terminal_evidence: { status: 'exported' } }),
    writeTerminalEvidence: () => assert.fail('an exported bound receipt is not reconciled again') });
  const result = await exported.run();
  assert.deepStrictEqual(boundary(exported), ['read', 'progress', 'progress']);
  assert.deepStrictEqual(exported.projections.slice(-2), [skip, undefined], 'completeness without results, then the one full projection');
  assert.strictEqual(result.complete, true); assert.strictEqual(result.ok, true);
  // Missing or pending receipt: reconciled exactly as before, then projected from the fresh journal.
  for (const marker of [undefined, { status: 'pending' }]) {
    let reconciled = 0;
    const open = fixture({ state: bound(marker ? { terminal_evidence: marker } : {}),
      writeTerminalEvidence(value, current) { reconciled++; assert.strictEqual(value, current); current.terminal_evidence = { status: 'exported' }; return true; } });
    await open.run();
    assert.strictEqual(reconciled, 1);
    assert.deepStrictEqual(boundary(open), ['read', 'progress', 'evidence', 'read', 'progress']);
    assert.deepStrictEqual(open.projections.slice(-2), [skip, undefined]);
  }
  // Not complete: nothing but the completeness check.
  const partial = fixture({ state: bound({ items: [{ status: 'released' }, { status: 'stopped' }], terminal_evidence: undefined,
    progress: progress({ completed: 1, retryable: 1 }) }), writeTerminalEvidence: () => assert.fail('not complete') });
  await partial.run();
  assert.deepStrictEqual(boundary(partial), ['read', 'progress']);
  assert.deepStrictEqual(partial.projections.slice(-1), [skip]);
  // Without a receipt writer the complete bound batch still returns the full projection.
  const bare = fixture({ state: bound({ terminal_evidence: { status: 'exported' } }) });
  await bare.run();
  assert.deepStrictEqual(boundary(bare), ['read', 'progress', 'progress']);
  assert.deepStrictEqual(bare.projections.slice(-2), [skip, undefined]);
  // Every other batch keeps the unchanged boundary: a pure conversion with content options and a
  // batch without them.
  for (const state of [bound({ processing_mode: 'markdown-only', terminal_evidence: { status: 'exported' } }),
    { token, local_executor_pid: pid, items: [{ status: 'released' }], io_summary: {}, progress: progress({ completed: 1, complete: true }),
      terminal_evidence: { status: 'exported' } }]) {
    let reconciled = 0;
    const general = fixture({ state, writeTerminalEvidence() { reconciled++; return true; } });
    await general.run();
    assert.strictEqual(reconciled, 1);
    assert.deepStrictEqual(boundary(general), ['read', 'progress', 'evidence', 'read', 'progress']);
    assert.deepStrictEqual(general.projections.slice(-2), [undefined, undefined]);
  }
});

done();
