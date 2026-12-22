# SIRI-1391 — Child B: Contract Obligations, Monitoring & Exit

- Parent: [SIRI-1391](../../siri-jaal/SIRI-1391.md).
- Upstream: [SIRI-1390](../../siri-jaal/SIRI-1390.md).

## Contract and lifecycle controls
- Translate material risks into explicit contractual obligations, measurable service expectations, and named internal owners.
- Track obligation source, contract version, effective period, evidence, review cadence, and escalation route.
- Define incident notification, cooperation, audit/evidence access, data handling, confidentiality, continuity, and subcontractor-change terms where applicable.
- Monitor service outcomes, incidents, material changes, assurance evidence, remediation, and concentration exposure.
- Treat third-party assurance reports as scoped evidence; record exceptions, carve-outs, coverage gaps, and stale periods.
- Escalate missed obligations and unresolved high-risk findings to an accountable decision-maker.
- Trigger SIRI-1390 reassessment for material scope, access, data, location, subcontractor, or control changes.
- Before renewal, reassess residual risk, service performance, evidence freshness, and exit feasibility.
- Exit plans cover transition, data return/deletion evidence, access revocation, continuity, records, and outstanding obligations.
- Close exit only when required evidence is recorded; unresolved items remain explicit exceptions.

## Synthetic cases
- SUPPLIER-CRITICAL-NO-EXIT-PLAN-001 => ONBOARDING_BLOCKED.
- SUPPLIER-CERTIFICATE-OVERCLAIM-001 => ASSURANCE_REVIEW_REQUIRED.
- SUPPLIER-CONTRACT-OBLIGATION-UNOWNED-001 => CONTROL_GAP.
- SUPPLIER-MATERIAL-CHANGE-UNREVIEWED-001 => REASSESSMENT_REQUIRED.
- SUPPLIER-EXIT-DATA-EVIDENCE-MISSING-001 => EXIT_NOT_CLOSED.
- SUPPLIER-INCIDENT-NOT-ESCALATED-001 => GOVERNANCE_EXCEPTION.
- SUPPLIER-RENEWAL-EVIDENCE-STALE-001 => RENEWAL_REVIEW_BLOCKED.

No contract is executed and no supplier relationship is created or terminated.