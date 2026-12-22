# Freshness Reassessment History Contract

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #317 → this child.

## Purpose
Every reassessment creates a new record linked to the prior assessment and policy version. Preserve prior FRESH/STALE/UNKNOWN outcome. A changed policy creates a distinct assessment, not retrospective rewriting. No scheduler or reassessment engine exists.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
Design artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.