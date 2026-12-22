# SIRI-880 — Exception Renewal Governance & Compensating Control Exit

- Upstream source: [SIRI-800-CHILD-B](../spider-web/nodes/SIRI-800-CHILD-B.md)
- Child A: [SIRI-880-CHILD-A](../spider-web/nodes/SIRI-880-CHILD-A.md)
- Child B: [SIRI-880-CHILD-B](../spider-web/nodes/SIRI-880-CHILD-B.md)

## Objective
Govern renewal of time-bound exceptions and define when compensating controls may be retired without leaving unaccepted residual risk.

## Required record
- Exception and original approval reference.
- Current risk assessment and updated assumptions.
- Renewal decision, authority, and validity period.
- Control performance and exit criteria.
- Residual risk disposition and owner.
- Closure confirmation and downstream notification.

## Acceptance criteria
1. Renewal is based on current evidence and explicit approval.
2. Expiry does not silently renew an exception.
3. Control retirement requires defined exit criteria.
4. Residual risk is accepted, mitigated, or remains open.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no exception was renewed and no control was retired.

## Verification
Tests/CI: NOT RUN. Live renewal/control-exit processes: NOT TESTED.
