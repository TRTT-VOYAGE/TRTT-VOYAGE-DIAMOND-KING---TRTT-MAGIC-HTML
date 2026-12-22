# SIRI-1401 — Child B: Configuration Baselines, Release & Verification

- Parent: [SIRI-1401](../../siri-jaal/SIRI-1401.md).
- Upstream: [SIRI-1400](../../siri-jaal/SIRI-1400.md).

## Configuration and release controls
- Maintain authoritative configuration-item inventory and approved baselines.
- Restrict baseline changes to authorized workflows and accountable owners.
- Detect and assess drift; do not silently overwrite observed differences.
- Link releases to approved change records, source revisions, and test evidence.
- Define acceptance, rollback, and abort criteria before release.
- Verify actual outcome against expected result and approved scope.
- Record incidents, failed deployments, rollbacks, and residual effects.
- Require independent verification proportionate to change risk.
- Close only with evidence, owner confirmation, and required monitoring.
- Preserve baseline versions and release evidence append-only.

## Synthetic cases
- CHANGE-TEST-EVIDENCE-MISSING-001 => VERIFICATION-FAILED.
- CONFIG-BASELINE-DRIFT-UNREVIEWED-001 => DRIFT-ESCALATION.
- CONFIG-OWNER-MISSING-001 => ACCOUNTABILITY-GAP.
- RELEASE-SCOPE-DEVIATION-001 => RELEASE-PAUSED.
- RELEASE-OUTCOME-UNVERIFIED-001 => CLOSURE-BLOCKED.

No production release or configuration update is executed.
