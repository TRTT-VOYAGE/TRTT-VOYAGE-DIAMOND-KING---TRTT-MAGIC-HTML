# SIRI-496 — Child A: Evidence Custodian & Transfer Records

- Parent: [SIRI-496](../../siri-jaal/SIRI-496.md)
- Upstream lineage: [SIRI-456-CHILD-B](./SIRI-456-CHILD-B.md)

## Control objective
Document custody and transfer events for evidence artifacts, with explicit handling for missing, altered, inaccessible, or disputed records.

## Minimum evidence
artifact ID and source; custodian; transfer time and purpose; integrity result; exception record; reviewer and disposition.

## Acceptance criteria
1. Scope and owner are explicit.
2. Source, version, and decision basis are traceable.
3. Exceptions are recorded rather than silently treated as passed.
4. Review outcome and remaining limitations are visible.

## Boundary
No evidence store, cryptographic control, or retention configuration was changed.
