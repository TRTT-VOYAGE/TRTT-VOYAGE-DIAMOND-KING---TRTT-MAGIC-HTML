# SIRI-1387 — Child A: Exception Intake, Triage & Root Cause

- Parent: [SIRI-1387](../../siri-jaal/SIRI-1387.md)
- Upstream: SIRI-1386.

## Intake and triage
1. Capture a stable exception ID, reporter/source, detection time, affected control, reporting period, and evidence reference.
2. Preserve the initial observation verbatim or as a traceable source reference; append clarifications rather than overwriting it.
3. Establish scope, affected population, duration, impact, likelihood, and uncertainty.
4. Distinguish confirmed facts, suspected causes, estimates, and unknowns.
5. Assign accountable owner, independent verifier, priority rationale, due date, and escalation route.
6. Separate containment, root-cause analysis, corrective action, and preventive action.
7. Record dependencies, repeated patterns, related findings, and potential cross-system impact.
8. Require an authorized decision for risk acceptance with rationale, expiry, review date, and compensating controls.

## Synthetic cases
- EXCEPTION-OWNER-MISSING-001 => ASSIGNMENT_REQUIRED.
- EXCEPTION-ROOT-CAUSE-MISSING-001 => REMEDIATION_PLAN_BLOCKED.
- EXCEPTION-OVERDUE-001 => ESCALATION_REQUIRED.
- EXCEPTION-RISK-ACCEPTANCE-UNAUTHORIZED-001 => ACCEPTANCE_BLOCKED.
- EXCEPTION-SCOPE-UNKNOWN-001 => TRIAGE_INCOMPLETE.
- EXCEPTION-ORIGINAL-FINDING-OVERWRITTEN-001 => AUDIT_INTEGRITY_FAILURE.

No production incident or personal data is accessed.
