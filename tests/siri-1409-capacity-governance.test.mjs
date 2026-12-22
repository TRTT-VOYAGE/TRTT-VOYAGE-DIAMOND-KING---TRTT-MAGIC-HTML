import test from 'node:test';
import assert from 'node:assert/strict';

const scenario = {
  id: 'SYN-CAP-001',
  demandUnit: 'requests/minute',
  forecastPeak: 720,
  capacityLimit: 900,
  confidence: 'MEDIUM',
  approval: 'DECISION_REQUIRED',
  history: ['forecast-created', 'constraint-reviewed']
};

test('synthetic forecast has explicit units and finite values', () => {
  assert.match(scenario.demandUnit, /requests\/minute/);
  assert.ok(Number.isFinite(scenario.forecastPeak));
  assert.ok(Number.isFinite(scenario.capacityLimit));
});

test('headroom calculation uses comparable synthetic units', () => {
  const headroom = scenario.capacityLimit - scenario.forecastPeak;
  assert.equal(headroom, 180);
  assert.ok(headroom >= 0);
});

test('forecast does not imply resource approval', () => {
  assert.equal(scenario.approval, 'DECISION_REQUIRED');
  assert.notEqual(scenario.approval, 'APPROVED_BY_OWNER');
});

test('unknown or missing capacity evidence is not a pass', () => {
  const evidence = undefined;
  const status = evidence === undefined ? 'NOT_TESTED' : 'PASS';
  assert.equal(status, 'NOT_TESTED');
});

test('history is append-only', () => {
  const prior = [...scenario.history];
  const next = [...scenario.history, 'owner-review-requested'];
  assert.deepEqual(next.slice(0, prior.length), prior);
});
