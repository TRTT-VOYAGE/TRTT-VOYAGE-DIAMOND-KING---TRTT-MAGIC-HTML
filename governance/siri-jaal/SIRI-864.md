# SIRI-864 — Revocation Failure Handling & Escalation Assurance

- Upstream source: [SIRI-792-CHILD-B](../spider-web/nodes/SIRI-792-CHILD-B.md)
- Child A: [SIRI-864-CHILD-A](../spider-web/nodes/SIRI-864-CHILD-A.md)
- Child B: [SIRI-864-CHILD-B](../spider-web/nodes/SIRI-864-CHILD-B.md)

## Objective
Make partial or failed revocation outcomes visible, recover safely, and escalate unresolved authority exposure until closure is evidenced.

## Required record
- Revocation target and intended state.
- Attempted action, observed result, and failure reason.
- Affected downstream grants and residual authority.
- Recovery plan, owner, and due date.
- Escalation trigger and notified authority.
- Independent closure evidence and accepted residual risk.

## Acceptance criteria
1. Partial failure is not recorded as full revocation.
2. Residual authority is assessed and contained through approved steps.
3. Recovery actions have owners and evidence.
4. Escalation is triggered by defined risk or timing thresholds.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no live revocation failure or recovery was processed.

## Verification
Tests/CI: NOT RUN. Live revocation failure/recovery controls: NOT TESTED.
