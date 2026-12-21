# SIRI-256 — Governance & Delegated Change Control

**Series:** Siri-Jaal  
**Status:** Append-only governance record  
**Theme:** Governance, delegation, and controlled change  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Purpose

Define a clear, auditable boundary for delegated work: the Human Owner sets direction and grants scope; the AI collaborator prepares changes, records evidence, and performs only actions authorized within that scope.

## Operating principles

1. Preserve existing records and history; this node adds context and does not rewrite prior Siri nodes.
2. Keep delegated work within the named repository, task, and permissions.
3. Distinguish preparation, review, approval, merge, and deployment as separate states.
4. Never invent approvals, checks, test results, or completion evidence.
5. Merge only when the applicable human approval, required checks, mergeability, and repository protections permit it.
6. If a gate is unmet, leave the PR open and continue independent, non-conflicting work where safe.
7. Do not expose credentials, private data, or protected information in repository content.

## Child nodes

- [Child A — Delegation Scope & Authorization Boundaries](../spider-web/nodes/SIRI-256-CHILD-A.md)
- [Child B — Review Gates & Change Evidence](../spider-web/nodes/SIRI-256-CHILD-B.md)

## Evidence boundary

This document is governance guidance. It does not itself grant GitHub permissions, create an approval, satisfy branch protection, execute tests, or authorize deployment. Actual repository state must be verified independently.

---
**Siri-Jaal rule:** one Siri parent, exactly two child nodes; append-only; no deletion.
