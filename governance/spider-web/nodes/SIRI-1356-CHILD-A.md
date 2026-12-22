# SIRI-1356 — Child A: Read-Only Event Projection & Lineage Mapping

- Parent: [SIRI-1356](../../siri-jaal/SIRI-1356.md)
- Upstream lineage: [SIRI-1352-CHILD-B](./SIRI-1352-CHILD-B.md)

## Control objective

Specify the minimal metadata projection that lets TRTT LOOP understand prior Siri-Jaal work while keeping the source repository authoritative and unchanged.

## Projection fields

A future read-only projection should include:
- `event_id`: stable source event identity.
- `event_type`: bounded event category.
- `source_ref`: repository plus immutable commit, PR, or document reference.
- `parent_node_id`, `upstream_node_id`, and `child_node_ids`: explicit lineage.
- `outcome`: source-declared evidence state; never inferred from absence.
- `evidence_refs`: pointers to inspectable evidence.
- `observed_at` and `recorded_at`: separate timestamps.
- `next_action` and `limitation`: concise unresolved-work context.
- `authorization_state`: descriptive status only, not a capability.

## Acceptance criteria

1. Every projected record retains a resolvable source reference.
2. Parent and child lineage is preserved without renumbering.
3. The projection distinguishes source facts from adapter-generated diagnostics.
4. Missing or stale fields remain explicitly missing or stale.
5. Consumers receive no source-write capability through this projection.

## Boundary

This is a documentation schema only. No API client, database, adapter, credential, or runtime projection is implemented. Schema validation and live integration are NOT TESTED.
