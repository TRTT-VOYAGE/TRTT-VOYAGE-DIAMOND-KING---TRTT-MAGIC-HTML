# SIRI-860 — Child A: Revocation Evidence Provenance & Completeness

- Parent: [SIRI-860](../../siri-jaal/SIRI-860.md)
- Upstream lineage: [SIRI-792-CHILD-A](./SIRI-792-CHILD-A.md)
- Prior lineage: [SIRI-756-CHILD-B](./SIRI-756-CHILD-B.md)

## Control objective
Preserve reliable evidence that identifies what authority was targeted, who authorized the change, and what execution result was recorded.

## Minimum evidence
- Target authority/delegation identifier and scope.
- Requester, approver, and authority basis.
- Execution actor, operation, and timestamp.
- System/source record and integrity reference.
- Partial failure, retry, and exception details.

## Acceptance criteria
1. Evidence identifies the exact target and intended change.
2. Authorization precedes execution.
3. Execution result is recorded independently from request status.
4. Missing or contradictory evidence blocks a completion claim.

## Boundary
No live revocation evidence was collected or authenticated.
