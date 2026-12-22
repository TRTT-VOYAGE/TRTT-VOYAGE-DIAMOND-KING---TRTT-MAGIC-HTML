# SIRI-584 — Triage Decision Review & Reassessment Triggers

- Upstream lineage: [SIRI-500-CHILD-B](../spider-web/nodes/SIRI-500-CHILD-B.md)
- Child A: [SIRI-584-CHILD-A](../spider-web/nodes/SIRI-584-CHILD-A.md)
- Child B: [SIRI-584-CHILD-B](../spider-web/nodes/SIRI-584-CHILD-B.md)

## Purpose
Make triage decisions reproducible and ensure changed circumstances trigger a recorded reassessment rather than silent priority drift.

## Required evidence
- Stable record ID, source, accountable owner, and relevant version.
- Decision or event timestamp and applicable scope.
- Supporting evidence, exception status, and approval reference.
- Outcome, limitations, and follow-up responsibility.

## Child-node contract
Exactly two child nodes extend this Siri. Both preserve upstream lineage and link back to this parent; one defines the primary control and the other its evidence, review, or exception path.

## Status
Documentation blueprint only. Implementation and operational effectiveness: NOT TESTED.
