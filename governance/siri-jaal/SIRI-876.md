# SIRI-876 — Exception Risk Reassessment & Control Degradation Signals

- Upstream source: [SIRI-800-CHILD-A](../spider-web/nodes/SIRI-800-CHILD-A.md)
- Child A: [SIRI-876-CHILD-A](../spider-web/nodes/SIRI-876-CHILD-A.md)
- Child B: [SIRI-876-CHILD-B](../spider-web/nodes/SIRI-876-CHILD-B.md)

## Objective
Reassess exception risk when conditions change and detect degradation in compensating controls before residual risk becomes unacceptable.

## Required record
- Exception and accepted-risk identifiers.
- Trigger event and changed assumptions.
- Updated impact/likelihood assessment.
- Control performance indicators and thresholds.
- Escalation owner and decision deadline.
- Renewal, restriction, remediation, or withdrawal outcome.

## Acceptance criteria
1. Reassessment triggers are explicit and monitored.
2. Changed assumptions are not silently carried forward.
3. Control degradation has thresholds and owners.
4. Escalation and disposition are traceable.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no live exception or compensating control was assessed.

## Verification
Tests/CI: NOT RUN. Live risk/control monitoring: NOT TESTED.
