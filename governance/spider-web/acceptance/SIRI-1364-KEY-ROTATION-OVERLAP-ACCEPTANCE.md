# Key Rotation Overlap Acceptance

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #334 — Subject Key Lifecycle & Rotation

## Purpose
Specify safe acceptance behavior while an authorized subject key rotates from an old version to a new one.

## Required evidence
Record key identifiers (never secret material), activation and retirement boundaries, issuing authority, affected subject scope, overlap window, policy version, and revocation reference.

## Acceptance rules
- New records use the active key after its effective boundary.
- Previously accepted records remain verifiable under their recorded key version where policy permits.
- Overlap is bounded and explicitly configured; it is not an indefinite dual-trust state.
- Revoked keys cannot authorize new records after the revocation boundary.
- Missing key metadata yields UNKNOWN and blocks trust-sensitive processing.
- Rotation never exports, logs, or stores private key material in governance artifacts.

## Cases
Test pre-activation, overlap, post-retirement, revocation during overlap, unknown key ID, and clock-boundary ambiguity with synthetic identifiers.

## Limits
No key service, cryptographic verification, or rotation automation is implemented. Security review and execution: **NOT TESTED**.
