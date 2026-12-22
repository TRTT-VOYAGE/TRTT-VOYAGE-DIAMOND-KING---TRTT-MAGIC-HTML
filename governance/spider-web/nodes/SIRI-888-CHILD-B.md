# SIRI-888 — Child B: Secure Recovery Authorization & Re-Delivery Evidence

- Parent: [SIRI-888](../../siri-jaal/SIRI-888.md)
- Upstream lineage: [SIRI-804-CHILD-B](./SIRI-804-CHILD-B.md)
- Prior lineage: [SIRI-764-CHILD-A](./SIRI-764-CHILD-A.md)

## Control objective
Authorize recovery and re-delivery only after confirming the recipient, approved package version, and secure delivery channel.

## Minimum evidence
- Incident and original delivery references.
- Containment and recovery decision.
- Recipient identity/authority revalidation.
- Approved package version and integrity reference.
- Secure channel and re-delivery record.
- Receipt acknowledgement and closure approval.

## Acceptance criteria
1. Recovery authorization is explicit.
2. Recipient and package are revalidated before retry.
3. Re-delivery does not duplicate or expand disclosure scope.
4. Receipt and closure require evidence.

## Boundary
No live recovery or re-delivery was executed.
