# Conflict Resolution Evidence Bundle

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #341 — Conflict Resolution & Closure Evidence

## Bundle manifest
Conflict ID, competing claims, source references, provenance labels, comparison method, decision record, reviewer roles, resolution rationale, residual uncertainty, and follow-up actions.

## Rules
- Preserve each original claim separately; do not merge them into a synthetic “fact”.
- Show evidence supporting and contradicting the selected resolution.
- Record source independence assessment and known shared dependencies.
- Redact sensitive values while retaining enough metadata for authorized review.
- If evidence does not resolve the conflict, disposition is UNRESOLVED.

## Acceptance evidence
Synthetic bundles should cover corroborated resolution, unresolved contradiction, dependent sources, and redacted evidence with preserved provenance.

## Limits
No evidence bundler or adjudication service is implemented. Review workflow and tests: **NOT TESTED**.
