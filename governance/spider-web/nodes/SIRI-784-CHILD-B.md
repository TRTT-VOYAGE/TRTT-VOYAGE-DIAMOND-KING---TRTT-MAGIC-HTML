# SIRI-784 — Child B: Supersession History & Effective-Date Controls

- Parent: [SIRI-784](../../siri-jaal/SIRI-784.md)
- Upstream lineage: [SIRI-752-CHILD-B](./SIRI-752-CHILD-B.md)
- Prior lineage: [SIRI-736-CHILD-A](./SIRI-736-CHILD-A.md)

## Control objective
Preserve the complete history of authorization versions and identify exactly when each approved scope becomes effective or is superseded.

## Minimum evidence
- Authorization identifier and version.
- Previous-version reference and supersession reason.
- Approval record and approving authority.
- Effective-from and, where applicable, effective-until timestamps.
- Transition, expiry, and residual-access conditions.

## Acceptance criteria
1. Prior versions are retained as historical records.
2. Supersession points to the exact predecessor.
3. Effective dates are explicit and ordered.
4. No proposed version is represented as effective before approval.
5. Corrections append a traceable amendment rather than erasing history.

## Boundary
No live authorization version or effective date was changed.
