# Spider Web — SIRI-1405 Child B: Ongoing Monitoring, Exceptions & Exit Readiness

- Parent: [SIRI-1405](../../siri-jaal/SIRI-1405.md).
- Upstream: [SIRI-1404](../../siri-jaal/SIRI-1404.md).

## Monitoring and exit controls
- Set review cadence and evidence-expiry thresholds according to criticality.
- Monitor material service, ownership, sub-processor and risk changes.
- Link supplier incidents and service degradation to governed incident records.
- Review performance evidence with defined measures and documented limitations.
- Assign each exception an owner, rationale, compensating controls and expiry.
- Escalate expired, unowned or ineffective exceptions.
- Reassess after significant incidents, acquisitions, location changes or scope changes.
- Maintain transition assumptions, alternative providers and exit dependencies.
- Define data return, portability, retention and secure termination requirements for authorized owners.
- Preserve monitoring outcomes, exceptions and exit-readiness reviews append-only.

## Synthetic cases
- SUPPLIER-DUE-DILIGENCE-STALE-001 => REASSESSMENT-REQUIRED.
- SUPPLIER-EXCEPTION-EXPIRED-001 => EXCEPTION-BLOCKED.
- SUPPLIER-EXIT-PLAN-MISSING-001 => RESILIENCE-GAP.
- SUPPLIER-CHANGE-NOT-NOTIFIED-001 => RISK-REASSESSMENT.
- SUPPLIER-MONITORING-GAP-001 => ASSURANCE-QUALIFIED.

No live supplier monitoring, contract action or provider exit is performed.
