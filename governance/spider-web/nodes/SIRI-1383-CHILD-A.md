# SIRI-1383 — Child A: Change Request & Impact Assessment

- Parent: [SIRI-1383](../../siri-jaal/SIRI-1383.md)
- Upstream: [SIRI-1382](../../siri-jaal/SIRI-1382.md)

## Request controls
1. Assign a unique change ID and capture the requester, accountable owner, request time, rationale, and intended outcome.
2. Identify every affected policy, control, finding, risk, action, monitor, evidence item, report, and dependent repository.
3. Capture the current approved version and a reference to its preserved content.
4. Describe the proposed state, effective date, implementation owner, and verification criteria.
5. Assess impact on evidence provenance, prior conclusions, open exceptions, thresholds, downstream consumers, and obligations.
6. Record assumptions, unknowns, conflicts, and unresolved dependencies explicitly.
7. Require authorization from the role designated for the affected object; requesters cannot self-authorize where separation is required.
8. Reject incomplete or unauthorized requests without mutating the approved state.
9. Record emergency rationale and temporary scope; schedule retrospective review with an accountable reviewer.
10. Preserve dissent, rejection rationale, and alternate proposals.

## Synthetic cases
- CHANGE-MISSING-OWNER-001 => REJECTED.
- CHANGE-IMPACT-INCOMPLETE-001 => BLOCKED.
- CHANGE-UNAUTHORIZED-001 => REJECTED.
- CHANGE-DEPENDENCY-UNRESOLVED-001 => BLOCKED.
- CHANGE-RETROACTIVE-HIDE-001 => INTEGRITY_FAILURE.
- CHANGE-EMERGENCY-NO-REVIEW-001 => REVIEW_OVERDUE.

No live authorization or change execution occurs.
