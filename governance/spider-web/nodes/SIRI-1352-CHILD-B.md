# SIRI-1352 — Child B: Idempotency, Replay & Recovery Stair

- Parent: [SIRI-1352](../../siri-jaal/SIRI-1352.md)
- Upstream lineage: [SIRI-1348-CHILD-B](./SIRI-1348-CHILD-B.md)

## Control objective
Prevent duplicate delivery, retry, or replay from creating duplicate stairs, false completions, or inflated progress while preserving each meaningful attempt.

## Minimum control fields
- Stable event ID and deterministic idempotency key.
- Original event reference and replay/delivery reference.
- Attempt number, correlation ID, and observed timestamp.
- Replay classification: FIRST_SEEN, DUPLICATE_REPLAY, RETRY_NEW_ATTEMPT, or CONFLICT.
- Prior outcome, current outcome, and evidence references.
- Recovery reason, next action, owner, and review/authorization requirement.

## Acceptance criteria
1. Re-delivery of the same event key is recognized without creating a second progress increment.
2. A genuinely new attempt receives its own attempt identity and links to the original event.
3. Conflicting payloads under one key are flagged for review rather than silently accepted.
4. Failed and blocked attempts remain in the ledger and can create a follow-on recovery stair.
5. Recovery never rewrites or removes the original event or its evidence.

## Boundary
This is a future implementation contract, not a working deduplication service. No automatic retry, event replay, closure, cross-repository write, or production control is enabled. Tests/CI and live operations are NOT TESTED.
