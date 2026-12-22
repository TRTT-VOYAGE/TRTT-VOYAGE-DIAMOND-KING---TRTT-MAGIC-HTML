# SIRI-1381 — Child B: Progress Verification & Escalation

- Parent: [SIRI-1381](../../siri-jaal/SIRI-1381.md)
- Upstream: [SIRI-1380](../../siri-jaal/SIRI-1380.md)

## Follow-up controls
- Require dated progress evidence against approved milestones.
- Distinguish self-reported completion from independent verification.
- Test delivered outcomes against acceptance criteria and linked control objectives.
- Record verifier identity, competence/authority, procedure, evidence references, date, and result.
- Keep rejected or insufficient evidence attached to the action history.
- Escalate overdue, blocked, or repeatedly revised actions to the authorized owner.
- Record risk exposure and interim safeguards without representing them as final remediation.
- Close only after authorized verification and disposition of residual risk.
- Reopen linked findings when remediation fails or new evidence changes the conclusion.
- Preserve dissent and management responses.

## Synthetic cases
- ACTION-TASK-COMPLETE-001 => NOT_VERIFIED.
- ACTION-EVIDENCE-REJECTED-001 => REJECTED; remain open.
- ACTION-OVERDUE-001 => ESCALATION_REQUIRED.
- ACTION-DEPENDENCY-BLOCKED-001 => BLOCKED.
- ACTION-VERIFIER-CONFLICT-001 => independent verification unavailable; disclose limitation.
- ACTION-ACCEPTANCE-FAIL-001 => REJECTED; corrective work remains open.
- ACTION-RISK-ACCEPTED-001 => risk acceptance separately authorized.
- ACTION-NEW-EVIDENCE-001 => REOPEN_LINKED_FINDING.

Fixtures are synthetic. No real remediation is verified by these cases.