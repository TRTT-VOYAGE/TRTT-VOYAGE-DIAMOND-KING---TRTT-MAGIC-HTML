# SIRI-284 — Child A: Failure Isolation & Resilient Dependency Handling

**Parent:** [SIRI-284](../../siri-jaal/SIRI-284.md)

## Controls
1. Set finite connection and operation timeouts.
2. Bound retries and use backoff with jitter for transient failures.
3. Avoid retrying non-idempotent operations unless protected by idempotency controls.
4. Isolate optional integrations so their failure does not unnecessarily disable core functions.
5. Apply concurrency limits and circuit-breaking patterns where justified.
6. Provide safe fallback behavior and clear user-facing failure states.
7. Prevent sensitive data from entering diagnostic logs.

## Verification boundary
No fault injection, load test, or runtime dependency failure test was performed.
