# SIRI-864 — Child A: Partial Failure Classification & Recovery Plan

- Parent: [SIRI-864](../../siri-jaal/SIRI-864.md)
- Upstream lineage: [SIRI-792-CHILD-B](./SIRI-792-CHILD-B.md)
- Prior lineage: [SIRI-756-CHILD-B](./SIRI-756-CHILD-B.md)

## Control objective
Classify partial or failed revocation outcomes and define a safe, authorized recovery path.

## Minimum evidence
- Target and intended revocation state.
- Attempt log and actual observed result.
- Failure mode and affected scope.
- Residual authority and exposure assessment.
- Recovery owner, plan, approval, and verification criteria.

## Acceptance criteria
1. Failed steps are distinguished from completed steps.
2. Recovery does not exceed approved authority.
3. Residual exposure has an accountable owner.
4. Retry and correction history remains traceable.

## Boundary
No actual revocation failure or recovery was executed.
