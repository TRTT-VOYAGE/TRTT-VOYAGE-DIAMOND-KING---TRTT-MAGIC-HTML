# SIRI-536 — Child A: Periodic Authority Review

- Parent: [SIRI-536](../../siri-jaal/SIRI-536.md)
- Upstream lineage: [SIRI-476-CHILD-B](./SIRI-476-CHILD-B.md)

## Control objective
Specify periodic review and revocation evidence so that authority changes are traceable and expired or withdrawn delegation is not treated as active.

## Minimum evidence
delegation ID; review date; reviewer; continuing need; scope changes; revocation trigger; completion confirmation; residual access check.

## Acceptance criteria
1. Granting authority and delegate are identified.
2. Permitted scope and explicit exclusions are documented.
3. Effective dates and approval evidence are present.
4. Changes are versioned rather than silently overwritten.

## Boundary
No access was revoked and no live identity or permission system was inspected.
