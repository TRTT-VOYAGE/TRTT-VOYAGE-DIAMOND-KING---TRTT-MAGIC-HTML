# Canonicalization Versioning & Migration

**Status:** PROPOSED CHANGE-CONTROL CONTRACT — NOT IMPLEMENTED
**Parent:** PR #319 — Canonicalization Change-Control Checklist

## Purpose
Prevent a canonicalization change from silently changing event identity, deduplication results, or historical interpretation.

## Version record
Every canonicalization policy should declare: immutable policy ID, semantic version, effective-from boundary, supported input classes, normalization rules, excluded fields, compatibility statement, owner, approval reference, and rollback/containment plan.

## Migration protocol
1. Draft a new policy version; never edit a published version in place.
2. Run old and candidate policies in an offline comparison against synthetic or approved test fixtures.
3. Classify changed identities as expected, ambiguous, or unsafe.
4. Require review of collision, split, merge, and null-handling impacts.
5. Approve an explicit activation boundary.
6. Preserve both policy versions and the comparison evidence.
7. Stop activation if unexplained identity changes remain.

## Invariants
- Historical event keys are never silently rewritten.
- A policy version is recorded with each derived identity.
- Rollback changes future policy selection; it does not erase prior evidence.

## Limits
No canonicalizer, migration runner, or compatibility guarantee is implemented. Performance, collision analysis, and production safety: **NOT TESTED**.
