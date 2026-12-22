# SIRI-796 — Recipient Status Change Detection & Revalidation

- Upstream source: [SIRI-760-CHILD-A](../spider-web/nodes/SIRI-760-CHILD-A.md)
- Child A: [SIRI-796-CHILD-A](../spider-web/nodes/SIRI-796-CHILD-A.md)
- Child B: [SIRI-796-CHILD-B](../spider-web/nodes/SIRI-796-CHILD-B.md)

## Objective
Detect relevant changes in recipient status and ensure eligibility, purpose, and access boundaries are reassessed using reliable evidence.

## Required record
- Recipient and role identifiers.
- Status-change event and source reliability.
- Detection timestamp and notification path.
- Impacted authorization and evidence scope.
- Revalidation decision, owner, and conditions.
- Access adjustment or documented exception.

## Acceptance criteria
1. Status signals have a named source and reliability caveat.
2. Material changes trigger reassessment.
3. Revalidation decisions are recorded with accountable ownership.
4. Access boundary changes are distinguished from requests and approvals.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no recipient status or access was changed.

## Verification
Tests/CI: NOT RUN. Live status detection and revalidation: NOT TESTED.
