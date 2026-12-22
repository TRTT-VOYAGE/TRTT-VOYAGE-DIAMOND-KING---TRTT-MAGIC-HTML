# Missingness Propagation Rules

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #345 — Missing Data Taxonomy & Handling

## Purpose
Prevent downstream transformations from erasing the reason a value is absent.

## Propagation contract
Each derived field retains the source missingness category, transformation ID, affected scope, and any policy-defined conversion. Aggregates disclose counts by missingness category.

## Rules
- NOT_RECEIVED must not become NOT_EMITTED without source evidence.
- NOT_ACCESSIBLE must not be treated as an empty result.
- NOT_PARSED remains distinct from a valid null value.
- A conversion to a default requires a documented domain rule and preserves the original category.
- If multiple causes apply, preserve all relevant categories or a deterministic precedence rule.

## Acceptance evidence
Synthetic pipelines should cover joins, filters, aggregation, serialization, and export while preserving missingness metadata.

## Limits
No data pipeline or propagation library is implemented. End-to-end behavior: **NOT TESTED**.
