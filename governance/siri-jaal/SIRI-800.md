# SIRI-800 — Recipient Eligibility Exceptions & Compensating Controls

- Upstream source: [SIRI-760-CHILD-B](../spider-web/nodes/SIRI-760-CHILD-B.md)
- Child A: [SIRI-800-CHILD-A](../spider-web/nodes/SIRI-800-CHILD-A.md)
- Child B: [SIRI-800-CHILD-B](../spider-web/nodes/SIRI-800-CHILD-B.md)

## Objective
Ensure recipient eligibility exceptions are explicitly classified, risk-accepted by the right authority, and bounded by compensating controls and review dates.

## Required record
- Eligibility rule and exception identifier.
- Recipient, purpose, scope, and business rationale.
- Risk assessment and acceptance authority.
- Compensating control, owner, and evidence.
- Expiry, review cadence, and closure criteria.

## Acceptance criteria
1. Exceptions are explicit, not implicit overrides.
2. Risk acceptance is assigned to authorized roles.
3. Compensating controls are proportionate and testable.
4. Expiry and periodic review are mandatory record fields.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no eligibility exception was granted.

## Verification
Tests/CI: NOT RUN. Live exception and compensating controls: NOT TESTED.
