# SIRI-1388 — Child A: Test Design, Population & Sampling

- Parent: [SIRI-1388](../../siri-jaal/SIRI-1388.md)
- Upstream: SIRI-1387.

## Design and sampling controls
1. Translate the control objective into explicit test assertions and expected outcomes.
2. Identify control owner, execution frequency, period, population, and relevant control version.
3. Identify the population source, extraction cutoff, completeness evidence, and reconciliation.
4. Document inclusion, exclusion, duplicate-handling, and missing-record rules.
5. Select a sampling approach suited to risk, frequency, population size, and test purpose.
6. Record sample size rationale and reproducible selection metadata.
7. Define test steps, evidence requirements, tolerances, and exception thresholds before execution.
8. Separate design assessment from implementation and operating-effectiveness testing.
9. Record constraints that limit representativeness or inference.
10. Require scope changes to be versioned and reviewed before results are interpreted.

## Synthetic cases
- TEST-POPULATION-INCOMPLETE-001 => TEST_BLOCKED.
- TEST-SAMPLE-NONREPRODUCIBLE-001 => METHOD_REVIEW_REQUIRED.
- TEST-SCOPE-OVERCLAIM-001 => CONCLUSION_REJECTED.
- TEST-POPULATION-CUTOFF-MISSING-001 => TEST_BLOCKED.
- TEST-EXCLUSION-UNJUSTIFIED-001 => SAMPLE_BIAS_RISK.
- TEST-SAMPLE-SIZE-UNJUSTIFIED-001 => METHOD_REVIEW_REQUIRED.

No production data or sampling is performed.
