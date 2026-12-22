# SIRI-1378 — Child B: Quality Defect, Correction & Revalidation

- Parent: [SIRI-1378](../../siri-jaal/SIRI-1378.md)
- Upstream: [SIRI-1377](../../siri-jaal/SIRI-1377.md)

## Defect lifecycle

1. Assign a defect ID and link the affected evidence ID/version.
2. Describe the observed defect, detection method, scope, and impact without speculation.
3. Preserve the affected original and all prior dispositions.
4. Assign an accountable owner and determine whether use must be paused or limited.
5. Record a correction request with authority, proposed action, source, and expected result.
6. Create a new derivative or replacement version; never silently alter the original.
7. Re-run the affected validation criteria and record results.
8. Obtain independent review where required; close only against explicit acceptance criteria.
9. Retain unresolved limitations, dissent, and residual risk in the final record.

## Synthetic cases

- DEFECT-NO-SOURCE-001 => BLOCKED; correction cannot invent provenance.
- DEFECT-ORIGINAL-OVERWRITE-001 => REJECTED; original must remain preserved.
- DEFECT-OWNER-MISSING-001 => OPEN; no accountable remediation.
- DEFECT-CORRECTION-NO-LINEAGE-001 => REVALIDATION_BLOCKED.
- DEFECT-RETEST-FAILED-001 => NOT_ACCEPTED; prior failure remains visible.
- DEFECT-REVIEW-NOT-INDEPENDENT-001 => REVIEW_REQUIRED.
- DEFECT-LIMITATION-UNRECORDED-001 => CLOSURE_BLOCKED.
- DEFECT-NEW-VERSION-001 => SUPERSEDED; previous version and decision retained.

Fixtures are synthetic and do not describe actual evidence or incidents.

## Boundary

No production remediation, evidence alteration, automated re-scoring, or live defect management is implemented.
