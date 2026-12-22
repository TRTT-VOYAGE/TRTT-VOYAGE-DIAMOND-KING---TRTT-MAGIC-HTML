# SIRI-1379 — Child B: Findings, Challenge & Follow-through

- Parent: [SIRI-1379](../../siri-jaal/SIRI-1379.md)
- Upstream: [SIRI-1378](../../siri-jaal/SIRI-1378.md)

## Finding record
Capture finding ID; tested item and procedure; criteria; observed condition; evidence references; cause or UNKNOWN; potential effect; severity basis; reviewer; management response; dissent; owner; due date; acceptance criteria; verification result; closure authority.

## Challenge and closure
- Give the responsible party a fair opportunity to challenge factual accuracy.
- Preserve the original finding and append responses, corrections, and reviewer decisions.
- Distinguish corrected records from corrected control operation.
- Verify remediation against pre-agreed acceptance criteria.
- Do not close solely because an action is marked complete.
- Record overdue actions, rejected responses, residual risk, and dissent.
- Reopen when material new evidence changes the basis of a conclusion.
- Do not present an assistant's self-review as independent assurance.

## Synthetic cases
- FINDING-NO-CRITERIA-001 => CONCLUSION_BLOCKED.
- FINDING-EVIDENCE-CONTRADICTS-001 => CHALLENGE_REQUIRED.
- FINDING-CAUSE-UNKNOWN-001 => cause UNKNOWN; do not speculate.
- FINDING-RESPONSE-OMITTED-001 => REPORT_REVIEW_BLOCKED.
- FINDING-ACTION-COMPLETE-NO-TEST-001 => NOT_VERIFIED; remain open.
- FINDING-OVERDUE-001 => ESCALATION_REQUIRED.
- FINDING-DISSENT-REMOVED-001 => RECORD_INTEGRITY_FAILURE.
- FINDING-NEW-EVIDENCE-001 => REOPENED; prior conclusion retained.

Fixtures are synthetic and do not describe actual audits or evidence.
