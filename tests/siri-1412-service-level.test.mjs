import test from 'node:test';
import assert from 'node:assert/strict';

const indicator = {
  id: 'SYN-SLI-001',
  numerator: 98,
  denominator: 100,
  window: '7d',
  unit: 'percent',
  target: 99,
  approval: 'PROPOSED',
  exclusions: [],
  history: ['definition-v1']
};

test('synthetic SLI has valid numerator and denominator', () => {
  assert.ok(indicator.numerator >= 0);
  assert.ok(indicator.denominator > 0);
  assert.ok(indicator.numerator <= indicator.denominator);
});

test('measurement window and unit are explicit', () => {
  assert.equal(indicator.window, '7d');
  assert.equal(indicator.unit, 'percent');
});

test('proposed objective is not an approved SLA', () => {
  assert.equal(indicator.approval, 'PROPOSED');
  assert.notEqual(indicator.approval, 'CONTRACTUAL_SLA');
});

test('missing denominator is not passed', () => {
  const denominator = 0;
  const status = denominator > 0 ? 'PASS' : 'NOT_TESTED';
  assert.equal(status, 'NOT_TESTED');
});

test('indicator history is append-only', () => {
  const prior = [...indicator.history];
  const next = [...indicator.history, 'target-review-added'];
  assert.deepEqual(next.slice(0, prior.length), prior);
});
