# Schema Decision Audit Reconciliation

**Status:** PROPOSED — MANUAL REVIEW PROCEDURE; NOT AUTOMATED  
**Parent:** PR #413 — Schema Decision Audit Event  
**Purpose:** Reconcile a decision record, its permitted state transitions, and its append-only audit events so that inconsistent or unsupported decision histories are detected before they are relied upon.

## 1. Reconciliation scope

Review the three linked artifacts as one evidence chain:

1. **Decision record** — identifies the schema, exact revisions, impact, evidence, disposition, conditions, and accountable sign-offs.
2. **State-gate contract** — defines permitted states, transitions, acceptance prerequisites, stop conditions, and re-review triggers.
3. **Audit-event stream** — records each opening, transition, condition change, correction, revocation, or supersession without rewriting prior events.

This procedure reconciles records; it does not create approval, resolve a blocker, or replace the authority of the named Owner and reviewers.

## 2. Required reconciliation inputs

| Input | Required reference | If missing |
|---|---|---|
| Decision record | Stable decision ID, immutable record location/revision | BLOCKED |
| State-gate version | Exact contract revision used for the review | BLOCKED |
| Event sequence | All events for the decision, including linked corrections and supersessions | BLOCKED |
| Base and target | Exact commit/artifact references and digests | BLOCKED |
| Evidence set | Immutable evidence references, digests, results, reviewers, timestamps | BLOCKED |
| Related decisions | Prior/superseding decision IDs, where applicable | UNKNOWN until traced |

Do not infer that an absent event, evidence item, consumer, or prior decision does not exist. Record the search scope and result.

## 3. Cross-artifact invariants

A reconciliation passes only when all applicable invariants are supported by inspectable references.

| ID | Invariant | Required comparison |
|---|---|---|
| R-01 | Identity consistency | Decision ID is identical in the decision record and every linked event. |
| R-02 | Revision consistency | Base/target references and digests in the decision record match the revisions bound to each relevant event. |
| R-03 | Contract consistency | Every recorded state and transition is valid under the exact state-gate contract revision cited for that decision. |
| R-04 | Sequence continuity | The first event opens the decision; each subsequent event links to the immediately preceding event in the same decision stream. |
| R-05 | State continuity | Each event's prior_state equals the preceding event's new_state; the final event state equals the decision record's current final state. |
| R-06 | Evidence sufficiency | Evidence cited for an acceptance transition resolves to the required immutable artifacts and observed results. NOT TESTED, missing, stale, or contradictory evidence cannot support PASS. |
| R-07 | Authority traceability | Actor identity and authority are present for each transition and match the applicable approval/sign-off evidence. |
| R-08 | Condition traceability | Every conditional acceptance has a bounded condition, owner, due/expiry, completion evidence, and rollback controls as required by the gate. |
| R-09 | Exception integrity | Exceptions referenced by the record and events resolve to their scope, approval, compensating controls, and expiry/closure evidence. |
| R-10 | Historical preservation | Corrections, revocations, and supersessions append linked events; no prior event or decision is silently rewritten or removed. |
| R-11 | Re-review coverage | Any changed revision, digest, inventory, risk, or material evidence is linked to a new decision rather than inheriting an obsolete acceptance. |
| R-12 | Privacy boundary | Event and evidence references do not expose credentials, secrets, or unnecessary sensitive payloads. |

## 4. Reconciliation procedure

1. **Pin the inputs.** Record the exact decision-record revision, state-gate revision, event-stream range, base/target revisions, and evidence manifest.
2. **Establish event order.** Follow prior_event_id links. Use timestamps as supporting metadata, not as the sole ordering mechanism.
3. **Rebuild the state history.** Starting from the opening event, apply each event in causal order and compare every transition with the permitted transition table.
4. **Recheck transition evidence.** For each acceptance, conditional acceptance, rejection, deferral, revocation, or supersession, verify the evidence and authority required for that specific transition.
5. **Compare terminal state.** The reconstructed latest state must match the decision record's declared current state. If it does not, stop reliance on the record.
6. **Trace conditions and exceptions.** Confirm ownership, scope, expiry, closure evidence, and any required reassessment.
7. **Check for invalidation.** Determine whether a material input changed after the decision. If so, require a linked new decision and verify that the prior decision was appropriately revoked or superseded.
8. **Record the result.** Preserve the reconciliation report as a new artifact; never edit the historical decision or event to make the sequence appear consistent.

## 5. Result vocabulary and stop rules

Use exactly one overall result:

- **PASS** — every applicable invariant was checked and supported by inspectable evidence.
- **FAIL** — at least one invariant is contradicted by observed evidence.
- **NOT TESTED** — the reconciliation was not run.
- **BLOCKED** — a required source, reference, authority, or dependency is unavailable.
- **UNKNOWN** — available evidence cannot establish whether an invariant holds.

A missing source is not PASS. A partial review is not an overall PASS. Any FAIL, BLOCKED, UNKNOWN, or NOT TESTED result on a mandatory invariant prevents the decision history from being represented as fully reconciled.

For each finding, record: invariant ID, observed value, expected value, source references, reviewer, UTC timestamp, impact, and required follow-up. Do not silently repair source records during reconciliation.

## 6. Reconciliation report template

| Field | Value |
|---|---|
| reconciliation_id | |
| decision_id | |
| decision_record_revision | |
| state_gate_revision | |
| event_stream_start / end | |
| base_revision / digest | |
| target_revision / digest | |
| reviewer / authority | |
| reviewed_at_utc | |
| invariant_results | R-01 … R-12 with PASS / FAIL / NOT TESTED / BLOCKED / UNKNOWN |
| findings_and_evidence_refs | |
| overall_result | PASS / FAIL / NOT TESTED / BLOCKED / UNKNOWN |
| required_follow_up | |
| supersedes_reconciliation_id | NONE / prior report ID |

A later reconciliation is a new report linked to the prior one. Preserve the earlier report and its result.

## Acceptance boundary

This document defines a proposed manual reconciliation procedure and report template only. It does not parse records, verify signatures or digests, query an event store, enforce immutable retention, authenticate reviewers, or automatically block a deployment or merge. Those capabilities remain **NOT IMPLEMENTED / NOT TESTED** until separately built, authorized, and evidenced.
