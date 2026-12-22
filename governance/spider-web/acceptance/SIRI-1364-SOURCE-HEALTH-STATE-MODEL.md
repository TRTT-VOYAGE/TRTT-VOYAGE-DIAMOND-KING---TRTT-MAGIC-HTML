# Source Health State Model

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #312 → this child.

## Purpose
Health states are HEALTHY, DEGRADED, UNAVAILABLE, UNKNOWN. Health is based on explicit retrieval evidence and a stated observation window. A healthy endpoint does not prove records are complete or fresh. State transitions are appended, not overwritten. No monitor exists.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
Design artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.