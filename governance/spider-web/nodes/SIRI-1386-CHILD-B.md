# SIRI-1386 — Child B: Disclosure, Distribution & Stakeholder Response

- Parent: [SIRI-1386](../../siri-jaal/SIRI-1386.md)
- Upstream: [SIRI-1385](../../siri-jaal/SIRI-1385.md)

## Release and response controls
- Define intended audience, need-to-know basis, approved channel, and recipient authorization before release.
- Separate report approval from distribution execution and record both events.
- Preserve the exact released version, recipient set, channel, and release timestamp.
- Prohibit forwarding or republication beyond the approved audience without authorization.
- Provide a controlled path for recipient questions, challenges, corrections, and dissent.
- Assign each material challenge an owner, due date, evidence requirement, and disposition.
- Reassess linked findings, metrics, and decisions when a challenge reveals material new evidence.
- Issue material corrections as a new version and notify the affected original recipient set.
- Preserve the original report and correction history; never silently replace an issued report.
- Close a response only when the answer, evidence, approval, and resulting actions are recorded.

## Synthetic cases
- REPORT-UNAUTHORIZED-RECIPIENT-001 => DISTRIBUTION_BLOCKED.
- REPORT-RELEASE-NO-APPROVAL-001 => RELEASE_BLOCKED.
- REPORT-MATERIAL-ERROR-001 => CORRECTION_VERSION_REQUIRED.
- REPORT-CHALLENGE-UNANSWERED-001 => FOLLOW_UP_OPEN.
- REPORT-CORRECTION-RECIPIENT-OMITTED-001 => NOTIFICATION_GAP.
- REPORT-UNAPPROVED-CHANNEL-001 => DISTRIBUTION_BLOCKED.
- REPORT-CHALLENGE-NEW-EVIDENCE-001 => REASSESSMENT_REQUIRED.
- REPORT-RETENTION-UNDEFINED-001 => RETENTION_GOVERNANCE_GAP.

Synthetic cases only. No stakeholder communication is sent.
