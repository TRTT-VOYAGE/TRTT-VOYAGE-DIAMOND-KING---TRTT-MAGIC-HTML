# SIRI-976 — Evidence Access Logging & Exception Review

- Series: Siri-Jaal append-only expansion
- Source node: [SIRI-956-CHILD-B](../spider-web/nodes/SIRI-956-CHILD-B.md)
- Child A: [Access Event Schema & Retention](../spider-web/nodes/SIRI-976-CHILD-A.md)
- Child B: [Exception Triage & Review Closure](../spider-web/nodes/SIRI-976-CHILD-B.md)

## Control objective
Make evidence access observable and exceptions reviewable without assuming that a log entry alone proves appropriate access.

## Required evidence
- Actor or service identity and authorization context.
- Evidence identifier, access purpose, action, and timestamp.
- Log source, integrity limitations, retention period, and gaps.
- Exception owner, triage decision, escalation, and closure rationale.

## Acceptance criteria
1. Access events can be correlated to an authorized purpose and a named owner.
2. Missing, anomalous, or uncorrelated events are flagged as exceptions.
3. Review closure records evidence examined and unresolved limitations.

## Governance boundary
This node defines documentation and evidence expectations only. No live operational action, access grant, approval, validation execution, or independent assurance is asserted. Record unknowns as NOT TESTED or BLOCKED; do not infer PASS from missing evidence.

## Append-only rule
Preserve prior records and decisions. Corrections, reassessments, and closures must be added as traceable entries rather than deleting historical evidence.
