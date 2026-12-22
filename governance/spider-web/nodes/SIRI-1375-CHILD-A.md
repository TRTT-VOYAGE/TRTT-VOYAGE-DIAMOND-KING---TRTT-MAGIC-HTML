# SIRI-1375 — Child A: Access Request & Authorization

- Parent: [SIRI-1375](../../siri-jaal/SIRI-1375.md)
- Upstream: [SIRI-1374](../../siri-jaal/SIRI-1374.md)

## Request contract

A request must identify:
- Request ID and authenticated requester reference.
- Specific purpose and requested action: view, retrieve, export, or disclose.
- Evidence classes and record identifiers, with bounded time range and selection criteria.
- Sensitivity classification and requested fields.
- Authority or policy basis, intended recipient, destination class, and requested completion window.

Missing identity, purpose, scope, or authority is NEEDS_CLARIFICATION; do not fill gaps by assumption.

## Authorization sequence

1. Verify identity and current authentication assurance.
2. Verify role, delegated authority, and need-to-know for the stated purpose.
3. Check active holds, restrictions, prior denials, conflicts, and applicable schedule/policy versions.
4. Minimize requested records and fields to the stated purpose.
5. Obtain approval from the designated authority; separate requester and approver where policy requires.
6. Grant the narrowest action and scope for a bounded period.
7. Log the grant and expiry; review extensions as new decisions.
8. Revoke at expiry, purpose completion, role change, or authority withdrawal.

## Synthetic cases

- ACCESS-IDENTITY-UNVERIFIED-001 => DENIED; no grant.
- ACCESS-PURPOSE-MISSING-001 => NEEDS_CLARIFICATION.
- ACCESS-SCOPE-OVERBROAD-001 => reduce scope before approval.
- ACCESS-ROLE-NOT-AUTHORIZED-001 => DENIED.
- ACCESS-HOLD-CONFLICT-001 => BLOCKED pending authorized resolution.
- ACCESS-APPROVER-CONFLICT-001 => independent approval required.
- ACCESS-GRANT-EXPIRED-001 => EXPIRED; access must not continue.
- ACCESS-REVOCATION-001 => REVOKED with timestamp and actor reference.

These are synthetic contract fixtures, not real access decisions.

## Boundary

No production authentication, role mapping, authorization engine, grant API, or revocation mechanism is implemented. Access enforcement is NOT TESTED.
