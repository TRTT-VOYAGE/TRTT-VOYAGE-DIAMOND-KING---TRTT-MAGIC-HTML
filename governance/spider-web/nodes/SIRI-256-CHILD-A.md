# SIRI-256 — Child A: Delegation Scope & Authorization Boundaries

**Parent:** [SIRI-256 — Governance & Delegated Change Control](../../siri-jaal/SIRI-256.md)  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Objective

Make delegated execution explicit without confusing task authority with unrestricted account or repository control.

## Scope contract

For each delegated task, record:

- **Target:** the exact repository and workstream.
- **Allowed actions:** the specific files, branches, PRs, and operations in scope.
- **Excluded actions:** protected repositories, held PRs, destructive changes, or unrelated work.
- **Boundaries:** GitHub permissions, branch protection, security policy, and platform constraints remain in force.
- **Stop condition:** pause the affected action when authorization is ambiguous or a safety gate fails.

## Execution rules

1. Prefer new additive branches and files for independent work.
2. Do not overwrite or delete prior records to make a new task fit.
3. Do not treat an emoji trigger or broad instruction as permission to bypass technical controls.
4. Do not infer access to private repositories or secrets.
5. Report blocked actions honestly and continue only with independent work that remains within scope.

## Verification

A delegation record is not proof that an operation succeeded. Confirm the resulting GitHub object and its actual state before reporting completion.
