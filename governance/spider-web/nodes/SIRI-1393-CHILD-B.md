# SIRI-1393 — Child B: Recovery Validation & Exercise Assurance

- Parent: [SIRI-1393](../../siri-jaal/SIRI-1393.md).
- Upstream: [SIRI-1392](../../siri-jaal/SIRI-1392.md).

## Exercise and recovery controls
- Define exercise objectives, scope, scenario, participants by role, assumptions, exclusions, and safety boundaries.
- Obtain required authorization before any exercise; distinguish tabletop discussion from technical execution.
- Record expected outcomes and measurable acceptance criteria before the exercise.
- Preserve observations, timestamps, evidence references, deviations, and participant feedback.
- Report actual results separately from expected results; mark untested capabilities NOT TESTED.
- Track findings with severity rationale, accountable owner, due date, and verification method.
- For recovery, validate service functionality, data integrity, access, capacity, dependencies, and business acceptance.
- Do not infer successful recovery from a completed backup job or infrastructure signal alone.
- Re-exercise material remediation and preserve prior exercise records as append-only history.
- Link real incidents to SIRI-1392 and controlled plan changes to SIRI-1390.

## Synthetic cases
- BCP-EXERCISE-SCOPE-UNRECORDED-001 => RESULT-UNVERIFIABLE.
- BCP-RESTORE-DATA-INTEGRITY-UNTESTED-001 => RECOVERY-NOT-VALIDATED.
- BCP-ACTION-OWNER-MISSING-001 => REMEDIATION-OPEN.
- BCP-EXPECTED-RESULT-CLAIMED-AS-ACTUAL-001 => EVIDENCE-QUALIFICATION-REQUIRED.
- BCP-REMEDIATION-NOT-RETESTED-001 => EFFECTIVENESS-NOT-VERIFIED.

No production backup, restore, failover, or recovery test is performed.