# Blocker Escalation Routing Matrix

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #348 — Blocker Age & Escalation Clock

## Routing dimensions
Blocker category, severity, affected repository/system, required decision authority, current assignee, elapsed age, and dependency owner.

## Rules
- Route by documented responsibility and authority, not by availability alone.
- Escalation does not grant the receiver powers they do not already hold.
- Unmapped categories remain UNASSIGNED and visible.
- Multiple dependencies may require parallel notifications, but one accountable coordinator is identified.
- Routing changes are appended with rationale and effective time.

## Acceptance evidence
Synthetic blockers should cover mapped route, unmapped category, absent owner, multi-team dependency, and unauthorized receiver.

## Limits
No routing directory or notification automation is implemented. Current ownership map and delivery: **NOT TESTED**.
