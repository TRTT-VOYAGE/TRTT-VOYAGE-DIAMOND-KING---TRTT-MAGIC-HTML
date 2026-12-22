# Schema Compatibility Support Window

**Status:** PROPOSED — NOT ADOPTED  
**Parent:** PR #442 — Machine-readable Schema Sunset Decision Record

## Purpose

Make compatibility promises explicit and time-bounded without assuming every producer and consumer upgrades simultaneously.

## Required policy fields

- Schema family and immutable schema digest.
- Current version and supported version set.
- Minimum supported version and published successor.
- Announced deprecation date and sunset date, each with timezone and effective boundary.
- Migration guide, exception process, and accountable owner.
- Consumer inventory state: COMPLETE, PARTIAL, or UNKNOWN.
- Rollback and read-only historical retention plan.

## Rules

- Publish support windows before enforcement changes.
- A sunset date must include timezone and a precise effective boundary.
- Consumers with unknown version remain UNKNOWN; they are not silently treated as current.
- Emergency retirement requires a documented risk rationale and explicit authority.
- Historical records remain interpretable under their recorded schema version.
- Unknown or partial consumer inventory blocks routine retirement.

## Acceptance evidence

Synthetic consumer inventory should demonstrate supported, deprecated, unsupported, unknown, and exception states before and after each declared boundary. Expected outcomes are not execution evidence.

## Verification boundary

No compatibility registry, consumer scanner, upgrade enforcement, migration executor, or rollback automation is implemented. Current support commitments, live consumer inventory, migration execution, and runtime behavior are NOT TESTED.
