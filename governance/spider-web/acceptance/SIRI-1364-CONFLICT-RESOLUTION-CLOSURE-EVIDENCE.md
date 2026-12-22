# Conflict Resolution & Closure Evidence

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #321 — Duplicate & Conflict Escalation Rules

## Resolution record
A conflict may close only when the record includes: conflict ID, original competing claims, preserved source references, investigation steps, accountable resolver, decision rationale, policy version, disposition, and independent closure evidence where required.

## Allowed dispositions
- RESOLVED_ACCEPTED: one claim accepted with documented rationale.
- RESOLVED_BOTH_RETAINED: both claims remain valid in distinct scopes or time windows.
- SUPERSEDED: a later authoritative record changes future interpretation without erasing prior facts.
- UNRESOLVED: insufficient evidence; keep quarantined or held.
- REJECTED: claims are invalidated with explicit evidence and authority.

## Closure gates
No closure based only on elapsed time, retry count, or absence of new alerts. Critical conflicts require the review level specified by the future governance policy. Reopening creates a linked new event, never a destructive edit.

## Acceptance evidence
Synthetic lifecycle tests should cover open→investigating→resolved, unresolved retention, reopen, and missing-closure-evidence rejection.

## Limits
No workflow engine or reviewer authorization is implemented. Closure enforcement and tests: **NOT TESTED**.
