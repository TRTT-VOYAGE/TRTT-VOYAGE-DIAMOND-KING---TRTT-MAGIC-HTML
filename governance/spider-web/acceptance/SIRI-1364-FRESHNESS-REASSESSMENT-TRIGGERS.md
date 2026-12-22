# Freshness Reassessment Trigger Catalog

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #333 — Freshness Reassessment History Contract

## Trigger classes
- NEW_OBSERVATION: a new source observation changes the evidence window.
- SOURCE_POLICY_CHANGE: cadence or source semantics changed.
- THRESHOLD_CHANGE: a new freshness policy version becomes effective.
- CLOCK_CORRECTION: timestamp interpretation is corrected with supporting evidence.
- EXCEPTION_EXPIRED: a temporary freshness exception ends.
- CONFLICT_DISCOVERED: evidence contradicts the prior freshness assessment.
- MANUAL_REVIEW: an authorized reviewer requests reassessment with a reason.

## Rules
Each trigger records source event, observed time, policy version, affected prior assessment, and initiating actor/system. Duplicate triggers are idempotently linked, not discarded. A trigger does not predetermine the new freshness result.

## Acceptance evidence
Synthetic cases should verify each trigger, duplicate delivery, out-of-order trigger arrival, and reassessment linkage.

## Limits
No trigger listener or reassessment worker is implemented. Runtime and delivery tests: **NOT TESTED**.
