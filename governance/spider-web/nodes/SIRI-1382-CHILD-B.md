# SIRI-1382 — Child B: Reassessment, Escalation & Closure

- Parent: [SIRI-1382](../../siri-jaal/SIRI-1382.md)
- Upstream: [SIRI-1381](../../siri-jaal/SIRI-1381.md)

## Reassessment controls
- Trigger reassessment on threshold breach, material incident, new evidence, failed verification, overdue action, or changed scope.
- Record trigger, date, reviewer, linked action/finding, evidence, and decision rationale.
- Reevaluate residual risk and control status separately from task completion.
- Preserve the prior assessment and show what changed, why, and who authorized it.
- Escalate unresolved or repeated exceptions to the designated authority.
- Keep unresolved disagreements and dissent visible.
- Do not close an action or monitoring record solely because a signal returns to normal.
- Require separate verification and authorized disposition before closure.
- Record successor monitoring or the reason ongoing monitoring is no longer required.
- Reopen the linked finding when new evidence invalidates a prior conclusion.

## Synthetic cases
- MONITOR-THRESHOLD-BREACH-001 => ESCALATION_REQUIRED.
- MONITOR-INCIDENT-NEW-EVIDENCE-001 => REASSESS_LINKED_ACTION.
- MONITOR-REASSESS-NO-EVIDENCE-001 => BLOCKED.
- MONITOR-REASSESS-RISK-CHANGED-001 => AUTHORIZED_REVIEW_REQUIRED.
- MONITOR-CLOSE-NO-AUTHORITY-001 => CLOSURE_BLOCKED.
- MONITOR-NORMAL-AFTER-BREACH-001 => retain event history; no automatic closure.
- MONITOR-DISSENT-OMITTED-001 => INTEGRITY_FAILURE.
- MONITOR-SUCCESSOR-MISSING-001 => CLOSURE_REVIEW_REQUIRED.

Fixtures are synthetic. No actual risk assessment or monitoring is executed.