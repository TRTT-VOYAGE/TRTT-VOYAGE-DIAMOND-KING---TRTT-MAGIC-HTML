# SIRI-860 — Revocation Evidence Integrity & Independent Confirmation

- Upstream source: [SIRI-792-CHILD-A](../spider-web/nodes/SIRI-792-CHILD-A.md)
- Child A: [SIRI-860-CHILD-A](../spider-web/nodes/SIRI-860-CHILD-A.md)
- Child B: [SIRI-860-CHILD-B](../spider-web/nodes/SIRI-860-CHILD-B.md)

## Objective
Preserve complete, attributable revocation evidence and obtain independent confirmation that the intended authority was actually removed or constrained.

## Required record
- Target authority and delegation identifiers.
- Revocation request and authorization.
- Execution record and timestamp.
- Evidence source, provenance, and completeness.
- Independent confirmation and residual-authority result.
- Exceptions, failed attempts, and closure approval.

## Acceptance criteria
1. Request, approval, execution, and confirmation are distinct events.
2. Evidence provenance and completeness are recorded.
3. Independent confirmation checks the intended scope.
4. Residual authority and downstream grants are addressed.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no real authority was revoked or verified.

## Verification
Tests/CI: NOT RUN. Live revocation evidence and confirmation: NOT TESTED.
