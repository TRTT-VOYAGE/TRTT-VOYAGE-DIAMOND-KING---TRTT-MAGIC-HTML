# SIRI-272 — Child B: Secret Boundaries & Change Governance

**Parent:** [SIRI-272 — Configuration & Environment Separation](../../siri-jaal/SIRI-272.md)  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Objective

Protect confidential configuration and make sensitive changes accountable without exposing secret material.

## Secret-handling boundaries

1. Store secrets only in approved secret-management or protected environment facilities.
2. Never commit tokens, passwords, private keys, recovery codes, or live connection strings.
3. Use synthetic placeholders in examples and test fixtures.
4. Restrict secret access to the minimum required identities and duration.
5. Avoid printing secret values in logs, error messages, screenshots, or PR discussion.
6. Rotate credentials through authorized procedures if exposure is suspected.
7. Record secret references or rotation events without recording the secret itself.
8. Review build artifacts and client bundles for accidental secret exposure using authorized checks.

## Configuration change governance

- Identify the change owner and affected environment.
- Record rationale, expected impact, and rollback path.
- Separate approval from deployment execution.
- Preserve audit evidence without storing confidential values.
- Reconcile configuration drift through documented, controlled changes.

## Verification boundary

This node does not perform a secret scan, prove access restrictions, rotate credentials, or certify compliance. Those activities require explicit authorized checks and evidence.
