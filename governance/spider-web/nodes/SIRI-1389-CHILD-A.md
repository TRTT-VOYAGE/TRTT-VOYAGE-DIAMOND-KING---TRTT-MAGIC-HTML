# SIRI-1389 — Child A: Data Quality, Lineage & Reconciliation

- Parent: [SIRI-1389](../../siri-jaal/SIRI-1389.md).
- Upstream: [SIRI-1388](../../siri-jaal/SIRI-1388.md).

## Quality and lineage controls
1. Register a stable asset ID, owner, steward, purpose, source, classification, and version.
2. Define required fields, valid domains, business rules, expected population, and acceptable tolerances before evaluation.
3. Record source cutoff, extraction timestamp, refresh cadence, and staleness threshold.
4. Distinguish missing, invalid, duplicate, stale, contradictory, and unverified values.
5. Reconcile counts and totals to a named source snapshot; preserve variance and disposition.
6. Document joins, filters, exclusions, transformations, derived fields, and code/schema versions.
7. Preserve lineage references from a reported value to its source and transformation chain.
8. Require review of material schema, mapping, and transformation changes before reuse.
9. Record unresolved quality defects and prevent unsupported completeness or accuracy claims.
10. Keep synthetic fixtures visibly separate from production data and evidence.

## Synthetic cases
- DATA-REQUIRED-FIELD-MISSING-001 => QUALITY_BLOCKED.
- DATA-SOURCE-STALE-001 => FRESHNESS_QUALIFICATION.
- DATA-DUPLICATE-UNRESOLVED-001 => RECONCILIATION_REQUIRED.
- DATA-LINEAGE-GAP-001 => PROVENANCE_BLOCKED.
- DATA-TRANSFORM-UNVERSIONED-001 => CHANGE_REVIEW_REQUIRED.
- DATA-RECONCILIATION-VARIANCE-UNEXPLAINED-001 => QUALITY_REVIEW_REQUIRED.
- DATA-EXCLUSION-UNDOCUMENTED-001 => POPULATION_QUALIFICATION.
- DATA-DERIVED-VALUE-SOURCE-MISSING-001 => PROVENANCE_BLOCKED.

No production data is loaded, reconciled, or scored.
