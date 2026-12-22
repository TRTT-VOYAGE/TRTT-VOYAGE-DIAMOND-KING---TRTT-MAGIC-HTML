# Schema Version Compatibility Matrix

**Status:** Proposed policy; not implemented.

## Versioning rules
- A schema version identifies a data contract, not deployed runtime capability.
- Optional additive fields are compatible only after consumer behavior is tested.
- Removing/renaming required fields, changing field meaning, or weakening evidence requirements is breaking.
- Enum or timestamp semantic changes require explicit review.
- Historical records are never silently reinterpreted under a newer schema.

| Producer | Consumer | Proposed handling |
|---|---|---|
| Same pinned version | Same pinned version | Validate normally |
| Older | Newer | Accept only after explicit compatibility tests |
| Newer | Older | Reject/quarantine unknown semantics; never silently drop evidence |
| Unknown version | Any | INCONCLUSIVE; preserve version metadata |
| Missing version | Any | BLOCKED from conformance claim |

Migration evidence must include old/new schema digests, field-level change list, positive/negative fixtures, consumer results, and rollback considerations. Migrated projections link to immutable source records.

No migration tool, compatibility checker, consumer, CI job, or runtime negotiation exists here.