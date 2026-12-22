# SIRI-692 — Child B: Event Ordering, Provenance & Validation

- Parent: [SIRI-692](../../siri-jaal/SIRI-692.md)
- Upstream lineage: [SIRI-556-CHILD-A](./SIRI-556-CHILD-A.md)

## Control objective
Document how event order, source provenance, and record validation should be assessed.

## Minimum validation rules
1. Preserve source reference and schema version for each event.
2. Record occurrence and ingestion timestamps separately when both exist.
3. Use explicit sequence or correlation references when ordering cannot be inferred safely.
4. Reject or quarantine malformed required fields according to an approved implementation policy.
5. Retain validation result, reason, and responsible process as evidence.
6. Treat clock skew, duplicate identifiers, and missing provenance as visible exceptions.

## Acceptance criteria
- Ordering assumptions and their limits are documented.
- Validation rules are testable and linked to field definitions.
- Provenance gaps and conflicting timestamps remain visible.
- No successful validation is claimed without execution evidence.

## Boundary
No event stream, database, or validation service was inspected or tested.
