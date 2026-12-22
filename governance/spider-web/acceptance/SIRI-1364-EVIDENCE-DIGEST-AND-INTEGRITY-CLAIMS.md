# Evidence Digest & Integrity Claim Boundaries

**Status:** Proposed acceptance contract; not implemented or executed.  
**Lineage:** SIRI-1364 → PR #316 → this child.

## Purpose
A digest can support byte-level comparison when computed correctly, but alone does not establish source authenticity, signer identity, custody, or immutability. Record algorithm and canonicalization version. Placeholder digests are never treated as evidence. No digest verifier exists.

## Acceptance evidence
- Explicit source scope and version are recorded where relevant.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary
Design artifact only. Runtime implementation, integration, CI, security enforcement, and operational behavior: NOT TESTED.