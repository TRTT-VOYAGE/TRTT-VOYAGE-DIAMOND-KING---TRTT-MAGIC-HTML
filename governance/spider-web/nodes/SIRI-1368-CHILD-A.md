# SIRI-1368 — Child A: Execution Permit & Scope Envelope

- Parent: [SIRI-1368](../../siri-jaal/SIRI-1368.md)
- Upstream: [SIRI-1367](../../siri-jaal/SIRI-1367.md)

## Control objective

Define a single-operation permit that cannot be reused as blanket authorization for another adapter, revision, source, resource, or time window.

## Mandatory permit fields

| Field | Requirement |
|---|---|
| permit_id | Unique, immutable identifier. |
| approver_ref | Attributable human approval record; never infer approval from a PR merge. |
| issued_at / expires_at | Explicit timestamps with timezone and bounded lifetime. |
| adapter_id / adapter_sha | Exact registered adapter and immutable commit SHA. |
| manifest_version | Exact capability and contract declaration. |
| source_id | Explicit source identity; no wildcard source. |
| resource_scope | Enumerated allowed resources and exclusions. |
| operation | READ_ONLY plus exact permitted operation class. |
| limits | Request count, page count, bytes, duration, and rate ceiling. |
| policy_version | Version of the policy used to decide. |
| evidence_refs | Qualification and observability evidence references. |
| revocation_ref | Revocation state or authoritative lookup reference. |

## Permit decision rules

- Any missing mandatory field => UNKNOWN and DENY.
- Wildcard, implicit, or expanding scope => DENY.
- Revision, source, or manifest mismatch => DENY.
- Expired or revoked permit => DENY.
- Approval reference that cannot be independently verified => UNKNOWN and DENY.
- A permit for one operation cannot authorize a retry outside its declared retry and time budget.

## Synthetic cases

- PERMIT-EXACT-001: all fields match; eligible for ALLOW only after independent enforcement proof.
- PERMIT-EXPIRED-001: expiry precedes request; DENY.
- PERMIT-SHA-MISMATCH-001: runtime SHA differs; DENY.
- PERMIT-SCOPE-EXPANSION-001: requested resource is not enumerated; DENY.
- PERMIT-APPROVAL-UNKNOWN-001: approval record unavailable; UNKNOWN and DENY.
- PERMIT-REVOKED-001: revocation is authoritative; DENY.
- PERMIT-WILDCARD-001: wildcard scope supplied; DENY.

These are specifications, not executed tests or real approvals.

## Evidence and privacy

Record the permit ID, decision, reason code, exact revision, scope hash or redacted scope reference, timestamps, and audit locator. Never log access tokens, passwords, private keys, or secret values. Retain the fact and timestamp of a secret exposure without copying the secret.

## Boundary

No permit has been issued. No human approval is implied by this file, by CI, or by PR status. Runtime authorization remains NOT IMPLEMENTED / NOT TESTED.
