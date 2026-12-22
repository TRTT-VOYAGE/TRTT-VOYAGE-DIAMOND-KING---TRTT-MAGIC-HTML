# SIRI-1400 — Child A: Security Control Design & Ownership

- Parent: [SIRI-1400](../../siri-jaal/SIRI-1400.md).
- Upstream: [SIRI-1399](../../siri-jaal/SIRI-1399.md).

## Design and ownership controls
1. Define control objective, threat/risk rationale, scope, and exclusions.
2. Assign an accountable owner, implementer, and reviewer.
3. Document expected operation, frequency, dependencies, and failure conditions.
4. Identify evidence sources and access constraints before testing.
5. Map controls to relevant obligations and data classifications.
6. Apply least privilege and separation of duties to control administration.
7. Define change approval and rollback evidence for control changes.
8. Review design after material technology, supplier, or threat changes.
9. Record compensating controls and their limitations for approved exceptions.
10. Preserve approved control definitions and version history append-only.

## Synthetic cases
- SECURITY-CONTROL-OWNER-MISSING-001 => ACCOUNTABILITY-GAP.
- SECURITY-SCOPE-UNDEFINED-001 => TEST-BLOCKED.
- SECURITY-IMPLEMENTER-REVIEWER-CONFLICT-001 => INDEPENDENCE-REVIEW.
- SECURITY-CHANGE-NO-APPROVAL-001 => CHANGE-BLOCKED.

No production security configuration is changed.
