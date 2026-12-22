# Validation Artifact Attestation Boundaries

**Status:** PROPOSED — NOT ADOPTED  
**Parent:** PR #439 — CI Validation Evidence Record

## Attestation fields

Subject digest, artifact digest, producer identity, workflow identity/revision, issuance time, verification method, and trust-root reference.

## Claim boundaries

- An attestation binds only the subject and artifact it explicitly names.
- It does not prove that the workflow itself was trustworthy unless the trust chain is verified.
- Expired, revoked, or unknown trust roots are reported explicitly.
- Re-signing creates a new attestation linked to the prior one.
- Never claim signed or verified when only an unsigned metadata record exists.

## Acceptance evidence

Synthetic cases should cover valid chain, unknown issuer, revoked trust root, subject mismatch, and expired attestation.

## Limits

No signing service, trust-root store, or verifier is implemented. Cryptographic assurance is NOT TESTED.
