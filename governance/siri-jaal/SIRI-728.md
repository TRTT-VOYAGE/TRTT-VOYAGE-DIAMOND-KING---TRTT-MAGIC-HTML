# SIRI-728 — Authorized Evidence Release & Recipient Eligibility

- Upstream source: [SIRI-724-CHILD-A](../spider-web/nodes/SIRI-724-CHILD-A.md)
- Child A: [SIRI-728-CHILD-A](../spider-web/nodes/SIRI-728-CHILD-A.md)
- Child B: [SIRI-728-CHILD-B](../spider-web/nodes/SIRI-728-CHILD-B.md)

## Objective
Extend the two-way Siri-Jaal lineage with explicit, auditable controls for authorized evidence release & recipient eligibility.

## Required control record
- Unique record and evidence identifiers.
- Accountable sender, recipient, and decision owner.
- Authorized purpose, scope, and handling boundary.
- Applicable method/version and timestamp.
- Evidence observed, outcome, exceptions, and limitations.
- Approval or escalation reference where required.

## Acceptance criteria
1. Authority and scope are explicit before action.
2. Evidence provenance and decision basis remain traceable.
3. Unverified claims are labelled as unverified.
4. Exceptions are retained and assigned; no silent overwrite or deletion.
5. Each child node has a distinct control focus and links to this parent.

## Boundaries
Governance documentation only. No production data, permissions, credentials, or operational settings were changed.

## Verification status
- Parent/child link structure: to be verified after creation.
- Tests/CI: NOT RUN.
- Production and runtime controls: NOT TESTED.
