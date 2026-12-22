# SIRI-1072 — Child A: Revocation Event Capture

- Parent: [SIRI-1072](../../siri-jaal/SIRI-1072.md)
- Upstream lineage: [SIRI-1004-CHILD-B](./SIRI-1004-CHILD-B.md)

## Control objective
Capture the revocation source, subject, affected transfer, effective timestamp, notification path, and retained evidence.

## Minimum evidence
- Unique record identifier, source, scope, and dated evidence location.
- Accountable owner, reviewer, decision authority, and status.
- Impact assessment, exception history, and linked supporting records.

## Acceptance criteria
1. The record is attributable, time-bounded, and traceable to its upstream source.
2. Exceptions have an owner and documented disposition; unresolved items remain visibly open.

## Boundary
Documentation alone does not prove operational execution. Tests/CI and live control operation are NOT TESTED in this documentation-only change.
