# SIRI-1012 — Child B: Retention Schedule & Gap Handling

- Parent: [SIRI-1012](../../siri-jaal/SIRI-1012.md)
- Upstream lineage: [SIRI-976-CHILD-A](./SIRI-976-CHILD-A.md)

## Control objective
Define review, exception handling, and accountable disposition for retention schedule & gap handling.

## Minimum evidence
- Retention schedule, disposal authority, and preservation holds.
- Collection gaps, clock drift, format changes, and recovery evidence.
- Reviewer or decision-maker, authority basis, and review timestamp.

## Acceptance criteria
1. Retention periods and disposal authority are documented for each log class.
2. Gaps or integrity failures are recorded as exceptions, not silently treated as complete.

## Boundary
Do not mark an exception closed or a decision effective without linked evidence and an accountable disposition. Operational status remains NOT TESTED until verified.
