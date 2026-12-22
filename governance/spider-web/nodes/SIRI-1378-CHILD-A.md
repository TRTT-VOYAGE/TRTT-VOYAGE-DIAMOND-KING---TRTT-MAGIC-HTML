# SIRI-1378 — Child A: Evidence Intake & Quality Validation

- Parent: [SIRI-1378](../../siri-jaal/SIRI-1378.md)
- Upstream: [SIRI-1377](../../siri-jaal/SIRI-1377.md)

## Intake record

Capture evidence ID/version, submitting source, received-by identity, receipt time and time zone when known, authorized scope, declared manifest, original reference, transfer context, and any custody or handling events available to the process.

## Validation sequence

1. Confirm the intake is within an authorized scope; otherwise mark BLOCKED.
2. Preserve the source object and record a stable reference; do not normalize in place.
3. Record available integrity signals and their limits.
4. Compare received items with the declared manifest; list missing, extra, and duplicate items.
5. Check readability, format, truncation, extraction coverage, and unsupported content.
6. Compare identifiers and metadata; record conflicts without silently resolving them.
7. State the intended purpose and criteria before assigning a disposition.
8. Obtain independent review where the impact or policy requires it.

## Synthetic cases

- INTAKE-UNAUTHORIZED-SCOPE-001 => BLOCKED; no acceptance disposition.
- INTAKE-MANIFEST-MISSING-001 => INCOMPLETE; scope cannot be confirmed.
- INTAKE-CHECKSUM-MATCH-001 => integrity comparison supported; authenticity remains NOT_ESTABLISHED.
- INTAKE-CHECKSUM-MISMATCH-001 => QUARANTINED; discrepancy preserved for investigation.
- INTAKE-PARTIAL-EXTRACTION-001 => ACCEPTED_WITH_LIMITATIONS only if stated criteria permit.
- INTAKE-METADATA-CONFLICT-001 => REVIEW_REQUIRED; competing values retained.
- INTAKE-PURPOSE-UNDEFINED-001 => BLOCKED; no fitness conclusion.

Fixtures are synthetic and do not describe actual evidence or incidents.

## Boundary

No production intake, storage, hashing, chain-of-custody service, or automated evidence certification is implemented.
