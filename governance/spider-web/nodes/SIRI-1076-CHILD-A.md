# SIRI-1076 — Child A: Discrepancy Triage Rules

- Parent: [SIRI-1076](../../siri-jaal/SIRI-1076.md)
- Upstream lineage: [SIRI-1008-CHILD-A](./SIRI-1008-CHILD-A.md)

## Control objective
Classify receipt mismatches by type, severity, impact, urgency, and assigned resolver, preserving the original expected-versus-received facts.

## Minimum evidence
- Unique record identifier, source, scope, and dated evidence location.
- Accountable owner, reviewer, decision authority, and status.
- Impact assessment, exception history, and linked supporting records.

## Acceptance criteria
1. The record is attributable, time-bounded, and traceable to its upstream source.
2. Exceptions have an owner and documented disposition; unresolved items remain visibly open.

## Boundary
Documentation alone does not prove operational execution. Tests/CI and live control operation are NOT TESTED in this documentation-only change.
