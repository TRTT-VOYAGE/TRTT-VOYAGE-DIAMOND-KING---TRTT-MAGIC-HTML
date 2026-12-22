# SIRI-1365 — Child B: API Compatibility, Version Negotiation & Deprecation

- Parent: [SIRI-1365](../../siri-jaal/SIRI-1365.md)
- Upstream lineage: [SIRI-1364](../../siri-jaal/SIRI-1364.md)

## Control objective

Prevent a future adapter from silently changing the meaning, shape, or authority of source observations when an upstream API or schema evolves.

## Contract declaration

Every adapter contract revision should state:

- Supported API and schema versions.
- Version discovery method and evidence source.
- Required and optional fields, including nullability.
- Identifier stability and event ordering guarantees, if documented.
- Pagination and cursor compatibility.
- Source timestamp semantics and known clock limitations.
- Unknown-field handling and forward-compatibility policy.
- Breaking-change indicators and minimum supported source version.
- Last verified source revision and the limitations of that verification.

A version that cannot be discovered or verified must be recorded as **UNKNOWN**.

## Compatibility decision table

| Change observed | Required classification | Safe response |
|---|---|---|
| New optional field | ADDITIVE, only when source contract confirms optionality | Preserve unknown field metadata; do not infer business meaning. |
| Removed or renamed field | BREAKING or UNKNOWN | Block affected projection until reviewed. |
| Type or nullability change | BREAKING or UNKNOWN | Preserve raw evidence; do not coerce silently. |
| Identifier semantics change | IDENTITY_BREAK | Block lineage joins pending review. |
| Ordering or cursor semantics change | RETRIEVAL_CONTRACT_CHANGE | Stop claiming complete ordered retrieval until verified. |
| Timestamp meaning/timezone change | TEMPORAL_SEMANTICS_CHANGE | Mark freshness UNKNOWN until policy is revalidated. |
| Version cannot be discovered | UNKNOWN | Do not assume compatibility. |
| Source announces retirement | DEPRECATION_PENDING | Record deadline and migration evidence; no automatic cutover. |

## Version lifecycle

1. **PROPOSED:** A new contract revision is drafted with source evidence.
2. **UNDER_REVIEW:** Compatibility, identity, permissions, and affected consumers are assessed.
3. **ACCEPTED_FOR_TEST:** A human reviewer authorizes bounded non-production tests; this is not production approval.
4. **VERIFIED_FOR_DECLARED_SCOPE:** Test evidence identifies the exact adapter commit, source version, environment, and limitations.
5. **DEPRECATED:** A successor exists or the source has announced retirement; the old contract remains addressable.
6. **RETIRED:** A human Owner-approved record establishes that the adapter is no longer used. Historical manifests and evidence remain preserved.

No lifecycle state is inferred from elapsed time or a successful fetch. A state transition requires a new dated, attributable record.

## Change and rollback rules

- Never rewrite a historical manifest to make it appear compatible with a later source version.
- Append a new version and link it to the prior version using explicit supersedes metadata.
- Preserve the prior source revision, compatibility decision, and unresolved limitations.
- A rollback proposal identifies the exact prior contract version and the reason for reversal.
- If compatibility is uncertain, fail closed for the affected projection and preserve unrelated source observations.
- Do not automatically switch production adapters, migrate data, rotate credentials, or change permissions under this contract.

## Boundary

This is a future contract lifecycle specification. No version negotiator, compatibility checker, deprecation monitor, migration, rollback, or production adapter is implemented. API behavior and lifecycle automation are **NOT TESTED / NOT IMPLEMENTED**.
