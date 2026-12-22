# SIRI-1389 — Child B: Retention, Access & Integrity Events

- Parent: [SIRI-1389](../../siri-jaal/SIRI-1389.md).
- Upstream: [SIRI-1388](../../siri-jaal/SIRI-1388.md).

## Retention and access controls
- Assign a retention schedule reference, owner, classification, review date, and disposition authority before operational use.
- Restrict access by role and purpose; record authorization, approval, review, and revocation events.
- Preserve immutable-in-practice event metadata for material access, export, transformation, correction, and disposition events.
- Do not store credentials, access tokens, or unnecessary personal data in lineage or audit metadata.
- Require a documented and authorized hold before suspending routine disposition; do not infer legal authority.
- Block disposition when a valid hold or unresolved authorization requirement is recorded.
- Require approval and evidence for archive, transfer, or disposal actions.
- Preserve prior versions and disposition metadata; do not silently replace or erase the history of a material data asset.
- Distinguish retention policy existence from proof that operational retention controls work.
- Escalate unauthorized access, missing retention ownership, and unexplained integrity changes for independent review.

## Synthetic cases
- DATA-RETENTION-UNASSIGNED-001 => USE_BLOCKED.
- DATA-UNAUTHORIZED-ACCESS-001 => ACCESS_EXCEPTION.
- DATA-HOLD-IGNORED-001 => DISPOSITION_BLOCKED.
- DATA-DISPOSITION-NO-APPROVAL-001 => DISPOSITION_BLOCKED.
- DATA-INTEGRITY-EVENT-MISSING-001 => INVESTIGATION_REQUIRED.
- DATA-RETENTION-REVIEW-OVERDUE-001 => GOVERNANCE_REVIEW_REQUIRED.
- DATA-ACCESS-REVIEW-OMITTED-001 => ACCESS_REVIEW_REQUIRED.
- DATA-SYNTHETIC-MISLABELLED-PRODUCTION-001 => INTEGRITY_FAILURE.

Synthetic cases only. No production access, retention, archive, or deletion action is performed.
