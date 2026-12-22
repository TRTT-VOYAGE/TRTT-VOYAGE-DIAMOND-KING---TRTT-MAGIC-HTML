# SIRI-1369 — Child A: Result Validation & Completeness

- Parent: [SIRI-1369](../../siri-jaal/SIRI-1369.md)
- Upstream: [SIRI-1368](../../siri-jaal/SIRI-1368.md)

## Control objective

Determine whether a bounded read result is structurally valid and honestly represented before any downstream consumer can use it.

## Validation sequence

1. Verify the permit reference, adapter SHA, source identity, operation, and resource scope against the execution evidence.
2. Enforce maximum byte, record, nesting, and parsing limits before expensive processing.
3. Validate declared content type, encoding, schema identifier/version, required fields, field types, and constraints.
4. Evaluate completeness markers, pagination/continuation state, truncation indicators, and source-reported totals when available.
5. Detect duplicate stable keys and conflicting records; report ambiguity rather than choosing a winner silently.
6. Assign exactly one result state: ACCEPTED, QUARANTINED, PARTIAL, EMPTY, or UNKNOWN.

## Synthetic cases

- RESULT-PROVENANCE-MISMATCH-001: permit or adapter SHA mismatch => QUARANTINED.
- RESULT-SCHEMA-MISSING-001: schema reference absent or unverifiable => UNKNOWN.
- RESULT-REQUIRED-FIELD-001: required field absent => QUARANTINED.
- RESULT-TRUNCATED-001: truncation or continuation remains => PARTIAL.
- RESULT-EMPTY-001: valid zero-record response => EMPTY.
- RESULT-DUPLICATE-001: duplicate stable key => QUARANTINED pending declared resolution.
- RESULT-OVERSIZE-001: configured byte/record limit exceeded => QUARANTINED.
- RESULT-VALID-001: all declared checks pass => ACCEPTED, subject to independent minimization.

These are design fixtures, not live-source test results.

## Evidence

Record rule-set version, validation state, reason codes, counts, schema reference, and evidence locator. Preserve partial/failure state; never infer completeness from a successful transport response.

## Boundary

No production parser, source connector, schema registry, or downstream acceptance gate is implemented. Live validation remains NOT TESTED.