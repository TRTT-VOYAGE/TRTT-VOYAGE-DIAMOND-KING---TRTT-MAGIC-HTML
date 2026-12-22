# Replay Ordering Acceptance Matrix

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #311 → this child.

## Purpose
Set out-of-order delivery acceptance cases and expected lineage behavior.

## Rules
Source event time, observed time, retrieval time, and attempt sequence remain distinct. Out-of-order delivery does not rewrite event history. Missing sequence evidence is UNKNOWN. Cases are design fixtures only; no replay engine or ordering test is executed.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
This file is a design/acceptance artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.