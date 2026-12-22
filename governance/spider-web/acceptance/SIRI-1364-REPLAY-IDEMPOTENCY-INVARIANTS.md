# SIRI-1364 Child A-A — Replay and Idempotency Invariants

**Status:** Proposed acceptance contract; not executed.  
**Parent chain:** SIRI-1364 → Child A (PR #304) → Child A-A.

## Purpose
Define deterministic expectations for a future observer that reads event records without changing source systems.

## Invariants
1. A stable event identity plus the same canonical payload represents a replay, not new progress.
2. Re-delivery of an already accepted event must not create a second logical ledger observation.
3. A retry is a distinct attempt and must carry its own attempt identity while linking to the original event.
4. The same idempotency key with a materially different canonical payload is a conflict, not a replay.
5. Missing identity, missing canonicalization rules, or ambiguous payload equivalence yields INCONCLUSIVE.
6. Replay detection must not delete, rewrite, or suppress the original append-only evidence record.
7. The observer must not initiate retries; it may only report a suggested next action.

## Acceptance examples
| Input condition | Expected classification | Progress effect |
|---|---|---|
| First valid event | FIRST_SEEN | One observation |
| Same identity and same canonical payload | DUPLICATE_REPLAY | No additional increment |
| New attempt linked to same event | RETRY_ATTEMPT | Append attempt observation; no assumed task completion |
| Same key, different canonical payload | CONFLICTING | No increment; human review |
| Insufficient identity data | INCONCLUSIVE | No increment |

## Non-goals
This document does not implement a ledger, canonicalizer, event collector, retry engine, or runtime observer.

## Verification
- Documentation authored: PASS.
- Runtime execution, canonicalization correctness, concurrency/race behavior, persistence, and CI: NOT TESTED.
- Source-system write capability: NOT IMPLEMENTED.

## Safety boundary
Read-only design contract only. Never infer successful completion from receipt, replay, or retrieval alone.
