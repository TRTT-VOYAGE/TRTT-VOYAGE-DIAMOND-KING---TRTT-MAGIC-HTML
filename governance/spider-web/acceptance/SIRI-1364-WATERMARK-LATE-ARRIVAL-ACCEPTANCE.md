# Watermark & Late-Arrival Acceptance

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #320 — Replay Ordering Acceptance Matrix

## Contract
A watermark is an observation boundary, not proof that no earlier event can arrive. Any future replay processor must declare the watermark source, scope, timestamp semantics, allowed lateness, and policy version.

## Required scenarios
- Event timestamp earlier than watermark but newly observed: classify as LATE; preserve original event time and observation time.
- Event timestamp equal to watermark: apply a documented inclusive/exclusive boundary consistently.
- Watermark missing or stale: mark ordering confidence UNKNOWN; do not fabricate sequence.
- Watermark moves backward: record regression and hold affected ordering decisions.
- Late event after a prior terminal outcome: append a correction/reassessment event; never rewrite the earlier decision.

## Invariants
Arrival order and event-time order remain separate fields. A watermark cannot discard evidence. Reprocessing the same event under the same policy is idempotent; a changed policy creates a new decision version.

## Acceptance evidence
Future synthetic tests should cover boundary equality, late arrival, missing watermark, regression, and post-terminal correction with expected/observed outcomes.

## Limits
No stream processor, watermark tracker, or replay engine is implemented. Runtime and test execution: **NOT TESTED**.
