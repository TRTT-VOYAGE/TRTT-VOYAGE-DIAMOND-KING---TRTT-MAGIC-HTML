# Schema Compatibility Support Window

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #328 — Schema Deprecation & Sunset Policy

## Purpose
Make compatibility promises explicit and time-bounded without assuming every consumer upgrades simultaneously.

## Required policy fields
Schema family, current version, supported versions, minimum supported version, announced deprecation date, sunset date, migration guide reference, exception process, accountable owner, and policy revision.

## Rules
- Support windows are published before enforcement changes.
- A sunset date must include timezone and a clear effective boundary.
- Consumers with unknown version are reported UNKNOWN, not silently treated as current.
- Emergency retirement requires a documented risk rationale and explicit authority.
- Historical records remain interpretable under their recorded schema version.

## Acceptance evidence
Synthetic consumer inventory should demonstrate supported, deprecated, unsupported, unknown, and exception states at dates before and after each boundary.

## Limits
No compatibility registry or upgrade enforcement is implemented. Current support commitments and migration execution: **NOT TESTED**.
