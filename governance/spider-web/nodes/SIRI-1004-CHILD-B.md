# SIRI-1004 — Child B: Authority Verification & Revocation

- Parent: [SIRI-1004](../../siri-jaal/SIRI-1004.md)
- Upstream lineage: [SIRI-972-CHILD-A](./SIRI-972-CHILD-A.md)

## Control objective
Define review, exception handling, and accountable disposition for authority verification & revocation.

## Minimum evidence
- Authorizing role, delegated authority source, and validity period.
- Revocation, suspension, or amendment evidence and effective timestamp.
- Reviewer or decision-maker, authority basis, and review timestamp.

## Acceptance criteria
1. Authority is checked against a documented source and time of action.
2. Revoked or out-of-scope authorization blocks completion and creates an exception.

## Boundary
Do not mark an exception closed or a decision effective without linked evidence and an accountable disposition. Operational status remains NOT TESTED until verified.
