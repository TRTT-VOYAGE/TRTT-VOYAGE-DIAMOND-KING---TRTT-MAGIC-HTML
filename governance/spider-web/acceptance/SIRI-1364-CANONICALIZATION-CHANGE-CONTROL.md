# Canonicalization Change-Control Checklist

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #310 → this child.

## Purpose
Specify review evidence for canonicalization rule changes.

## Rules
Every rule change receives a version, rationale, field-level diff, positive/negative fixtures, compatibility assessment, and reviewer sign-off. Historical digests remain immutable; comparisons across versions are explicitly marked. No canonicalizer or migration runner is implemented.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
This file is a design/acceptance artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.