# Schema Diff Risk Classification

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #329 — Schema Change Review Checklist

## Change classes
- ADDITIVE_OPTIONAL: adds an optional field without changing existing interpretation.
- ADDITIVE_REQUIRED: adds a required field; likely breaking for older producers.
- CONSTRAINT_TIGHTENING: narrows accepted values or formats.
- SEMANTIC_CHANGE: changes the meaning of an existing field.
- REMOVAL_OR_RENAME: removes or renames a field.
- IDENTITY_CHANGE: alters identity, canonicalization, or deduplication semantics.
- SECURITY_BOUNDARY_CHANGE: affects tenant scope, authorization, or sensitive-data handling.

## Review rule
Risk is based on consumer impact and data semantics, not line count. Semantic, identity, and security-boundary changes require elevated review and explicit migration evidence. When impact cannot be established, classify UNKNOWN and block automatic approval.

## Acceptance evidence
Synthetic before/after schemas should exercise each class and verify the corresponding review route and compatibility disposition.

## Limits
No schema-diff analyzer or review routing is implemented. Classification accuracy and tests: **NOT TESTED**.
