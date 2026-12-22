# SIRI-1392 — Child B: Recovery, Communications & Learning

- Parent: [SIRI-1392](../../siri-jaal/SIRI-1392.md).
- Upstream: [SIRI-1391](../../siri-jaal/SIRI-1391.md).

## Recovery and closure controls
- Define recovery objectives and acceptance criteria before declaring service restored.
- Validate service availability, data integrity, access controls, and dependent services.
- Keep containment, eradication, recovery, and validation decisions separately traceable.
- Coordinate communications through authorized owners; distinguish confirmed information from uncertainty.
- Record audience, approval, content version, delivery channel, and timestamp for material notices.
- Track supplier involvement and obligations through SIRI-1391 without assuming supplier claims are verified.
- Close only when evidence supports recovery, residual risk is accepted, and outstanding actions have owners.
- Conduct a proportionate post-incident review focused on causes, contributing factors, detection, response, and resilience.
- Assign corrective actions with accountable owners, due dates, verification criteria, and escalation.
- Preserve prior records and corrections as append-only history.

## Synthetic cases
- INCIDENT-COMMS-UNAUTHORIZED-001 => COMMUNICATION_BLOCKED.
- INCIDENT-RECOVERY-UNVALIDATED-001 => CLOSURE_BLOCKED.
- INCIDENT-LESSON-NO-OWNER-001 => ACTION_TRACKING_REQUIRED.
- INCIDENT-DATA-INTEGRITY-UNCONFIRMED-001 => RECOVERY_HOLD.
- INCIDENT-RESIDUAL-RISK-UNACCEPTED-001 => CLOSURE_BLOCKED.

No production recovery or external communication is performed.