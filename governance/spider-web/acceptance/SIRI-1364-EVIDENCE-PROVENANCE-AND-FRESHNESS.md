# SIRI-1364 Child B-B — Evidence Provenance and Freshness Rules

**Status:** Proposed contract; not executed.  
**Parent chain:** SIRI-1364 → Child B (PR #305) → Child B-B.

## Purpose
Clarify the minimum provenance needed to interpret an observation and prevent retrieval timestamps from being mistaken for source freshness.

## Provenance requirements
Each evidence item should carry, when available:
- Stable evidence identifier.
- Source repository/system and exact locator.
- Immutable revision, commit, version, or digest.
- Source-observed timestamp, distinct from observer retrieval time.
- Observer retrieval timestamp.
- Issuer or source actor, if supplied by the source.
- Parent/child lineage and correlation identifiers.
- Evidence state and validation method.
- Known limitations and next action.

Unavailable fields must be explicitly null or marked unavailable; they must not be fabricated.

## Freshness rules
1. Freshness is FRESH only when a defined policy and sufficient source timestamp/revision evidence support it.
2. Freshness is STALE only when a defined policy establishes that the evidence exceeds its allowed age or revision.
3. Freshness is UNKNOWN when timestamp, policy, source revision, or comparison basis is missing.
4. Retrieval time proves when the observer retrieved data; it does not prove when the source data changed.
5. A changed source revision creates a new linked observation; it does not overwrite historical evidence.
6. Conflicting timestamps or revisions remain CONFLICTING until resolved by an authorized reviewer.

## Acceptance
- Preserve source time and retrieval time as separate fields.
- Never silently promote UNKNOWN to FRESH.
- Never treat a successful HTTP/API response as proof that the underlying business task passed.
- Keep immutable evidence references where the source provides them.

## Verification
- Contract authored: PASS.
- Validator execution, source clock reliability, freshness-policy evaluation, and CI: NOT TESTED.
- Live provenance capture: NOT IMPLEMENTED.

## Safety boundary
Read-only interpretation only. No source updates, automated resolution, or deletion of prior observations.
