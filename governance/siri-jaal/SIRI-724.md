# SIRI-724 — Custody Handoff Acceptance & Evidence Transfer Governance

- Series: Siri-Jaal
- Upstream source: [SIRI-572-CHILD-A — Custody Handoff Acceptance](../spider-web/nodes/SIRI-572-CHILD-A.md)
- Child A: [SIRI-724-CHILD-A](../spider-web/nodes/SIRI-724-CHILD-A.md)
- Child B: [SIRI-724-CHILD-B](../spider-web/nodes/SIRI-724-CHILD-B.md)

## Objective
Define an auditable, least-privilege process for transferring evidence between accountable parties without losing provenance, scope, or integrity context.

## Required handoff record
- Unique handoff and evidence identifiers.
- Source, destination, accountable owners, and authorized purpose.
- Scope, classification, and permitted handling method.
- Timestamp and applicable method/decision version.
- Approval reference and acceptance or rejection outcome.
- Integrity observations, exceptions, and known limitations.

## Acceptance controls
1. Sender records the evidence identity, source, scope, and transfer context.
2. Receiver verifies authorization and confirms receipt without assuming validity.
3. Integrity checks are recorded with method, result, and limitations.
4. Rejected, incomplete, or disputed handoffs remain visible and are routed to an accountable owner.
5. Corrections create traceable new records; prior evidence is not silently overwritten.

## Boundaries
This document defines governance only. It does not grant access, transfer production data, alter permissions, or attest that any operational handoff has occurred.

## Verification status
- Documentation structure: prepared for review.
- Production handoff, access controls, cryptographic integrity, and retention: NOT TESTED.
- CI/workflows: NOT RUN.
