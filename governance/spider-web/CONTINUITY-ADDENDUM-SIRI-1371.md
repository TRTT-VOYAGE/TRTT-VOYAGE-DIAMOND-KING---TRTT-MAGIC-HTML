# Spider Web Continuity Addendum — SIRI-1371

**Owner:** ABU TAHER — Human Owner and final decision-maker  
**Assistant:** DIAMOND KING ASSISTANT — scoped collaborator

## Additive lineage

SIRI-1364 → SIRI-1365 → SIRI-1366 → SIRI-1367 → SIRI-1368 → SIRI-1369 → SIRI-1370 → SIRI-1371

Exactly two child nodes:
- [Child A — Consumer Registration & Policy Versioning](./nodes/SIRI-1371-CHILD-A.md)
- [Child B — Revocation, Suspension & In-Flight Reconciliation](./nodes/SIRI-1371-CHILD-B.md)

## Dependency

Stacked on PR #461 — SIRI-1370. Do not merge this PR into main independently of #461 and its upstream dependencies. SIRI-1371 governs consumer policy lifecycle; SIRI-1370 remains the dispatch eligibility and receipt contract.

## Preservation

Append-only; six new files intended; zero existing files changed or deleted. No live registry, credentials, payloads, dispatch, or revocation mechanism created. Owner review remains required. No runtime enforcement is claimed.
