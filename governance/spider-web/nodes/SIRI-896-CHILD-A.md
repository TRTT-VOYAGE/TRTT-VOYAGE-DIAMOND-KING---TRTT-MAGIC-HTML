# SIRI-896 — Child A: Request Intake, Identity & Scope Validation

- Parent: [SIRI-896](../../siri-jaal/SIRI-896.md)
- Upstream lineage: [SIRI-808-CHILD-B](./SIRI-808-CHILD-B.md)
- Prior lineage: [SIRI-764-CHILD-B](./SIRI-764-CHILD-B.md)

## Control objective
Validate who is making a post-delivery request, their authority, and which disclosure records and recipients are in scope.

## Minimum evidence
- Requester identifier and authentication result.
- Authority/representation basis.
- Original disclosure and package references.
- Requested action and scope.
- Clarification, rejection, or escalation record.

## Acceptance criteria
1. Requester identity and authority are separately checked.
2. Affected records and recipients are scoped.
3. Ambiguous requests are clarified before action.
4. Intake and decision timestamps are retained.

## Boundary
No actual request or requester identity was processed.
