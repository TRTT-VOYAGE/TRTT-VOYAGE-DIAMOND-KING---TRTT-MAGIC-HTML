# SIRI-816 — Custody Gap Investigation & Chain Continuity Recovery

- Upstream source: [SIRI-768-CHILD-B](../spider-web/nodes/SIRI-768-CHILD-B.md)
- Child A: [SIRI-816-CHILD-A](../spider-web/nodes/SIRI-816-CHILD-A.md)
- Child B: [SIRI-816-CHILD-B](../spider-web/nodes/SIRI-816-CHILD-B.md)

## Objective
Investigate gaps in evidence custody and reconstruct chain continuity only to the extent supported by reliable records and authorized decisions.

## Required record
- Expected custody events and authoritative source.
- Observed events, acknowledgements, and timestamps.
- Gap interval, affected evidence, and impact.
- Investigation owner and corroborating records.
- Reconstruction assumptions and confidence limits.
- Recovery approval and unresolved exceptions.

## Acceptance criteria
1. Missing custody events are not invented or inferred as facts.
2. Gap investigation preserves original evidence.
3. Reconstruction labels assumptions and confidence limits.
4. Recovery or re-assignment requires authorized approval.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no real custody gap was investigated or reconstructed.

## Verification
Tests/CI: NOT RUN. Live custody investigation/recovery: NOT TESTED.
