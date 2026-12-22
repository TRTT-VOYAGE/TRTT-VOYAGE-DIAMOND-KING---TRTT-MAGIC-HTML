# Spider Web Child A — Continuity Scenario & Dependency Mapping

**Parent:** SIRI-1413  
**Status:** Proposed

## Scenario contract
A synthetic scenario records:
`scenario_id, service_id, initiating_condition, affected_dependency_refs, impact, assumptions, evidence_refs`

## Mapping rules
- Map direct and indirect critical dependencies.
- Distinguish known facts from modeled assumptions.
- Record single points of dependency and unavailable alternatives.
- Identify downstream consumers without storing personal data.
- Unknown critical dependency state is **BLOCKED**, not assumed resilient.

## Exit criteria
A scenario is reviewable only when scope, dependencies, impact, assumptions, and evidence limitations are explicit.
