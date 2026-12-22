# Retry Budget Contention Guards

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #346 — Retry Budget & Backoff Policy

## Purpose
Prevent concurrent workers from independently spending the same recovery budget or multiplying attempts during contention.

## Coordination contract
Recovery episode ID, atomic budget version, attempt reservation ID, worker identity, reservation expiry, and commit/release outcome.

## Rules
- Budget reservation must be atomic under the selected storage consistency model.
- A duplicate request for the same logical attempt returns the existing reservation/result.
- Expired reservations are reconciled before another attempt is admitted.
- Worker crash does not silently refund an attempt if execution may have occurred.
- Contention and reservation failures are observable and do not bypass the episode budget.

## Acceptance evidence
Synthetic concurrent workers should cover duplicate reservation, simultaneous final-budget claim, worker crash, lease expiry, and uncertain completion.

## Limits
No distributed lock, reservation store, or retry scheduler is implemented. Concurrency guarantees: **NOT TESTED**.
