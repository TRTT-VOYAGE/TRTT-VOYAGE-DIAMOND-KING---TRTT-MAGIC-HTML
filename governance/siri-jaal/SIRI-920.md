# SIRI-920 — Retention Exception Escalation & Final Disposition Approval

- Upstream source: [SIRI-808-CHILD-B](../spider-web/nodes/SIRI-808-CHILD-B.md)
- Child A: [SIRI-920-CHILD-A](../spider-web/nodes/SIRI-920-CHILD-A.md)
- Child B: [SIRI-920-CHILD-B](../spider-web/nodes/SIRI-920-CHILD-B.md)

## Objective
Escalate retention exceptions to an authorized decision-maker and preserve evidence that final disposition was approved and completed.

## Required record
- Retention item and original expiry reference.
- Exception reason, scope, and risk.
- Escalation owner and authority level.
- Decision, conditions, and time limit.
- Final disposition instruction and execution evidence.
- Residual copies, limitations, and closure confirmation.

## Acceptance criteria
1. Exceptions have defined escalation thresholds.
2. Authority matches the risk and requested duration.
3. Approval and execution are distinct events.
4. Final disposition is evidenced and residual effects recorded.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no real retention exception or final disposition was approved.

## Verification
Tests/CI: NOT RUN. Live retention escalation/disposition controls: NOT TESTED.
