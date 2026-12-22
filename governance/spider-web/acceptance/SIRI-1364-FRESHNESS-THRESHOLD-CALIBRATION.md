# Freshness Threshold Calibration

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #332 — Freshness Policy Configuration Record

## Purpose
Define a disciplined method for selecting freshness thresholds without presenting arbitrary values as measured truth.

## Calibration record
Data class, source, expected update cadence, observation window, sample size, percentile basis, business impact, threshold proposal, owner, policy version, and review date.

## Calibration rules
- Derive thresholds from documented source behavior and consumer needs.
- Separate normal delay, known maintenance, and abnormal staleness.
- Report sample size and missing intervals; small or biased samples remain LOW_CONFIDENCE.
- Do not tune thresholds solely to make current dashboards green.
- Recalibration creates a new policy version and preserves prior decisions.
- If evidence is insufficient, use UNKNOWN or a conservative hold state.

## Acceptance evidence
Synthetic time series should cover stable cadence, bursty arrivals, seasonal gaps, prolonged outage, and sparse sampling. Verify threshold changes are explainable and versioned.

## Limits
No statistical calibration, production baseline, or freshness monitor is implemented. Data analysis and runtime tests: **NOT TESTED**.
