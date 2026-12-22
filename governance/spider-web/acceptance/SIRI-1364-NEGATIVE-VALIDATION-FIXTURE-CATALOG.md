# Negative Schema Validation Fixture Catalog

**Status:** PROPOSED — SYNTHETIC CASES NOT EXECUTED  
**Parent:** PR #437 — Schema Validator Readiness Gates

## Catalog

| Case ID | Synthetic condition | Expected disposition |
|---|---|---|
| MISSING-EVENT-ID-001 | Required `event_id` omitted | REJECT |
| INVALID-OUTCOME-001 | `outcome` outside the pinned enum | REJECT |
| MALFORMED-TIMESTAMP-001 | Timestamp violates the pinned format contract | REJECT |
| UNSUPPORTED-VERSION-001 | Schema version is not in the supported set | REJECT |
| EXTRA-FIELD-001 | Unknown root property where additional properties are forbidden | REJECT |
| INVALID-EVIDENCE-LOCATOR-001 | Evidence locator has an unsupported shape | REJECT |
| WRITE-MODE-001 | Observer mode is not READ_ONLY | REJECT |
| UNKNOWN-FRESHNESS-001 | Freshness cannot be established from available evidence | ACCEPT_WITH_UNKNOWN |

## Execution requirements

- Bind every case to an exact schema version and schema digest before execution.
- Pin the validator implementation, version, and supported JSON Schema draft.
- Record actual output separately from expected disposition.
- A case that has not been run remains NOT RUN; do not convert expectation into PASS.
- Keep synthetic payloads free of production identifiers and secrets.

## Verification boundary

These are proposed synthetic expectations only. No validator or fixture runner is included here. Schema execution, validator compatibility, runtime behavior, and security enforcement are NOT TESTED.
