# Freshness Policy Configuration Record

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #317 → this child.

## Purpose
Record policy ID/version, max age, source clock, evaluator clock, timezone, skew tolerance, effective interval, and policy owner. Missing or ambiguous policy yields UNKNOWN. No production threshold is selected or evaluator implemented.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
Design artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.