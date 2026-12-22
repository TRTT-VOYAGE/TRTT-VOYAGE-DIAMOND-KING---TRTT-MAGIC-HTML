# SIRI-684 — Child B: Delegation Limits & Escalation

- Parent: [SIRI-684](../../siri-jaal/SIRI-684.md)
- Upstream lineage: [SIRI-552-CHILD-A](./SIRI-552-CHILD-A.md)

## Control objective
Make delegated decision limits and escalation routes auditable.

## Minimum evidence
Delegating authority; delegate role; permitted decision scope; limits and exclusions; start/end dates; revocation condition; escalation trigger; recipient; decision record.

## Acceptance criteria
1. Delegation has a named source of authority and bounded scope.
2. Reserved or prohibited decisions are explicit.
3. Expiry, review, and revocation conditions are recorded.
4. Escalations preserve context, decision owner, and evidence.
5. Unapproved delegation remains clearly marked as a proposal.

## Boundary
No delegation was granted, revoked, or enforced; no operational workflow was executed.
