# Canonical Event Identity Rules

**Status:** Proposed; not implemented or executed.

## Identity precedence
1. Prefer a source-issued immutable event ID scoped by source and tenant/workspace.
2. Use a composite identity only when every component is stable and normalization is documented.
3. Keep source identity, event identity, delivery-attempt identity, and correlation identity separate.
4. A retrieval timestamp, array position, mutable title, or display label is not a stable event ID.
5. Missing or ambiguous identity yields INCONCLUSIVE.

## Canonicalization
- Version every canonicalization rule and record the version used for comparison.
- Preserve original payload digest and source locator alongside canonical digest.
- Exclude transport fields only under an explicit versioned rule.
- Unknown fields must not be silently discarded.
- A rule change creates a new comparison observation; it never rewrites history.

| Evidence | Classification | Progress effect |
|---|---|---|
| Stable ID and matching canonical digest | DUPLICATE_REPLAY | No new increment |
| Stable ID and different canonical digest | CONFLICTING | Human review |
| New stable ID | FIRST_SEEN candidate | Observation only; completion unproven |
| Missing/ambiguous identity | INCONCLUSIVE | No increment |

Canonicalizer correctness, hashing, concurrency, storage, privacy review, and CI: NOT TESTED. No observer or source access is implemented.