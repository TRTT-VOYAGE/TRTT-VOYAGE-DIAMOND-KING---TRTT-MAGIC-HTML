# SIRI-856 — Delegation Change Notification & Downstream Revalidation

- Upstream source: [SIRI-788-CHILD-B](../spider-web/nodes/SIRI-788-CHILD-B.md)
- Child A: [SIRI-856-CHILD-A](../spider-web/nodes/SIRI-856-CHILD-A.md)
- Child B: [SIRI-856-CHILD-B](../spider-web/nodes/SIRI-856-CHILD-B.md)

## Objective
Ensure changes to delegated authority are communicated to affected parties and downstream permissions are reassessed rather than assumed to remain valid.

## Required record
- Delegation identifier and prior version.
- Change, expiry, suspension, or revocation event.
- Affected delegates and downstream recipients.
- Notification channel and delivery evidence.
- Revalidation decision and responsible authority.
- Exceptions, residual access, and closure evidence.

## Acceptance criteria
1. Material delegation changes trigger notification.
2. Affected parties and downstream grants are identified.
3. Revalidation decisions are recorded against current authority.
4. Unresolved downstream effects remain visible exceptions.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no delegation was changed and no notification was sent.

## Verification
Tests/CI: NOT RUN. Live delegation notification/revalidation: NOT TESTED.
