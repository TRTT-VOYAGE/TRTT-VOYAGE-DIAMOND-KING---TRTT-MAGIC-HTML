# SIRI-572 — Custody Handoffs & Evidence Access Logging

- Upstream lineage: [SIRI-496-CHILD-A](../spider-web/nodes/SIRI-496-CHILD-A.md)
- Child A: [SIRI-572-CHILD-A](../spider-web/nodes/SIRI-572-CHILD-A.md)
- Child B: [SIRI-572-CHILD-B](../spider-web/nodes/SIRI-572-CHILD-B.md)

## Purpose
Document each evidence handoff and access event with custody acceptance, purpose, authorization, timestamps, and resulting integrity observations.

## Required evidence
- Stable record ID, source, accountable owner, and relevant version.
- Decision or event timestamp and applicable scope.
- Supporting evidence, exception status, and approval reference.
- Outcome, limitations, and follow-up responsibility.

## Child-node contract
Exactly two child nodes extend this Siri. Both preserve upstream lineage and link back to this parent; one defines the primary control and the other its evidence, review, or exception path.

## Status
Documentation blueprint only. Implementation and operational effectiveness: NOT TESTED.
