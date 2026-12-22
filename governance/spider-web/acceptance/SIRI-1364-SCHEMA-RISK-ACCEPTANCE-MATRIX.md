# Schema Risk Acceptance Matrix

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #356 — Schema Diff Risk Classification

## Decision dimensions
Change class, affected consumer criticality, reversibility, migration evidence, security/privacy impact, and residual uncertainty.

## Outcomes
ACCEPT, ACCEPT_WITH_BOUNDED_MITIGATION, REJECT, or BLOCKED. Acceptance authority and thresholds must be sourced from approved governance; this matrix does not assign itself authority.

## Rules
- Security-boundary and identity changes require explicit specialist review.
- Unknown critical consumer impact is BLOCKED unless authorized policy defines a safe exception.
- Mitigations include owner, due date, evidence, and expiry.
- Accepted risk is not relabeled as no risk.

## Acceptance evidence
Synthetic changes should cover each outcome, expired mitigation, unknown impact, and unauthorized acceptance.

## Limits
No risk acceptance workflow or approval authority is configured here. Current policy and enforcement: **NOT TESTED**.
