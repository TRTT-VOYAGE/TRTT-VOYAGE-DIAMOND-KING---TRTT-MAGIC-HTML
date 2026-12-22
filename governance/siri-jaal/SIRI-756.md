# SIRI-756 — Release Approval Lifecycle & Revocation Evidence

- Upstream source: [SIRI-736-CHILD-B](../spider-web/nodes/SIRI-736-CHILD-B.md)
- Child A: [SIRI-756-CHILD-A](../spider-web/nodes/SIRI-756-CHILD-A.md)
- Child B: [SIRI-756-CHILD-B](../spider-web/nodes/SIRI-756-CHILD-B.md)

## Objective
Make release approval decisions accountable throughout their lifecycle, with explicit revocation triggers and evidence of completion.

## Required record
- Approval identifier, approver, and authority basis.
- Approved recipient, purpose, scope, and effective period.
- Separation-of-duties check and decision timestamp.
- Revocation trigger, requester, and authorization.
- Completion confirmation, residual access, and exceptions.

## Acceptance criteria
1. Approval authority and role separation are explicit.
2. Approval scope and duration are bounded.
3. Revocation is traceable to a defined trigger and owner.
4. Completion evidence distinguishes request from confirmed effect.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Governance documentation only; no approval or revocation action was performed.

## Verification
Tests/CI: NOT RUN. Live approval/revocation controls: NOT TESTED.
