# SIRI-996 — Reassessment Triggers & Decision Renewal

- Series: Siri-Jaal append-only expansion
- Source node: [SIRI-968-CHILD-A](../spider-web/nodes/SIRI-968-CHILD-A.md)
- Child A: [Reassessment Trigger Catalogue](../spider-web/nodes/SIRI-996-CHILD-A.md)
- Child B: [Decision Renewal & Supersession](../spider-web/nodes/SIRI-996-CHILD-B.md)

## Control objective
Make prior decisions subject to timely reassessment when their assumptions, evidence, or operating context materially change.

## Required evidence
- Original decision identifier, owner, scope, assumptions, and review date.
- Trigger event and evidence that the trigger condition occurred.
- Reassessment outcome, decision authority, and rationale.
- Superseded decision link and effective date of the renewed decision.

## Acceptance criteria
1. Each decision has explicit reassessment triggers or a justified review cadence.
2. A triggered reassessment is assigned and tracked to disposition.
3. Renewal preserves the prior decision and makes the currently effective decision unambiguous.

## Governance boundary
Documentation and evidence expectations only. No live operational action, approval, renewal, or independent assurance is asserted. Unknowns remain NOT TESTED or BLOCKED.

## Append-only rule
Preserve original decisions and history. Add reassessments, renewals, and exceptions as traceable entries rather than deleting prior records.
