# Partial Observation & Completeness Rules

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #312 → this child.

## Purpose
Every report lists expected, attempted, successful, skipped, and unresolved sources. Partial coverage is PARTIAL, never COMPLETE. Missing data cannot be inferred from failed retrieval. No completeness calculator or source connector exists.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
Design artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.