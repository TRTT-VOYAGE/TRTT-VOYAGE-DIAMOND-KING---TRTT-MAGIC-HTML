# Provenance Chain Gap Classification

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #316 → this child.

## Purpose
Classify gaps as MISSING_SOURCE, MISSING_ATTEMPT, BROKEN_PARENT_LINK, DIGEST_UNAVAILABLE, CLOCK_UNCERTAIN, or UNKNOWN. Preserve original record and gap evidence; do not repair by guessing. No chain verifier is implemented.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
Design artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.