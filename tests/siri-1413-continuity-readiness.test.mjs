import test from 'node:test';
import assert from 'node:assert/strict';

const readiness = {
  id: 'SYN-READY-001',
  service: 'SYN-SVC-001',
  dependencies: ['SYN-ASSET-001'],
  proposedRto: '4h',
  proposedRpo: '1h',
  evidence: null,
  approval: 'PROPOSED',
  history: ['scenario-defined']
};

test('readiness record uses synthetic service and dependency references', () => {
  assert.match(readiness.service, /^SYN-/);
  assert.ok(readiness.dependencies.every(ref => ref.startsWith('SYN-')));
});

test('recovery objectives remain explicitly proposed', () => {
  assert.equal(readiness.approval, 'PROPOSED');
  assert.match(readiness.proposedRto, /h$/);
  assert.match(readiness.proposedRpo, /h$/);
});

test('missing evidence cannot support readiness PASS', () => {
  const status = readiness.evidence ? 'PASS' : 'NOT_TESTED';
  assert.equal(status, 'NOT_TESTED');
});

test('unknown dependency is blocked', () => {
  const known = new Set(['SYN-ASSET-001']);
  const unresolved = ['SYN-ASSET-UNKNOWN'].filter(ref => !known.has(ref));
  const status = unresolved.length ? 'BLOCKED' : 'PASS';
  assert.equal(status, 'BLOCKED');
});

test('readiness history remains append-only', () => {
  const previous = [...readiness.history];
  const next = [...readiness.history, 'owner-review-requested'];
  assert.deepEqual(next.slice(0, previous.length), previous);
});
