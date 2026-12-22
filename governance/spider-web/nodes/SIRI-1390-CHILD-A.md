# SIRI-1390 — Child A: Change Intake, Classification & Impact

- Parent: [SIRI-1390](../../siri-jaal/SIRI-1390.md).
- Upstream: [SIRI-1389](../../siri-jaal/SIRI-1389.md).

## Intake and impact controls
1. Assign a unique change ID, requester, accountable owner, purpose, scope, and affected asset list.
2. Identify dependencies, interfaces, data lineage, downstream consumers, and operational windows.
3. Classify impact across availability, security, privacy, data quality, financial exposure, safety, and customer impact.
4. Rate likelihood, severity, exposure, reversibility, and uncertainty; document risk-tier rationale.
5. Define acceptance criteria, test coverage, evidence requirements, and monitoring signals before approval.
6. Identify rollback/recovery steps, decision authority, triggers, and feasibility.
7. Require reassessment when scope, implementation artifact, dependency, or risk changes materially.
8. Keep emergency classification separate and record why normal sequencing was not feasible.
9. Block intake progression when ownership, scope, impact, or risk rationale is missing.
10. Preserve prior assessments and decisions as versioned history.

## Synthetic cases
- CHANGE-NO-OWNER-001 => INTAKE_BLOCKED.
- CHANGE-IMPACT-NOT-ASSESSED-001 => REVIEW_BLOCKED.
- CHANGE-ROLLBACK-UNDEFINED-001 => RISK_REVIEW_REQUIRED.
- CHANGE-DEPENDENCY-OMITTED-001 => IMPACT_REASSESSMENT_REQUIRED.
- CHANGE-RISK-TIER-UNJUSTIFIED-001 => CLASSIFICATION_REVIEW_REQUIRED.

Synthetic test cases only; no real change request is created or assessed.
