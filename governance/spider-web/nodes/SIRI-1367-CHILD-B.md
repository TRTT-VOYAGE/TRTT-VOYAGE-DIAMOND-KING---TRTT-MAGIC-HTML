# SIRI-1367 — Child B: Drift, Incident & Recovery Evidence

- Parent: [SIRI-1367](../../siri-jaal/SIRI-1367.md)
- Upstream lineage: [SIRI-1366](../../siri-jaal/SIRI-1366.md)

## Control objective

Ensure that future adapter drift and incidents are classified, preserved, escalated, and resolved through attributable human decisions rather than silent automatic changes.

## Drift classifications

- CONTRACT_DRIFT: adapter manifest or declared capability changes.
- SOURCE_SCHEMA_DRIFT: source field, type, requiredness, or identity semantics change.
- PERMISSION_DRIFT: effective source-side permissions differ from approved evidence.
- SCOPE_DRIFT: observed access exceeds the declared resource boundary.
- TEMPORAL_DRIFT: timestamp meaning, ordering, or freshness behavior changes.
- EVIDENCE_DRIFT: evidence is stale, unbound to exact revision, unavailable, or unverifiable.

Unknown drift is UNKNOWN, not compatible. Permission or scope drift is BLOCKED pending human review.

## Incident record

Every incident record must include incident ID, detection time, affected adapter and exact SHA, contract/manifest versions, source scope, drift classification, severity rationale, evidence locators, known impact and uncertainty, containment decision, accountable human, communication record, recovery criteria, and closure evidence.

Do not expose secret values in reports, logs, fixtures, or artifacts. Preserve redacted evidence and the fact of any secret exposure without copying the secret.

## Response states

DETECTED → TRIAGED → CONTAINED → INVESTIGATING → RECOVERY_PROPOSED → OWNER_REVIEW → RESOLVED

A state transition requires an attributable record. Missing evidence remains NOT TESTED. An incident cannot be marked RESOLVED solely because alerts stop.

## Stop and recovery controls

- Stop and escalate on unexpected write capability, secret exposure, scope expansion, unbounded retries, or unexplained identity changes.
- Preserve failed, partial, and superseded observations; do not overwrite or delete incident evidence.
- Recovery proposals must name the exact target revision, scope, expected effect, rollback conditions, and validation evidence.
- No automatic adapter upgrade, rollback, credential rotation, permission change, source write, deployment, or production shutdown is authorized.
- A human Owner decision is required before any operational action beyond read-only observation.

## Boundary

This is a response and evidence specification only. No alerting, incident management, remediation, credential action, or live recovery is implemented or tested.
