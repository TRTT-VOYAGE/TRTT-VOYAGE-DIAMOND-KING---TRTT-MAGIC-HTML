# SIRI-1370 — Child B: Disposition Acknowledgement & Replay Evidence

- Parent: [SIRI-1370](../../siri-jaal/SIRI-1370.md)
- Upstream: [SIRI-1369](../../siri-jaal/SIRI-1369.md)

## Control objective

Represent consumer outcomes truthfully and make retries/replays bounded, attributable, and resistant to duplicate effects.

## Receipt and replay controls

1. Assign each dispatch a unique dispatch ID and a purpose-scoped idempotency key.
2. Bind a receipt to that dispatch ID, consumer identity, result reference/digest, schema version, and bounded receipt window.
3. Accept ACKNOWLEDGED only when the receipt is structurally valid and all binding fields match.
4. Record explicit REJECTED outcomes with consumer-provided reason codes; do not relabel rejection as transient success.
5. Treat timeout, missing receipt, invalid signature/identity evidence, duplicate-conflicting receipt, or mismatched binding as UNKNOWN.
6. Bound retries by declared attempt count and time window; retries reuse the idempotency key only for the same unchanged dispatch intent.
7. A changed result, consumer, purpose, schema, or authorization requires a new dispatch decision and identifier.
8. Prevent replay from bypassing quarantine, expiry, consumer allowlists, or human release gates.
9. Keep receipt logs minimal and append-only; do not store secrets or unnecessary payloads.

## Synthetic cases

- RECEIPT-MISMATCH-001: receipt dispatch ID differs => UNKNOWN.
- RECEIPT-CONSUMER-MISMATCH-001: consumer identity differs => UNKNOWN.
- RECEIPT-VALID-ACK-001: all bindings match => ACKNOWLEDGED.
- RECEIPT-EXPLICIT-REJECT-001: valid rejection => REJECTED.
- RECEIPT-TIMEOUT-001: receipt window expires => UNKNOWN or EXPIRED per policy.
- REPLAY-DUPLICATE-001: same idempotency key and same intent => no duplicate side effect.
- REPLAY-CHANGED-INTENT-001: changed intent reuses old key => DENIED.
- REPLAY-QUARANTINE-BYPASS-001: replay attempts quarantined result => DENIED.

These are design fixtures, not executed production controls.

## Evidence

Record dispatch ID, idempotency key, consumer identity, receipt reference, receipt timestamp, outcome, retry count, and reason codes. Store receipt metadata only.

## Boundary

No production receipt verifier, signature authority, message broker, retry scheduler, or exactly-once delivery guarantee is implemented. Delivery semantics remain NOT TESTED.
