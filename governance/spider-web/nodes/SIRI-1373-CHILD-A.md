# SIRI-1373 — Child A: Decision Authorization & Action Tracking

- Parent: [SIRI-1373](../../siri-jaal/SIRI-1373.md)
- Upstream: [SIRI-1372](../../siri-jaal/SIRI-1372.md)

## Decision record

A decision record binds review ID, consumer ID, policy version, finding IDs, recommendation, decision-maker, reviewer, authority basis, timestamp, rationale, and permitted action scope. The decision-maker must be authorized for the requested action; self-approval and implied consent are invalid.

## Action tracking

Each approved action carries a stable action ID, accountable owner, due date, severity, acceptance criteria, dependencies, evidence references, and escalation owner. Status changes are separate append-only events. A task marked done by its implementer is not thereby verified or closed.

## Synthetic cases

- DEC-OWNER-APPROVAL-MISSING-001 => OWNER_DECISION_PENDING.
- DEC-SELF-APPROVAL-001 => REJECTED.
- DEC-SCOPE-EXCEEDS-AUTHORITY-001 => BLOCKED.
- DEC-DEFERRED-WITH-DATE-001 => DEFERRED; follow-up required.
- ACT-OVERDUE-001 => OPEN/OVERDUE; no inferred completion.
- ACT-IMPLEMENTER-CLAIMS-DONE-001 => EVIDENCE_PENDING.

These are design fixtures, not live approvals or action records.

## Boundary

No approval workflow, ticket creation, notification, or production lifecycle transition is implemented.
