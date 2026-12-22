# SIRI-808 — Disclosure Expiry & Post-Delivery Accountability

- Upstream source: [SIRI-764-CHILD-B](../spider-web/nodes/SIRI-764-CHILD-B.md)
- Child A: [SIRI-808-CHILD-A](../spider-web/nodes/SIRI-808-CHILD-A.md)
- Child B: [SIRI-808-CHILD-B](../spider-web/nodes/SIRI-808-CHILD-B.md)

## Objective
Control disclosure retention and expiry while preserving accountable handling of post-delivery correction, access, or deletion requests.

## Required record
- Disclosure and package identifiers.
- Retention basis, period, and expiry trigger.
- Recipient and delivery reference.
- Post-delivery request type and authority.
- Action taken, limitations, and completion evidence.
- Residual copies, downstream recipients, and exceptions.

## Acceptance criteria
1. Retention period and expiry basis are explicit.
2. Expiry is reviewed and action is evidenced.
3. Post-delivery requests are authenticated and assessed.
4. Downstream copies and practical limitations are documented.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no data was retained, expired, recalled, or deleted.

## Verification
Tests/CI: NOT RUN. Live retention and post-delivery controls: NOT TESTED.
