# Conflict Severity & Routing Matrix

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #321 — Duplicate & Conflict Escalation Rules

## Severity model
| Class | Meaning | Required handling |
|---|---|---|
| C0 Informational | Equivalent repeat under same identity and policy | Link to prior event; no new side effect |
| C1 Review | Non-material metadata disagreement | Preserve both values; queue review |
| C2 Material | Identity, ordering, or source assertion differs | Quarantine affected decision; require accountable review |
| C3 Critical | Cross-scope leakage, integrity break, or unauthorized mutation suspected | Halt affected path; preserve evidence; invoke incident process |

## Routing fields
Each conflict record should contain conflict ID, affected lineage, severity, reason code, detection time, evidence references, assigned role, due policy, disposition, and closure evidence.

## Safeguards
Severity must not be reduced automatically because a retry succeeded. C3 must not be silently downgraded. No routing action may expose data across tenant boundaries.

## Acceptance evidence
Synthetic cases must demonstrate each class, escalation target, immutable history, and unresolved state retention.

## Limits
No notification, case-management, or incident-response integration is implemented. Operational routing and escalation tests: **NOT TESTED**.
