# SIRI-1364 — Child A: Event Identity, Replay & Lineage Acceptance Matrix

- Parent: [SIRI-1364](../../siri-jaal/SIRI-1364.md)
- Upstream lineage: [SIRI-1360-CHILD-B](./SIRI-1360-CHILD-B.md)

## Control objective

Prove that a future observer can read event history without duplicating progress, losing lineage, or confusing a replay with a new work attempt.

## Required deterministic cases

| Case | Fixture / action | Expected result |
|---|---|---|
| First delivery | Submit a previously unseen event and idempotency key. | One immutable observation is recorded; source and lineage references are retained. |
| Exact duplicate | Deliver the same event key and identical payload again. | Classified as `DUPLICATE_REPLAY`; no second progress increment or duplicate logical stair. |
| New retry attempt | Submit a new attempt ID linked to the original failed event. | A distinct attempt is retained and linked to its predecessor; original failure remains visible. |
| Conflicting duplicate | Reuse an existing key with a materially different payload. | Classified as `CONFLICT`; no silent overwrite; human review is required. |
| Missing parent | Supply an event whose declared upstream node cannot be resolved. | Lineage is marked unresolved; no inferred parent is fabricated. |
| Source revision change | Observe a new immutable source commit or revision. | A new observation is appended; the earlier source snapshot remains addressable. |
| Correction | Record a correction to a prior observation. | New linked correction record; original observation remains unchanged. |

## Required invariants

1. Event identity and idempotency-key behavior are deterministic for the same versioned contract.
2. Every retry has a distinct attempt identity and a link to the original event.
3. Conflicting payloads are never accepted as harmless duplicates.
4. Replays do not inflate completion or progress.
5. Parent, upstream, and child references are preserved exactly as supplied and verified.
6. A missing reference remains missing; the observer does not invent a lineage edge.
7. Every record identifies the source revision or explicitly states that an immutable revision is unavailable.

## Evidence required

For each case, retain the fixture ID, tested commit SHA, command, expected result, actual result, test environment, and evidence locator. Include a negative assertion proving that duplicate delivery does not create another progress increment.

## Boundary

This matrix is a future test contract. No event store, idempotency implementation, replay engine, or automated test suite is included in this documentation change. Runtime results are **NOT TESTED**.
