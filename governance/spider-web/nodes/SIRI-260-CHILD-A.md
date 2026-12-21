# SIRI-260 — Child A: Interface Contracts & Compatibility

**Parent:** [SIRI-260 — API Contracts & Integration Boundaries](../../siri-jaal/SIRI-260.md)  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Objective

Make service boundaries understandable and changes predictable for both producers and consumers.

## Contract checklist

For each interface, document:

- Service and responsible owner.
- Intended consumer and use case.
- Request fields, types, constraints, and required/optional status.
- Response shape and stable identifiers.
- Authentication and authorization expectations, without publishing secrets.
- Error codes, retry behavior, timeouts, rate limits, and idempotency.
- Versioning and backward-compatibility policy.

## Change management

1. Prefer additive, backward-compatible changes.
2. Identify affected consumers before changing or removing a field.
3. Document migration steps and a deprecation window where applicable.
4. Keep examples synthetic and free of personal or confidential data.
5. Mark undocumented or unverified behavior as TODO or NOT TESTED.

## Verification

A written contract is not proof of implementation. Confirm schemas, integration tests, and consumer compatibility separately before reporting PASS.
