# Schema Diff Review Decision Record

**Status:** PROPOSED — TEMPLATE ONLY; NOT IMPLEMENTED OR EXECUTED  
**Parent:** PR #410 — Schema Diff Review Evidence Bundle  
**Purpose:** Record one explicit, revision-bound disposition for one reviewed schema diff.

> Copy this template into a new, uniquely named record for each review. Never overwrite a decision after the reviewed inputs change. A changed base revision, target revision, schema digest, consumer inventory, or material evidence requires a new record linked to the prior record.

## 1. Review identity

| Field | Required value |
|---|---|
| Decision record ID | Stable unique identifier |
| Schema / contract name | Exact schema identifier |
| Schema version | Version under review |
| Base revision | Immutable commit / artifact reference and digest |
| Target revision | Immutable commit / artifact reference and digest |
| Diff bundle | Link to the matching evidence bundle |
| Review date | UTC timestamp |
| Review owner | Accountable role or team |

## 2. Change and impact

- **Changed fields / paths:** list each semantic change; do not summarize only by line count.
- **Risk classification:** select the applicable class from the schema risk-classification contract; use UNKNOWN when evidence is insufficient.
- **Affected producers and consumers:** identify each known participant and its pinned schema version.
- **Consumer inventory completeness:** COMPLETE, PARTIAL, or UNKNOWN, with evidence.
- **Privacy / tenant / authorization impact:** state NONE IDENTIFIED only when reviewed; otherwise state the uncertainty.
- **Generated or normalized noise:** link the retained diff section; do not discard it.

## 3. Evidence reviewed

| Evidence | Immutable reference / digest | Result |
|---|---|---|
| Normalized schema diff |  | PASS / FAIL / NOT TESTED |
| Positive and negative fixtures |  | PASS / FAIL / NOT TESTED |
| Producer compatibility |  | PASS / FAIL / NOT TESTED |
| Consumer compatibility |  | PASS / FAIL / NOT TESTED |
| Migration / rollback plan |  | PASS / FAIL / NOT TESTED |
| Security and privacy review |  | PASS / FAIL / NOT TESTED |

A PASS requires a named check, exact input revision, observed result, and inspectable evidence link. A document, planned test, or empty evidence cell is not a passing check.

## 4. Decision

Choose exactly one disposition:

- ACCEPT — all required compatibility, migration, consumer, and security evidence is present and passing.
- ACCEPT_WITH_MIGRATION — acceptance is conditional on a named, bounded migration; list its owner, prerequisite, rollback, and completion evidence.
- REJECT — the change is incompatible, unsafe, or outside the approved contract.
- DEFER — a specific missing prerequisite prevents a decision; identify the blocker and next review condition.
- UNKNOWN — the impact cannot be established; automatic acceptance is prohibited.

**Disposition:**  
**Rationale:**  
**Conditions / blockers:**  
**Required follow-up work item(s):**

## 5. Exception handling

For any exception, record its scope, justification, affected consumers, compensating controls, accountable owner, approval evidence, expiry timestamp, and closure evidence. No exception is implied by silence, elapsed time, or a proposed document. Expired or unapproved exceptions remain blockers.

## 6. Sign-off and append-only history

| Role | Decision / acknowledgement | Evidence reference | Timestamp (UTC) |
|---|---|---|---|
| Schema owner |  |  |  |
| Producer owner(s) |  |  |  |
| Consumer owner(s) |  |  |  |
| Security / privacy reviewer, when applicable |  |  |  |

**Supersedes:** none / prior decision-record ID  
**Superseded by:** leave blank; populate only in a new linked record  
**Final state:** PROPOSED, ACCEPTED, REJECTED, DEFERRED, UNKNOWN, or SUPERSEDED

Keep prior records and their evidence references. Do not edit historical decisions to make a later outcome appear to have been known earlier.

## Acceptance boundary

This template defines a documentation contract only. It does not execute schema validation, discover consumers, grant approval, enforce migration, or monitor exception expiry. Those capabilities remain NOT IMPLEMENTED / NOT TESTED until separate code and execution evidence exist.
