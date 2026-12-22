# SIRI-1336 — Child A: Escalation Decision Record

- Parent: [SIRI-1336](../../siri-jaal/SIRI-1336.md)
- Upstream lineage: [SIRI-1136-CHILD-B](./SIRI-1136-CHILD-B.md)

## Control objective
Capture escalation trigger, severity, decision authority, resolution rationale, assigned owner, and decision timestamp.

## Minimum record fields
- Unique record ID, source, scope, and evidence location.
- Accountable owner, reviewer, decision authority, and status.
- Dated rationale, impact assessment, and linked supporting records.

## Acceptance criteria
1. Evidence is attributable, time-bounded, and traceable to its upstream source.
2. Decisions identify responsible authority and their supporting rationale.
3. Unresolved exceptions remain visible with an owner and next action.

## Boundary
A documented requirement is not proof of operational execution. Tests/CI and live control operation are NOT TESTED in this documentation-only change.
