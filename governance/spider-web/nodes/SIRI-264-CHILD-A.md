# SIRI-264 — Child A: Validation, Provenance & Consistency

**Parent:** [SIRI-264 — Data Integrity & Recovery Readiness](../../siri-jaal/SIRI-264.md)  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Objective

Make data quality observable and prevent malformed, duplicated, stale, or contradictory records from silently propagating.

## Controls

- Define schemas, required fields, types, and permitted values.
- Validate at system boundaries and before writes.
- Use stable identifiers and explicit duplicate-handling rules.
- Record source, capture time, and transformation history when material.
- Distinguish missing, unknown, stale, and invalid values.
- Reconcile related datasets using documented keys and rules.
- Keep sample data synthetic when real personal data is unnecessary.

## Change safety

1. Back up or snapshot relevant data before high-impact migrations.
2. Record expected effects and rollback limitations.
3. Verify record counts and key invariants after changes.
4. Avoid silent destructive corrections; preserve an auditable correction trail.
5. Mark unmeasured quality as NOT TESTED rather than PASS.

## Verification

Schema checks, reconciliation reports, migration tests, and production data-quality monitoring must be evidenced independently.
