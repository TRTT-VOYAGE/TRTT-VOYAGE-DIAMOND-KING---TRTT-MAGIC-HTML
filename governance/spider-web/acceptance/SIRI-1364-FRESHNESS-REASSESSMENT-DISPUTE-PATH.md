# Freshness Reassessment Dispute Path

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #333 — Freshness Reassessment History Contract

## Dispute record
Dispute ID, prior assessment reference, disputed evidence, claimant role, reason, submission time, affected scope, reviewer, decision, and closure evidence.

## Process
1. Preserve the prior assessment and mark it DISPUTED without erasing its history.
2. Identify whether the dispute concerns source timestamp, clock semantics, policy threshold, missing evidence, or interpretation.
3. Gather only authorized evidence and keep inferred facts distinct from verified observations.
4. Record the decision and rationale under the applicable policy version.
5. If accepted, append a new assessment linked to the prior one; if rejected, preserve the reason and supporting evidence.
6. Escalate unresolved material disputes to the designated owner; do not silently select the more convenient result.

## Acceptance evidence
Synthetic tests should cover accepted, rejected, unresolved, duplicate, and late-arriving dispute evidence.

## Limits
No dispute workflow or reviewer authorization is implemented. Operational process and tests: **NOT TESTED**.
