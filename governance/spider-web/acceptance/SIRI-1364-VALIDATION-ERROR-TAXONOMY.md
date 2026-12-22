# Validation Error Taxonomy & Stable Codes

**Status:** PROPOSED — NOT IMPLEMENTED  
**Parent:** PR #437 — Schema Validator Readiness Gates

## Error classes

- SCHEMA_REQUIRED: required field absent.
- SCHEMA_TYPE: value has the wrong type.
- SCHEMA_ENUM: value is outside the declared set.
- SCHEMA_FORMAT: value violates a declared format.
- SCHEMA_VERSION: schema version is unsupported or ambiguous.
- SCHEMA_REFERENCE: referenced definition cannot be resolved.
- SCHEMA_LIMIT: resource or size limit exceeded.
- VALIDATOR_INTERNAL: validator failed independently of payload validity.

## Rules

Error codes are stable identifiers; human-readable messages may evolve. Distinguish invalid input from validator failure. Include a safe field path and schema version without echoing secrets or sensitive payload fragments. Multiple errors should be deterministic or explicitly ordered by policy.

## Acceptance evidence

Synthetic fixtures should map each error class to expected code, safe context, and disposition. Validator-internal failures must never be reported as payload rejection.

## Limits

No validator or error-code registry is implemented. Compatibility, redaction, and tests are NOT TESTED.
