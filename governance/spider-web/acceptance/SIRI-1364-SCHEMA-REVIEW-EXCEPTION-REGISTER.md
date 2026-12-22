# Schema Review Exception Register

**Status:** PROPOSED REGISTER TEMPLATE — NOT ADOPTED
**Parent:** PR #329 — Schema Change Review Checklist

## Exception fields
Exception ID, affected schema/version, omitted review or unmet criterion, reason, risk owner, compensating controls, scope, start and expiry timestamps, approver, review evidence, and closure disposition.

## Rules
- An exception is explicit, scoped, and time-bounded.
- No exception may bypass a mandatory legal, security, or platform control.
- Expired exceptions revert to BLOCKED until renewed by authorized review.
- Renewal creates a new linked decision; prior history remains immutable.
- “Urgent” alone is not a sufficient rationale.

## Acceptance evidence
Synthetic records should cover approved, rejected, expired, renewed, and missing-approver cases. Expired or incomplete records must not appear as valid approvals.

## Limits
No exception workflow or enforcement is implemented. Governance adoption and tests: **NOT TESTED**.
