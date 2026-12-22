# SIRI-556 — Event Schema & Immutable Handling History

- Upstream lineage: [SIRI-488-CHILD-A](../spider-web/nodes/SIRI-488-CHILD-A.md)
- Child A: [SIRI-556-CHILD-A](../spider-web/nodes/SIRI-556-CHILD-A.md)
- Child B: [SIRI-556-CHILD-B](../spider-web/nodes/SIRI-556-CHILD-B.md)

## Purpose
Define a consistent handling-event record and preserve a reconstructable sequence of actions, actors, timestamps, and affected records.

## Required evidence
- Stable record ID, source, accountable owner, and relevant version.
- Decision or event timestamp and applicable scope.
- Supporting evidence, exception status, and approval reference.
- Outcome, limitations, and follow-up responsibility.

## Child-node contract
Exactly two child nodes extend this Siri. Both preserve upstream lineage and link back to this parent; one defines the primary control and the other its evidence, review, or exception path.

## Status
Documentation blueprint only. Implementation and operational effectiveness: NOT TESTED.
