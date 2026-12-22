# SIRI-1236 — Child B: Expiry Enforcement & Evidence Preservation

- Parent: [SIRI-1236](../../siri-jaal/SIRI-1236.md)
- Upstream lineage: [SIRI-1088-CHILD-A](./SIRI-1088-CHILD-A.md)

## Control objective
Specify preservation, reconciliation, and escalation expectations for expiry enforcement & evidence preservation without overwriting original evidence or hiding unresolved gaps.

## Minimum evidence
- Original record identity, source, timestamp, and integrity reference where available.
- Recovery/reconciliation action, responsible owner, and outcome.
- Custody transitions, exceptions, and follow-up review date.

## Acceptance criteria
1. Original evidence and gap history remain distinguishable from recovery records.
2. Every exception has an accountable owner and explicit OPEN/CLOSED disposition.

## Boundary
Documentation only. Tests/CI NOT RUN; operational execution NOT TESTED.
