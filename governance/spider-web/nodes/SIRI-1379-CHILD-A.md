# SIRI-1379 — Child A: Assurance Plan & Risk-Based Sampling

- Parent: [SIRI-1379](../../siri-jaal/SIRI-1379.md)
- Upstream: [SIRI-1378](../../siri-jaal/SIRI-1378.md)

## Plan controls
1. Record the review mandate, reviewer authority, objective, criteria, period, systems, evidence classes, and exclusions.
2. Identify the complete intended population and preserve the source, extraction time, filters, and reconciliation.
3. Record known gaps, duplicates, inaccessible records, and population uncertainty.
4. Choose a risk-based or statistical method only when its assumptions are appropriate and documented.
5. Record random seed or deterministic selection rationale where applicable.
6. Preserve selected and replacement samples; replacements require reason and authorization.
7. Define test steps and pass/fail/unknown criteria before evaluating results.
8. Record deviations and scope limitations; never silently expand conclusions beyond tested evidence.

## Synthetic cases
- PLAN-NO-MANDATE-001 => BLOCKED.
- PLAN-POPULATION-UNRECONCILED-001 => SAMPLE_SELECTION_BLOCKED.
- PLAN-EXCLUSIONS-HIDDEN-001 => REVIEW_INVALID_PENDING_DISCLOSURE.
- PLAN-SEED-NOT-RECORDED-001 => REPRODUCIBILITY_LIMITED.
- PLAN-REPLACEMENT-UNAUTHORIZED-001 => REPLACEMENT_REJECTED.
- PLAN-CRITERIA-AFTER-TEST-001 => BIAS_RISK; retest or qualify conclusion.
- PLAN-SAMPLE-ONLY-001 => no unsupported population-wide inference.
- PLAN-ACCESS-GAP-001 => scope limitation recorded; missing evidence is not PASS.

Fixtures are synthetic and do not describe actual audits or evidence.
