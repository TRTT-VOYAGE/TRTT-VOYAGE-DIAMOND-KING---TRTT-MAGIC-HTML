# SIRI-1385 — Child B: Management Review, Decisions & Improvement

- Parent: [SIRI-1385](../../siri-jaal/SIRI-1385.md)
- Upstream: [SIRI-1384](../../siri-jaal/SIRI-1384.md)

## Management review controls
- Review trends across periods only when metric definitions and populations are comparable.
- Explain material variance, adverse movement, missing data, recurring exceptions, and overdue actions.
- Assess whether targets remain relevant; changes require approval and a dated rationale.
- Record challenge, dissent, uncertainty, limitations, and decisions not to act.
- Assign each decision an accountable owner, due date, expected evidence, and escalation route.
- Track actions to verified outcomes; a status label alone is not closure evidence.
- Reopen decisions when source data is corrected or material assumptions change.
- Prevent perverse incentives: do not reward low incident counts without checking reporting completeness or fast closure without checking quality.
- Report both performance and measurement confidence; do not convert weak data into precise-looking scores.
- Close a review only when the period, evidence, limitations, decisions, owners, and follow-up are recorded.

## Synthetic cases
- METRIC-CLOSURE-INCENTIVE-001 => GOVERNANCE_REVIEW_REQUIRED.
- METRIC-RECURRENCE-HIDDEN-001 => REPORTING_INTEGRITY_FAILURE.
- METRIC-MANAGEMENT-DECISION-MISSING-001 => REVIEW_NOT_CLOSED.
- METRIC-TARGET-CHANGED-WITHOUT-APPROVAL-001 => AUTHORIZATION_EXCEPTION.
- METRIC-ADVERSE-TREND-NO-OWNER-001 => ACTION_REQUIRED.
- METRIC-DATA-CORRECTION-NOT-REVIEWED-001 => REASSESSMENT_REQUIRED.
- METRIC-STATUS-ONLY-CLOSURE-001 => NOT_VERIFIED.
- METRIC-LOW-COUNT-REPORTING-BIAS-001 => POPULATION_QUALITY_REVIEW.

Synthetic fixtures only. No management decision or approval is made.
