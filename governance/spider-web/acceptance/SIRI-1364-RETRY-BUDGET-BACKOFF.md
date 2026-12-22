# Retry Budget & Backoff Policy

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #324 — Recovery Attempt Linkage Examples

## Purpose
Prevent recovery loops from amplifying load, hiding persistent failures, or creating unbounded duplicate work.

## Policy fields
A future retry policy must declare maximum attempts, total elapsed-time budget, initial delay, backoff function, maximum delay, jitter strategy, retryable reason codes, terminal reason codes, and the authority allowed to reset the budget.

## Rules
- Every attempt has a unique attempt ID and links to the prior attempt.
- Retry only explicitly classified transient failures.
- Authorization, schema-integrity, and scope violations are not blindly retried.
- Exhausted budgets move to a visible terminal or human-review state.
- A manual reset creates a new recovery episode with actor, reason, and evidence.
- Backoff and jitter values are policy-versioned and observable.

## Acceptance evidence
Synthetic tests should cover success on retry, exhausted attempts, elapsed-time exhaustion, non-retryable errors, reset authorization, and concurrent duplicate retry requests.

## Limits
No retry executor, queue, timer, or rate limiter is implemented. Load behavior and tests: **NOT TESTED**.
