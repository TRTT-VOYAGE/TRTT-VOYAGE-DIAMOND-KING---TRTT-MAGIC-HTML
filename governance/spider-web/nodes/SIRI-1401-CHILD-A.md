# SIRI-1401 — Child A: Change Intake, Impact & Authorization

- Parent: [SIRI-1401](../../siri-jaal/SIRI-1401.md).
- Upstream: [SIRI-1400](../../siri-jaal/SIRI-1400.md).

## Intake and authorization controls
1. Capture requester, rationale, expected outcome, and affected services/assets.
2. Classify change type and urgency with recorded justification.
3. Assess security, privacy, availability, operational, supplier, and data impacts.
4. Identify dependencies, stakeholders, and required specialist reviews.
5. Define implementation, test, rollback, and abort plans.
6. Obtain approval from the authorized role before execution.
7. For emergency changes, document urgency and require timely retrospective review.
8. Record conflicts of interest and separation-of-duty exceptions.
9. Communicate approved scope, timing, risks, and ownership.
10. Preserve requests, decisions, and revisions append-only.

## Synthetic cases
- CHANGE-APPROVAL-MISSING-001 => IMPLEMENTATION-BLOCKED.
- CHANGE-IMPACT-UNASSESSED-001 => REVIEW-BLOCKED.
- CHANGE-ROLLBACK-UNDEFINED-001 => RELEASE-BLOCKED.
- EMERGENCY-CHANGE-NO-RETRO-REVIEW-001 => GOVERNANCE-BREACH.

No real change is authorized.
