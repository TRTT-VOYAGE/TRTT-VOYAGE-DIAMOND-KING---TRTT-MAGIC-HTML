# Conflict Reopen & Recurrence Rules

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #341 — Conflict Resolution & Closure Evidence

## Reopen triggers
New contradictory evidence, invalidated source provenance, recurrence within a declared window, policy change affecting the decision, or discovery that the original scope was incomplete.

## Reopen record
Prior resolution ID, trigger, new evidence, affected claims, reopen actor, timestamp, and revised review assignment.

## Rules
- Reopening appends a new event linked to the prior closure.
- The prior decision remains visible as the decision made on its then-known evidence.
- Do not silently downgrade severity when reopening.
- Repeated recurrence may be grouped for analysis but each occurrence retains its own identity.
- Closure requires renewed evidence and authorization under current policy.

## Limits
No conflict tracker or recurrence detector is implemented. Reopen logic and tests: **NOT TESTED**.
