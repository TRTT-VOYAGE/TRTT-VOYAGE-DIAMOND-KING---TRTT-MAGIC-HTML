# Canonicalization Approval Record Template

**Status:** PROPOSED TEMPLATE — NOT ADOPTED
**Parent:** PR #319 — Canonicalization Change-Control Checklist

## Required record
- Change ID and proposed policy version
- Requestor and accountable owner
- Problem statement and affected event/source classes
- Before/after rule summary
- Synthetic fixture set and reproducible comparison reference
- Collision, split, merge, null, Unicode, locale, and whitespace impact assessment
- Backward-compatibility and historical-read implications
- Privacy/security review where identifiers or personal data may be involved
- Activation boundary and rollback/containment plan
- Required reviewers and recorded decisions
- Final disposition: APPROVED / REJECTED / DEFERRED / BLOCKED

## Decision rules
Approval must be explicit and attributable. Silence is not approval. A rejected or deferred proposal remains in the append-only decision history. Any material change after approval requires a new record and review.

## Evidence discipline
Attach immutable references to policy text, fixture versions, comparison output, and reviewer decisions. Label missing evidence NOT PROVIDED rather than assuming success.

## Limits
This template does not create an approval workflow, confer authority, or validate evidence automatically. Adoption, governance review, and implementation: **NOT TESTED**.
