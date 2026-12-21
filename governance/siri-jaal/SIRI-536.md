# SIRI-536 — Authority Review, Revocation & Evidence

- Upstream lineage: [SIRI-476-CHILD-B](../spider-web/nodes/SIRI-476-CHILD-B.md)
- Child A: [SIRI-536-CHILD-A](../spider-web/nodes/SIRI-536-CHILD-A.md)
- Child B: [SIRI-536-CHILD-B](../spider-web/nodes/SIRI-536-CHILD-B.md)

## Purpose
Specify periodic review and revocation evidence so that authority changes are traceable and expired or withdrawn delegation is not treated as active.

## Required record fields
- Stable delegation identifier and source authority.
- Grantor, delegate, scope, limits, and effective period.
- Review or revocation decision and evidence reference.
- Residual access, exception, and follow-up status.

## Child-node contract
Exactly two linked child nodes define the grant and the subsequent review/revocation evidence. Both preserve upstream lineage and link back to this Siri parent.

## Status
Documentation blueprint only. Identity-system integration and access effectiveness: NOT TESTED.
