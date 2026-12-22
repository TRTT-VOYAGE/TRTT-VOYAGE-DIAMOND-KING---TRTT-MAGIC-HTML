# Evidence Retention & Chain of Custody

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #330 — Evidence Digest & Integrity Claim Boundaries

## Custody record
Capture source, collector, collection method, collection time, transfer actor/system, storage reference, access history, integrity checks, retention class, and authorized disposition.

## Rules
- Preserve original evidence separately from derived summaries.
- Each transfer or transformation appends a custody event.
- Access is least-privilege and logged under the applicable policy.
- Retention periods are governed by approved legal/privacy requirements; do not invent durations.
- Legal hold or incident preservation suspends ordinary disposition only under authorized process.
- A missing custody segment is disclosed as a gap, not backfilled as fact.

## Acceptance evidence
Synthetic custody chains should cover complete transfer, missing handoff, unauthorized access attempt, derived artifact linkage, and approved retention disposition.

## Limits
No evidence vault, access-control system, or retention automation is implemented. Legal, security, and runtime validation: **NOT TESTED**.
