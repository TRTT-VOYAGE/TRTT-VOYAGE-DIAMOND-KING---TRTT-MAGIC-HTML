# SIRI-1360 — Child A: Evidence Provenance & Reference Validation

- Parent: [SIRI-1360](../../siri-jaal/SIRI-1360.md)
- Upstream lineage: [SIRI-1356-CHILD-B](./SIRI-1356-CHILD-B.md)

## Control objective

Make every evidence reference traceable to its source and distinguish retrieval success from proof of the claim being made.

## Required evidence fields

- Stable evidence ID and evidence type.
- Source repository, path or URL, and immutable revision locator when available.
- Content digest only when supplied or computed by a separately specified verifier.
- Related event ID and Siri lineage.
- Source-observed time and adapter-observed time.
- Source issuer/recorder identity when available.
- Validation method, result, limitations, and next action.

## Validation outcomes

- `AVAILABLE`: source content was retrieved.
- `MISSING`: the expected reference or content was not found.
- `STALE`: a defined freshness policy establishes that the observation is outside its allowed window.
- `UNVERIFIED`: content is available but its integrity or asserted meaning was not established.
- `CONFLICTING`: source references or claims disagree.
- `INACCESSIBLE`: access was denied or the source could not be reached.

These are evidence states, not work-completion outcomes.

## Acceptance criteria

1. Each evidence item points to an attributable source.
2. Source facts and adapter observations are distinguishable.
3. No missing digest, timestamp, identity, or revision is fabricated.
4. Retrieval success alone never upgrades an event to PASS.
5. A changed source produces a new linked observation; prior evidence remains intact.

## Boundary

This is a documentation contract. No evidence validator, digest service, source crawler, or runtime adapter is implemented. Automated validation is NOT TESTED.
