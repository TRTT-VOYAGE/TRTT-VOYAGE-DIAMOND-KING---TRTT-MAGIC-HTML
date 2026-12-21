# SIRI-260 — Child B: Integration Failure & Data Boundaries

**Parent:** [SIRI-260 — API Contracts & Integration Boundaries](../../siri-jaal/SIRI-260.md)  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Objective

Reduce failure propagation and protect data when components communicate across service boundaries.

## Boundary controls

- Validate and normalize all inbound payloads.
- Apply least-privilege authorization to each operation.
- Minimize data shared with external services.
- Avoid logging credentials, access tokens, personal data, or sensitive payloads.
- Set explicit timeouts and bounded retries; avoid uncontrolled retry loops.
- Use idempotency safeguards for operations that may be repeated.
- Define safe behavior for unavailable dependencies and malformed responses.

## Failure handling

1. Classify validation, authorization, rate-limit, timeout, dependency, and server failures.
2. Preserve actionable diagnostics without exposing secrets.
3. Use bounded backoff and circuit-breaking where appropriate.
4. Prevent partial failures from silently producing false success.
5. Record recovery and reconciliation requirements for state-changing workflows.

## Verification boundary

Security reviews, contract tests, load tests, and production monitoring are separate activities. Do not mark them PASS unless evidence exists.

## Continuity

This child adds guidance without modifying earlier Siri records. Independent safe work may continue when an unrelated integration is blocked.
