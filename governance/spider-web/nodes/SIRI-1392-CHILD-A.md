# SIRI-1392 — Child A: Detection, Triage & Escalation

- Parent: [SIRI-1392](../../siri-jaal/SIRI-1392.md).
- Upstream: [SIRI-1391](../../siri-jaal/SIRI-1391.md).

## Detection and triage controls
1. Record a unique incident ID, reporter, detection source, timestamp, and affected service.
2. Distinguish observed facts, reported claims, hypotheses, and unknowns.
3. Assess impact, urgency, scope, duration, safety, privacy, data integrity, and service criticality.
4. Assign severity using documented criteria and record rationale and confidence.
5. Appoint an accountable incident commander and define decision authority.
6. Identify internal, supplier, customer, regulatory, and emergency escalation obligations without inventing deadlines.
7. Preserve evidence with source, timestamp, custody, access history, and integrity metadata.
8. Restrict sensitive incident details to authorized roles and approved channels.
9. Reassess severity and scope when new evidence or supplier dependencies emerge.
10. Record containment decisions, authorization, expected outcome, and residual risk.

## Synthetic cases
- INCIDENT-NO-OWNER-001 => COMMAND_ASSIGNMENT_REQUIRED.
- INCIDENT-SEVERITY-UNJUSTIFIED-001 => TRIAGE_REVIEW_REQUIRED.
- INCIDENT-EVIDENCE-CUSTODY-GAP-001 => INVESTIGATION_QUALIFIED.
- INCIDENT-SUPPLIER-DEPENDENCY-OMITTED-001 => SCOPE_REASSESSMENT.
- INCIDENT-FACT-HYPOTHESIS-CONFLATED-001 => RECORD_CORRECTION_REQUIRED.

No real incident is triaged.