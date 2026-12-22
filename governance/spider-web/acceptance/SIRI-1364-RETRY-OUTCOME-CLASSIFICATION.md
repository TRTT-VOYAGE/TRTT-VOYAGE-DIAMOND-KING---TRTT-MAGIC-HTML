# Retry Outcome Classification

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #346 — Retry Budget & Backoff Policy

## Outcome classes
SUCCEEDED, TRANSIENT_FAILURE, PERMANENT_FAILURE, AUTHORIZATION_BLOCKED, INTEGRITY_BLOCKED, TIMEOUT_UNKNOWN, CANCELLED, and BUDGET_EXHAUSTED.

## Classification record
Attempt ID, error/source evidence, classifier version, retryability decision, rationale, and reviewer or responsible component.

## Rules
- TIMEOUT_UNKNOWN does not imply the operation failed; reconcile possible side effects before retry.
- Authorization and integrity failures are not automatically retryable.
- A success is accepted only with the operation's required completion evidence.
- Classifier changes are versioned and historical decisions retain their original classification.

## Acceptance evidence
Synthetic results should cover each class, ambiguous timeout, misleading error text, and classifier-version drift.

## Limits
No classifier or retry executor is implemented. Runtime and side-effect safety: **NOT TESTED**.
