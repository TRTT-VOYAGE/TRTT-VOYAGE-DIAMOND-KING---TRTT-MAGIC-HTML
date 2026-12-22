# SIRI-1369 — Child B: Data Minimization & Integrity Evidence

- Parent: [SIRI-1369](../../siri-jaal/SIRI-1369.md)
- Upstream: [SIRI-1368](../../siri-jaal/SIRI-1368.md)

## Control objective

Retain only the minimum approved data while preserving enough provenance and integrity evidence to explain what was evaluated.

## Required controls

1. Define an allowlist of fields required for the approved purpose; deny unknown fields by default where the schema supports strict handling.
2. Redact or exclude credentials, tokens, private keys, session material, and unrelated sensitive values before persistence or logging.
3. Apply declared retention and deletion schedules only through separately approved storage controls; this contract does not authorize destructive actions.
4. Record payload byte count, record count, digest algorithm/value, capture time, source identity, adapter SHA, schema version, and permit reference.
5. Treat a digest as a change-detection aid, not proof of source authenticity, authorization, or correctness.
6. Keep raw payload retention disabled by default; any exception requires explicit purpose, scope, access, and retention approval.
7. Ensure evidence logs contain reason codes and redaction summaries, not copied secret values.
8. Prevent quarantined or UNKNOWN results from entering downstream publication, analytics, or automation paths.

## Synthetic cases

- MIN-SECRET-001: secret-like field present => redact/exclude and quarantine if safe minimization cannot be proven.
- MIN-EXTRA-FIELD-001: field outside approved allowlist => exclude or quarantine per declared schema policy.
- MIN-RAW-RETENTION-001: raw retention requested without approval => DENY.
- INTEGRITY-DIGEST-001: digest recorded => integrity metadata only; authenticity remains unverified.
- INTEGRITY-EVIDENCE-MISSING-001: required provenance missing => UNKNOWN and quarantine.
- DOWNSTREAM-QUARANTINE-001: quarantined result presented to consumer => reject dispatch.

These are design fixtures, not executed production controls.

## Boundary

No production redaction engine, retention scheduler, quarantine store, cryptographic signing service, or downstream gateway is implemented. Production minimization and authenticity remain NOT IMPLEMENTED / NOT TESTED.