# SIRI-1396 — Child B: Controlled Documents, Records & Review

- Parent: [SIRI-1396](../../siri-jaal/SIRI-1396.md).
- Upstream: [SIRI-1395](../../siri-jaal/SIRI-1395.md).

## Document and record controls
- Maintain authoritative location, version, status, owner, classification, and review date.
- Prevent ambiguous parallel copies from being represented as authoritative.
- Mark superseded documents and link to their successor; preserve history according to retention rules.
- Protect integrity and availability with proportionate access and backup controls.
- Apply retention and disposition schedules only through authorized processes.
- Record review outcomes, required changes, responsible owners, and due dates.
- Escalate overdue reviews and unresolved conflicts; missing evidence is NOT TESTED, not PASS.
- Maintain traceability from requirement to policy, procedure, evidence, and accountable owner.
- Keep corrections as new versions or addenda; do not erase audit history.
- Review exceptions before expiry and close only with evidence.

## Synthetic cases
- DOC-VERSION-REGRESSION-001 => VERSION-CONTROL-FAIL.
- DOC-REVIEW-OVERDUE-001 => REVIEW-ESCALATION.
- DOC-SUPERSEDED-CURRENT-001 => STATUS-CONFLICT.
- DOC-EXCEPTION-NO-EXPIRY-001 => EXCEPTION-BLOCKED.
- DOC-RETENTION-RULE-MISSING-001 => RECORDS-REVIEW.

No live document store or retention schedule is changed.
