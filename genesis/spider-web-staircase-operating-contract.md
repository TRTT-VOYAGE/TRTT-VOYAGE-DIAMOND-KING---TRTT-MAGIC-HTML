# Spider Web + Staircase — New Genesis Operating Contract

**Status:** FOUNDATION PROPOSAL  
**Owner:** ABU TAHER  
**Implementation partner:** DIAMOND KING ASSISTANT  
**Starting point:** a new branch from the repository's current `main` commit.  
**Legacy dependency:** none. This contract does not revive, copy, or depend on earlier PR work.

## 1. Two growth dimensions

### Spider Web: breadth

A parent node defines a bounded outcome and may spawn two or more independently reviewable child nodes. A child may spawn its own children only after its scope, evidence, and acceptance criteria are clear. The graph records parent-child relationships explicitly; it must not rely on PR numbering or naming alone.

### Staircase: depth

Each accepted increment advances the mainline. Dependent work follows the verified merge of its prerequisite. Independent work may branch from the latest mainline in parallel. Every step records its base commit, head commit, changed paths, tests, and merge result.

## 2. Compounding rule

Growth is multiplicative only when quality gates remain satisfied. No quota requires a fixed number of PRs or children. Split work when it creates genuinely independent value; otherwise keep it together. Avoid duplicate nodes, empty PRs, speculative features presented as implemented, and artificial contribution inflation.

## 3. Child-node contract

Every child proposal must state:

- Stable node ID and parent node ID.
- User-visible outcome and bounded scope.
- Exact files or system surfaces expected to change.
- Acceptance criteria and reproducible verification.
- Dependencies and whether it is safe to build from current `main`.
- Risks, data boundaries, and explicit NOT TESTED items.

## 4. PR lifecycle

1. Inspect current `main`, open PRs, repository rules, and relevant files.
2. Create a fresh branch from the verified base SHA.
3. Implement one coherent increment; preserve unrelated files.
4. Run deterministic local checks where available and add CI for repeatable checks.
5. Open a PR with scope, parent/child links, changed paths, evidence, and limitations.
6. Verify the exact PR head SHA, diff, mergeability, and all required checks.
7. Repair failures before merging. Merge only when GitHub permits it and the exact head has not moved.
8. Verify the merge commit and updated mainline before advancing dependent staircase work.
9. Close superseded or irreparably blocked PRs with a factual explanation; preserve branches and commit history.

## 5. Merge gates

- **PASS:** exact-head required checks completed successfully; diff reviewed; PR is mergeable; no unresolved safety or scope issue.
- **FAIL:** a check or acceptance criterion failed. Repair before merge.
- **BLOCKED:** permissions, upstream dependency, or external prerequisite prevents safe progress. Do not bypass.
- **NOT TESTED:** no evidence exists. Never describe it as PASS.
- **TODO:** work is planned but not implemented.

A green check on a different commit does not validate the current PR head. A merge API success must be followed by a merge-state verification.

## 6. Safety and ownership

ABU TAHER remains repository owner and final authority. Automation and assistants must respect repository permissions, branch protection, required reviews, and security controls. No direct push to `main`, no force-push, no branch deletion, no secret exposure, and no production-impacting action without explicit authorization. Never weaken a required check to make a PR merge.

## 7. Truthful status

Report only observed repository state. Distinguish documentation from implementation, synthetic tests from production validation, and merged code from deployed functionality. Keep evidence concise and reproducible.

## 8. First staircase

The first increment establishes this contract and its deterministic structural test. Later work must be newly designed from the accepted genesis contract and the then-current mainline—not copied from legacy PRs.
