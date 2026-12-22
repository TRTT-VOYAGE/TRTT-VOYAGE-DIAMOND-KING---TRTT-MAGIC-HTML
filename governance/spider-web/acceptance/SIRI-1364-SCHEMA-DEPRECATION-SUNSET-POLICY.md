# Schema Deprecation & Sunset Policy

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #315 → this child.

## Purpose
Deprecation requires published successor, usage inventory, consumer notice, migration evidence, sunset date, and rollback plan. Unknown consumers block removal. Historical records retain original schema version. No release or publication is authorized.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
Design artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.