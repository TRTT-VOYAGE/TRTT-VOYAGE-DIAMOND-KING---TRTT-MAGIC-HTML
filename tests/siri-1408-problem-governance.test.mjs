import test from 'node:test';
import assert from 'node:assert/strict';

const validProblem = {
  id: 'SYN-PROB-001',
  recurrenceRule: 'same-category >= 3 observations in 14 days',
  observations: 3,
  windowDays: 14,
  causeStatus: 'HYPOTHESIS',
  actionStatus: 'IMPLEMENTED',
  effectiveness: 'NOT_VERIFIED',
  history: ['registered', 'qualified', 'action-added']
};

test('synthetic problem record has explicit recurrence rule and window', () => {
  assert.ok(validProblem.id.startsWith('SYN-'));
  assert.match(validProblem.recurrenceRule, /14 days/);
  assert.equal(validProblem.observations, 3);
  assert.equal(validProblem.windowDays, 14);
});

test('implementation alone never implies verified effectiveness', () => {
  assert.equal(validProblem.actionStatus, 'IMPLEMENTED');
  assert.notEqual(validProblem.effectiveness, 'VERIFIED');
});

test('unverified causal explanation remains labelled as hypothesis', () => {
  assert.equal(validProblem.causeStatus, 'HYPOTHESIS');
});

test('history remains append-only and retains prior entries', () => {
  const prior = [...validProblem.history];
  const next = [...validProblem.history, 'review-added'];
  assert.deepEqual(next.slice(0, prior.length), prior);
  assert.equal(next.length, prior.length + 1);
});

test('missing evidence cannot be represented as PASS', () => {
  const evidence = null;
  const status = evidence ? 'PASS' : 'NOT_TESTED';
  assert.equal(status, 'NOT_TESTED');
});
