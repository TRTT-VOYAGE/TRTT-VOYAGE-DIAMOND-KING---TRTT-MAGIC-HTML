# Tenant Boundary Test Oracle

**Status:** PROPOSED TEST CONTRACT — NOT EXECUTED
**Parent:** PR #335 — Cross-Tenant Negative Acceptance Cases

## Oracle inputs
Synthetic caller tenant, resource tenant, declared sharing relationship, operation, authorization context, and expected policy decision.

## Decision rules
- Same-tenant access is evaluated against the caller's explicit permissions; tenant equality alone is not authorization.
- Cross-tenant access is denied by default unless a specific, current, auditable sharing grant permits the exact operation and resource scope.
- Missing tenant identity, ambiguous resource ownership, expired grant, or policy lookup failure returns DENY or UNKNOWN according to the security policy—never implicit allow.
- Error responses must not reveal whether an unauthorized tenant's resource exists.

## Test oracle outputs
Expected decision, policy rule ID, safe reason code, and evidence reference. Never include real tenant data in fixtures.

## Limits
No authorization middleware or isolation test harness is implemented. Penetration testing and enforcement: **NOT TESTED**.
