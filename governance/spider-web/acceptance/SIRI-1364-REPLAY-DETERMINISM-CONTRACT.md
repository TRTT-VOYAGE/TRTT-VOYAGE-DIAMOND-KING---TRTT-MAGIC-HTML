# Replay Determinism & Reproducibility Contract

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #320 — Replay Ordering Acceptance Matrix

## Purpose
Define what it means for a replay decision to be reproducible without assuming that all external inputs remain unchanged.

## Replay envelope
Record the immutable event reference, source identity, event-time and observed-time values, ordering policy version, canonicalization version, schema version, relevant configuration digest, software/build identifier (when available), and replay request ID.

## Determinism rules
1. Same envelope and same policy versions should produce the same classification.
2. Any missing or changed dependency must be surfaced as a replay difference, not hidden.
3. Nondeterministic external observations must be captured as inputs or marked unavailable.
4. A replay result is a new append-only observation linked to its predecessor; it does not overwrite history.
5. A mismatch must include a reason category and references to both envelopes.

## Acceptance evidence
Use synthetic fixed inputs to verify repeatability, then vary one dependency at a time to prove difference attribution. Store fixture and result digests as evidence, not as proof of authenticity by themselves.

## Limits
No replay engine or deterministic execution environment is delivered. Reproducibility, runtime, and CI: **NOT TESTED**.
