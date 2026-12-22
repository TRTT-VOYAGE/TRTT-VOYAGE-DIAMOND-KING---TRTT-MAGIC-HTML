# Recovery Cancellation & Supersession

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #324 — Recovery Attempt Linkage Examples

## Cancellation contract
A recovery episode may be cancelled only with an explicit reason, authorized actor, timestamp, and evidence reference. Cancellation stops future attempts; it does not erase attempts already made or imply the source is healthy.

## Supersession contract
A newer recovery episode may supersede an older one only through a linked record naming both episode IDs, the supersession reason, the effective boundary, and the policy version. The old episode remains queryable with its final status.

## Required distinctions
CANCELLED_BY_OWNER, SUPERSEDED, BUDGET_EXHAUSTED, SOURCE_RETIRED, and RESOLVED are separate outcomes. An absent worker or deleted queue item is not evidence of cancellation.

## Acceptance evidence
Synthetic lifecycle cases should cover cancellation before/after an attempt, unauthorized cancellation, supersession, stale worker completion after cancellation, and immutable history.

## Limits
No recovery controller or cancellation enforcement is implemented. Concurrency and runtime behavior: **NOT TESTED**.
