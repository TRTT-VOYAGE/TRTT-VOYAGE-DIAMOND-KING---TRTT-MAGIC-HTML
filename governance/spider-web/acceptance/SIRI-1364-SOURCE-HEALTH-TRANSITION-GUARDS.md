# Source Health Transition Guards

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #322 — Source Health State Model

## Purpose
Constrain transitions between source-health states so transient signals cannot silently restore trust or conceal an integrity incident.

## Guard principles
- Every transition records prior state, next state, triggering evidence, observation time, policy version, and decision actor/component.
- UNKNOWN is a first-class state; missing telemetry is not HEALTHY.
- Recovery requires the configured number and quality of successful observations; a single success does not erase prior failure history.
- Integrity or authorization incidents require explicit review before returning to service.
- Invalid transitions are rejected and preserved as transition-attempt evidence.

## Suggested transition gates
| From | To | Minimum guard |
|---|---|---|
| UNKNOWN | HEALTHY | Fresh positive evidence and valid source registration |
| HEALTHY | DEGRADED | Threshold breach or partial observation |
| DEGRADED | UNAVAILABLE | Sustained failure under declared policy |
| UNAVAILABLE | RECOVERING | Recovery probe authorized and isolated |
| RECOVERING | HEALTHY | Recovery criteria satisfied and evidence retained |
| Any | QUARANTINED | Integrity, scope, or authorization concern |

## Acceptance evidence
Future tests should attempt permitted and forbidden transitions, stale evidence, recovery flapping, and manual quarantine release.

## Limits
No health monitor, state machine, or source-control mechanism is implemented. Runtime and transition tests: **NOT TESTED**.
