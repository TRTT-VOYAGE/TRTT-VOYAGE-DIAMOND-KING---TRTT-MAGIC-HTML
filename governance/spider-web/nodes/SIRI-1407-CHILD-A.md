# Spider Web — SIRI-1407 Child A: Incident Classification, Ownership & Evidence

- Parent: [SIRI-1407](../../siri-jaal/SIRI-1407.md).
- Upstream: [SIRI-1406](../../siri-jaal/SIRI-1406.md).

## Intake and evidence controls
1. Capture source, reported time, affected service and initial observed impact.
2. Assign an accountable incident owner and triage responsibility.
3. Classify severity using documented, reviewable criteria.
4. Separate directly observed facts, estimates, hypotheses and unknowns.
5. Record evidence source, timestamps, integrity limitations and access history.
6. Identify dependencies and potential continuity implications.
7. Document communication roles and escalation requirements.
8. Protect sensitive information through least-privilege handling.
9. Update the record with corrections while preserving prior entries.
10. Preserve decisions, evidence references and status changes append-only.

## Synthetic cases
- INCIDENT-OWNER-MISSING-001 => TRIAGE-BLOCKED.
- INCIDENT-FACT-ASSUMPTION-MIXED-001 => ANALYSIS-QUALIFIED.
- INCIDENT-EVIDENCE-PROVENANCE-MISSING-001 => EVIDENCE-UNVERIFIED.
- INCIDENT-SEVERITY-UNJUSTIFIED-001 => CLASSIFICATION-REVIEW.

No live incident is handled.
