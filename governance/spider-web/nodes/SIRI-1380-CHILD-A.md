# SIRI-1380 — Child A: Conclusion Framework & Qualification

- Parent: [SIRI-1380](../../siri-jaal/SIRI-1380.md)
- Upstream: [SIRI-1379](../../siri-jaal/SIRI-1379.md)

## Conclusion controls
1. Define the subject matter, criteria, intended users, reporting period, and authorized mandate.
2. Reconcile procedures performed against the approved plan; list deviations and unperformed work.
3. Link each material statement to retained evidence and the related test or finding.
4. Evaluate design, operation, evidence reliability, exceptions, and residual risk separately.
5. Record whether each area is PASS, FAIL, NOT TESTED, TODO, or BLOCKED with a reason.
6. Assess contradictory evidence and management challenges without silently discarding either.
7. State sample size and selection limitations only as supported by the actual work record.
8. Qualify, disclaim, or withhold conclusions when evidence or scope is insufficient.
9. Keep reviewer dissent and unresolved matters visible in the final report record.
10. Ensure conclusions do not exceed the procedures, period, population, or criteria examined.

## Synthetic cases
- CONCLUSION-INSUFFICIENT-EVIDENCE-001 => QUALIFIED_OR_WITHHELD.
- CONCLUSION-UNTESTED-CONTROL-001 => NOT_TESTED; never PASS.
- CONCLUSION-CONTRADICTORY-EVIDENCE-001 => RESOLUTION_OR_QUALIFICATION_REQUIRED.
- CONCLUSION-UNSUPPORTED-GENERALIZATION-001 => CLAIM_REDUCED_TO_TESTED_SCOPE.
- CONCLUSION-CAUSE-UNKNOWN-001 => retain cause UNKNOWN.
- CONCLUSION-DISSENT-OMITTED-001 => INTEGRITY_FAILURE.
- CONCLUSION-CRITERIA-CHANGED-001 => reassess impact and preserve version history.
- CONCLUSION-SCOPE-DEVIATION-001 => disclose limitation and reassess conclusion.

Fixtures are synthetic. They do not represent actual control testing or assurance.