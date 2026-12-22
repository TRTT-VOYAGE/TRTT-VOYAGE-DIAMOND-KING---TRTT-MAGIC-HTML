# SIRI-1384 — Child A: Audit Event Capture & Traceability

- Parent: [SIRI-1384](../../siri-jaal/SIRI-1384.md)
- Upstream: [SIRI-1383](../../siri-jaal/SIRI-1383.md)

## Event capture controls
1. Assign each material event a unique identifier and a stable target-object reference.
2. Record actor identity and role separately from authorizer identity and role.
3. Preserve event time, record time, source system/reference, and correlation ID.
4. Link the event to request, approval, implementation, verification, and disposition records where applicable.
5. Capture successful, rejected, failed, interrupted, corrected, and reversed events.
6. Retain prior and resulting state/version references without overwriting history.
7. Mark missing provenance, clock uncertainty, duplicate IDs, and sequence conflicts as explicit exceptions.
8. Record access, search, export, and disclosure events involving audit records.
9. Restrict access and export by documented authorization; access to the trail must itself be traceable.
10. Do not treat event presence as proof of correctness, authorization, or control effectiveness.

## Synthetic cases
- AUDIT-EVENT-ACTOR-MISSING-001 => INVALID_EVENT.
- AUDIT-AUTHORIZER-UNLINKED-001 => AUTHORIZATION_TRACE_GAP.
- AUDIT-FAILED-ACTION-OMITTED-001 => INTEGRITY_FAILURE.
- AUDIT-EVENT-ORDER-CONFLICT-001 => REVIEW_REQUIRED.
- AUDIT-EXPORT-NOT-RECORDED-001 => TRACEABILITY_FAILURE.
- AUDIT-DUPLICATE-EVENT-ID-001 => INTEGRITY_FAILURE.
- AUDIT-PRIOR-STATE-OVERWRITTEN-001 => INTEGRITY_FAILURE.
- AUDIT-ACCESS-NOT-AUTHORIZED-001 => ACCESS_EXCEPTION.

No production logging or access enforcement is implemented.
