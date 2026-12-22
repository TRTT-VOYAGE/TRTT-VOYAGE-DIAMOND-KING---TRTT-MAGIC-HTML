# SIRI-696 — Event Ordering, History Integrity & Reconstruction Controls

- Parent source: [SIRI-556 Child B](../spider-web/nodes/SIRI-556-CHILD-B.md)
- Child nodes:
  - [SIRI-696 Child A — Ordering Rules & Sequence Evidence](../spider-web/nodes/SIRI-696-CHILD-A.md)
  - [SIRI-696 Child B — History Integrity & Reconstruction](../spider-web/nodes/SIRI-696-CHILD-B.md)

## Purpose
Document controls for interpreting event order, preserving an append-only history, and reconstructing a sequence from traceable evidence.

## Requirements
1. Define the authoritative timestamp and sequence source for each event class.
2. Distinguish event occurrence, ingestion, processing, and review timestamps.
3. Preserve original event records and record corrections as linked amendments.
4. Identify gaps, duplicates, clock skew, and conflicting sequence evidence.
5. Document reconstruction method, assumptions, reviewer, and limitations.

## Acceptance criteria
- Exactly two child records are linked.
- Both children link back and preserve upstream lineage.
- Ordering assumptions and correction history are explicit.
- Reconstruction conclusions do not exceed available evidence.

## Status
Documentation blueprint only. No production event store, clock source, or audit trail was modified or tested.

## Change boundary
Additive-only documentation. No existing files modified or deleted.
