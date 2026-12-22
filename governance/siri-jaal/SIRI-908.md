# SIRI-908 — Disclosure Scope Drift & Change Reapproval Controls

- Upstream source: [SIRI-804-CHILD-A](../spider-web/nodes/SIRI-804-CHILD-A.md)
- Child A: [SIRI-908-CHILD-A](../spider-web/nodes/SIRI-908-CHILD-A.md)
- Child B: [SIRI-908-CHILD-B](../spider-web/nodes/SIRI-908-CHILD-B.md)

## Objective
Detect when a disclosure package or recipient scope drifts from its approved baseline and require reapproval before release or continued use.

## Required record
- Approved scope baseline and version.
- Proposed/current package and recipient scope.
- Difference assessment and materiality rationale.
- Change requester and approval authority.
- Release hold/reapproval decision and effective time.
- Updated package reference and audit trail.

## Acceptance criteria
1. Scope comparison is against the approved baseline.
2. Added, removed, or altered elements are identified.
3. Material drift triggers reapproval.
4. Release remains on hold until required approval is recorded.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no live disclosure scope was compared or released.

## Verification
Tests/CI: NOT RUN. Live scope-drift/reapproval controls: NOT TESTED.
