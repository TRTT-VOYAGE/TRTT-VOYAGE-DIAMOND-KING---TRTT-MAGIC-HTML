# SIRI-1371 — Child A: Consumer Registration & Policy Versioning

- Parent: [SIRI-1371](../../siri-jaal/SIRI-1371.md)
- Upstream: [SIRI-1370](../../siri-jaal/SIRI-1370.md)

## Registration requirements

A registration proposal must declare consumer ID, accountable owner, business purpose, permitted schema/version, field allowlist, data classification, retention limit, expiry, contact for incidents, and requested activation date. Missing or contradictory declarations remain REVIEW_PENDING or REJECTED.

## Approval and versioning

- A human reviewer distinct from the requester approves activation.
- Each approved change creates a new immutable policy version.
- Scope expansion, purpose change, owner transfer, field addition, and schema change require fresh review.
- Historical versions remain available for reconstructing past eligibility decisions.
- Approval expiry moves the registration to EXPIRED; it does not silently renew.

## Synthetic cases

- REG-MISSING-OWNER-001 => REVIEW_PENDING.
- REG-UNDECLARED-PURPOSE-001 => REJECTED.
- REG-SELF-APPROVAL-001 => REJECTED.
- REG-SCOPE-EXPANSION-001 => REVIEW_PENDING under a new version.
- REG-EXPIRED-APPROVAL-001 => EXPIRED.
- REG-APPROVED-V1-001 => ACTIVE only after distinct human approval.

These are design fixtures, not live registry tests.

## Boundary

No production registration or approval workflow exists. ACTIVE is a policy state defined here, not a live permission grant.
