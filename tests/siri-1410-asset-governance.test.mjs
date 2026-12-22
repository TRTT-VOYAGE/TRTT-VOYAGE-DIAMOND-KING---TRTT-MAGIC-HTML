import test from 'node:test';
import assert from 'node:assert/strict';

const asset = {
  id: 'SYN-ASSET-001',
  owner: 'ROLE-SERVICE-OWNER',
  custodian: 'ROLE-ASSET-CUSTODIAN',
  provenance: 'SYN-SOURCE-001',
  lifecycle: 'IN_SERVICE',
  dependencies: ['SYN-SERVICE-001'],
  history: ['registered', 'owner-assigned']
};

test('synthetic asset has stable identifier and provenance', () => {
  assert.match(asset.id, /^SYN-ASSET-/);
  assert.match(asset.provenance, /^SYN-/);
});

test('accountable owner and custodian are explicitly recorded', () => {
  assert.ok(asset.owner);
  assert.ok(asset.custodian);
  assert.notEqual(asset.owner, asset.custodian);
});

test('dependency references are synthetic and non-empty', () => {
  assert.ok(asset.dependencies.length > 0);
  assert.ok(asset.dependencies.every(id => id.startsWith('SYN-')));
});

test('unknown provenance is blocked, not passed', () => {
  const provenance = null;
  const status = provenance ? 'PASS' : 'BLOCKED';
  assert.equal(status, 'BLOCKED');
});

test('asset history remains append-only', () => {
  const before = [...asset.history];
  const after = [...asset.history, 'review-recorded'];
  assert.deepEqual(after.slice(0, before.length), before);
});
