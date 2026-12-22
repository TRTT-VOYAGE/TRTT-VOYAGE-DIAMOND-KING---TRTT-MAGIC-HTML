# Spider Web Child A — SLI Definition & Measurement

**Parent:** SIRI-1412  
**Status:** Proposed

## SLI contract
A synthetic indicator records:
`sli_id, service_id, formula, unit, numerator, denominator, window, exclusions, source_ref`

## Measurement rules
- Define the event population and sampling window before calculating.
- Keep numerator and denominator from the same population.
- Record missingness, late-arriving samples, and exclusions.
- Do not compare unlike units or periods.
- Missing required inputs produce **NOT TESTED**, never PASS.

## Exit criteria
An SLI is reviewable only when its formula, unit, population, window, and provenance are explicit.
