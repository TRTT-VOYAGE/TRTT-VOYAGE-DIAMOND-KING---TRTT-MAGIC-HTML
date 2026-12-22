# SIRI-1352 — Child A: Stable Event Envelope & Append-Only Ledger

- Parent: [SIRI-1352](../../siri-jaal/SIRI-1352.md)
- Upstream lineage: [SIRI-1348-CHILD-B](./SIRI-1348-CHILD-B.md)

## Control objective
Give every work attempt a stable, attributable event record that can be read by a future bounded TRTT LOOP adapter without changing the source system.

## Minimum record fields
- Event ID, event type, and idempotency key.
- Upstream/parent stair ID and related child IDs.
- Source repository/reference and correlation ID, when applicable.
- Event-observed timestamp and ledger-recorded timestamp.
- Outcome classification and evidence references.
- Evidence limitations, failure/block reason, and next action.
- Accountable Owner and authorization status for any sensitive follow-up.

## Acceptance criteria
1. Every event can be traced to its source and prior stair.
2. The record distinguishes an attempted action from a verified outcome.
3. Corrections append a linked revision; they do not erase the earlier record.
4. A failure or blocked event retains its reason and next action.
5. The ledger can be consumed read-only without granting source-write authority.

## Boundary
This defines a documentation contract only. No ledger service, database, event collector, or live adapter is implemented. Tests/CI and operational behavior are NOT TESTED.
