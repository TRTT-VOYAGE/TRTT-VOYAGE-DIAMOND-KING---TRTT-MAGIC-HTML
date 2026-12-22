# SIRI-1364 Child A-B — Source Failure Isolation Matrix

**Status:** Proposed acceptance matrix; not executed.  
**Parent chain:** SIRI-1364 → Child A (PR #304) → Child A-B.

## Purpose
Specify how a future read-only observer should report partial source failures without erasing independently available evidence.

## Matrix
| Source A | Source B | Expected observer result | Forbidden behavior |
|---|---|---|---|
| AVAILABLE | AVAILABLE | Preserve both observations | Collapse distinct sources without provenance |
| INACCESSIBLE | AVAILABLE | Preserve B; report A inaccessible | Mark the whole observation as complete |
| STALE | AVAILABLE | Preserve both states independently | Silently upgrade stale A |
| CONFLICTING | AVAILABLE | Preserve B; flag A conflict | Resolve conflict by guessing |
| MISSING | MISSING | Report missing evidence | Invent evidence or progress |
| Timeout/unknown | AVAILABLE | Report A as UNVERIFIED or INACCESSIBLE per policy; preserve B | Treat timeout as proof of absence |

## Required record fields
- Source identifier and locator.
- Retrieval attempt identity and timestamp.
- Outcome state and explicit limitation.
- Correlation/lineage identifier where available.
- Next action, if known, clearly separated from observed fact.

## Acceptance rules
1. Failure in one source does not discard successful observations from another.
2. Partial success must never be labelled full success.
3. A failed retrieval is not proof that the underlying source record does not exist.
4. Recovery creates a new observation linked to the earlier failed attempt.
5. No automated retry, source mutation, or blocker closure is permitted by this contract.

## Verification
- Matrix authored: PASS.
- Fault injection, timeouts, retries, persistence, runtime behavior, and CI: NOT TESTED.

## Safety boundary
Specification only. The observer remains read-only and reports uncertainty rather than guessing.
