# SIRI-768 — Child A: Custody Transition Ledger & Acknowledgement

- Parent: [SIRI-768](../../siri-jaal/SIRI-768.md)
- Upstream lineage: [SIRI-744-CHILD-A](./SIRI-744-CHILD-A.md)
- Prior lineage: [SIRI-732-CHILD-A](./SIRI-732-CHILD-A.md)

## Control objective
Record each custody transition with accountable handoff and explicit receipt acknowledgement.

## Minimum evidence
- Evidence and transfer identifiers.
- Sender and receiver identities/roles.
- Release and receipt timestamps.
- Scope and condition at handoff.
- Acknowledgement or rejection with rationale.

## Acceptance criteria
1. Custodian responsibility is not inferred from file movement.
2. Sender and receiver are separately identified.
3. Missing acknowledgement is an open exception.
4. Transfer history remains append-only and traceable.

## Boundary
No live custody handoff or acknowledgement was performed.
