# Append-Only Recovery Reconciliation Protocol

**Status:** Proposed; not implemented or executed.

## Protocol
1. Retain the original failed attempt with its attempt ID, timestamp, source scope, and failure classification.
2. Give every later retrieval a new attempt ID and observation timestamp.
3. Link the new attempt to the prior attempt using an explicit recovery relationship; never overwrite the earlier record.
4. Compare identity and content using the versioned identity contract.
5. Record whether new evidence confirms, contradicts, or cannot resolve the earlier observation.
6. Keep UNKNOWN or INCONCLUSIVE when evidence is insufficient.
7. Human review is required for conflicts and proposed closure of material blockers.

| Outcome | Meaning | Historical treatment |
|---|---|---|
| CONFIRMED_RECOVERY | New evidence resolves retrieval failure | Append; retain failure |
| STILL_UNAVAILABLE | Source remains unavailable | Append attempt; preserve blocker |
| CONFLICTING_EVIDENCE | New evidence conflicts | Append both; human review |
| INCONCLUSIVE | Evidence cannot resolve question | Preserve uncertainty |

No source writes, autonomous retries, credential changes, automatic resolution, or deletion. A successful retrieval alone does not prove business-task completion. Runtime recovery, persistence, audit integrity, and CI: NOT TESTED.