# SIRI-712 — Verification Scope, Exclusions & Evidence Boundaries

- Parent source: [SIRI-564 Child B](../spider-web/nodes/SIRI-564-CHILD-B.md)
- Child nodes:
  - [SIRI-712 Child A — Scope Definition & Coverage Mapping](../spider-web/nodes/SIRI-712-CHILD-A.md)
  - [SIRI-712 Child B — Exclusions, Limitations & Exception Records](../spider-web/nodes/SIRI-712-CHILD-B.md)

## Purpose
Make verification boundaries explicit so readers can distinguish what a review covers, what it excludes, and what remains unverified.

## Requirements
1. Define subject, objective, scope, period, environment, and evidence sources.
2. Map each requirement to a verification method and evidence item.
3. List exclusions with rationale, owner, and review date.
4. Record limitations, assumptions, dependencies, and unresolved gaps.
5. Prevent excluded or untested areas from being represented as verified.

## Acceptance criteria
- Exactly two child records are linked.
- Both children link back and preserve upstream lineage.
- Scope and exclusions are reviewable and versioned.
- Unverified areas remain explicitly labelled.

## Status
Documentation blueprint only. No production verification or control effectiveness assessment was performed.

## Change boundary
Additive-only documentation. No existing files modified or deleted.
