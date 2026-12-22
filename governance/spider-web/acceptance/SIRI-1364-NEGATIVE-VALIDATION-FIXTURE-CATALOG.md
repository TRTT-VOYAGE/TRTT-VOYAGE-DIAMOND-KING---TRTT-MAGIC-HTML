# Negative Schema Validation Fixture Catalog

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #314 → this child.

## Purpose
Catalog malformed observation payload cases: missing required property, invalid enum, malformed timestamp, unsupported schema version, extra property, invalid evidence locator, and WRITE observer mode. Expected validator results must be pinned to schema draft/version. Fixtures not executed; no validator installed.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
Design artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.