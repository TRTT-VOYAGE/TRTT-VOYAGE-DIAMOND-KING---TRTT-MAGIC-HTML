# Schema Decision Audit Event

**Status:** PROPOSED — RECORD TEMPLATE ONLY; NOT IMPLEMENTED  
**Parent:** PR #412 — Schema Decision State Gate  
**Purpose:** Define the minimum append-only event record for each schema decision-state transition, correction, revocation, or supersession.

## 1. Event envelope

Create one event per state change. Never reuse an event ID or overwrite a previously recorded event.

| Field | Required content |
|---|---|
| event_id | Globally unique, immutable event identifier |
| event_type | DECISION_OPENED, STATE_TRANSITIONED, CONDITION_MET, CONDITION_BREACHED, DECISION_REVOKED, DECISION_SUPERSEDED, or CORRECTION_LINKED |
| occurred_at_utc | UTC timestamp with explicit timezone |
| recorded_at_utc | UTC timestamp when the record was persisted |
| decision_id | Stable ID of the decision record |
| prior_state | Previous state, or NONE for the opening event |
| new_state | Resulting state |
| actor_id | Stable accountable identity; no credentials or personal secrets |
| actor_authority | Role or delegated authority used for this action |
| reason | Concise, reviewable explanation |
| base_revision | Immutable base commit/artifact reference and digest |
| target_revision | Immutable target commit/artifact reference and digest |
| evidence_refs | Immutable evidence references and digests supporting this event |
| linked_blocker_ids | Blocker identifiers, or an explicit empty list |
| linked_exception_ids | Exception identifiers, or an explicit empty list |
| prior_event_id | Immediately preceding event in this decision stream, or NONE |
| supersedes_event_id | Earlier event being corrected/replaced, or NONE |
| integrity_digest | Digest of the canonical event payload, when an approved mechanism exists |

## 2. Event rules

- Event IDs are unique and never reassigned.
- Events are ordered by explicit causal links, not by timestamp alone.
- Preserve both occurred_at_utc and recorded_at_utc; delayed recording must remain visible.
- A state transition must be permitted by the state-gate contract and supported by its required evidence.
- A missing evidence reference is recorded as missing; it is never filled with an inferred PASS.
- Corrections create a new CORRECTION_LINKED event referencing the original event and explaining the correction. The original remains inspectable.
- Revocation and supersession are new events; neither erases the prior decision.
- If the integrity mechanism is not deployed, record integrity_digest as NOT IMPLEMENTED rather than inventing a hash or claiming tamper-proof storage.

## 3. Event authoring template

Copy this block for each event and replace every placeholder. An unresolved field must be explicitly marked UNKNOWN, NOT TESTED, or NOT APPLICABLE with a reason.

| Field | Value |
|---|---|
| event_id |  |
| event_type |  |
| occurred_at_utc |  |
| recorded_at_utc |  |
| decision_id |  |
| prior_state |  |
| new_state |  |
| actor_id |  |
| actor_authority |  |
| reason |  |
| base_revision |  |
| target_revision |  |
| evidence_refs |  |
| linked_blocker_ids |  |
| linked_exception_ids |  |
| prior_event_id |  |
| supersedes_event_id |  |
| integrity_digest | NOT IMPLEMENTED unless verified |

## 4. Review checks

Before accepting an event into the audit stream, verify:

1. Required identifiers and timestamps are present and well-formed.
2. The actor is authenticated by the approved system and has authority for the transition.
3. Prior and new states follow the permitted transition table.
4. The decision ID and exact base/target revisions match the referenced decision record.
5. Every cited evidence item resolves to the retained immutable artifact and digest.
6. Blocker and exception links resolve, including expiry/closure state where applicable.
7. The causal predecessor is valid and the event ID is not already present.
8. Corrections point to an existing event and preserve the original.

A failed or untested check blocks acceptance of the event as verified audit evidence.

## 5. Privacy and retention boundary

Do not place access tokens, passwords, private keys, session cookies, personal contact details, or raw sensitive payloads in events. Use stable non-secret actor identifiers and access-controlled evidence references. Retention, access, legal hold, and deletion exceptions require a separately approved policy; this template does not invent a retention period.

## Acceptance boundary

This document defines a proposed record format only. It does not provide an event store, authentication, authorization, digest generation, immutable storage, retention enforcement, or audit-log verification. Those capabilities remain **NOT IMPLEMENTED / NOT TESTED** until separately delivered and evidenced.
