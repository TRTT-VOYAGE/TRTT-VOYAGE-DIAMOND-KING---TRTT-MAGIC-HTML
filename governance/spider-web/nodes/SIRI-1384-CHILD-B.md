# SIRI-1384 — Child B: Periodic Review, Exceptions & Follow-through

- Parent: [SIRI-1384](../../siri-jaal/SIRI-1384.md)
- Upstream: [SIRI-1383](../../siri-jaal/SIRI-1383.md)

## Review controls
- Define review objective, scope, period, population, criteria, reviewer, and independence requirements before testing.
- Record how the population was obtained, its completeness limitations, and any exclusions.
- Define sampling rationale and limits before selecting items; do not imply statistical confidence without a valid method.
- Compare event sequences with approved requests, authorizations, implementation evidence, and dispositions.
- Preserve contradictory evidence, reviewer dissent, and unresolved uncertainty.
- Classify findings by evidence-backed severity and document the rationale.
- Assign each exception an accountable owner, due date, action, escalation route, and follow-up evidence.
- Escalate overdue or repeatedly recurring exceptions to the designated authority.
- Close a review only when scope, work performed, limitations, findings, decisions, and follow-up ownership are recorded.
- A periodic review does not certify the full population unless the method and evidence support that conclusion.

## Synthetic cases
- AUDIT-POPULATION-UNDEFINED-001 => REVIEW_BLOCKED.
- AUDIT-REVIEWER-CONFLICT-001 => INDEPENDENCE_EXCEPTION.
- AUDIT-EXCEPTION-OVERDUE-001 => ESCALATION_REQUIRED.
- AUDIT-REVIEW-LIMITATION-HIDDEN-001 => REPORT_INTEGRITY_FAILURE.
- AUDIT-SAMPLE-BIAS-UNDISCLOSED-001 => CONCLUSION_QUALIFICATION_REQUIRED.
- AUDIT-FINDING-NO-OWNER-001 => ACTION_BLOCKED.
- AUDIT-FOLLOWUP-NO-EVIDENCE-001 => NOT_VERIFIED.
- AUDIT-CLOSE-WITH-OPEN-EXCEPTION-001 => CLOSURE_REVIEW_REQUIRED.

Synthetic fixtures only. No live audit, sampling, or remediation is executed.
