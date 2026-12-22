# SIRI-1377 — Child A: Stakeholder Communications & Notification Evidence

- Parent: [SIRI-1377](../../siri-jaal/SIRI-1377.md)
- Upstream: [SIRI-1376](../../siri-jaal/SIRI-1376.md)

## Communication record

Capture incident/message IDs, version, audience category, purpose, factual basis, known unknowns, approved redactions, content owner, authorizer, channel, dispatch timestamp, delivery state, acknowledgement state, and correction/supersession references.

## Decision safeguards

- No dispatch without recorded authority and approval.
- Minimize disclosure to the intended audience.
- Distinguish draft, approved, dispatched, delivered, acknowledged, and unknown.
- Delivery failure or missing acknowledgement triggers an owned follow-up, not a false success.
- Corrections create a new version and preserve prior message history.
- External or legally significant notifications require designated qualified review.

## Synthetic cases

- COMM-NO-AUTHORITY-001 => BLOCKED; draft retained, not dispatched.
- COMM-FACTS-UNCONFIRMED-001 => FACT_CHECK_PENDING.
- COMM-OVERDISCLOSURE-001 => approval blocked pending minimization.
- COMM-DISPATCH-NO-DELIVERY-001 => DELIVERY_UNKNOWN; follow-up assigned.
- COMM-ACK-NOT-RECEIVED-001 => acknowledgement remains UNKNOWN.
- COMM-CORRECTION-001 => new version supersedes but does not erase prior version.
- COMM-EXTERNAL-OBLIGATION-001 => REFER_TO_DESIGNATED_AUTHORITY; no deadline inferred.

Fixtures are synthetic and do not describe actual incidents.

## Boundary

No mail, messaging, ticketing, regulatory, or external notification integration is implemented.
