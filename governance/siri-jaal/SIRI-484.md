# SIRI-484 — Classification Ownership & Decision Rights

- Upstream lineage: [SIRI-452-CHILD-A](../spider-web/nodes/SIRI-452-CHILD-A.md)
- Child A: [SIRI-484-CHILD-A](../spider-web/nodes/SIRI-484-CHILD-A.md)
- Child B: [SIRI-484-CHILD-B](../spider-web/nodes/SIRI-484-CHILD-B.md)

## Purpose
Define a controlled taxonomy for records and assets, assign an accountable owner to each class, and record the authority behind classification decisions.

## Required record fields
- Stable identifier, accountable owner, and source reference.
- Effective version and relevant timestamp.
- Decision, verification outcome, and exception status.
- Evidence location and unresolved limitations.

## Child-node contract
This Siri creates exactly two linked child nodes. Each child records its upstream lineage and links back to this parent. The pair separates the control design from its evidence and exception handling.

## Status
Documentation blueprint only. Implementation and operational effectiveness: NOT TESTED.
