# SIRI-684 — Decision Rights Matrix & Delegation Boundaries

- Parent source: [SIRI-552 Child A](../spider-web/nodes/SIRI-552-CHILD-A.md)
- Child nodes:
  - [SIRI-684 Child A — Decision Classes & Authority Mapping](../spider-web/nodes/SIRI-684-CHILD-A.md)
  - [SIRI-684 Child B — Delegation Limits & Escalation](../spider-web/nodes/SIRI-684-CHILD-B.md)

## Purpose
Document decision rights by decision class, accountable role, threshold, delegation boundary, and escalation route.

## Requirements
1. Define decision categories and their scope.
2. Assign accountable authority and required evidence for each category.
3. State thresholds, reserved decisions, and delegation limits.
4. Identify escalation triggers, recipients, and expected records.
5. Preserve exceptions and unresolved authority conflicts.

## Acceptance criteria
- Exactly two child records are linked.
- Both children link back and preserve upstream lineage.
- No role or authority is asserted as approved unless supported by an Owner decision.

## Status
Documentation blueprint only. No permissions, production configuration, or operational delegation was changed or tested.

## Change boundary
Additive-only documentation; no existing files modified or deleted.
