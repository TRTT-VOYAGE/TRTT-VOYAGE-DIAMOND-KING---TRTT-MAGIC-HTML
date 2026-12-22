# Spider Web Child A — Demand Forecast & Capacity Headroom

**Parent:** SIRI-1409  
**Status:** Proposed

## Model contract
A synthetic capacity assessment records:
`service_id, demand_unit, forecast_horizon, baseline, peak, capacity_limit, headroom, confidence, assumptions`

Headroom is calculated only when units and periods are comparable:
`headroom = capacity_limit - forecast_peak`

Negative headroom signals a modeled constraint, not proof of a live outage. Missing units, denominator, or time horizon make the assessment **NOT TESTED**.

## Forecast discipline
- Separate measured facts from scenario assumptions.
- Preserve low/base/high scenarios where uncertainty is material.
- Record seasonality, growth assumptions, and excluded demand.
- Compare forecast and actual only when periods and units align.
- Version every material assumption; never overwrite earlier forecasts.

## Exit criteria
Assessment is ready for option evaluation only when limits, dependencies, headroom, confidence, and evidence gaps are documented.
