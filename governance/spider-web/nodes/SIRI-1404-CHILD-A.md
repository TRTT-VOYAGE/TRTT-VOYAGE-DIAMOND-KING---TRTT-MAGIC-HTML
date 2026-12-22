# Spider Web — SIRI-1404 Child A: Metric Definition, Lineage & Quality

- Parent: [SIRI-1404](../../siri-jaal/SIRI-1404.md).
- Upstream: [SIRI-1403](../../siri-jaal/SIRI-1403.md).

## Metric quality controls
1. Define purpose, unit, scope, population and calculation method.
2. Identify source systems, lineage and accountable data owner.
3. Document numerator, denominator, exclusions and aggregation rules.
4. Set refresh cadence, freshness threshold and expected completeness.
5. Validate duplicates, missing values, invalid ranges and inconsistent units.
6. Label estimates, forecasts, targets and synthetic fixtures distinctly.
7. Record source gaps and methodological limitations beside reported values.
8. Version metric definitions and preserve prior calculations append-only.
9. Require owner review for material definition or source changes.
10. Block unsupported comparisons and causal interpretations.

## Synthetic cases
- METRIC-DEFINITION-MISSING-001 => REPORT-BLOCKED.
- METRIC-SOURCE-UNKNOWN-001 => LINEAGE-UNVERIFIED.
- METRIC-STALE-001 => FRESHNESS-WARNING.
- METRIC-DUPLICATE-RECORDS-001 => QUALITY-REVIEW.

No live data is queried or transformed.
