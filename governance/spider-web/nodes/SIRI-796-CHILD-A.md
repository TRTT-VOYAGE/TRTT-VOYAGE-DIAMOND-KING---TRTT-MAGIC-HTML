# SIRI-796 — Child A: Status Change Signals & Source Reliability

- Parent: [SIRI-796](../../siri-jaal/SIRI-796.md)
- Upstream lineage: [SIRI-760-CHILD-A](./SIRI-760-CHILD-A.md)
- Prior lineage: [SIRI-740-CHILD-A](./SIRI-740-CHILD-A.md)

## Control objective
Identify material status changes while distinguishing authoritative signals from stale, incomplete, or unverified notifications.

## Minimum evidence
- Event type and recipient reference.
- Source system and authority level.
- Event timestamp and detection timestamp.
- Reliability, freshness, and completeness assessment.
- Duplicate, conflicting, or missing-signal disposition.

## Acceptance criteria
1. Source authority and freshness are visible.
2. Unverified signals are not treated as confirmed facts.
3. Conflicts are escalated for validation.
4. Detection delays and blind spots are recorded.

## Boundary
No live status feed or identity source was queried.
