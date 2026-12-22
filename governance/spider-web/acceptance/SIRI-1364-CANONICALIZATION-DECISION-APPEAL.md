# Canonicalization Decision Appeal Path

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #337 — Canonicalization Approval Record Template

## Appeal record
Decision ID, appealed revision, appellant role, disputed criterion, supporting evidence, submission time, assigned independent reviewer, outcome, and rationale.

## Process
1. Preserve the original decision and its exact reviewed revision.
2. State the disputed technical or governance criterion precisely.
3. Assign review under the approved independence/conflict policy.
4. Evaluate new evidence without altering the original record.
5. Append the appeal outcome and any superseding decision.
6. If unresolved, retain BLOCKED and route to the designated authority.

## Guardrails
An appeal does not automatically suspend safety controls or authorize deployment. A changed artifact requires review of the new exact revision.

## Limits
No appeal workflow or reviewer assignment system is implemented. Governance adoption and tests: **NOT TESTED**.
