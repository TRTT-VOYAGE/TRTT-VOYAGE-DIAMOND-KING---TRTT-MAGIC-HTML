# Schema Decision State Gate

**Status:** PROPOSED — GOVERNANCE CONTRACT ONLY; NOT IMPLEMENTED  
**Parent:** PR #411 — Schema Diff Review Decision Record  
**Purpose:** Define when a schema review decision may advance, must stop, or must be reopened. This gate complements the decision-record template; it does not replace the evidence bundle, consumer inventory, or migration-readiness checklist.

## 1. Decision states

| State | Meaning | Permitted next state |
|---|---|---|
| PROPOSED | Review record opened; evidence not yet accepted | IN_REVIEW, DEFERRED |
| IN_REVIEW | Evidence is being checked against exact revisions | ACCEPTED, ACCEPTED_WITH_MIGRATION, REJECTED, DEFERRED, UNKNOWN |
| ACCEPTED | All mandatory evidence is present and passing for the pinned revisions | SUPERSEDED, REVOKED |
| ACCEPTED_WITH_MIGRATION | Explicitly bounded conditions remain; migration is not presumed complete | ACCEPTED, DEFERRED, REVOKED, SUPERSEDED |
| REJECTED | The reviewed change is not approved | SUPERSEDED only through a new review |
| DEFERRED | A named blocker prevents disposition | IN_REVIEW, SUPERSEDED |
| UNKNOWN | Impact or evidence cannot be established; no automatic approval | IN_REVIEW, REJECTED, SUPERSEDED |
| REVOKED | A previously accepted decision is no longer trustworthy or valid | SUPERSEDED |
| SUPERSEDED | A newer immutable decision record replaces this record | Terminal |

A transition requires a new timestamped event with actor, reason, source decision ID, and evidence references. Do not silently edit a prior state.

## 2. Mandatory gate before acceptance

The reviewer must verify all applicable items against the exact base and target revisions:

1. Diff bundle identifies immutable base and target references and preserves generated noise separately from semantic changes.
2. Risk classification cites changed fields and impact evidence; unknown impact remains UNKNOWN.
3. Consumer inventory confidence is explicit. Missing or unobserved consumers are not treated as absent.
4. Producer and consumer compatibility evidence is revision-bound and inspectable.
5. Migration, conversion, support-window, and rollback constraints are documented where applicable.
6. Security, privacy, tenant-isolation, identity, and authorization effects are reviewed where applicable.
7. Every mandatory evidence row has a result, reviewer, timestamp, and immutable reference. NOT TESTED is not a pass.
8. Required owners have signed off within their authority; a template or proposed policy is not approval.

If any mandatory item fails, is missing, or is stale, acceptance is blocked. Use DEFERRED or UNKNOWN rather than inferring success.

## 3. Conditional acceptance controls

ACCEPTED_WITH_MIGRATION is allowed only when the record names:
- a bounded condition and exact affected consumers;
- one accountable owner and due/expiry timestamp;
- prerequisites and observable completion evidence;
- rollback trigger, rollback owner, and known irreversible effects;
- the authority approving the residual risk.

No migration begins solely because this state exists. The migration-readiness gate remains independently applicable. An overdue condition automatically requires reassessment; this document does not implement a timer or enforcement service.

## 4. Re-review and invalidation triggers

Open a new linked decision record and reassess whenever any of these changes:
- base or target commit, schema artifact digest, or normalized diff;
- semantic change classification or risk rating;
- producer/consumer inventory, inventory confidence, or pinned consumer version;
- compatibility, fixture, security, privacy, or migration evidence;
- exception scope, compensating control, approval, or expiry;
- an incident, regression, newly discovered consumer, or contradictory evidence.

A prior acceptance does not transfer to changed inputs. Mark the prior record SUPERSEDED or REVOKED through a new event; preserve its original contents and evidence.

## 5. Exception and stop rules

- No exception may waive evidence provenance, immutable revision identity, or explicit owner accountability.
- No exception is created by silence, elapsed time, a green-looking status, or a merged documentation PR.
- Expired, unapproved, or out-of-scope exceptions block acceptance.
- A security/privacy concern, unresolved breaking consumer, missing rollback for an irreversible migration, or conflicting authoritative evidence is a stop condition until explicitly resolved by the authorized owner.
- Escalation does not convert BLOCKED, UNKNOWN, or NOT TESTED into PASS.

## 6. Audit event minimum

Each state change records: decision ID; prior and new state; actor and authority; UTC timestamp; exact base/target revisions; reason; evidence references/digests; linked blocker/exception IDs; and superseding record ID when applicable. Events are append-only.

## Acceptance boundary

This is a proposed review-control contract only. No state machine, policy engine, consumer discovery, migration executor, exception monitor, or automated approval is implemented by this file. Operational adoption and all runtime checks remain NOT IMPLEMENTED / NOT TESTED until separate code, authorized configuration, and execution evidence exist.
