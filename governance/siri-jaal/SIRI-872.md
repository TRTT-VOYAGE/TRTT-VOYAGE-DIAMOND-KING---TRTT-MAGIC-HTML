# SIRI-872 — Status Change Audit History & Reversal Governance

- Upstream source: [SIRI-796-CHILD-B](../spider-web/nodes/SIRI-796-CHILD-B.md)
- Child A: [SIRI-872-CHILD-A](../spider-web/nodes/SIRI-872-CHILD-A.md)
- Child B: [SIRI-872-CHILD-B](../spider-web/nodes/SIRI-872-CHILD-B.md)

## Objective
Preserve an auditable history of recipient status changes and govern reversals or corrections through explicit authorization and downstream impact review.

## Required record
- Recipient/status identifiers and source events.
- Prior and updated status values.
- Event provenance, timestamps, and decision basis.
- Reversal/correction request and authority.
- Downstream decisions and access affected.
- Correction result, notification, and closure evidence.

## Acceptance criteria
1. Status history is append-only and attributable.
2. Reversals link to the original event and rationale.
3. Correction authority is explicit and scoped.
4. Downstream effects are identified and reassessed.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no real recipient status was reversed or corrected.

## Verification
Tests/CI: NOT RUN. Live status history/reversal controls: NOT TESTED.
