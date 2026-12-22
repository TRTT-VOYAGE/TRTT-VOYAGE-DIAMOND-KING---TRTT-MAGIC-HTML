# Duplicate & Conflict Escalation Rules

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #311 → this child.

## Purpose
Define safe routing when same identity carries changed content.

## Rules
Same scoped identity and same canonical digest may be classified as duplicate; same identity with different digest is a conflict. Neither outcome proves task completion. Conflict resolution requires human review and append-only evidence; no automatic winner or merge.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
This file is a design/acceptance artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.