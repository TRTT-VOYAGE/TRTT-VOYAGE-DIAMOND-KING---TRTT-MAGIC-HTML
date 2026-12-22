# SIRI-1391 — Child A: Supplier Intake, Due Diligence & Tiering

- Parent: [SIRI-1391](../../siri-jaal/SIRI-1391.md).
- Upstream: [SIRI-1390](../../siri-jaal/SIRI-1390.md).

## Intake and assessment controls
1. Assign a stable supplier ID, accountable business owner, service owner, and intended purpose.
2. Describe the service boundary, delivery locations, data handled, systems connected, and access privileges.
3. Identify subcontractors, fourth parties, concentration dependencies, and material single points of failure.
4. Assess criticality, substitutability, service impact, jurisdiction, data sensitivity, and uncertainty.
5. Assign a risk tier with explicit rationale; do not infer assurance from brand reputation or sales material.
6. Collect dated, scoped evidence and record issuer, coverage period, limitations, and expiry.
7. Assess security, privacy, continuity, resilience, financial, legal, and operational dimensions proportionately.
8. Record missing evidence as NOT TESTED or BLOCKED; do not silently convert absence into PASS.
9. Require reassessment when service scope, ownership, geography, subcontractors, access, or risk changes.
10. Preserve prior assessments and decisions as append-only, versioned history.

## Synthetic cases
- SUPPLIER-OWNER-MISSING-001 => INTAKE_BLOCKED.
- SUPPLIER-SERVICE-SCOPE-UNKNOWN-001 => TIERING_BLOCKED.
- SUPPLIER-SUBPROCESSOR-UNDECLARED-001 => DUE_DILIGENCE_REOPENED.
- SUPPLIER-EVIDENCE-EXPIRED-001 => EVIDENCE_REFRESH_REQUIRED.
- SUPPLIER-CRITICALITY-UNJUSTIFIED-001 => TIER_REVIEW_REQUIRED.
- SUPPLIER-PRIVILEGED-ACCESS-UNASSESSED-001 => ONBOARDING_BLOCKED.

Synthetic fixtures only; no real supplier is evaluated.