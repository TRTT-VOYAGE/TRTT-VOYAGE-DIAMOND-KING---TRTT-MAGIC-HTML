# SIRI-1356 — Child B: Non-Interference, Failure Isolation & Owner Boundary

- Parent: [SIRI-1356](../../siri-jaal/SIRI-1356.md)
- Upstream lineage: [SIRI-1352-CHILD-B](./SIRI-1352-CHILD-B.md)

## Control objective

Prevent a future TRTT LOOP observer from becoming an unintended controller of pre-Loop repositories, and ensure source failures cannot erase or corrupt prior work.

## Required safeguards

- Read-only credentials and endpoints only; do not infer write permission from visibility.
- No source mutation, PR lifecycle action, workflow dispatch, deployment, or permission change.
- No automatic retry, closure, approval, or operational decision.
- Missing, stale, malformed, or conflicting data must be surfaced with an explicit reason.
- A source failure must not stop unrelated repositories or erase previously captured evidence.
- Any correction is a new linked record; original source evidence remains intact.
- Owner authorization and repository-required approvals remain mandatory for future privileged work.

## Failure classification

- `NOT PERFORMED`: the adapter did not attempt the read or operation.
- `INCONCLUSIVE`: available evidence cannot establish a reliable result.
- `BLOCKED`: a permission, dependency, integrity, or safety boundary prevents progress.
- `FAIL`: an attempted check produced a verified negative result.

These labels describe evidence; they do not authorize a retry or state change.

## Acceptance criteria

1. The adapter cannot write to source repositories.
2. A failed source read is isolated and does not roll back other records.
3. Unresolved failures retain cause, evidence pointers, and next safe action.
4. No automatic action is taken from a projected status.
5. Privileged integration remains a separately reviewed Owner decision.

## Boundary

This is a future control contract, not an implemented security boundary. Credentials, runtime permissions, failure isolation, and live operations are NOT IMPLEMENTED / NOT TESTED.
