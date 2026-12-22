# Subject Key Lifecycle & Rotation

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #318 — Identity Scope & Tenant Boundaries

## Purpose
Define how a subject identifier is introduced, scoped, rotated, retired, and linked without silently changing historical identity.

## Lifecycle
1. **Issued:** assign an opaque identifier within an explicit tenant and namespace.
2. **Active:** accept references only within the declared scope.
3. **Rotation pending:** record the reason, approver, effective boundary, and successor identifier.
4. **Rotated:** preserve a one-way, auditable predecessor-to-successor relation; never rewrite prior events.
5. **Retired:** reject new writes while retaining historical references according to the approved retention policy.

## Invariants
- A key is not a person identity claim; it is a scoped technical reference.
- Tenant and namespace are mandatory parts of the lookup context.
- Reuse of retired identifiers is prohibited unless a separately approved policy proves collision safety.
- Rotation does not imply authorization transfer.
- Missing lineage or ambiguous scope fails closed for identity-sensitive actions.

## Acceptance evidence
A future implementation must demonstrate first issue, same-scope lookup, cross-tenant rejection, rotation linkage, retired-key rejection, and immutable historical event references using synthetic fixtures.

## Non-goals and limits
No key store, cryptographic mechanism, identity provider, or rotation automation is implemented here. Security review, retention rules, runtime behavior, and tests: **NOT TESTED**.
