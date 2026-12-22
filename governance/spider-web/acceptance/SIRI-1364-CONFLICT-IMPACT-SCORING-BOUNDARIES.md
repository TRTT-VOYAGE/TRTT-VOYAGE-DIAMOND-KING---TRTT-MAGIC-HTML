# Conflict Impact Scoring Boundaries

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #340 — Conflict Severity & Routing Matrix

## Assessment dimensions
Affected scope, integrity impact, authorization implications, customer/business impact, reversibility, evidence confidence, and time sensitivity.

## Scoring rules
- Publish the dimension definitions and weighting policy before use.
- Preserve raw observations alongside any aggregate score.
- Unknown dimensions remain UNKNOWN; they are not assigned zero risk.
- A high-severity security or integrity indicator cannot be averaged away by low scores elsewhere.
- Scores support triage; they do not replace accountable human decisions.
- Policy revisions create new versions and retain historical scores.

## Acceptance evidence
Synthetic conflicts should cover one severe dimension, multiple moderate dimensions, incomplete evidence, contradictory signals, and policy-version change.

## Limits
No scoring model or routing engine is implemented. Calibration and operational use: **NOT TESTED**.
