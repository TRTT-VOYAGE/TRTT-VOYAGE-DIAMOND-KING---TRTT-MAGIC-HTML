# Conflict Escalation Timebox & Handoff

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #340 — Conflict Severity & Routing Matrix

## Handoff record
Conflict ID, current severity, assigned role, first detected time, acknowledgement time, next review deadline, escalation reason, receiving role, and acceptance timestamp.

## Rules
- A handoff is complete only when the receiving role acknowledges it.
- Escalation deadlines come from approved policy; this artifact does not invent service targets.
- Missed deadlines append an escalation event without erasing prior assignments.
- A handoff does not transfer decision authority beyond the receiver's documented role.
- Unassigned or unacknowledged high-severity conflicts remain visibly BLOCKED.

## Acceptance evidence
Synthetic cases should cover accepted handoff, ignored handoff, reassignment, missed deadline, and unauthorized decision after transfer.

## Limits
No notification, timer, or assignment service is implemented. Operational handoff and timing: **NOT TESTED**.
