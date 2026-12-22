# SIRI-844 — Authorization Evidence Completeness & Decision Record Integrity

- Upstream source: [SIRI-784-CHILD-A](../spider-web/nodes/SIRI-784-CHILD-A.md)
- Child A: [SIRI-844-CHILD-A](../spider-web/nodes/SIRI-844-CHILD-A.md)
- Child B: [SIRI-844-CHILD-B](../spider-web/nodes/SIRI-844-CHILD-B.md)

## Objective
Ensure authorization decisions rely on complete, relevant evidence and that decision records remain versioned, attributable, and correctable without erasing history.

## Required record
- Decision and authorization identifiers.
- Required evidence checklist and source references.
- Completeness assessment and identified gaps.
- Decision owner, approver, and rationale.
- Record version, correction history, and supersession link.

## Acceptance criteria
1. Evidence requirements are defined before decision.
2. Missing or conflicting evidence is visible.
3. Decision rationale links to the evidence actually reviewed.
4. Corrections preserve original record and amendment history.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no live authorization decision was evaluated or changed.

## Verification
Tests/CI: NOT RUN. Production evidence/decision controls: NOT TESTED.
