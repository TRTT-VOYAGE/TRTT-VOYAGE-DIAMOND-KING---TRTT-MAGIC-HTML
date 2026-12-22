# SIRI-856 — Child B: Downstream Authority Revalidation & Exception Handling

- Parent: [SIRI-856](../../siri-jaal/SIRI-856.md)
- Upstream lineage: [SIRI-788-CHILD-B](./SIRI-788-CHILD-B.md)
- Prior lineage: [SIRI-756-CHILD-A](./SIRI-756-CHILD-A.md)

## Control objective
Reassess downstream authority and permissions after a delegation changes, expires, or is revoked.

## Minimum evidence
- Updated source authority and delegation chain.
- Downstream grants and dependent decisions.
- Revalidation owner and review outcome.
- Residual access or authority exceptions.
- Remediation, revocation confirmation, and closure record.

## Acceptance criteria
1. Downstream scope does not exceed current authority.
2. Expired/revoked delegation is not treated as active.
3. Residual access is explicitly checked.
4. Exceptions have owners and escalation deadlines.

## Boundary
No live downstream authority or permission was reassessed.
