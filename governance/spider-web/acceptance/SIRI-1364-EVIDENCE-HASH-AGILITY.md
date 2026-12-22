# Evidence Hash Agility & Algorithm Policy

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #330 — Evidence Digest & Integrity Claim Boundaries

## Purpose
Avoid binding long-lived evidence records to a single digest algorithm or implying that a digest alone proves authenticity.

## Record fields
Algorithm identifier, digest encoding, content canonicalization method, digest value, creation time, policy version, and optional successor digest reference.

## Agility rules
- Algorithm identifiers are explicit; never infer from digest length alone.
- A new algorithm adds a new digest record; it does not overwrite the old one.
- Migration records link old and new digests to the same precisely defined byte sequence or canonical representation.
- Unsupported or deprecated algorithms are reported as such, not silently substituted.
- A digest establishes a comparison value only; provenance, authorization, and trusted capture require separate evidence.

## Acceptance evidence
Synthetic fixtures should verify algorithm labeling, dual-digest migration, malformed encoding rejection, and explicit unsupported-algorithm status.

## Limits
No hashing utility, signature system, key management, or trusted timestamp service is implemented. Cryptographic review and tests: **NOT TESTED**.
