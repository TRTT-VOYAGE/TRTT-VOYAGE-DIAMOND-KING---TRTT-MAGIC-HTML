# Validation Error Compatibility Contract

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #351 — Validation Error Taxonomy & Stable Codes

## Compatibility rules
Stable machine-readable codes are versioned separately from human-readable messages. Consumers should branch on codes, not message text. New optional context may be added without changing code meaning; semantic changes require a new code or major contract revision.

## Required metadata
Error code, taxonomy version, schema version, safe field path, retryability classification, and documentation reference.

## Rules
- Unknown codes are handled safely and surfaced, not silently mapped to success.
- A code's meaning is never repurposed.
- Deprecation includes a support window and migration mapping.
- Error details must not leak secrets or sensitive payload content.

## Acceptance evidence
Synthetic consumers should cover unknown codes, message localization changes, deprecated code mapping, and incompatible taxonomy versions.

## Limits
No shared error library or consumer compatibility suite is implemented. Integration: **NOT TESTED**.
