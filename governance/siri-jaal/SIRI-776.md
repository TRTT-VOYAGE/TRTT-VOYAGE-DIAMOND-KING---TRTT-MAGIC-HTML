# SIRI-776 — Discrepancy Severity Assessment & Quarantine Monitoring

- Upstream source: [SIRI-748-CHILD-A](../spider-web/nodes/SIRI-748-CHILD-A.md)
- Child A: [SIRI-776-CHILD-A](../spider-web/nodes/SIRI-776-CHILD-A.md)
- Child B: [SIRI-776-CHILD-B](../spider-web/nodes/SIRI-776-CHILD-B.md)

## Objective
Make discrepancy severity decisions consistent and ensure quarantined items remain monitored until an authorized disposition.

## Required record
- Discrepancy identifier and affected evidence.
- Classification criteria and impact rationale.
- Severity, priority, and accountable owner.
- Quarantine boundary and monitoring cadence.
- Escalation trigger, decision, and timestamp.
- Closure or continued-hold evidence.

## Acceptance criteria
1. Severity reflects documented impact and scope.
2. Quarantine ownership and monitoring are explicit.
3. Escalations are triggered by defined conditions.
4. No item leaves quarantine without an authorized disposition.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no live discrepancy was classified or quarantined.

## Verification
Tests/CI: NOT RUN. Live quarantine monitoring: NOT TESTED.
