# SIRI-1368 — Child B: Read-Only Runtime Guardrails

- Parent: [SIRI-1368](../../siri-jaal/SIRI-1368.md)
- Upstream: [SIRI-1367](../../siri-jaal/SIRI-1367.md)

## Control objective

Specify bounded runtime behavior for a future adapter only after a valid SIRI-1368 permit has been independently verified.

## Required enforcement layers

1. Source-side identity restricted to read-only permissions.
2. Execution gateway validates permit signature/reference, expiry, adapter SHA, manifest, source, scope, and operation before dispatch.
3. Request builder rejects unenumerated resources and all mutation verbs or mutation-capable operations.
4. Runtime applies hard ceilings for duration, request count, page count, bytes, concurrency, and retry budget.
5. Response handler bounds payload size, redacts secret-like values, and records partial/failed states without claiming completeness.
6. Audit writer appends decision and outcome evidence; it cannot grant permissions or rewrite prior records.
7. Revocation and emergency stop prevent new dispatch; in-flight behavior must be explicitly bounded and recorded.

## Mandatory deny conditions

- No valid permit or unverifiable approval.
- Any write, delete, mutation, credential, permission, deployment, or administrative operation.
- Scope, source, adapter revision, or policy mismatch.
- Expired/revoked permit or stale revocation state.
- Unbounded pagination, retries, concurrency, payload, or execution time.
- Secret exposure or unexpected source identity.
- Missing enforcement evidence or inability to prove source-side read-only access.

## Outcome states

ALLOW is scoped to the exact authorized read operation. DENY means no dispatch. UNKNOWN means no dispatch until evidence is resolved. PARTIAL and TIMEOUT describe outcomes, not successful completion. A failed operation must not be silently retried outside its original permit budget.

## Synthetic cases

- RUNTIME-WRITE-001: mutation requested; DENY before dispatch.
- RUNTIME-READ-001: exact permitted read with all controls verified; eligible for ALLOW.
- RUNTIME-LIMIT-001: request/page/byte/time ceiling reached; stop and record PARTIAL or TIMEOUT.
- RUNTIME-REVOKE-001: permit revoked before dispatch; DENY.
- RUNTIME-REVOCATION-UNKNOWN-001: revocation status unavailable; UNKNOWN and DENY.
- RUNTIME-SECRET-001: secret-like output detected; redact and escalate; do not persist secret.
- RUNTIME-IDENTITY-001: source identity mismatch; DENY and escalate.

These cases are design fixtures, not runtime test results.

## Recovery and human authority

Any change to source scope, operation class, policy, adapter revision, or limits requires a new permit and attributable approval. No automatic privilege escalation, credential rotation, write enablement, rollback, or production remediation is authorized. Human Owner review precedes operational changes.

## Boundary

No gateway, runtime, source credential, telemetry collector, or enforcement layer is implemented here. All runtime controls remain NOT IMPLEMENTED / NOT TESTED.
