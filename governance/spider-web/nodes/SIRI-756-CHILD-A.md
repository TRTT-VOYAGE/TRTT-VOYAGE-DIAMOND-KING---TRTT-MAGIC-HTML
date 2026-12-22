# SIRI-756 — Child A: Approval Lifecycle & Separation of Duties

- Parent: [SIRI-756](../../siri-jaal/SIRI-756.md)
- Upstream lineage: [SIRI-736-CHILD-B](./SIRI-736-CHILD-B.md)
- Prior lineage: [SIRI-728-CHILD-A](./SIRI-728-CHILD-A.md)

## Control objective
Preserve a complete approval lifecycle and avoid self-approval where role separation is required.

## Minimum evidence
- Approval request and scope.
- Requester, approver, and authority reference.
- Conflict/separation-of-duties assessment.
- Decision, conditions, and effective timestamp.
- Renewal, expiry, or supersession record.

## Acceptance criteria
1. Approver authority is verifiable.
2. Conflicts are disclosed and routed appropriately.
3. Conditional approvals retain their conditions.
4. Expiry and renewal decisions remain traceable.

## Boundary
No live approval workflow was executed.
