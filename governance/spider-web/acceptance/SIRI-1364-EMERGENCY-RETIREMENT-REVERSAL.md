# Emergency Retirement Reversal Criteria

**Status:** PROPOSED — NOT IMPLEMENTED  
**Parent:** PR #443 — Compatibility and Emergency Retirement Policies

## Reversal record

Original retirement decision, triggering evidence, observed impact, affected consumers, proposed reversal scope, decision authority, effective boundary, and residual risk.

## Rules

- Reversal is a new decision; the original emergency action remains in history.
- Reversal requires evidence that the original risk is mitigated or that a safer bounded alternative exists.
- Re-enabling a schema does not automatically restore consumer trust or replay old data.
- Scope is limited to the versions and consumers explicitly reviewed.
- If risk remains uncertain, retain restricted or read-only behavior rather than broad restoration.

## Acceptance evidence

Synthetic cases should cover justified reversal, partial reversal, missing authority, unresolved risk, and consumer incompatibility.

## Limits

No retirement controller or reversal workflow is implemented. Runtime and security validation are NOT TESTED.
