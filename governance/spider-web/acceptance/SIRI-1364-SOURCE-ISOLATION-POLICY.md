# Source Isolation Policy

**Status:** Proposed policy; not implemented.

## Principles
- Each source has independent outcome, freshness, attempt identity, and evidence locator.
- Failure in one source must not erase or downgrade another source's successful observation.
- A timeout is a retrieval outcome, not proof that a source record is absent.
- Partial success must never be labelled complete success.
- Shared infrastructure failure is correlated evidence, not proof of source absence.

| State | Meaning | Handling |
|---|---|---|
| UNAVAILABLE | Source explicitly unavailable | Preserve response metadata |
| TIMEOUT | Retrieval exceeded allowed window | Record attempt and elapsed-time evidence |
| UNAUTHORIZED | Access denied | Do not broaden access or rotate credentials |
| RATE_LIMITED | Source throttled request | Record response; no autonomous retry |
| MALFORMED | Data cannot be interpreted | Preserve safe diagnostic reference; INCONCLUSIVE |
| UNKNOWN | Cause cannot be established | Keep uncertainty explicit |

## Acceptance
1. Source A failure leaves Source B's observation intact.
2. Freshness is evaluated independently per source.
3. Recovery is a new attempt linked to the earlier attempt.
4. No automated retry, credential change, source mutation, or blocker closure is authorized.

Fault injection, network partition, timeout enforcement, telemetry, runtime isolation, and CI: NOT TESTED. This is not a circuit-breaker implementation.