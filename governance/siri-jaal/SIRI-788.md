# SIRI-788 — Approval Authority Registry & Delegation Validity

- Upstream source: [SIRI-756-CHILD-A](../spider-web/nodes/SIRI-756-CHILD-A.md)
- Child A: [SIRI-788-CHILD-A](../spider-web/nodes/SIRI-788-CHILD-A.md)
- Child B: [SIRI-788-CHILD-B](../spider-web/nodes/SIRI-788-CHILD-B.md)

## Objective
Keep approval authority identifiable, scoped, and current, with explicit controls over delegated authority and expiry.

## Required record
- Authority/role identifier and accountable owner.
- Authorized actions, limits, and applicable scope.
- Delegation source and permitted sub-delegation.
- Effective period, review date, and expiry trigger.
- Revocation or reassignment decision and evidence.

## Acceptance criteria
1. Authority is mapped to specific actions and scope.
2. Delegations trace to a valid source of authority.
3. Expired or revoked authority is not silently reused.
4. Reassessment preserves prior decisions and timestamps.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Governance documentation only; no live authority or access settings were changed.

## Verification
Tests/CI: NOT RUN. Production authority controls: NOT TESTED.
