# Spider Web — SIRI-1402 Child B: Availability, Capacity & Operational Review

- Parent: [SIRI-1402](../../siri-jaal/SIRI-1402.md).
- Upstream: [SIRI-1401](../../siri-jaal/SIRI-1401.md).

## Measurement and review controls
- Define availability windows, numerator, denominator and exclusions before reporting.
- Record data provenance, collection interval, gaps and calculation version.
- Distinguish measured results from estimates, targets and unverified claims.
- Define capacity indicators, thresholds, forecast assumptions and escalation owners.
- Review demand trends, bottlenecks, dependency constraints and resilience assumptions.
- Link material operational changes to approved SIRI-1401 change records.
- Link service disruptions to incident and continuity governance records.
- Record missed objectives, exceptions, corrective actions and due dates.
- Require owner review for material anomalies and unresolved evidence gaps.
- Preserve measurements, review decisions and corrections append-only.

## Synthetic cases
- AVAILABILITY-EVIDENCE-MISSING-001 => RESULT-UNVERIFIED.
- CAPACITY-THRESHOLD-BREACHED-001 => CAPACITY-REVIEW.
- SERVICE-EXCEPTION-UNAPPROVED-001 => EXCEPTION-BLOCKED.
- AVAILABILITY-DATA-GAP-001 => REPORT-QUALIFIED.
- CAPACITY-FORECAST-STALE-001 => FORECAST-REVIEW.

No production monitoring, alerting or capacity action is executed.
