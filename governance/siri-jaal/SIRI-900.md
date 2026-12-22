# SIRI-900 — Exception Review Cadence & Risk Drift Detection

- Upstream source: [SIRI-800-CHILD-A](../spider-web/nodes/SIRI-800-CHILD-A.md)
- Child A: [SIRI-900-CHILD-A](../spider-web/nodes/SIRI-900-CHILD-A.md)
- Child B: [SIRI-900-CHILD-B](../spider-web/nodes/SIRI-900-CHILD-B.md)

## Objective
Keep approved exceptions under a defined review cadence and detect changes in risk that invalidate prior assumptions or safeguards.

## Required record
- Exception identifier and approval period.
- Review frequency, owner, and next due date.
- Current context and changed assumptions.
- Risk drift indicators and evidence sources.
- Reassessment decision and revised conditions.
- Overdue review escalation and closure status.

## Acceptance criteria
1. Every exception has a review owner and due date.
2. Review cadence reflects risk and duration.
3. Risk drift triggers reassessment.
4. Overdue reviews remain visible and escalate.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no real exception review was performed.

## Verification
Tests/CI: NOT RUN. Live review cadence/risk monitoring: NOT TESTED.
