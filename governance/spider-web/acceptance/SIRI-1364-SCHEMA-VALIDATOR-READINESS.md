# Schema Validator Readiness Contract

**Status:** PROPOSED — NO VALIDATOR EXECUTED  
**Lineage:** SIRI-1364 → PR #308 (merged) → validator readiness contract

## Readiness gates

1. Pin schema path, version, and content digest.
2. Pin validator implementation/version and supported JSON Schema draft.
3. Validate known-good and every documented negative fixture.
4. Check required fields, unknown properties, timestamps, and observer-mode constraints against explicit expectations.
5. Capture command, environment, exit status, and machine-readable result as CI evidence.
6. Keep schema validation separate from authorization enforcement and runtime read-only guarantees.

## Result vocabulary

- PASS: pinned validator ran and all expected cases matched.
- FAIL: actual result differed from expectation.
- NOT RUN: no execution evidence exists.
- BLOCKED: execution could not proceed for a recorded reason.

Valid JSON is not proof of schema conformance. Schema conformance is not proof of secure authorization. A green validator job is not proof that runtime cannot write to source systems.

## Verification boundary

Validator compatibility, schema execution, CI integration, security enforcement, and runtime behavior are NOT TESTED. This contract does not install a validator or claim that any schema fixture has been executed.
