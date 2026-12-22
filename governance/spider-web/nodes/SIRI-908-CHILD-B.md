# SIRI-908 — Child B: Change Reapproval & Release Hold Criteria

- Parent: [SIRI-908](../../siri-jaal/SIRI-908.md)
- Upstream lineage: [SIRI-804-CHILD-A](./SIRI-804-CHILD-A.md)
- Prior lineage: [SIRI-764-CHILD-A](./SIRI-764-CHILD-A.md)

## Control objective
Hold release when the approved scope no longer matches the intended disclosure and obtain a fresh decision from the proper authority.

## Minimum evidence
- Scope drift report and affected elements.
- Approval requirement and decision owner.
- Hold status, timestamp, and responsible operator.
- Revised package/version and updated authorization.
- Release authorization and post-change confirmation.

## Acceptance criteria
1. Hold is applied before unapproved release.
2. Reapproval covers the exact revised scope.
3. Rejected changes remain excluded.
4. Release follows recorded authorization, not informal direction.

## Boundary
No live release hold or reapproval was executed.
