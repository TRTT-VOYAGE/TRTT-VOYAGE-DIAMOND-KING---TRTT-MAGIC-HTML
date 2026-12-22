# SIRI-852 — Child B: Registry Reconciliation & Conflict Resolution

- Parent: [SIRI-852](../../siri-jaal/SIRI-852.md)
- Upstream lineage: [SIRI-788-CHILD-A](./SIRI-788-CHILD-A.md)
- Prior lineage: [SIRI-756-CHILD-A](./SIRI-756-CHILD-A.md)

## Control objective
Reconcile authority registry records against source evidence and resolve conflicting, duplicated, or stale entries through an auditable process.

## Minimum evidence
- Registry snapshot/version.
- Source authority and latest amendment.
- Field-level comparison and discrepancy list.
- Conflict owner and resolution decision.
- Updated registry version and verification timestamp.

## Acceptance criteria
1. Reconciliation scope and snapshot are explicit.
2. Differences are classified and assigned.
3. Conflicts are not silently overwritten.
4. Corrections preserve prior values and source links.

## Boundary
No live authority registry was reconciled or modified.
