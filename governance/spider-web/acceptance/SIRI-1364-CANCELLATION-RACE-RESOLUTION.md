# Recovery Cancellation Race Resolution

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #347 — Recovery Cancellation & Supersession

## Race scenarios
Cancellation before dispatch, during execution, after remote completion but before acknowledgement, concurrent with retry reservation, and after supersession.

## Resolution contract
Each cancellation request and attempt completion has a unique event ID and causal reference. The system must distinguish CANCEL_REQUESTED, CANCEL_CONFIRMED, COMPLETION_CONFIRMED, and OUTCOME_UNKNOWN.

## Rules
- A cancellation request is not proof that execution stopped.
- Late completion evidence is retained and reconciled against the cancellation event.
- No new retry starts while the prior outcome is uncertain unless policy explicitly authorizes safe idempotent recovery.
- Conflicting terminal events trigger review rather than last-write-wins.

## Limits
No cancellation controller or concurrency protocol is implemented. Race behavior: **NOT TESTED**.
