# SIRI-1260 — Child B: Effective-Date Traceability & Evidence

- Parent: [SIRI-1260](../../siri-jaal/SIRI-1260.md)
- Upstream lineage: [SIRI-1100-CHILD-A](./SIRI-1100-CHILD-A.md)

## Control objective
Specify how effective-date traceability & evidence is preserved so historical validation results can be interpreted against the exact baseline version used at the time.

## Minimum evidence
- Immutable version identifier and content integrity reference where available.
- Prior-version reference, superseding version, and change rationale.
- Effective/supersession timestamps, owner, and retained historical record location.

## Acceptance criteria
1. Supersession creates a traceable successor; it does not erase the prior baseline.
2. Historical runs remain linked to the version originally applied.
3. Any gap in version lineage is recorded with an owner and disposition.

## Boundary
Documentation only. Tests/CI NOT RUN; operational execution NOT TESTED.
