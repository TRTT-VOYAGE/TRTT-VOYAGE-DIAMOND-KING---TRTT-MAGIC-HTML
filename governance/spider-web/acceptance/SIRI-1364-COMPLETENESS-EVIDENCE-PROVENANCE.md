# Completeness Evidence Provenance

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #344 — Completeness Budget & Coverage Accounting

## Evidence record
Coverage scope, expected population source, observed record references, exclusion references, collection window, aggregation method/version, and source provenance.

## Rules
- Every numerator and denominator must be traceable to a defined source or query snapshot.
- Derived coverage values retain the method and input references used to calculate them.
- Excluded records remain countable and explainable.
- Sampling-based estimates are labeled ESTIMATE, not exact coverage.
- Conflicting population snapshots produce an explicit conflict state.

## Acceptance evidence
Synthetic datasets should prove traceability from summary percentage to raw population, exclusions, and aggregation revision.

## Limits
No coverage engine or provenance capture is implemented. Calculation and traceability tests: **NOT TESTED**.
