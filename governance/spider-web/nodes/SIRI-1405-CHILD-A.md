# Spider Web — SIRI-1405 Child A: Supplier Inventory, Criticality & Due Diligence

- Parent: [SIRI-1405](../../siri-jaal/SIRI-1405.md).
- Upstream: [SIRI-1404](../../siri-jaal/SIRI-1404.md).

## Inventory and assessment controls
1. Record provider identity, service scope, accountable business owner and dependencies.
2. Identify data, systems, locations, sub-processors and operational touchpoints.
3. Classify criticality and substitutability using documented impact criteria.
4. Define due-diligence scope based on provider risk and service criticality.
5. Record evidence source, date, limitations and verification status.
6. Distinguish provider self-attestation from independent assurance.
7. Review contractual obligations, audit rights, notification and subcontracting terms.
8. Assess concentration, continuity, privacy, security and geographic exposure.
9. Obtain authorized approval before onboarding or material scope expansion.
10. Preserve assessment history and decisions append-only.

## Synthetic cases
- SUPPLIER-OWNER-MISSING-001 => APPROVAL-BLOCKED.
- SUPPLIER-SUBPROCESSOR-UNKNOWN-001 => DEPENDENCY-REVIEW.
- SUPPLIER-CLAIM-UNVERIFIED-001 => EVIDENCE-QUALIFIED.
- SUPPLIER-CRITICALITY-UNASSESSED-001 => ASSESSMENT-BLOCKED.

No supplier is assessed or approved in a live environment.
