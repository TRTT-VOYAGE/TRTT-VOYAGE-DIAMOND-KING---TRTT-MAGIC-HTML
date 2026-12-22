# SIRI-768 — Child B: Inventory Reconciliation & Gap Escalation

- Parent: [SIRI-768](../../siri-jaal/SIRI-768.md)
- Upstream lineage: [SIRI-744-CHILD-A](./SIRI-744-CHILD-A.md)
- Prior lineage: [SIRI-732-CHILD-A](./SIRI-732-CHILD-A.md)

## Control objective
Compare expected evidence inventory with received inventory and route every gap to an accountable owner.

## Minimum evidence
- Authoritative expected inventory and version.
- Received inventory and reconciliation timestamp.
- Missing, extra, duplicate, or mismatched item list.
- Impact assessment and assigned owner.
- Resolution or escalation reference.

## Acceptance criteria
1. Reconciliation records both expected and observed states.
2. Every variance has a classification and owner.
3. No missing item is silently marked received.
4. Closure requires traceable supporting evidence.

## Boundary
No live inventory reconciliation was executed.
