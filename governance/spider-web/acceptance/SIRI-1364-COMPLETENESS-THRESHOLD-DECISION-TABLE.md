# Completeness Threshold Decision Table

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #344 — Completeness Budget & Coverage Accounting

## Decision dimensions
Measured coverage, expected population confidence, data criticality, observation window, missingness category, and policy version.

## Decision outcomes
COMPLETE, PARTIAL_ACCEPTABLE, PARTIAL_BLOCKED, UNKNOWN, and INVALID_SCOPE. Threshold values must be set by an approved owner for each data class; no universal numeric threshold is assumed here.

## Rules
- An unknown denominator cannot yield COMPLETE.
- High-criticality missing units may block even when aggregate coverage is high.
- Exceptions are explicit, scoped, and time-limited.
- A threshold decision preserves the measured value and the policy used.

## Acceptance evidence
Synthetic cases should cover threshold boundary, unknown population, critical missing record, exception expiry, and invalid scope.

## Limits
No decision engine or approved threshold set is implemented. Policy adoption and runtime tests: **NOT TESTED**.
