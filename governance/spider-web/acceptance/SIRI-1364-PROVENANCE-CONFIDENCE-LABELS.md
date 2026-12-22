# Provenance Confidence Labels & Limits

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #331 — Provenance Chain Gap Classification

## Labels
- VERIFIED: directly supported by inspectable evidence with intact required lineage.
- CORROBORATED: supported by multiple independent sources, with independence assessed.
- INFERRED: derived from stated assumptions or incomplete evidence.
- UNVERIFIED: asserted but not independently checked.
- CONFLICTED: credible evidence disagrees.
- UNKNOWN: insufficient information to classify.

## Use rules
Labels attach to a specific claim and evidence scope, not to an entire project or person. A stronger label requires explicit evidence and review. Corroboration does not mean sources are independent merely because they have different URLs. Labels may be revised only through a new append-only assessment with rationale.

## Acceptance evidence
Synthetic claims should test each label, conflicting sources, false independence, and label downgrade after evidence invalidation.

## Limits
No provenance scoring engine or trust authority is implemented. Label governance and validation: **NOT TESTED**.
