# SIRI-976 — Child A: Access Event Schema & Retention

- Parent: [SIRI-976](../../siri-jaal/SIRI-976.md)
- Upstream lineage: [SIRI-956-CHILD-B](./SIRI-956-CHILD-B.md)

## Control objective
Establish the minimum record structure and ownership needed for access event schema & retention.

## Minimum evidence
- Actor or service identity and authorization context.
- Evidence identifier, access purpose, action, and timestamp.
- Log source, integrity limitations, retention period, and gaps.
- Record source, scope, and evidence location.

## Acceptance criteria
1. Access events can be correlated to an authorized purpose and a named owner.
2. Missing, anomalous, or uncorrelated events are flagged as exceptions.

## Boundary
A documented record is not proof that the underlying control operated. Operational status remains NOT TESTED until supported by independent, dated evidence.
