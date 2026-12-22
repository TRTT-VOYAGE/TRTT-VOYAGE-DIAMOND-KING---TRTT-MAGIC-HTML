# SIRI-696 — Child A: Ordering Rules & Sequence Evidence

- Parent: [SIRI-696](../../siri-jaal/SIRI-696.md)
- Upstream lineage: [SIRI-556-CHILD-B](./SIRI-556-CHILD-B.md)

## Control objective
Define how event sequence is established and how ordering uncertainty is represented.

## Minimum evidence
Event ID; event class; source timestamp; timezone; ingestion timestamp; sequence number or correlation reference; clock-source identifier; ordering rule version; uncertainty or exception.

## Acceptance criteria
1. Event occurrence and ingestion times are not conflated.
2. Timezone and clock-source assumptions are documented.
3. Sequence numbers and correlation identifiers are scoped and versioned.
4. Ties, missing sequence values, clock skew, and conflicting sources are visible exceptions.
5. The chosen ordering rule is traceable to an approved specification.

## Boundary
No clock synchronization, event ordering, or production data was tested.
