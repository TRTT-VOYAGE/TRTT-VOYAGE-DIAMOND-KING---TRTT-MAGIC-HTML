# SIRI-868 — Child B: Out-of-Order Event Handling & Reconciliation

- Parent: [SIRI-868](../../siri-jaal/SIRI-868.md)
- Upstream lineage: [SIRI-796-CHILD-A](./SIRI-796-CHILD-A.md)
- Prior lineage: [SIRI-760-CHILD-A](./SIRI-760-CHILD-A.md)

## Control objective
Reconcile delayed or out-of-order events so the current status is derived from an explicit, auditable ordering policy.

## Minimum evidence
- Event sequence and source priority.
- Event-time and processing-time order.
- Prior state and candidate new state.
- Conflict/late-arrival rule and rationale.
- Reconciliation decision and replay/rollback limitations.

## Acceptance criteria
1. Ordering rules are explicit and versioned.
2. Late events do not silently overwrite newer verified state.
3. Conflicts are preserved and routed for review.
4. Reconciliation results retain links to all contributing events.

## Boundary
No live event stream was reordered or reconciled.
