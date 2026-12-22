# SIRI-812 — Evidence Custodian Eligibility & Transfer Authority

- Upstream source: [SIRI-768-CHILD-A](../spider-web/nodes/SIRI-768-CHILD-A.md)
- Child A: [SIRI-812-CHILD-A](../spider-web/nodes/SIRI-812-CHILD-A.md)
- Child B: [SIRI-812-CHILD-B](../spider-web/nodes/SIRI-812-CHILD-B.md)

## Objective
Ensure evidence custodians are appropriately assigned and transfers are authorized, acknowledged, and traceable.

## Required record
- Custodian identity/role and authority reference.
- Evidence item and custody scope.
- Assignment approval and effective period.
- Transfer request and authorized sender.
- Receiver acknowledgement and condition record.
- Exception and custody-gap escalation.

## Acceptance criteria
1. Custodian role is distinguished from mere file access.
2. Assignment and transfer authority are evidenced.
3. Sender and receiver responsibilities are explicit.
4. Unacknowledged or disputed transfers remain exceptions.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no real custodian assignment or transfer was performed.

## Verification
Tests/CI: NOT RUN. Live custody controls: NOT TESTED.
