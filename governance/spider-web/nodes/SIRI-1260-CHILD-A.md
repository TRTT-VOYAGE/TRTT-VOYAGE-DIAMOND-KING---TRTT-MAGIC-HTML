# SIRI-1260 — Child A: Approval Authority Verification

- Parent: [SIRI-1260](../../siri-jaal/SIRI-1260.md)
- Upstream lineage: [SIRI-1100-CHILD-A](./SIRI-1100-CHILD-A.md)

## Control objective
Define the evidence needed to verify approval authority verification for a controlled baseline decision.

## Minimum evidence
- Baseline identifier, scope, author, and source reference.
- Approving role/authority, decision timestamp, and approval record.
- Effective date, rationale, and any conditions or exceptions.

## Acceptance criteria
1. Approval authority is explicit and appropriate to the recorded scope.
2. Effective date and approval timestamp are distinct, traceable fields.
3. Missing or ambiguous approval evidence remains OPEN, not presumed approved.

## Boundary
Documentation only. Tests/CI NOT RUN; operational execution NOT TESTED.
