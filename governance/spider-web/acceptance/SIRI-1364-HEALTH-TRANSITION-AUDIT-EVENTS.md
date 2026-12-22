# Health Transition Audit Event Contract

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #342 — Source Health Transition Guards

## Event fields
Transition ID, source ID, prior state, requested state, accepted/rejected result, triggering evidence, policy version, evaluator identity, timestamp, and correlation ID.

## Rules
- Record both accepted and rejected transition attempts.
- Events are append-only and ordered by recorded time while retaining source event time.
- Repeated delivery is idempotently linked to the original transition identity.
- A rejected transition must include a safe reason code.
- Audit records must not contain credentials or raw sensitive payloads.
- Corrections append a superseding annotation; original events remain intact.

## Acceptance evidence
Synthetic cases should cover accepted transition, invalid transition, duplicate event, out-of-order delivery, and redaction.

## Limits
No audit event emitter or immutable store is implemented. Storage guarantees and tests: **NOT TESTED**.
