# SIRI-1390 — Child B: Approval, Release & Post-Change Verification

- Parent: [SIRI-1390](../../siri-jaal/SIRI-1390.md).
- Upstream: [SIRI-1389](../../siri-jaal/SIRI-1389.md).

## Approval and release controls
- Record the exact version and scope reviewed, approver role, decision, timestamp, conditions, and expiry.
- Require approval before implementation except for a documented emergency path.
- Prevent requester-only approval for high-risk changes; require independent domain review.
- Reopen approval when material scope, risk, artifact, or dependency changes.
- Block release when required tests, evidence, rollback readiness, or approvals are missing.
- Stage release and monitor declared signals when risk warrants it.
- Compare observed outcomes to acceptance criteria; record deviations and incidents.
- Require post-change verification by a role independent of implementation for high-risk changes.
- Close only with evidence, residual-risk disposition, and accountable authorization.
- For emergency changes, require retrospective independent review and track overdue review as an exception.

## Synthetic cases
- CHANGE-HIGH-RISK-SELF-APPROVED-001 => APPROVAL_REJECTED.
- CHANGE-SCOPE-DRIFT-AFTER-APPROVAL-001 => REAPPROVAL_REQUIRED.
- CHANGE-TEST-EVIDENCE-MISSING-001 => RELEASE_BLOCKED.
- CHANGE-EMERGENCY-NO-RETRO-REVIEW-001 => GOVERNANCE_EXCEPTION.
- CHANGE-POST-RELEASE-VERIFY-MISSING-001 => CLOSURE_BLOCKED.
- CHANGE-UNDECLARED-ROLLBACK-TRIGGER-001 => RELEASE_REVIEW_REQUIRED.

No production deployment, release, or rollback is performed.
