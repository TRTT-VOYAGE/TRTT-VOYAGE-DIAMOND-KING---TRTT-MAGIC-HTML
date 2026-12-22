# Fuzz Resource Budget & Stop Conditions

**Status:** PROPOSED — NOT ADOPTED  
**Parent:** PR #449 — Schema Fuzzing Boundaries & Safety

## Budget fields

Maximum wall time, CPU budget, memory ceiling, input size, nesting depth, case count, concurrency, and output storage limit.

## Stop conditions

Stop on budget exhaustion, sandbox escape indicator, unexpected network access, write attempt outside the isolated workspace, sensitive-data detection, or repeated infrastructure failure.

## Rules

- Resource ceilings are enforced by the execution environment, not merely documented in a test plan.
- A stopped run is INCOMPLETE, not PASS.
- Preserve termination reason and last completed case ID.
- Never increase limits automatically in response to a timeout.
- Resume uses a new run identity linked to the prior attempt.

## Limits

No sandbox or resource controller is implemented. Isolation and limit enforcement are NOT TESTED.
