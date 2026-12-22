# Check Run to Artifact Lineage

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #327 — CI Validation Evidence Record Template

## Lineage fields
A validation record should bind repository, pull request, exact head commit SHA, workflow/check name, run ID, attempt number, workflow definition revision, conclusion, start/end timestamps, artifact references, and retention metadata.

## Integrity rules
- Evidence is valid only for the exact commit and check configuration it names.
- A rerun creates a distinct attempt; it does not overwrite the previous attempt.
- A successful run on an older head does not validate a newer head.
- Missing artifacts or truncated logs must be disclosed.
- Manual status edits are not equivalent to executed checks.

## Acceptance evidence
Synthetic records should prove exact-head matching, rerun separation, stale-head rejection, missing-artifact classification, and immutable run references.

## Limits
No CI collector, artifact store, or signature verification is implemented. CI integration and verification: **NOT TESTED**.
