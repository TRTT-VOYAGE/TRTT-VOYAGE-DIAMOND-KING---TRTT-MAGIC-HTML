# Recovery Supersession Dependency Map

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #347 — Recovery Cancellation & Supersession

## Dependency fields
Old episode, new episode, shared source/resource scope, in-flight attempts, downstream consumers, supersession reason, and effective boundary.

## Rules
- Map direct and transitive dependencies before declaring an episode superseded.
- A new episode must not accidentally inherit unsafe authorization or stale evidence from the old episode.
- In-flight work is explicitly cancelled, awaited, or reconciled; it is never assumed absent.
- Downstream consumers receive a linked supersession event under approved policy.
- Cycles and unresolved dependencies remain BLOCKED for manual analysis.

## Acceptance evidence
Synthetic graphs should cover linear replacement, shared dependency, cycle, orphaned attempt, and downstream notification failure.

## Limits
No dependency graph builder or supersession engine is implemented. Graph correctness and runtime behavior: **NOT TESTED**.
