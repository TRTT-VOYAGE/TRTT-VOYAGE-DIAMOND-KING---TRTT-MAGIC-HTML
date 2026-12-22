# SIRI-1388 — Child B: Execution Evidence, Exceptions & Repeatability

- Parent: [SIRI-1388](../../siri-jaal/SIRI-1388.md)
- Upstream: SIRI-1387.

## Execution and conclusion controls
- Execute only approved procedures against the documented population and sample.
- Record tester, execution time, environment, evidence reference, expected result, and observed result.
- Distinguish evidence not provided, not applicable, not tested, failed, and passed.
- Preserve contradictory evidence and record the resolution path.
- Link each deviation to a stable exception ID and remediation owner.
- Reject unsupported claims that a sample proves an entire population.
- Require reviewer assessment of evidence sufficiency, reliability, and scope.
- Retest material remediation using a documented approach and preserve the original test result.
- Record limitations, residual uncertainty, and conclusion rationale.
- Retain the test pack and versioned evidence index under approved retention policy.

## Synthetic cases
- TEST-SAMPLE-FAILURE-001 => EXCEPTION_REQUIRED.
- TEST-EVIDENCE-MISSING-001 => INCONCLUSIVE.
- TEST-DESIGN-ONLY-CLAIMED-OPERATING-001 => MISCLASSIFICATION.
- TEST-REVIEWER-CONFLICT-001 => INDEPENDENCE_REVIEW.
- TEST-REMEDIATION-RETEST-OMITTED-001 => CLOSURE_BLOCKED.
- TEST-CONTRADICTORY-EVIDENCE-001 => REVIEW_REQUIRED.
- TEST-UNSUPPORTED-PASS-001 => CONCLUSION_REJECTED.
- TEST-NOT-TESTED-REPORTED-PASS-001 => INTEGRITY_FAILURE.

No real test execution or audit opinion is produced.
