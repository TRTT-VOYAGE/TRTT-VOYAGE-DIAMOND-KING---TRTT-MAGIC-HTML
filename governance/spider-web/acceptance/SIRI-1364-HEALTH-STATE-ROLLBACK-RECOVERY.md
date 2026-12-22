# Health State Rollback & Recovery

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #342 — Source Health Transition Guards

## Recovery decision
Source ID, current state, target state, prior transition, triggering evidence, rollback reason, approving authority, policy version, and reassessment plan.

## Rules
- A rollback is a new transition, not deletion of a previous state.
- Rollback cannot bypass quarantine or authorization restrictions.
- Recovery from QUARANTINED requires the policy's explicit release authority and evidence.
- If the previous state is no longer safe, do not restore it merely because it was previous.
- Record partial recovery separately from full HEALTHY status.

## Acceptance evidence
Synthetic cases should cover safe rollback, stale prior state, quarantine release denial, partial recovery, and conflicting evidence.

## Limits
No health state controller or recovery implementation is delivered. Runtime enforcement: **NOT TESTED**.
