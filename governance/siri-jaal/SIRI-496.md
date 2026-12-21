# SIRI-496 — Evidence Custody & Integrity Exceptions

- Upstream lineage: [SIRI-456-CHILD-B](../spider-web/nodes/SIRI-456-CHILD-B.md)
- Child A: [SIRI-496-CHILD-A](../spider-web/nodes/SIRI-496-CHILD-A.md)
- Child B: [SIRI-496-CHILD-B](../spider-web/nodes/SIRI-496-CHILD-B.md)

## Purpose
Document custody and transfer events for evidence artifacts, with explicit handling for missing, altered, inaccessible, or disputed records.

## Required record fields
- Stable identifier, accountable owner, and source reference.
- Effective version and relevant timestamp.
- Decision, verification outcome, and exception status.
- Evidence location and unresolved limitations.

## Child-node contract
This Siri creates exactly two linked child nodes. Each child records its upstream lineage and links back to this parent. The pair separates the control design from its evidence and exception handling.

## Status
Documentation blueprint only. Implementation and operational effectiveness: NOT TESTED.
