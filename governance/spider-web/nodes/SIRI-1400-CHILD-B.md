# SIRI-1400 — Child B: Security Monitoring, Exceptions & Assurance

- Parent: [SIRI-1400](../../siri-jaal/SIRI-1400.md).
- Upstream: [SIRI-1399](../../siri-jaal/SIRI-1399.md).

## Monitoring and assurance controls
- Define monitoring signals, thresholds, cadence, owners, and escalation paths.
- Validate evidence provenance, relevance, integrity, and freshness.
- Distinguish design review, implementation confirmation, and operating tests.
- Mark unavailable or stale evidence NOT TESTED; never infer PASS.
- Track control failures, repeated exceptions, and unresolved dependencies.
- Require exception authority, business rationale, compensating controls, expiry, and periodic review.
- Assign remediation owners and due dates; define objective validation before closure.
- Escalate critical failures and overdue remediation to accountable governance.
- Preserve findings, responses, and retest outcomes append-only.
- Report scope limitations and residual risks without overstating assurance.

## Synthetic cases
- SECURITY-EVIDENCE-STALE-001 => NOT-TESTED.
- SECURITY-EXCEPTION-NO-EXPIRY-001 => EXCEPTION-BLOCKED.
- SECURITY-REMEDIATION-NO-VALIDATION-001 => CLOSURE-REJECTED.
- SECURITY-CONTROL-FAILURE-UNESCALATED-001 => ESCALATION-REQUIRED.
- SECURITY-MONITORING-NO-OWNER-001 => ACCOUNTABILITY-GAP.

No live security assessment or remediation is executed.
