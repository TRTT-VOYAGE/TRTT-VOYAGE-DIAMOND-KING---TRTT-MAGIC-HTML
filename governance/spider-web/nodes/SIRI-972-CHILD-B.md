# SIRI-972 — Child B: Receipt Reconciliation & Disputes

- Parent: [SIRI-972](../../siri-jaal/SIRI-972.md)
- Upstream lineage: [SIRI-956-CHILD-A](./SIRI-956-CHILD-A.md)

## Control objective
Define review, exception handling, and accountable disposition for receipt reconciliation & disputes.

## Minimum evidence
- Sending and receiving custodians' acknowledgements.
- Condition of evidence at hand-off and any discrepancy record.
- Reviewer or decision-maker, authority basis, and review timestamp.

## Acceptance criteria
1. Disputed or partial receipts remain open, assigned, and time-stamped.
2. The prior custody history remains preserved; a correction is appended rather than silently replacing it.

## Boundary
Do not mark an exception closed or a decision effective without linked evidence and an accountable disposition. Operational status remains NOT TESTED until verified.
