# SIRI-1396 — Child A: Policy Lifecycle & Approval

- Parent: [SIRI-1396](../../siri-jaal/SIRI-1396.md).
- Upstream: [SIRI-1395](../../siri-jaal/SIRI-1395.md).

## Lifecycle controls
1. Define document purpose, scope, audience, type, and accountable owner before drafting.
2. Assign a unique identifier and an explicit lifecycle status.
3. Record source requirements, dependencies, and affected processes.
4. Obtain independent subject-matter and risk review proportionate to impact.
5. Verify the approver's delegated authority and capture decision evidence.
6. Publish only an approved version with an effective date and communication plan.
7. Track acknowledgements where required without treating delivery as proof of comprehension.
8. Trigger review after legal, regulatory, operational, security, or ownership changes.
9. Record exceptions with owner, rationale, approval, compensating controls, and expiry.
10. Retain prior approved versions and change rationale as append-only history.

## Synthetic cases
- DOC-OWNER-MISSING-001 => CONTROL-BLOCKED.
- DOC-APPROVAL-AUTHORITY-INVALID-001 => APPROVAL-REJECTED.
- DOC-APPROVAL-REVIEWER-CONFLICT-001 => INDEPENDENCE-REVIEW.
- DOC-EFFECTIVE-DATE-MISSING-001 => PUBLICATION-BLOCKED.

No real policy approval or publication is performed.
