# SIRI-980 — Validation Method Versioning & Change Approval

- Series: Siri-Jaal append-only expansion
- Source node: [SIRI-960-CHILD-A](../spider-web/nodes/SIRI-960-CHILD-A.md)
- Child A: [Method Version Registry](../spider-web/nodes/SIRI-980-CHILD-A.md)
- Child B: [Change Impact & Approval Record](../spider-web/nodes/SIRI-980-CHILD-B.md)

## Control objective
Preserve method lineage so validation results can be interpreted against the exact method version used.

## Required evidence
- Immutable method identifier, version, effective date, and change summary.
- Approver identity, authority, rationale, and approval timestamp.
- Impact assessment for thresholds, inputs, tooling, and comparability.
- Retirement or rollback decision with links to affected results.

## Acceptance criteria
1. Every reported validation result identifies its method version.
2. A method change is reviewed before it is treated as approved for use.
3. Affected historical results are identified for comparability review or revalidation.

## Governance boundary
This node defines documentation and evidence expectations only. No live operational action, access grant, approval, validation execution, or independent assurance is asserted. Record unknowns as NOT TESTED or BLOCKED; do not infer PASS from missing evidence.

## Append-only rule
Preserve prior records and decisions. Corrections, reassessments, and closures must be added as traceable entries rather than deleting historical evidence.
