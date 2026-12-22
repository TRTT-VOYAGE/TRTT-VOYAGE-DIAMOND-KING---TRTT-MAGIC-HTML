# Canonicalization Rollback Boundaries

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #336 — Canonicalization Versioning & Migration

## Rollback decision record
Profile/version, affected producers and consumers, migration state, records already emitted, compatibility evidence, rollback authority, effective boundary, and residual risks.

## Rules
- Rollback changes future interpretation or production policy only through an authorized versioned decision.
- Never rewrite previously stored canonical bytes or silently recompute historical identity keys.
- Dual-read or dual-write periods must be bounded and observable.
- If old and new profiles produce identity collisions or splits, pause automated migration and escalate.
- Preserve the original and rollback decision as separate linked records.

## Acceptance evidence
Synthetic cases should cover rollback before migration, partial migration, irreversible downstream publication, collision discovery, and rollback denied for missing authority.

## Limits
No migration engine or rollback mechanism is implemented. Data integrity and runtime tests: **NOT TESTED**.
