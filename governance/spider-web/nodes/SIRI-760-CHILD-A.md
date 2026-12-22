# SIRI-760 — Child A: Identity Evidence & Verification Boundaries

- Parent: [SIRI-760](../../siri-jaal/SIRI-760.md)
- Upstream lineage: [SIRI-740-CHILD-A](./SIRI-740-CHILD-A.md)
- Prior lineage: [SIRI-728-CHILD-B](./SIRI-728-CHILD-B.md)

## Control objective
Record what identity evidence was checked, by whom, and what the check can and cannot establish.

## Minimum evidence
- Recipient identifier and evidence source.
- Verification method and version.
- Verifier and timestamp.
- Match result and confidence limitations.
- Unresolved discrepancy and escalation route.

## Acceptance criteria
1. Identity evidence is not treated as proof of role authority.
2. Method limitations are explicit.
3. Unresolved mismatches block eligibility decisions.
4. Sensitive identity data is minimized in audit records.

## Boundary
No real identity data was accessed or verified.
