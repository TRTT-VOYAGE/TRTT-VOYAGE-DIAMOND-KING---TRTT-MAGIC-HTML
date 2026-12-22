# Blocker Evidence Minimums & Reopen Rules

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #325 — Blocker Resolution Evidence Gate

## Minimum closure evidence
Every resolved blocker must identify the original blocking condition, affected scope, root-cause or bounded explanation, corrective change reference, before/after evidence, validation method and result, remaining risk, accountable resolver, and closure timestamp.

## Reopen conditions
Reopen when validation is invalidated, new evidence contradicts the closure claim, the same failure recurs within the declared observation window, or a dependency changes materially. Reopening appends a new event linked to the prior closure; it does not delete or rewrite the closure record.

## Non-closure states
BLOCKED, WAITING_FOR_OWNER, WAITING_FOR_EXTERNAL, EVIDENCE_INCOMPLETE, and RESOLVED remain distinct. A comment saying “fixed” is not sufficient evidence.

## Acceptance evidence
Synthetic tests should reject empty closure records, accept complete records, and prove that reopen history remains linked and append-only.

## Limits
No blocker tracker or automatic evidence validator is implemented. Enforcement and tests: **NOT TESTED**.
