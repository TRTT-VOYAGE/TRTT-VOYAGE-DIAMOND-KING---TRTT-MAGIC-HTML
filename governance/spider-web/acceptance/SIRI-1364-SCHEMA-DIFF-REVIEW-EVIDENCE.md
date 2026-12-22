# Schema Diff Review Evidence Bundle

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #356 — Schema Diff Risk Classification

## Bundle contents
Base and proposed schema references, normalized diff, change classification, affected consumers, compatibility results, migration impact, reviewer decisions, and unresolved questions.

## Rules
- Diff is computed against an explicit base revision and exact target revision.
- Generated noise is separated from semantic changes but remains inspectable.
- Every risk classification cites the changed fields and consumer impact evidence.
- Missing consumer inventory is reported as uncertainty.
- Review evidence is immutable per reviewed revision; updates create a new bundle.

## Acceptance evidence
Synthetic diffs should cover additive, breaking, semantic, identity, and security-boundary changes with matching evidence links.

## Limits
No schema diff tool or review bundle generator is implemented. Evidence completeness: **NOT TESTED**.
