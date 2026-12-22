# SIRI-792 — Revocation Evidence & Residual Authority Closure

- Upstream source: [SIRI-756-CHILD-B](../spider-web/nodes/SIRI-756-CHILD-B.md)
- Child A: [SIRI-792-CHILD-A](../spider-web/nodes/SIRI-792-CHILD-A.md)
- Child B: [SIRI-792-CHILD-B](../spider-web/nodes/SIRI-792-CHILD-B.md)

## Objective
Make revocation decisions traceable and verify that residual delegated authority is addressed before closure is recorded.

## Required record
- Authority/delegation identifier and current state.
- Revocation trigger, requester, and rationale.
- Decision authority and timestamp.
- Affected delegates, scope, and downstream grants.
- Residual-authority review and outstanding exceptions.
- Closure confirmation and evidence reference.

## Acceptance criteria
1. Revocation is linked to a specific authority record.
2. Decision and effective time are distinct and explicit.
3. Downstream and residual authority are assessed.
4. Closure requires evidence, not merely a submitted request.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no real authority was revoked or disabled.

## Verification
Tests/CI: NOT RUN. Live revocation and residual-authority checks: NOT TESTED.
