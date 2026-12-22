# SIRI-692 — Handling Event Schema & Required-Field Governance

- Parent source: [SIRI-556 Child A](../spider-web/nodes/SIRI-556-CHILD-A.md)
- Child nodes:
  - [SIRI-692 Child A — Event Identity & Core Fields](../spider-web/nodes/SIRI-692-CHILD-A.md)
  - [SIRI-692 Child B — Event Ordering, Provenance & Validation](../spider-web/nodes/SIRI-692-CHILD-B.md)

## Purpose
Specify a consistent handling-event record so actions, actors, timestamps, sources, and affected records can be traced without assuming a production schema already exists.

## Requirements
1. Define a stable event identifier and event type.
2. Record actor, source, timestamp, affected entity, and correlation reference where applicable.
3. Distinguish required, optional, conditional, and unknown fields.
4. Preserve provenance and schema version.
5. Define validation outcomes and exception handling for incomplete or conflicting records.

## Acceptance criteria
- Exactly two child records are linked.
- Both children link back and preserve upstream lineage.
- Field definitions include meaning, format, requirement level, and validation rule.
- Unspecified implementation choices remain marked as proposals.

## Status
Documentation blueprint only. No production schema, database, API, or event pipeline was changed or tested.

## Change boundary
Additive-only documentation. No existing files modified or deleted.
