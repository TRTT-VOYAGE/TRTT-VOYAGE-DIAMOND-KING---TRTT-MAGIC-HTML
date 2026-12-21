# SIRI-316 — Retry Safety & Idempotent Operations

**Lineage:** Expanded from SIRI-296-CHILD-B.  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Purpose
Prevent retries from multiplying failures or duplicating side effects when requests are delayed, interrupted, or ambiguously completed.

## Child nodes
- [Child A — Retry Classification & Budgets](../spider-web/nodes/SIRI-316-CHILD-A.md)
- [Child B — Idempotency & Duplicate-Effect Protection](../spider-web/nodes/SIRI-316-CHILD-B.md)

## Evidence boundary
Documentation only; no retry or idempotency implementation changed.

---
Append-only Siri-Jaal node: exactly two children; no deletion.
