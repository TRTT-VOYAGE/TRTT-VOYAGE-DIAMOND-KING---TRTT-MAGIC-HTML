# SIRI-744 — Child A: Evidence Identity Matching & Chain Continuity

- Parent: [SIRI-744](../../siri-jaal/SIRI-744.md)
- Upstream lineage: [SIRI-732-CHILD-A](./SIRI-732-CHILD-A.md)
- Prior lineage: [SIRI-724-CHILD-B](./SIRI-724-CHILD-B.md)

## Control objective
Match each received evidence item to its authorized handoff and preserve a traceable chain of custody.

## Minimum evidence
- Stable evidence identifier and source reference.
- Handoff/release identifier and sender/receiver.
- Receipt timestamp and scope.
- Expected inventory versus observed inventory.
- Missing, duplicated, or mismatched item record.

## Acceptance criteria
1. Identity mismatches block acceptance pending resolution.
2. Each custody transition has an accountable sender and receiver.
3. Inventory differences are recorded without silent correction.
4. Chain continuity claims are limited to available evidence.

## Boundary
No live chain-of-custody or evidence inventory verification was performed.
