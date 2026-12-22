# SIRI-756 — Child B: Revocation Triggers & Completion Evidence

- Parent: [SIRI-756](../../siri-jaal/SIRI-756.md)
- Upstream lineage: [SIRI-736-CHILD-B](./SIRI-736-CHILD-B.md)
- Prior lineage: [SIRI-728-CHILD-A](./SIRI-728-CHILD-A.md)

## Control objective
Define when release authority must be revoked and what evidence confirms the action is complete.

## Minimum evidence
- Revocation trigger and affected authorization.
- Accountable requester and approving authority.
- Revocation request timestamp and execution owner.
- Confirmation evidence and residual-access assessment.
- Exceptions, failed attempts, and escalation record.

## Acceptance criteria
1. Trigger and target authorization are unambiguous.
2. Request and completed revocation are distinct states.
3. Residual access is checked and documented.
4. Failed or partial revocation remains open as an exception.

## Boundary
No live revocation or access check was performed.
