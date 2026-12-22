# Spider Web Child B — Corrective Action & Effectiveness

**Parent:** SIRI-1408  
**Node type:** Action governance and verification  
**Status:** Proposed

## Action contract
Each action record contains: action ID, linked problem ID, accountable role, intended mechanism, dependency, due date, measurable outcome, observation window, stop condition, and residual-risk owner.

## Verification protocol
1. Freeze the synthetic baseline definition before evaluating an action.
2. Specify numerator, denominator, sampling method, and observation window.
3. Compare like-for-like periods and document confounders.
4. Record whether the target was met, evidence quality, and remaining uncertainty.
5. Require an independent review role for effectiveness claims.
6. Reopen or revise the problem record when recurrence persists or returns.

## Status vocabulary
- **PLANNED:** action approved but not started.
- **IN_PROGRESS:** execution reported; outcome not established.
- **IMPLEMENTED:** action completed; effectiveness not yet established.
- **VERIFIED:** defined evidence supports the agreed outcome.
- **NOT_VERIFIED:** evidence is insufficient or outcome missed.
- **REOPENED:** recurrence or invalidated evidence requires renewed review.

## Guardrails
No workflow in this node performs remediation, changes production configuration, or approves risk acceptance. Those remain outside this synthetic governance package.
