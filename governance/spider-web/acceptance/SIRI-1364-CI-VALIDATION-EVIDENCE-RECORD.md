# CI Validation Evidence Record Template

**Status:** PROPOSED TEMPLATE — NO RUN CLAIMED  
**Parent:** PR #437 — Schema Validator Readiness Gates

## Required record fields

- Repository and pull request number.
- Exact head commit SHA and base commit SHA.
- Workflow name, workflow-definition revision, check name, run ID, and attempt number.
- Schema path, schema version, and SHA-256 digest.
- Validator name, version, and supported JSON Schema draft.
- Exact command, fixture set, environment, and UTC start/end timestamps.
- Exit status, observed result, expected result, artifact locator, and limitations.
- Reviewer/decision authority where a conformance decision is made.

## Integrity rules

- Evidence is valid only for the exact commit and check configuration it names.
- A rerun creates a distinct attempt; it never overwrites the earlier attempt.
- A successful run on an older head does not validate a newer head.
- Missing or truncated logs and artifacts must be recorded as incomplete.
- A manual status edit is not equivalent to an executed check.
- Documentation-only evidence must not be presented as validator or runtime evidence.

## Verification boundary

This is a record template only. No CI collector, artifact store, signature service, validator execution, or automatic approval path is implemented. CI collection, runtime integration, and artifact attestation are NOT TESTED.
