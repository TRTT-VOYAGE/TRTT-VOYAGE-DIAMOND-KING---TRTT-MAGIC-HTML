# SIRI-1372 — Child A: Periodic Recertification & Ownership Attestation

- Parent: [SIRI-1372](../../siri-jaal/SIRI-1372.md)
- Upstream: [SIRI-1371](../../siri-jaal/SIRI-1371.md)

## Review protocol

For each active consumer, open a review bound to the exact consumer ID and policy version. Obtain an accountable-owner attestation and an independent reviewer decision. Confirm continued purpose, minimum required fields, destination, schema compatibility, retention, expiry, incident contact, and operational necessity.

A missing owner response, expired approval, or incomplete evidence must not be interpreted as renewal. A changed purpose, expanded field set, destination change, owner transfer, or material schema change requires a new policy version and approval under SIRI-1371.

## Trigger conditions

- Scheduled review date reached.
- Ownership or incident contact cannot be confirmed.
- Purpose or data classification changes.
- Scope, schema, destination, or retention changes.
- Repeated rejection, unresolved UNKNOWN disposition, or suspected misuse.
- Relevant control evidence becomes stale or unavailable.

## Synthetic cases

- RECERT-OWNER-CONFIRMED-001 => eligible for human review; not auto-approved.
- RECERT-OWNER-MISSING-001 => INCOMPLETE; no silent renewal.
- RECERT-PURPOSE-CHANGED-001 => SCOPE_REDUCED or review pending new policy.
- RECERT-OVERDUE-001 => EXPIRED or SUSPEND_PENDING_REVIEW per approved policy.
- RECERT-UNKNOWN-DISPATCH-001 => exception raised; human assessment required.
- RECERT-SCOPE-UNCHANGED-001 => RETAINED recommendation only after evidence review.

These are design fixtures, not live recertification results.

## Boundary

No scheduler, attestation workflow, identity provider, or automated state transition is implemented.
