# SIRI-1380 — Child B: Report Approval, Issuance & Distribution

- Parent: [SIRI-1380](../../siri-jaal/SIRI-1380.md)
- Upstream: [SIRI-1379](../../siri-jaal/SIRI-1379.md)

## Approval and issuance controls
- Record the report version, author, reviewer, approving authority, and authorization evidence.
- Verify that intended users and recipients are explicitly identified and appropriate.
- Confirm evidence references, findings, qualifications, limitations, and dissent are retained.
- Block issuance when approval is absent, scope is unresolved, or material contradictions remain undisclosed.
- Preserve the exact issued version; later edits create a new version and do not overwrite history.
- Record recipient, channel, timestamp, delivery status, and any access restriction for each distribution.
- Do not infer receipt from a send attempt; distinguish SENT, DELIVERED, FAILED, and UNCONFIRMED.
- Correct or withdraw a report through a traceable superseding notice; preserve the prior version.
- Limit distribution to authorized recipients; this specification does not itself enforce permissions.
- Do not treat assistant comments or self-review as human approval.

## Synthetic cases
- REPORT-NO-AUTHORITY-001 => ISSUANCE_BLOCKED.
- REPORT-RECIPIENT-MISMATCH-001 => DISTRIBUTION_BLOCKED.
- REPORT-DELIVERY-UNCONFIRMED-001 => UNCONFIRMED; no receipt claim.
- REPORT-SUPERSEDED-001 => preserve prior version; mark superseded.
- REPORT-DISSENT-OMITTED-001 => INTEGRITY_FAILURE.
- REPORT-CLAIM-EXCEEDS-SCOPE-001 => REVISE_OR_WITHHOLD.
- REPORT-UNAPPROVED-EDIT-001 => reject issuance; preserve approved version.
- REPORT-WITHDRAWAL-UNRECORDED-001 => lifecycle control failure.

Fixtures are synthetic. No report is sent or distributed by this PR.