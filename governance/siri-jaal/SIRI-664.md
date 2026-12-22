# SIRI-664 — Evidence Defect Severity & Corrective Action Verification

- Upstream lineage: [SIRI-540-CHILD-B](../spider-web/nodes/SIRI-540-CHILD-B.md)
- Child A: [SIRI-664-CHILD-A](../spider-web/nodes/SIRI-664-CHILD-A.md)
- Child B: [SIRI-664-CHILD-B](../spider-web/nodes/SIRI-664-CHILD-B.md)

## Purpose
Classify evidence defects consistently and verify corrective actions while preserving recurrence signals and original defect history.

## Required evidence
- Stable record ID, source, accountable owner, and relevant version.
- Decision or event timestamp and applicable scope.
- Supporting evidence, exception status, and approval reference.
- Outcome, limitations, and follow-up responsibility.

## Child-node contract
Exactly two child nodes extend this Siri. Both preserve upstream lineage and link back to this parent; one defines the primary control and the other its evidence, review, or exception path.

## Status
Documentation blueprint only. Implementation and operational effectiveness: NOT TESTED.
