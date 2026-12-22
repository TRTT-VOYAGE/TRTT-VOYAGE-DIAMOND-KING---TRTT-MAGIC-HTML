# SIRI-1397 — Child B: Evidence, Findings & Remediation

- Parent: [SIRI-1397](../../siri-jaal/SIRI-1397.md).
- Upstream: [SIRI-1396](../../siri-jaal/SIRI-1396.md).

## Evidence and findings controls
- Tie each test to approved criteria, objective, sample, and evidence reference.
- Assess relevance, reliability, completeness, timeliness, and provenance.
- Distinguish observed fact, management assertion, inference, and limitation.
- Record exceptions with population context and reproducible rationale.
- Rate findings consistently and explain impact and likelihood.
- Obtain management response without allowing it to overwrite auditor evidence.
- Assign accountable remediation owner, due date, milestones, and validation criteria.
- Escalate overdue or disputed actions and repeat findings.
- Close only after sufficient validation evidence and authorized review.
- Preserve workpapers, findings, responses, and closure history append-only.

## Synthetic cases
- AUDIT-EVIDENCE-MISSING-001 => NOT-TESTED.
- AUDIT-FINDING-NO-OWNER-001 => REMEDIATION-BLOCKED.
- AUDIT-CLOSURE-NO-VALIDATION-001 => CLOSURE-REJECTED.
- AUDIT-MANAGEMENT-ASSERTION-ONLY-001 => EVIDENCE-INSUFFICIENT.
- AUDIT-OVERDUE-ACTION-001 => ESCALATION-REQUIRED.

No live audit finding or remediation is issued.
