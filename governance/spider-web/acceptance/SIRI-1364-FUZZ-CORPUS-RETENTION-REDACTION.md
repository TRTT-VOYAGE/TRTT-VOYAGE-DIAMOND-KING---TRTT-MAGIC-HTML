# Fuzz Corpus Retention & Redaction

**Status:** PROPOSED — NOT IMPLEMENTED  
**Parent:** PR #449 — Schema Fuzzing Boundaries & Safety

## Corpus metadata

Case ID, generator version, seed, schema version, creation time, minimization history, sensitivity review, retention class, and disposition reference.

## Rules

- Corpus entries use synthetic data only unless separately authorized and privacy-reviewed.
- Remove secrets and personal data before retention or sharing.
- Preserve enough non-sensitive structure to reproduce a failure.
- Retention periods come from approved policy; do not invent durations.
- Deletion or legal hold follows authorized records-management controls and is logged.
- Minimized cases link to the original case without overwriting it.

## Acceptance evidence

Synthetic corpus examples should cover redaction, reproducibility after minimization, retention expiry, legal hold, and rejected sensitive payload.

## Limits

No corpus manager or redaction scanner is implemented. Privacy and storage controls are NOT TESTED.
