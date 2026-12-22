# SIRI-872 — Child A: Status History Preservation & Provenance

- Parent: [SIRI-872](../../siri-jaal/SIRI-872.md)
- Upstream lineage: [SIRI-796-CHILD-B](./SIRI-796-CHILD-B.md)
- Prior lineage: [SIRI-760-CHILD-A](./SIRI-760-CHILD-A.md)

## Control objective
Maintain a reliable, append-only status history with source provenance and explicit distinction between observed events and derived state.

## Minimum evidence
- Original event and source identifier.
- Prior and resulting status.
- Event time, processing time, and actor/system.
- Derivation rule and version.
- Correction or dispute reference.

## Acceptance criteria
1. Historical status events are not overwritten.
2. Each event has source and time provenance.
3. Derived state can be traced to contributing events.
4. Corrections link to the superseded record and reason.

## Boundary
No live status history was read or modified.
