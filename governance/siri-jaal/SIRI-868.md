# SIRI-868 — Status Signal Freshness & Event Ordering Assurance

- Upstream source: [SIRI-796-CHILD-A](../spider-web/nodes/SIRI-796-CHILD-A.md)
- Child A: [SIRI-868-CHILD-A](../spider-web/nodes/SIRI-868-CHILD-A.md)
- Child B: [SIRI-868-CHILD-B](../spider-web/nodes/SIRI-868-CHILD-B.md)

## Objective
Ensure status-change signals are evaluated for freshness and timestamp integrity, and handle delayed or out-of-order events without corrupting the recipient's recorded state.

## Required record
- Event/source identifier and event timestamp.
- Detection/ingestion timestamp and clock basis.
- Source freshness and reliability assessment.
- Ordering rule and prior observed state.
- Duplicate, delayed, or out-of-order disposition.
- Reconciliation outcome and owner.

## Acceptance criteria
1. Event time and processing time are distinct.
2. Stale signals are not treated as current without assessment.
3. Out-of-order events are reconciled against an explicit rule.
4. Conflicts preserve original observations and decision history.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no live status feed or event ordering was tested.

## Verification
Tests/CI: NOT RUN. Live signal freshness/event ordering: NOT TESTED.
