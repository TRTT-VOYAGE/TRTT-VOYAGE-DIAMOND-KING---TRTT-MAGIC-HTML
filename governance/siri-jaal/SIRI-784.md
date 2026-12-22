# SIRI-784 — Authorization Reassessment & Scope Supersession Controls

- Upstream source: [SIRI-752-CHILD-B](../spider-web/nodes/SIRI-752-CHILD-B.md)
- Child A: [SIRI-784-CHILD-A](../spider-web/nodes/SIRI-784-CHILD-A.md)
- Child B: [SIRI-784-CHILD-B](../spider-web/nodes/SIRI-784-CHILD-B.md)

## Objective
Ensure material changes to purpose, recipient, or evidence scope are assessed and approved before the changed authorization becomes effective.

## Required record
- Previous and proposed authorization versions.
- Change requester, reason, and affected parties/evidence.
- Impact assessment and risk classification.
- Required approver and decision reference.
- Effective date, superseded version, and transition conditions.
- Rejected or deferred change rationale.

## Acceptance criteria
1. Material changes trigger documented reassessment.
2. Approval is obtained before changed scope takes effect.
3. Prior authorization remains historically traceable.
4. Effective dates and supersession relationships are unambiguous.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Governance documentation only; no live authorization was changed.

## Verification
Tests/CI: NOT RUN. Production authorization controls: NOT TESTED.
