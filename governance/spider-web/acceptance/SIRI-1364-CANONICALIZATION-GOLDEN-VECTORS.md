# Canonicalization Golden Vectors

**Status:** PROPOSED FIXTURE CONTRACT — NOT EXECUTED
**Parent:** PR #336 — Canonicalization Versioning & Migration

## Purpose
Provide stable synthetic input/output pairs for checking canonicalization behavior across implementations and versions.

## Vector fields
Vector ID, canonicalization profile/version, synthetic input, expected canonical output, normalization notes, expected digest input boundary, and fixture revision.

## Coverage
Include property ordering, equivalent numeric forms, Unicode normalization, whitespace rules, null versus absent fields, timestamp offsets, escaped characters, and invalid encodings. Each vector must state whether inputs are equivalent or intentionally distinct.

## Rules
- Golden outputs are reviewed and version-controlled; they are not regenerated automatically from the implementation under test.
- A changed output requires a new profile/version and migration note.
- Secrets and production identifiers are prohibited in fixtures.
- Ambiguous cases remain unresolved rather than receiving invented expected outputs.

## Limits
No canonicalizer or executable fixture suite is supplied. Cross-language conformance: **NOT TESTED**.
