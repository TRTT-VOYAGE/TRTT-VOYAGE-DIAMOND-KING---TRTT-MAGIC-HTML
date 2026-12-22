# SIRI-1374 — Child A: Retention Schedule & Hold Governance

- Parent: [SIRI-1374](../../siri-jaal/SIRI-1374.md)
- Upstream: [SIRI-1373](../../siri-jaal/SIRI-1373.md)

## Schedule governance

Each evidence class must have a named owner, purpose, classification, source, approved retention basis, schedule version, start event, review date, and disposition method. Unknown or missing retention basis is NOT_ASSESSED and must not be silently assigned a duration.

Schedule changes require versioning, impact review, accountable approval, and a prospective effective date unless an authorized policy explicitly requires otherwise. Preserve prior schedule versions and the decision history.

## Hold governance

A hold record identifies issuing authority, scope, reason category, affected evidence classes/records, start timestamp, review cadence, custodian, and release authority. Restrict hold access to the minimum necessary. Conflicting or ambiguous scope is HOLD_PENDING and escalated; do not broaden collection by guess.

Hold release requires an explicit authorized release record and scope reconciliation. Expired-looking dates alone do not release a hold.

## Synthetic cases

- RET-UNKNOWN-BASIS-001 => NOT_ASSESSED; no invented duration.
- RET-SCHEDULE-REVISION-001 => new version; prior version retained.
- HOLD-SCOPE-AMBIGUOUS-001 => HOLD_PENDING; escalate.
- HOLD-UNAUTHORIZED-ISSUER-001 => BLOCKED.
- HOLD-RELEASE-NO-AUTHORITY-001 => HOLD_ACTIVE.
- HOLD-ACCESS-OVERBROAD-001 => FAIL; reduce access scope.

These are design fixtures, not legal determinations or live hold records.

## Boundary

No legal-hold integration, schedule engine, storage inventory, or automated hold enforcement is implemented.
