# SIRI-1399 — Child A: Data Ownership, Classification & Quality

- Parent: [SIRI-1399](../../siri-jaal/SIRI-1399.md).
- Upstream: [SIRI-1398](../../siri-jaal/SIRI-1398.md).

## Governance controls
1. Assign an accountable owner and operational steward to each asset.
2. Record source, purpose, categories, systems, recipients, and approved use.
3. Classify data consistently using sensitivity and impact criteria.
4. Apply minimization: collect only necessary fields for the defined purpose.
5. Define quality dimensions, thresholds, validation, and issue ownership.
6. Track lineage and transformations sufficiently to explain material outputs.
7. Review access by role and need; remove obsolete entitlements through authorized workflows.
8. Record quality exceptions, impact, owner, due date, and resolution evidence.
9. Reassess classification and purpose when use or context changes.
10. Preserve asset inventory and classification history append-only.

## Synthetic cases
- DATA-ASSET-OWNER-MISSING-001 => GOVERNANCE-GAP.
- DATA-CLASSIFICATION-UNKNOWN-001 => USE-BLOCKED.
- DATA-PURPOSE-UNJUSTIFIED-001 => PURPOSE-REVIEW.
- DATA-QUALITY-THRESHOLD-MISSING-001 => QUALITY-CONTROL-GAP.

No production data inventory is accessed or modified.
