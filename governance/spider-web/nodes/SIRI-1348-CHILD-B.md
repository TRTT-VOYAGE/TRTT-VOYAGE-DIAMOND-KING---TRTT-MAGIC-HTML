# SIRI-1348 — Child B: Exception Disposition & Closure Gate

- Parent: [SIRI-1348](../../siri-jaal/SIRI-1348.md)
- Upstream lineage: [SIRI-1344-CHILD-B](./SIRI-1344-CHILD-B.md)

## Control objective
Ensure every reverification outcome receives an attributable disposition and that closure, time-bounded continuation, or escalation is supported by evidence and authorized decision-making.

## Minimum record fields
- Stable exception/event ID and linked reverification result.
- Disposition: CLOSED, CONTINUE_WITH_SAFEGUARDS, ESCALATE, or REMAIN_OPEN.
- Decision rationale, decision authority, accountable owner, reviewer, and decision timestamp.
- For continued exceptions: safeguard references, expiry date, next reassessment date, and escalation route.
- For closure: closure evidence, residual-risk statement, and downstream records/consumers notified where applicable.

## Acceptance criteria
1. No exception is closed solely because its expiry date passed or a workflow ended.
2. Closure references the evidence-backed reverification result and authorized disposition.
3. Continued exceptions have an explicit owner, safeguards, expiry, and next review.
4. Unresolved or disputed outcomes remain open with a preserved next action.
5. Later corrections or reopened decisions append a new record and retain the prior disposition.

## Boundary
This is a governance gate, not an operational approval or live workflow. No exception is automatically closed, renewed, or escalated by this document. Tests/CI and live operations are NOT TESTED.
