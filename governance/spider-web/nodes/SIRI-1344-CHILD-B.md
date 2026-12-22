# SIRI-1344 — Child B: Expiry & Reassessment Gate

- Parent: [SIRI-1344](../../siri-jaal/SIRI-1344.md)
- Upstream lineage: [SIRI-1140-CHILD-B](./SIRI-1140-CHILD-B.md)

## Control objective
Track exception expiry, reverification feasibility, reassessment outcomes, and escalation when the exception remains unresolved.

## Minimum record fields
- Exception ID, expiry date, reverification status, and supporting evidence.
- Reassessment outcome, decision authority, accountable owner, and next action.
- Escalation record and any approved time-bound continuation rationale.

## Acceptance criteria
1. Expiry and reassessment dates are explicit and traceable.
2. Continued exceptions identify an authorized decision and bounded duration.
3. Expired or unresolved items remain open until evidence-backed disposition.

## Boundary
A documented requirement is not proof of operational execution. Tests/CI and live control operation are NOT TESTED in this documentation-only change.
