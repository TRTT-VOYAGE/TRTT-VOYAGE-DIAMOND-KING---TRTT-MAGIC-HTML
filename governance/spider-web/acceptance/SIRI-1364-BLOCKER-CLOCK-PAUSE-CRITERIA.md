# Blocker Clock Pause Criteria

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #348 — Blocker Age & Escalation Clock

## Pause record
Blocker ID, pause reason code, authorized actor, start timestamp, expected resume condition, affected clock dimensions, and evidence reference.

## Permitted categories
WAITING_FOR_OWNER, WAITING_FOR_EXTERNAL, APPROVED_MAINTENANCE, and POLICY_HOLD may be considered only where approved policy defines them. A pause must never hide an active security or integrity incident.

## Rules
- Record elapsed active time and wall-clock age separately.
- Pauses are bounded and reviewed at an explicit interval.
- Missing resume condition or authority means the clock continues or status becomes UNKNOWN under policy.
- Repeated pauses are visible and cannot reset the original detection timestamp.

## Acceptance evidence
Synthetic cases should cover valid pause, unauthorized pause, expired pause, nested pause requests, and security blocker pause denial.

## Limits
No blocker clock service or pause enforcement is implemented. Timing and governance tests: **NOT TESTED**.
