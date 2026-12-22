# Spider Web Child A — Asset Register & Dependency Map

**Parent:** SIRI-1410  
**Status:** Proposed

## Register contract
A synthetic asset entry includes:
`asset_id, asset_type, owner_role, custodian_role, lifecycle_state, criticality, provenance_ref, dependency_refs`

Dependency references must resolve to known synthetic IDs. Missing or cyclic relationships must be explicitly surfaced for review; do not silently discard them.

## Data quality rules
- Stable identifiers; no identifier reuse.
- One accountable owner role per record; multiple custodians may be recorded where justified.
- Unknown provenance is **BLOCKED**.
- Missing review date is **NOT TESTED**.
- Stale records are marked **REVIEW_REQUIRED**.

## Exit criteria
A record is ready for lifecycle review only when identity, ownership, provenance, and known dependencies are visible.
