# SIRI-1387 — Child B: Remediation Verification & Effectiveness

- Parent: [SIRI-1387](../../siri-jaal/SIRI-1387.md)
- Upstream: SIRI-1386.

## Verification controls
- Define acceptance criteria before implementation begins.
- Link implementation evidence to the exact finding, action, control, and version.
- Distinguish implementation complete from effectiveness proven.
- Use an independent verifier for material findings; disclose conflicts and compensating review.
- Define observation window, sample, population, pass/fail criteria, and evidence freshness.
- Verify that the corrective action addresses root cause rather than only the visible symptom.
- Reopen the finding for recurrence, failed samples, missing evidence, scope expansion, or control regression.
- Record residual risk and formal acceptance separately from technical closure.
- Feed validated outcomes into metric definitions, management review, and assurance report versions.
- Preserve closure rationale, verifier, approver, timestamps, and all prior states.

## Synthetic cases
- EXCEPTION-NO-EVIDENCE-001 => CLOSURE_BLOCKED.
- EXCEPTION-SELF-VERIFICATION-001 => INDEPENDENCE_FAILURE.
- EXCEPTION-RECURRENCE-001 => REOPEN_REQUIRED.
- EXCEPTION-EFFECTIVENESS-UNTESTED-001 => CLOSURE_BLOCKED.
- EXCEPTION-ACCEPTANCE-CRITERIA-CHANGED-001 => REVALIDATION_REQUIRED.
- EXCEPTION-REGRESSION-001 => REOPEN_REQUIRED.
- EXCEPTION-RESIDUAL-RISK-UNDOCUMENTED-001 => CLOSURE_BLOCKED.
- EXCEPTION-SAMPLE-FAILURE-001 => REMEDIATION_FAILED.

No real remediation or closure is performed.
