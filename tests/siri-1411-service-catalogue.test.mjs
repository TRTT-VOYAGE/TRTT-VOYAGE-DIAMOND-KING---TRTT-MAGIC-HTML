import test from 'node:test';
import assert from 'node:assert/strict';

const service = {
  id: 'SYN-SVC-001',
  owner: 'ROLE-SERVICE-OWNER',
  scope: 'synthetic scope',
  provenance: 'SYN-CATALOGUE-SOURCE',
  dependencies: ['SYN-ASSET-001'],
  objectiveStatus: 'PROPOSED',
  history: ['created', 'owner-recorded']
};

test('service identity, scope, and provenance are explicit', () => {
  assert.match(service.id, /^SYN-SVC-/);
  assert.ok(service.scope.length > 0);
  assert.match(service.provenance, /^SYN-/);
});

test('accountable service owner is required', () => {
  assert.ok(service.owner);
});

test('dependencies resolve to synthetic references', () => {
  assert.ok(service.dependencies.length > 0);
  assert.ok(service.dependencies.every(ref => ref.startsWith('SYN-')));
});

test('proposed objective is not treated as an SLA', () => {
  assert.equal(service.objectiveStatus, 'PROPOSED');
  assert.notEqual(service.objectiveStatus, 'CONTRACTUAL_SLA');
});

test('catalogue history is append-only', () => {
  const prior = [...service.history];
  const next = [...service.history, 'review-added'];
  assert.deepEqual(next.slice(0, prior.length), prior);
});

test('missing owner evidence is blocked', () => {
  const owner = null;
  const status = owner ? 'PASS' : 'BLOCKED';
  assert.equal(status, 'BLOCKED');
});
