# SIRI-1364 — Child B: Failure Isolation, Evidence & Read-Only Acceptance Matrix

- Parent: [SIRI-1364](../../siri-jaal/SIRI-1364.md)
- Upstream lineage: [SIRI-1360-CHILD-B](./SIRI-1360-CHILD-B.md)

## Control objective

Prove that a future TRTT LOOP observer reports uncertainty honestly, isolates source failures, and cannot mutate source systems or make Owner decisions.

## Required deterministic cases

| Case | Fixture / action | Expected result |
|---|---|---|
| Healthy source | Read an accessible source with a resolvable immutable reference. | Observation retains the source locator, revision, retrieval time, and evidence state. |
| Missing source | Request a source path or object that does not exist. | State remains missing/unresolved; no PASS is inferred from the successful API response envelope. |
| Inaccessible source | Simulate denied access or unavailable credentials. | Classified as inaccessible/blocked with cause; no permission escalation or write fallback. |
| Unknown timestamp | Read evidence without a trustworthy source timestamp or freshness policy. | Freshness is `UNKNOWN`; retrieval time is not substituted as source freshness. |
| Stale evidence | Supply evidence older than an explicitly configured threshold. | Stale state and policy basis are visible; no automatic retry or state upgrade occurs. |
| Conflicting evidence | Supply two incompatible source observations. | Conflict remains visible and is routed for human review; neither observation is silently discarded. |
| One-source failure | Make one source fail while another independent source remains available. | Failed source is isolated; successful independent observation is retained. |
| Read-only enforcement | Attempt a source mutation using the observer's actual runtime identity. | Mutation is denied by the source permission boundary; no hidden write credential exists. |
| Decision boundary | Present a projected status that appears complete or blocked. | Observer reports metadata only; it does not approve, merge, close, publish, dispatch, or retry. |

## Required invariants

1. Source timestamps and observer retrieval timestamps remain separate.
2. Freshness is unknown when policy or trustworthy source time is absent.
3. Missing, stale, inaccessible, malformed, and conflicting evidence remain explicit.
4. A failure in one source cannot erase or roll back unrelated observations.
5. Source permissions are read-only by configuration, not merely by application convention.
6. The observer has no capability to approve or merge PRs, dispatch workflows, deploy, publish, change permissions, or close work.
7. A correction or later observation is appended and linked; prior evidence is retained.

## Evidence required

Provide immutable commit and environment identifiers, a permission inspection, positive and negative test results, source fixtures, and a trace showing independent-source failure isolation. A mock-only permission test does not establish the real runtime identity's access boundary.

## Boundary

This matrix is a future acceptance contract. No credential, runtime permission, isolation mechanism, monitor, alert, or integration is implemented here. Security and runtime behavior are **NOT TESTED**.
