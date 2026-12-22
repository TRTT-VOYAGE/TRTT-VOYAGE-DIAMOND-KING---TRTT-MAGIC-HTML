# Schema Decision Audit — Reviewer Execution Runbook

**Status:** PROPOSED — MANUAL OPERATOR PROCEDURE; NOT EXECUTED  
**Parent:** PR #415 — Audit Reconciliation Test Vectors  
**Purpose:** Turn the reconciliation contract and synthetic vectors into a repeatable, evidence-led review session without implying that an automated control exists.

## 1. Authority and scope

- The repository Owner retains approval and merge authority. A reviewer may report findings but cannot approve on the Owner's behalf.
- This runbook is a procedure, not an authorization grant, runtime gate, or compliance certification.
- Review one explicitly identified schema decision and one pinned evidence bundle at a time.
- Do not use synthetic fixture IDs or expected outcomes as production evidence.
- If the decision, target revision, reviewer authority, or evidence boundary cannot be identified, stop and record BLOCKED.

## 2. Inputs required before review

Record the following before inspecting outcomes:

| Input | Required capture |
|---|---|
| review_session_id | Unique session identifier assigned by the review process |
| decision_id / revision | Exact decision record and revision under review |
| target identity | Repository, schema/artifact path, and immutable commit or digest |
| state-gate version | Exact retrievable contract version |
| audit-stream boundary | Source, export identifier, time/sequence bounds, and completeness statement |
| evidence inventory | Artifact references, revisions/digests, owners, and availability |
| reviewer | Identity plus evidence of authority for this review |
| opened_at_utc | UTC timestamp and clock/source basis |

A branch name or mutable URL alone is not an immutable target identity. Capture the commit SHA or content digest where available. Do not invent a digest if none is supplied.

## 3. Execution sequence

1. **Freeze the review boundary.** Capture the target revision, decision revision, state-gate version, audit-stream boundary, and evidence inventory. Any later change creates a new review boundary.
2. **Check source completeness.** Confirm that the event export is complete for the declared boundary and that every referenced artifact is retrievable. Partial or unavailable sources are BLOCKED, not PASS.
3. **Reconstruct causality.** Follow prior-event and supersession references. Preserve recorded timestamps and causal links separately; do not silently reorder or repair source history.
4. **Check state legality.** Compare every prior/new state pair with the pinned state-gate version. Record the exact rule/version used.
5. **Bind evidence to the target.** Confirm that evidence refers to the exact target revision and decision. A plan, assertion, or mutable pointer is not an observed result.
6. **Check authority and exceptions.** Verify reviewer/actor authority, exception approval, scope, owner, and expiry from inspectable evidence.
7. **Evaluate conditional acceptance.** Confirm accountable owners, affected consumers, prerequisites, due/expiry, completion evidence, rollback trigger/owner, and residual-risk authority.
8. **Run the vectors.** Evaluate P-01…P-04 and N-01…N-14 independently against actual records. Record observed references and actual outcomes; never copy the expected result without inspection.
9. **Reconcile the current representation.** Compare the decision record, state-gate transitions, and audit events. Record every mismatch as a finding; do not edit historical evidence in place.
10. **Issue the report.** Record the outcome, unresolved findings, evidence references, reviewer, UTC completion time, and required next action.

## 4. Outcome rules

| Outcome | Use when | Required action |
|---|---|---|
| PASS | Every mandatory invariant is supported by complete, inspectable evidence and no unresolved contradiction remains | Submit for Owner review; do not merge automatically |
| FAIL | Complete evidence establishes a contradiction or violated invariant | Stop acceptance; preserve evidence and request a new corrective decision/event |
| NOT TESTED | A required check was not performed | Keep the decision unverified; schedule or assign the check |
| BLOCKED | A required source, authority, version, or prerequisite is unavailable | Name the blocker and the exact evidence needed to resume |
| UNKNOWN | Available evidence is ambiguous or conflicting without enough basis to decide | Preserve competing facts; request investigation without guessing |

Overall PASS is prohibited if any mandatory invariant is FAIL, NOT TESTED, BLOCKED, or UNKNOWN.

## 5. Stop, escalation, and restart

Stop the review immediately when:
- the target revision changes during the session;
- the event stream is partial or causal references cannot be resolved;
- a required contract version is unavailable;
- actor/reviewer authority cannot be established;
- a credential or unnecessary sensitive payload is found;
- an exception is unapproved, expired, or outside its declared scope;
- evidence has been altered in place or its provenance cannot be established.

Escalate through the repository's authorized governance path. Do not copy secrets into the report; record a controlled reference and follow the approved incident process.

Restart only with a newly recorded review boundary or a documented, authorized resolution. Preserve the prior report and findings; append a superseding report rather than rewriting the old one.

## 6. Reviewer report template

| Field | Value |
|---|---|
| review_session_id | |
| decision_id / revision | |
| target_commit_or_digest | |
| state_gate_version | |
| audit_stream_boundary | |
| evidence_inventory_ref | |
| reviewer / authority_ref | |
| opened_at_utc / closed_at_utc | |
| vector_results_ref | |
| invariant_findings_ref | |
| unresolved_blockers | |
| overall_result | PASS / FAIL / NOT TESTED / BLOCKED / UNKNOWN |
| recommended_next_action | |
| Owner_disposition_ref | |

## 7. Append-only evidence discipline

- Store each completed report as a new, separately identifiable record.
- Corrections must identify the prior report/event and explain what changed.
- Never overwrite, silently replace, or delete historical decision evidence.
- Keep secrets and unnecessary personal data out of audit payloads.
- A report's existence does not prove that its assertions are true; each assertion must point to inspectable evidence.

## Acceptance boundary

This runbook is a proposed manual review procedure. It does not execute test vectors, authenticate reviewers, establish source completeness, verify cryptographic digests, provide immutable storage, or enforce merge/deployment policy. Those capabilities remain **NOT IMPLEMENTED / NOT TESTED** unless separately built and evidenced. Owner review and approval remain required.
