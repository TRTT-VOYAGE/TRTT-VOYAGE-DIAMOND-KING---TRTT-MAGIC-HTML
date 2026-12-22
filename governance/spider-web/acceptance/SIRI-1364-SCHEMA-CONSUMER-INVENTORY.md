# Schema Consumer Inventory Contract

**Status:** PROPOSED — NOT IMPLEMENTED  
**Parent:** PR #443 — Compatibility and Emergency Retirement Policies

## Inventory fields

Consumer ID, owning team, environment, schema family/version, usage scope, criticality, last observed use, upgrade path, and inventory confidence.

## Rules

- Inventory entries are evidence-backed and time-stamped.
- Unknown or unobserved consumers remain UNKNOWN; absence from the inventory is not proof of no usage.
- Distinguish active, dormant, retired, and unverified consumers.
- Consumer owners confirm migration readiness under their authority.
- Sensitive endpoints and credentials are excluded from the inventory artifact.

## Acceptance evidence

Synthetic inventories should cover active, dormant, unknown, retired, and conflicting version observations.

## Limits

No consumer discovery or registry service is implemented. Completeness and freshness of any real inventory are NOT TESTED.
