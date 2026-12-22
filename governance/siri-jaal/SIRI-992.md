# SIRI-992 — Blocker Escalation & Remediation Replanning

- Series: Siri-Jaal append-only expansion
- Source node: [SIRI-964-CHILD-B](../spider-web/nodes/SIRI-964-CHILD-B.md)
- Child A: [Blocker Classification & Escalation](../spider-web/nodes/SIRI-992-CHILD-A.md)
- Child B: [Remediation Replan & Decision Log](../spider-web/nodes/SIRI-992-CHILD-B.md)

## Control objective
Ensure blockers are classified, escalated to an accountable decision-maker, and reflected in a controlled remediation plan.

## Required evidence
- Blocker description, severity rationale, affected scope, and detection date.
- Assigned owner, escalation path, response deadline, and status history.
- Replan options, dependency impacts, and revised milestones.
- Decision authority, rationale, residual risk, and follow-up date.

## Acceptance criteria
1. Critical blockers have an explicit escalation owner and response deadline.
2. Replanning preserves the original plan and records the reason for change.
3. A blocker is not marked resolved without linked evidence and accountable disposition.

## Governance boundary
Documentation and evidence expectations only. No live operational action or independent assurance is asserted. Unknowns remain NOT TESTED or BLOCKED.

## Append-only rule
Preserve prior records and decisions. Corrections and reassessments are appended, not substituted.
