# SIRI-828 — Discrepancy Ownership & Investigation Handoff Controls

- Upstream source: [SIRI-776-CHILD-A](../spider-web/nodes/SIRI-776-CHILD-A.md)
- Child A: [SIRI-828-CHILD-A](../spider-web/nodes/SIRI-828-CHILD-A.md)
- Child B: [SIRI-828-CHILD-B](../spider-web/nodes/SIRI-828-CHILD-B.md)

## Objective
Assign discrepancy investigations to accountable owners and preserve complete handoff and escalation evidence.

## Required record
- Discrepancy and investigation identifiers.
- Assigned owner and acceptance acknowledgement.
- Scope, priority, and due date.
- Handoff package and source references.
- Open questions, dependencies, and risks.
- Escalation trigger and receiving authority.

## Acceptance criteria
1. Each investigation has one accountable owner.
2. Ownership transfer is acknowledged by the receiver.
3. Handoffs include context, evidence, and outstanding work.
4. Unaccepted or incomplete handoffs remain open exceptions.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no real investigation assignment or handoff was performed.

## Verification
Tests/CI: NOT RUN. Live ownership/handoff workflow: NOT TESTED.
