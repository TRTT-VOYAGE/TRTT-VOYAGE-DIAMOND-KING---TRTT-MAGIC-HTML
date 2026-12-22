# SIRI-912 — Child A: Non-Acknowledgement Classification & Follow-Up

- Parent: [SIRI-912](../../siri-jaal/SIRI-912.md)
- Upstream lineage: [SIRI-804-CHILD-B](./SIRI-804-CHILD-B.md)
- Prior lineage: [SIRI-764-CHILD-A](./SIRI-764-CHILD-A.md)

## Control objective
Classify missing acknowledgements and ensure appropriate follow-up occurs without treating silence as consent.

## Minimum evidence
- Notice and intended recipient references.
- Delivery/receipt state and timestamp.
- Required response and due date.
- Follow-up attempts and alternate contact route.
- Escalation decision and owner.

## Acceptance criteria
1. Sent, delivered, received, and acknowledged are distinct states.
2. Silence is not interpreted as consent.
3. Missed response deadlines trigger follow-up.
4. Unresolved non-acknowledgement remains visible.

## Boundary
No real acknowledgement status was checked.
