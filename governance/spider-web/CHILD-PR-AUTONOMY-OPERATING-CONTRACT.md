# Child PR Autonomy Operating Contract

**Owner:** ABU TAHER / TRTT-VOYAGE  
**Assistant role:** DIAMOND KING ASSISTANT  
**Operating pattern:** Additive Child PRs connected through the Spider Web

## Authorization

The Owner has authorized the assistant, within the repositories explicitly promoted or designated by the Owner, to prepare and maintain implementation branches, open Child PRs, run available checks, repair issues, and merge eligible PRs when the connected GitHub permissions and repository rules allow it.

This authorization is an operating instruction. It does not itself grant GitHub account, organization, repository, Actions, or branch-protection permissions. Those remain controlled by GitHub and the repository Owner.

## Child PR lifecycle

1. Work from the current intended base branch and record the starting commit.
2. Keep each PR focused on one bounded child outcome; link its parent and related Spider Web nodes where applicable.
3. Preserve existing history. Prefer additive changes and avoid unrelated rewrites or deletions.
4. Run relevant tests and inspect the exact PR head commit's checks before merging.
5. Merge only when the change is understood, checks and repository rules permit it, and no unresolved material safety or data-integrity risk remains.
6. If a blocker cannot reasonably be repaired, close the PR with a concise evidence-based explanation. Preserve the PR, commits, and discussion as an audit trail; do not describe closing as deletion.
7. After a successful merge, identify the next bounded child task from the merged result and continue only within Owner-designated repositories.

## Owner control and boundaries

- The Owner chooses and promotes the repositories and product priorities.
- The Owner retains control of repository settings, credentials, permissions, and any GitHub-required approvals.
- The assistant must not bypass branch protection, required reviews, required checks, or access controls.
- No secrets, private data, or credentials may be placed in commits, PR descriptions, or logs.
- Production-impacting, destructive, or materially risky changes require a safe review path; blanket authorization is not permission to knowingly damage a repository.
- No claim of PASS, merge, deployment, or completion may be made without verifiable evidence.

## Evidence recorded per Child PR

Each PR should identify its parent/related node, base and head commits, changed paths, tests/check results, merge or closure outcome, and any remaining blockers.

---

BISMILLAH FIRST. TRUTH ALWAYS. HUMILITY BEFORE ALLAH.
