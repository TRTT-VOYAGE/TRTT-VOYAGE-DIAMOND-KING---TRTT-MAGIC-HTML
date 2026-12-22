# SIRI-1386 — Child A: Report Integrity, Evidence & Qualification

- Parent: [SIRI-1386](../../siri-jaal/SIRI-1386.md)
- Upstream: [SIRI-1385](../../siri-jaal/SIRI-1385.md)

## Integrity and evidence controls
1. Assign a stable report ID and immutable-in-practice version identifier.
2. Record the reporting period, scope, population, exclusions, and methodology before drafting conclusions.
3. Link material statements to source records, evidence snapshots, and metric-definition versions.
4. Record source owner, collection time, freshness, completeness, and known reliability limitations.
5. Label facts, estimates, forecasts, assumptions, management representations, and judgments distinctly.
6. Reconcile totals and disclose unresolved differences, missing records, and sampling limitations.
7. Preserve adverse results, dissent, exceptions, and uncertainty in the released version.
8. Require reviewer independence and document conflicts or compensating review.
9. Prevent approval when material evidence is unlinked, stale without qualification, or contradicted.
10. Preserve every released version and issue corrections as additive versions with explicit supersession links.

## Synthetic cases
- REPORT-EVIDENCE-UNLINKED-001 => RELEASE_BLOCKED.
- REPORT-POPULATION-OMITTED-001 => QUALIFICATION_REQUIRED.
- REPORT-ADVERSE-FINDING-SUPPRESSED-001 => INTEGRITY_FAILURE.
- REPORT-SELF-APPROVAL-001 => INDEPENDENCE_EXCEPTION.
- REPORT-SOURCE-STALE-001 => FRESHNESS_QUALIFICATION.
- REPORT-RECONCILIATION-FAILED-001 => RELEASE_BLOCKED.
- REPORT-PLANNED-CONTROL-AS-OPERATING-001 => MISREPRESENTATION_RISK.
- REPORT-UNVERSIONED-METRIC-001 => COMPARABILITY_REVIEW_REQUIRED.

No production report or evidence source is accessed.
