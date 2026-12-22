# SIRI-848 — Authorization Decision Expiry & Renewal Governance

- Upstream source: [SIRI-784-CHILD-B](../spider-web/nodes/SIRI-784-CHILD-B.md)
- Child A: [SIRI-848-CHILD-A](../spider-web/nodes/SIRI-848-CHILD-A.md)
- Child B: [SIRI-848-CHILD-B](../spider-web/nodes/SIRI-848-CHILD-B.md)

## Objective
Prevent authorization decisions from being treated as indefinitely valid and require renewal against current scope, evidence, and authority.

## Required record
- Decision identifier and original effective date.
- Validity period and expiry trigger.
- Scope and conditions subject to review.
- Renewal request and updated evidence.
- Approver, decision, and new effective period.
- Expired, denied, or deferred disposition.

## Acceptance criteria
1. Validity period and expiry conditions are explicit.
2. Expiry triggers reassessment rather than silent continuation.
3. Renewal uses current evidence and authority.
4. Expired decisions are distinguishable from active approvals.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no live authorization was renewed or expired.

## Verification
Tests/CI: NOT RUN. Production renewal/expiry controls: NOT TESTED.
