# SIRI-748 — Child A: Discrepancy Classification & Quarantine Controls

- Parent: [SIRI-748](../../siri-jaal/SIRI-748.md)
- Upstream lineage: [SIRI-732-CHILD-B](./SIRI-732-CHILD-B.md)
- Prior lineage: [SIRI-724-CHILD-B](./SIRI-724-CHILD-B.md)

## Control objective
Classify discrepancies consistently and prevent unresolved evidence from entering accepted custody.

## Minimum evidence
- Discrepancy identifier and related evidence/handoff IDs.
- Detection source, timestamp, and reporter.
- Classification, severity rationale, and affected scope.
- Quarantine decision, owner, and access restriction reference.
- Investigation status and escalation route.

## Acceptance criteria
1. Each discrepancy has a unique traceable record.
2. Severity and impact rationale are explicit.
3. Quarantine ownership and boundary are recorded.
4. No silent modification or deletion of original evidence occurs.

## Boundary
No live discrepancy classification or quarantine was performed.
