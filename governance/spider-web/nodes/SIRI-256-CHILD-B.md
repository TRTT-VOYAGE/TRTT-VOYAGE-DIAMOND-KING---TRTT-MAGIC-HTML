# SIRI-256 — Child B: Review Gates & Change Evidence

**Parent:** [SIRI-256 — Governance & Delegated Change Control](../../siri-jaal/SIRI-256.md)  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Objective

Keep the evidence chain clear from proposal through merge, while allowing independent additive work to proceed when another PR is blocked.

## PR lifecycle states

- **Prepared:** branch and proposed changes exist.
- **Opened:** GitHub PR exists and is open.
- **Reviewed:** a human review is recorded; a comment is not an approval.
- **Eligible to merge:** required human approval exists, required checks pass, the PR is mergeable, and repository policy permits the operation.
- **Merged:** GitHub confirms the merge and the resulting base-branch content is verified.
- **Blocked:** one or more required gates are missing or failing.

## Evidence checklist

- Confirm the exact repository, branch, and PR number.
- Read back every new file from the intended branch.
- Verify the parent links to exactly two child nodes.
- Verify both child nodes link back to the parent.
- Inspect changed-file count and additions/deletions.
- Check current review state, required checks, and mergeability before any merge.
- After merge, verify merged state and read back the files from the base branch.

## Truth labels

Use **PASS**, **FAIL**, **NOT TESTED**, **TODO**, or **BLOCKED** only when supported by observed evidence. Documentation-only changes must not be described as runtime-tested or production-deployed without separate proof.

## Non-destructive continuity

A blocked PR does not block unrelated safe work. Keep earlier PRs and records intact; add a new branch or record rather than rewriting history.
