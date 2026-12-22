# Missing Data Taxonomy & Handling

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #323 — Partial Observation & Completeness Rules

## Taxonomy
- NOT_EMITTED: source confirms no event was produced.
- NOT_RECEIVED: expected event has not arrived by the evaluation boundary.
- NOT_ACCESSIBLE: retrieval was denied or unavailable.
- NOT_PARSED: payload arrived but could not be interpreted.
- NOT_DECLARED: expected field or population was not specified.
- UNKNOWN: available evidence cannot distinguish the cause.

## Handling contract
Retain the raw absence category, scope, time window, source reference, and reason. Never replace a missing value with zero, false, or an inferred default unless a versioned domain rule explicitly defines that transformation. Downstream decisions must carry the missingness category.

## Acceptance evidence
Synthetic tests should prove that each category remains distinct through aggregation, export, and replay, and that UNKNOWN is not silently normalized.

## Limits
No parser, ingestion system, or downstream consumer is implemented. Data-quality behavior and tests: **NOT TESTED**.
