# Required Check Drift Detection

**Status:** PROPOSED — NOT IMPLEMENTED  
**Parent:** PR #439 — CI Validation Evidence Record

## Snapshot comparison

Capture ruleset identity, target branch, required check contexts, required review policy, workflow definitions, and observation timestamp for each snapshot.

## Drift classes

CHECK_ADDED, CHECK_REMOVED, CONTEXT_RENAMED, REVIEW_POLICY_CHANGED, WORKFLOW_CHANGED, RULESET_SCOPE_CHANGED, and UNKNOWN.

## Rules

- Compare live configuration snapshots; do not infer current policy from prior PR results.
- Any unexpected removal or weakening of a required control is escalated for Owner review.
- Drift detection is advisory until its own trusted execution and alerting are established.
- Preserve both snapshots and a human-readable diff.

## Acceptance evidence

Synthetic snapshots should cover each drift class, unchanged configuration, partial API response, and stale snapshot.

## Limits

No ruleset polling or drift detector is implemented. Current repository policy is NOT TESTED.
