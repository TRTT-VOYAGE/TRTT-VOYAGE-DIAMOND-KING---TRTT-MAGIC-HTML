# SIRI-708 — Verification Method Registry & Version Lifecycle

- Parent source: [SIRI-564 Child A](../spider-web/nodes/SIRI-564-CHILD-A.md)
- Child nodes:
  - [SIRI-708 Child A — Method Catalogue & Scope Definition](../spider-web/nodes/SIRI-708-CHILD-A.md)
  - [SIRI-708 Child B — Version Approval & Change History](../spider-web/nodes/SIRI-708-CHILD-B.md)

## Purpose
Define a traceable registry for verification methods, including ownership, scope, prerequisites, exclusions, version approval, and change history.

## Requirements
1. Assign each method a stable identifier and accountable owner.
2. Define purpose, applicable scope, prerequisites, inputs, outputs, and exclusions.
3. Record method version, approval authority, effective date, and superseded version.
4. Preserve change rationale, review evidence, and known limitations.
5. Keep deprecated methods discoverable without representing them as current.

## Acceptance criteria
- Exactly two child records are linked.
- Both children link back and preserve upstream lineage.
- Method definitions and version decisions are independently traceable.
- Unapproved methods remain marked as proposals.

## Status
Documentation blueprint only. No production verification method or configuration was changed or tested.

## Change boundary
Additive-only documentation. No existing files modified or deleted.
