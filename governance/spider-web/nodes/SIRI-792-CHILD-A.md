# SIRI-792 — Child A: Revocation Request & Decision Trace

- Parent: [SIRI-792](../../siri-jaal/SIRI-792.md)
- Upstream lineage: [SIRI-756-CHILD-B](./SIRI-756-CHILD-B.md)
- Prior lineage: [SIRI-736-CHILD-B](./SIRI-736-CHILD-B.md)

## Control objective
Preserve the trigger, authority, and decision trail for every revocation request.

## Minimum evidence
- Revocation request and target authority identifier.
- Trigger event and supporting evidence.
- Requester, decision-maker, and authority basis.
- Decision, conditions, and effective timestamp.
- Rejection or deferral rationale and follow-up owner.

## Acceptance criteria
1. Target and scope of revocation are unambiguous.
2. Decision authority is recorded separately from requester.
3. Effective status is supported by evidence.
4. Rejected or deferred requests remain traceable.

## Boundary
No live revocation request or decision was executed.
