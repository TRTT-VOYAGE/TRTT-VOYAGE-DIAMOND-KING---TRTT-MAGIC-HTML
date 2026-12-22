# SIRI-972 — Custody Transfer Authorization & Receipt

- Series: Siri-Jaal append-only expansion
- Source node: [SIRI-956-CHILD-A](../spider-web/nodes/SIRI-956-CHILD-A.md)
- Child A: [Transfer Authorization Record](../spider-web/nodes/SIRI-972-CHILD-A.md)
- Child B: [Receipt Reconciliation & Disputes](../spider-web/nodes/SIRI-972-CHILD-B.md)

## Control objective
Make every custody hand-off traceable from authorization through receipt, including rejected or incomplete transfers.

## Required evidence
- Unique transfer and source-record identifiers.
- Authorizing role, authority basis, scope, and timestamp.
- Sending and receiving custodians' acknowledgements.
- Condition of evidence at hand-off and any discrepancy record.

## Acceptance criteria
1. A transfer cannot be treated as complete without both authorization and receipt evidence.
2. Disputed or partial receipts remain open, assigned, and time-stamped.
3. The prior custody history remains preserved; a correction is appended rather than silently replacing it.

## Governance boundary
This node defines documentation and evidence expectations only. No live operational action, access grant, approval, validation execution, or independent assurance is asserted. Record unknowns as NOT TESTED or BLOCKED; do not infer PASS from missing evidence.

## Append-only rule
Preserve prior records and decisions. Corrections, reassessments, and closures must be added as traceable entries rather than deleting historical evidence.
