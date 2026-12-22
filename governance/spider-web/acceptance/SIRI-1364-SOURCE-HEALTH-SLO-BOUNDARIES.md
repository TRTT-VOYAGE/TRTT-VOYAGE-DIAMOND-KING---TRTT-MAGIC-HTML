# Source Health SLO & Measurement Boundaries

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #322 — Source Health State Model

## Measurement contract
A source-health objective must define its population, observation window, numerator, denominator, exclusions, freshness threshold, and evidence source. Report UNKNOWN when the denominator or telemetry is incomplete.

## Separate dimensions
Availability, freshness, completeness, integrity, authorization, and latency are distinct measures. A source may be reachable but stale, fresh but incomplete, or available while quarantined for integrity reasons. Do not collapse these into one green status.

## Reporting rules
- Publish the window and last-evaluated timestamp with every metric.
- Preserve raw counts alongside percentages.
- Identify missing intervals and excluded observations.
- Do not infer a 100% objective from an empty sample.
- Version objective definitions; historical reports retain their original definition.

## Acceptance evidence
Synthetic datasets should include full coverage, partial coverage, zero observations, delayed samples, and mixed health dimensions.

## Limits
No SLO target values, telemetry pipeline, alerting, or dashboard is established. Operational measurement and tests: **NOT TESTED**.
