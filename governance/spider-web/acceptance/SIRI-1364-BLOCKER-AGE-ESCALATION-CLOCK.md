# Blocker Age & Escalation Clock

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #325 — Blocker Resolution Evidence Gate

## Clock definition
A blocker record should include detected_at, acknowledged_at, last_progress_at, next_review_due_at, closed_at, and the clock policy version. Store timestamps in an unambiguous UTC representation while retaining source timezone context when relevant.

## Rules
- Age is measured from the first preserved detection time, not the latest retry.
- Reclassification does not reset age unless an explicit policy says so and records why.
- Paused clocks require a reason, actor, start, and resume condition.
- Missing timestamps produce UNKNOWN age; never substitute the current time as historical truth.
- Escalation reminders do not imply that a blocker is resolved or that authority has transferred.

## Acceptance evidence
Synthetic cases should cover overdue, paused, resumed, reclassified, missing timestamp, and reopened blockers.

## Limits
No timer, notification, SLA, or escalation automation is implemented. Clock accuracy and operations: **NOT TESTED**.
