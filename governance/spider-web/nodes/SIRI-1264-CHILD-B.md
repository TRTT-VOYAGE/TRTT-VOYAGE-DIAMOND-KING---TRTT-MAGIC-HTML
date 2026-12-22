# SIRI-1264 — Child B: Supersession Integrity & Historical Reproducibility

- Parent: [SIRI-1264](../../siri-jaal/SIRI-1264.md)
- Upstream lineage: [SIRI-1100-CHILD-B](./SIRI-1100-CHILD-B.md)

## Control objective
Specify how supersession integrity & historical reproducibility is preserved so historical validation results can be interpreted against the exact baseline version used at the time.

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
