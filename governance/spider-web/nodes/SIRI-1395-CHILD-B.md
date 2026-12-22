# SIRI-1395 — Child B: Risk Treatment, Acceptance & Monitoring

- Parent: [SIRI-1395](../../siri-jaal/SIRI-1395.md).
- Upstream: [SIRI-1394](../../siri-jaal/SIRI-1394.md).

## Treatment and monitoring controls
- Compare avoidance, reduction, sharing/transfer, and informed acceptance; document trade-offs and limitations.
- Assign a treatment owner, resources, milestones, due dates, and measurable verification criteria.
- Separate treatment implementation from independent effectiveness verification where practical.
- Accept residual exposure only with authorized decision-maker, rationale, scope, expiry, and review triggers.
- Reapprove expired or materially changed acceptances; never infer renewal from silence.
- Define indicators with owner, source, threshold, cadence, and escalation route.
- Monitor control failures, incidents, supplier changes, and emerging dependencies.
- Keep unresolved actions open with explicit status; do not mark complete without evidence.
- Escalate out-of-tolerance risks and record the decision and timestamp.
- Preserve all decisions and reassessments as append-only history.

## Synthetic cases
- RISK-RESIDUAL-ACCEPTANCE-EXPIRED-001 => REAPPROVAL-REQUIRED.
- RISK-TREATMENT-NO-VERIFIER-001 => CLOSURE-BLOCKED.
- RISK-INDICATOR-NO-THRESHOLD-001 => MONITORING-INCOMPLETE.
- RISK-TREATMENT-OWNER-UNASSIGNED-001 => ACTION-BLOCKED.
- RISK-ACCEPTANCE-AUTHORITY-INVALID-001 => ACCEPTANCE-REJECTED.

No real risk acceptance or treatment is authorized.