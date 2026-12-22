# SIRI-1370 — Child A: Consumer Eligibility & Quarantine Gate

- Parent: [SIRI-1370](../../siri-jaal/SIRI-1370.md)
- Upstream: [SIRI-1369](../../siri-jaal/SIRI-1369.md)

## Control objective

Ensure only validated, minimized, in-scope results reach an explicitly approved consumer. Eligibility is a decision record, not an instruction to dispatch.

## Pre-dispatch gate

1. Resolve the exact SIRI-1369 result reference and verify its recorded digest and provenance metadata.
2. Require result state ACCEPTED; deny QUARANTINED, PARTIAL, UNKNOWN, and missing-state results.
3. Permit EMPTY only when the consumer's versioned contract explicitly accepts empty results.
4. Match consumer identity, purpose, schema version, and required fields against an explicit allowlist.
5. Check freshness, expiry, byte/record bounds, and evidence completeness.
6. Reject unknown fields or incompatible schema versions according to the declared strict policy.
7. Emit ELIGIBLE or DENIED with stable reason codes; never convert an eligibility decision into proof of delivery.

## Synthetic cases

- CONSUMER-UNKNOWN-001: consumer absent from allowlist => DENIED.
- CONSUMER-PURPOSE-MISMATCH-001: purpose differs from approval => DENIED.
- CONSUMER-RESULT-QUARANTINED-001: result is QUARANTINED => DENIED.
- CONSUMER-RESULT-PARTIAL-001: result is PARTIAL => DENIED.
- CONSUMER-EMPTY-NOT-ALLOWED-001: EMPTY without explicit consumer permission => DENIED.
- CONSUMER-SCHEMA-MISMATCH-001: schema version unsupported => DENIED.
- CONSUMER-STALE-001: result outside freshness window => DENIED.
- CONSUMER-ELIGIBLE-001: all gates pass => ELIGIBLE, not DISPATCHED.

These are design fixtures, not live-consumer test results.

## Evidence

Record result reference/digest, consumer identity, purpose, schema/policy versions, gate outcome, reason codes, and evaluation timestamp. Do not copy raw payloads or secrets.

## Boundary

No production consumer registry, dispatch gateway, policy engine, or quarantine release path is implemented. Live compatibility remains NOT TESTED.
