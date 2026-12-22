# Schema Migration Readiness Checklist

**Status:** PROPOSED CHECKLIST — NOT ADOPTED  
**Parent:** PR #443 — Compatibility and Emergency Retirement Policies

## Readiness areas

Consumer inventory, compatibility analysis, migration owner, test coverage, rollback plan, data conversion strategy, support window, communication, and evidence retention.

## Gate rules

- No migration starts with unknown critical consumers unless an authorized risk decision accepts that uncertainty.
- Data conversion is tested on synthetic or approved non-production samples first.
- Rollback limits are explicit, including irreversible downstream effects.
- Readiness is evaluated against the exact target schema version.
- Any failed mandatory item leaves the migration BLOCKED.

## Acceptance evidence

Synthetic checklists should cover ready, partial, missing owner, incompatible consumer, and rollback unavailable.

## Limits

No migration plan or implementation is delivered. Current consumer readiness is NOT TESTED.
