# Recovery Attempt Linkage Examples

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #313 → this child.

## Purpose
Each recovery attempt has a new attempt ID and explicit link to the prior attempt. Preserve the initial failure and subsequent result. Conflicting evidence remains unresolved pending review. Examples are synthetic and not executed; no retry engine is included.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
Design artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.