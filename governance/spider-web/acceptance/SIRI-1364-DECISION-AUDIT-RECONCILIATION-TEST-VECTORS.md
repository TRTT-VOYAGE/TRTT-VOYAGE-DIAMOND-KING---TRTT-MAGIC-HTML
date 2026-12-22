# Schema Decision Audit Reconciliation — Test Vectors

**Status:** PROPOSED — SYNTHETIC REVIEW FIXTURES; NOT EXECUTED  
**Parent:** PR #414 — Decision Audit Reconciliation  
**Purpose:** Give reviewers concrete positive and negative fixtures for checking whether a manual reconciliation follows the R-01…R-12 invariants. These examples are synthetic and are not records from a live schema decision.

## 1. Fixture conventions

- Decision IDs, event IDs, actors, revisions, and evidence references below are illustrative placeholders.
- `E1 → E2` means E2 names E1 as its `prior_event_id`.
- “Expected result” describes the result a reviewer should assign when the stated facts are observed; it is not evidence that a check has been run.
- Each vector is evaluated independently unless it explicitly says otherwise.
- A vector marked PASS assumes every stated reference is inspectable and the stated authority/evidence checks actually succeed. If that assumption is not verified, use NOT TESTED, BLOCKED, or UNKNOWN instead.

## 2. Positive control vectors

| ID | Synthetic condition | Invariants exercised | Expected result | Reason |
|---|---|---|---|---|
| P-01 | Opening event E1 has prior_state NONE and new_state PROPOSED. E2 links to E1 and transitions PROPOSED → IN_REVIEW. E3 links to E2 and transitions IN_REVIEW → DEFERRED with a named blocker. Record state is DEFERRED; all IDs, revisions, actors, and references match. | R-01, R-02, R-03, R-04, R-05, R-07 | PASS, if all references and authority are verified | Causal chain and terminal state are consistent. |
| P-02 | An accepted decision is later invalidated by a changed target digest. A new decision ID and linked event record the reassessment; the former decision is explicitly REVOKED or SUPERSEDED through a new event. Original artifacts remain available. | R-02, R-03, R-10, R-11 | PASS, if the new evidence and linkage are verified | Changed inputs do not inherit stale acceptance; history is preserved. |
| P-03 | An ACCEPTED_WITH_MIGRATION decision names the affected consumers, accountable owner, due/expiry, prerequisites, completion evidence, rollback trigger/owner, and residual-risk authority. | R-06, R-07, R-08 | PASS, if each condition and approval is verified | Conditional acceptance is bounded and accountable. |
| P-04 | A correction event points to an existing event through supersedes_event_id, explains the correction, and leaves the original event readable and unchanged. | R-01, R-04, R-10 | PASS, if original and correction are both inspectable | Correction is additive rather than a silent rewrite. |

## 3. Negative and uncertainty vectors

| ID | Synthetic condition | Invariants exercised | Expected result | Required response |
|---|---|---|---|---|
| N-01 | E2 names a nonexistent prior_event_id. | R-04 | FAIL if the complete stream proves the reference is absent; otherwise BLOCKED | Stop reconstruction; obtain the missing event or establish the bounded search result. |
| N-02 | E2 prior_state is PROPOSED, but E1 new_state is IN_REVIEW. | R-05 | FAIL | Do not reconcile by changing either historical event; record the mismatch and request a new corrective event/decision path. |
| N-03 | The decision record target digest differs from the digest bound to an acceptance event. | R-02, R-11 | FAIL | Treat the acceptance as unsubstantiated for the current target; require a new revision-bound review. |
| N-04 | The final event says REVOKED while the decision record still says ACCEPTED. | R-05 | FAIL | Do not rely on the record until a new append-only correction brings the current representation into agreement. |
| N-05 | An acceptance event cites a test plan but contains no observed result or immutable test evidence. | R-06 | FAIL if the cited artifact is confirmed to be plan-only; otherwise NOT TESTED or UNKNOWN | A plan is not a passing result; keep acceptance blocked. |
| N-06 | Actor identity is present but no evidence establishes authority for the transition. | R-07 | BLOCKED or UNKNOWN | Obtain authenticated authority evidence; identity alone is insufficient. |
| N-07 | Conditional acceptance has no accountable owner or expiry timestamp. | R-08 | FAIL | Reject the conditional gate as incomplete; do not infer ownership or a deadline. |
| N-08 | An exception is referenced but its approval or expiry cannot be located. | R-09 | BLOCKED or UNKNOWN | Keep the exception unresolved and prevent it from supporting acceptance. |
| N-09 | A prior event has been edited in place and the former content cannot be recovered. | R-10 | FAIL if alteration is established; otherwise UNKNOWN | Preserve available evidence; do not claim append-only integrity. |
| N-10 | A material consumer was discovered after acceptance, but no linked reassessment exists. | R-11 | FAIL if discovery and absence of reassessment are established; otherwise BLOCKED | Open a new decision review; do not transfer the old acceptance. |
| N-11 | An event payload includes a credential or unnecessary sensitive payload. | R-12 | FAIL | Stop distribution, follow the approved incident/secret-handling process, and replace exposed content with a controlled reference without erasing required audit history. |
| N-12 | The event stream is unavailable or only a partial export is supplied. | R-04, R-05, R-10 | BLOCKED | Do not infer sequence completeness or assign PASS. |
| N-13 | Timestamp order conflicts with prior_event_id order, but causal links form a complete unambiguous chain. | R-04 | UNKNOWN pending investigation | Preserve both timestamps and causal links; investigate delayed recording or clock issues. Do not silently reorder by timestamp. |
| N-14 | A decision references a state-gate version, but that exact version cannot be retrieved. | R-03 | BLOCKED | Retrieve the pinned contract version before evaluating transition legality. |

## 4. Expected-result discipline

1. A test vector is a review aid, not a production test execution.
2. Do not mark a vector PASS merely because its expected result says PASS; inspect the actual supplied artifacts.
3. Where the facts do not distinguish a contradiction from a missing source, prefer BLOCKED or UNKNOWN over FAIL.
4. Where a contradiction is established by complete, inspectable evidence, use FAIL.
5. Any mandatory invariant that is FAIL, BLOCKED, UNKNOWN, or NOT TESTED prevents an overall reconciliation PASS.
6. Record the vector ID, observed evidence references, reviewer, UTC timestamp, and actual result in the reconciliation report.
7. Do not copy synthetic IDs or example outcomes into a real decision record.

## 5. Manual execution record

| Field | Value |
|---|---|
| test_run_id | |
| reconciliation_id | |
| fixture_set_revision | |
| reviewer / authority | |
| executed_at_utc | |
| vector_results | P-01…P-04 and N-01…N-14 |
| evidence_refs | |
| deviations | |
| overall_result | PASS / FAIL / NOT TESTED / BLOCKED / UNKNOWN |
| follow_up | |

## Acceptance boundary

This file provides synthetic test vectors and expected manual review outcomes only. No automated test runner, event parser, digest verifier, authentication integration, persistence layer, or enforcement mechanism is implemented. No real decision history was tested by authoring these fixtures. Execution remains **NOT TESTED** until an authorized reviewer runs the vectors against pinned, inspectable records and records the evidence.
