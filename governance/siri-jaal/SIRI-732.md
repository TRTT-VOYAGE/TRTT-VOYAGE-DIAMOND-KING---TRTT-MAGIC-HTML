# SIRI-732 — Custody Receipt Verification & Discrepancy Disposition

- Upstream source: [SIRI-724-CHILD-B](../spider-web/nodes/SIRI-724-CHILD-B.md)
- Child A: [SIRI-732-CHILD-A](../spider-web/nodes/SIRI-732-CHILD-A.md)
- Child B: [SIRI-732-CHILD-B](../spider-web/nodes/SIRI-732-CHILD-B.md)

## Objective
Extend the two-way Siri-Jaal lineage with explicit, auditable controls for custody receipt verification and discrepancy disposition.

## Required control record
- Unique handoff and evidence identifiers.
- Receiving owner and accountable decision owner.
- Source, scope, authorization, and receipt timestamp.
- Integrity method, observed result, and limitations.
- Accepted, rejected, or quarantined outcome with rationale.
- Exception owner and traceable follow-up.

## Acceptance criteria
1. Receipt is matched to an authorized release record.
2. Integrity observations are described only within the method's actual coverage.
3. Mismatches and exceptions remain visible and assigned.
4. Custody acceptance requires an explicit recorded decision.
5. Each child node has a distinct control focus and links to this parent.

## Boundaries
Governance documentation only. No production evidence, permissions, credentials, or operational settings were changed.

## Verification status
- Parent/child link structure: to be verified after creation.
- Tests/CI: NOT RUN.
- Production and runtime controls: NOT TESTED.
