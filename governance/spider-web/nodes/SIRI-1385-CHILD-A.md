# SIRI-1385 — Child A: Metric Definitions, Lineage & Quality

- Parent: [SIRI-1385](../../siri-jaal/SIRI-1385.md)
- Upstream: [SIRI-1384](../../siri-jaal/SIRI-1384.md)

## Metric contract
Each metric specification must include:
1. Stable metric ID and version.
2. Decision purpose and accountable owner.
3. Numerator, denominator, unit, formula, aggregation, and rounding rule.
4. Population, inclusion/exclusion criteria, time window, and treatment of reopened items.
5. Authoritative source and lineage to source records/snapshots.
6. Refresh cadence, source timestamp, expected freshness window, and late-arriving data rule.
7. Missing, duplicate, contradictory, and invalid record handling.
8. Known bias, sampling limitations, comparability constraints, and caveats.
9. Target/threshold only when approved by an identified authority with rationale and effective date.
10. Change log and effective date for every definition revision.

## Quality gates
- Zero denominator is NOT_CALCULABLE, never silently zero percent.
- Stale or incomplete sources produce explicit qualification, not a clean green status.
- Preserve raw counts with ratios and percentages.
- Reconcile source totals and report unexplained differences.
- Retain calculation version and period snapshot reference.
- Separate measured result from estimate, forecast, target, and judgment.
- Never suppress adverse results to improve apparent performance.

## Synthetic cases
- METRIC-DENOMINATOR-ZERO-001 => NOT_CALCULABLE.
- METRIC-SOURCE-STALE-001 => FRESHNESS_EXCEPTION.
- METRIC-DEFINITION-CHANGED-001 => COMPARABILITY_BREAK.
- METRIC-POPULATION-INCOMPLETE-001 => QUALIFIED_RESULT.
- METRIC-TARGET-UNAPPROVED-001 => TARGET_NOT_AUTHORIZED.
- METRIC-SOURCE-DUPLICATES-001 => DATA_QUALITY_EXCEPTION.
- METRIC-NUMERATOR-DENOMINATOR-MISMATCH-001 => RECONCILIATION_REQUIRED.
- METRIC-ESTIMATE-LABELED-AS-FACT-001 => REPORTING_INTEGRITY_FAILURE.

No production data is read or calculated.
