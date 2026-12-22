# Blocker Recurrence Linkage Contract

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #349 — Blocker Evidence Minimums & Reopen Rules

## Recurrence record
New blocker ID, prior related blocker IDs, shared failure signature, affected scope, recurrence interval, evidence similarity method, and relationship confidence.

## Rules
- Link related incidents without merging their identities.
- Distinguish same root cause, similar symptom, and coincidental timing.
- A recurrence link is a hypothesis until supported by evidence.
- Preserve independent timelines, owners, and closure records.
- Use recurrence trends to inform review, not to auto-assign blame.

## Acceptance evidence
Synthetic cases should cover confirmed recurrence, similar symptom with different cause, false correlation, and multiple prior blockers.

## Limits
No recurrence detector or incident graph is implemented. Classification and linkage: **NOT TESTED**.
