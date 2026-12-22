# SIRI-1060 — Child B: Monitoring Failure & Recovery Record

- Parent: [SIRI-1060](../../siri-jaal/SIRI-1060.md)
- Upstream lineage: [SIRI-1000-CHILD-A](./SIRI-1000-CHILD-A.md)

## Control objective
Define review, exception handling, and accountable disposition for monitoring failure & recovery record.

## Minimum evidence
- Monitoring run evidence, missed-run detection, and delivery status.
- Failure impact, recovery action, and retrospective review.
- Reviewer or decision-maker, authority basis, and review timestamp.

## Acceptance criteria
1. Missed or failed monitoring runs generate an owned exception.
2. Recovery confirms affected items were reviewed and no expiry event was silently missed.

## Boundary
Do not mark an exception closed without linked evidence and an accountable disposition. Status remains NOT TESTED until verified.
