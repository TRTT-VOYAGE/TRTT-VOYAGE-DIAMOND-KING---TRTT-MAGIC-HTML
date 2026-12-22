# SIRI-1382 — Child A: Monitoring Signals & Threshold Governance

- Parent: [SIRI-1382](../../siri-jaal/SIRI-1382.md)
- Upstream: [SIRI-1381](../../siri-jaal/SIRI-1381.md)

## Signal controls
1. Define the monitored objective and its relationship to an approved action, finding, and risk.
2. Identify an accountable owner and authorized reviewer.
3. Document source provenance, collection method, timestamp, freshness limit, and completeness.
4. Define thresholds and escalation routes before interpreting observations.
5. Separate raw observations from derived indicators and human judgments.
6. Treat absent, stale, partial, or contradictory data as UNKNOWN, STALE, or CONFLICT.
7. Record exceptions and preserve the original signal even after correction.
8. Require authorization for threshold or monitoring-frequency changes.
9. Document false positives, false negatives, and known blind spots when established.
10. Prevent a green status from implying verified remediation without separate evidence.

## Synthetic cases
- MONITOR-SOURCE-MISSING-001 => UNKNOWN.
- MONITOR-SIGNAL-STALE-001 => STALE.
- MONITOR-SIGNAL-CONFLICT-001 => CONFLICT.
- MONITOR-THRESHOLD-BREACH-001 => ESCALATION_REQUIRED.
- MONITOR-NO-OWNER-001 => ACTIVATION_BLOCKED.
- MONITOR-THRESHOLD-CHANGED-001 => AUTHORIZATION_REQUIRED.
- MONITOR-SIGNAL-CORRECTED-001 => preserve original and correction.
- MONITOR-GREEN-NO-VERIFICATION-001 => NOT_VERIFIED.

Fixtures are synthetic.