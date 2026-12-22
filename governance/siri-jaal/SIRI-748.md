# SIRI-748 — Discrepancy Quarantine & Controlled Resolution

- Upstream source: [SIRI-732-CHILD-B](../spider-web/nodes/SIRI-732-CHILD-B.md)
- Child A: [SIRI-748-CHILD-A](../spider-web/nodes/SIRI-748-CHILD-A.md)
- Child B: [SIRI-748-CHILD-B](../spider-web/nodes/SIRI-748-CHILD-B.md)

## Objective
Keep discrepant evidence segregated until an authorized, traceable resolution decision is recorded.

## Required record
- Discrepancy and related handoff/evidence identifiers.
- Classification, impact, and discovery timestamp.
- Quarantine status, owner, and access boundary.
- Investigation evidence and limitations.
- Decision authority, rationale, and approval reference.
- Corrective action and closure evidence, if applicable.

## Acceptance criteria
1. Discrepancies are classified and assigned promptly.
2. Quarantined evidence is not treated as accepted evidence.
3. Resolution requires documented authority and rationale.
4. Corrections preserve original provenance and history.
5. The two child nodes provide distinct controls linked to this parent.

## Boundaries
Governance documentation only; no live evidence was quarantined or modified.

## Verification status
- Parent/child links: to be verified after creation.
- Tests/CI: NOT RUN.
- Live quarantine and resolution process: NOT TESTED.
