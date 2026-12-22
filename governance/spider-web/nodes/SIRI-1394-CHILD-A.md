# SIRI-1394 — Child A: Identity Lifecycle & Authentication

- Parent: [SIRI-1394](../../siri-jaal/SIRI-1394.md).
- Upstream: [SIRI-1393](../../siri-jaal/SIRI-1393.md).

## Lifecycle controls
1. Classify identities as workforce, external, privileged, service, workload, or emergency.
2. Assign a unique identity reference, sponsor, owner, business purpose, and expiry where applicable.
3. Verify identity and sponsor through approved independent evidence before access approval.
4. Select authentication assurance proportionate to risk and resource sensitivity.
5. Protect authenticators; do not store passwords, tokens, private keys, or recovery codes in source control.
6. Record identity creation and changes with approver, scope, timestamp, and evidence.
7. Monitor non-human identities for owner, purpose, scope, credential custody, rotation, and retirement.
8. Trigger reassessment after sponsor departure, role change, contract end, compromise, or inactivity.
9. Revoke identities and authenticators when access is no longer justified.
10. Preserve audit evidence while minimizing retained personal and secret material.

## Synthetic cases
- IAM-SPONSOR-MISSING-001 => ACCESS-BLOCKED.
- IAM-SHARED-IDENTITY-UNAPPROVED-001 => EXCEPTION-REVIEW.
- IAM-SERVICE-SECRET-IN-REPO-001 => SECRET-EXPOSURE-RESPONSE.
- IAM-IDENTITY-OWNER-STALE-001 => OWNERSHIP-REVALIDATION.
- IAM-AUTHENTICATOR-ASSURANCE-LOW-001 => AUTHENTICATION-REVIEW.

No real identity is verified or provisioned.