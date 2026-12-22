# SIRI-1394 — Child B: Authorization, Privilege & Access Review

- Parent: [SIRI-1394](../../siri-jaal/SIRI-1394.md).
- Upstream: [SIRI-1393](../../siri-jaal/SIRI-1393.md).

## Authorization and review controls
- Map access to documented roles, resources, actions, and business purpose.
- Apply least privilege and deny-by-default; separate request, approval, administration, and review where practical.
- Require explicit approval and time limits for privileged elevation and emergency access.
- Review access against current role and need; capture reviewer, population, evidence, exceptions, and remediation.
- Escalate overdue or incomplete reviews; do not treat missing evidence as approval.
- Revoke access after termination, contract end, or loss of business need and verify completion.
- Record access exceptions with compensating controls, accountable approver, expiry, and revalidation.
- Monitor for conflicting duties, excessive privilege, dormant access, and unexplained service identities.
- Preserve change and review history as append-only evidence.
- Route material permission changes through SIRI-1390 change governance.

## Synthetic cases
- IAM-PRIVILEGE-OVERBROAD-001 => LEAST-PRIVILEGE-FAIL.
- IAM-ACCESS-REVIEW-OVERDUE-001 => REVIEW-ESCALATION.
- IAM-TERMINATED-IDENTITY-ACTIVE-001 => REVOCATION-REQUIRED.
- IAM-EXCEPTION-NO-EXPIRY-001 => EXCEPTION-BLOCKED.
- IAM-REVIEWER-IS-ACCESS-OWNER-001 => INDEPENDENCE-REVIEW.
- IAM-EMERGENCY-ACCESS-NO-RECORD-001 => AUDIT-GAP.

No live authorization or permission is modified.