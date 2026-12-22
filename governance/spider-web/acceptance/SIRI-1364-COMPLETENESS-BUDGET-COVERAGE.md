# Completeness Budget & Coverage Accounting

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #323 — Partial Observation & Completeness Rules

## Purpose
Make partial observation measurable without converting missing evidence into a pass.

## Coverage record
For each declared observation scope, record expected units, observed units, missing units, duplicate units, rejected units, excluded units with reasons, evaluation window, and denominator definition.

## Rules
- The expected population must be defined before calculating coverage.
- Unknown expected population yields UNKNOWN, not 100%.
- Exclusions require reason codes and must remain visible.
- Duplicate observations do not inflate coverage.
- Partial coverage remains PARTIAL even when all observed records are valid.
- Coverage thresholds are policy-versioned and cannot be retroactively applied without annotation.

## Acceptance evidence
Synthetic examples should cover 0/0, 0/N, N/N, partial, duplicate-heavy, excluded, and unknown-denominator cases.

## Limits
No coverage calculator or completeness enforcement is implemented. Formula validation and runtime tests: **NOT TESTED**.
