# SIRI-868 — Child A: Signal Freshness & Timestamp Integrity

- Parent: [SIRI-868](../../siri-jaal/SIRI-868.md)
- Upstream lineage: [SIRI-796-CHILD-A](./SIRI-796-CHILD-A.md)
- Prior lineage: [SIRI-760-CHILD-A](./SIRI-760-CHILD-A.md)

## Control objective
Preserve event timestamps and assess whether status signals are sufficiently fresh for the decision being made.

## Minimum evidence
- Source event timestamp and timezone/clock basis.
- Ingestion and detection timestamps.
- Source freshness threshold and rationale.
- Clock skew, missing timestamp, and latency indicators.
- Stale-signal disposition and escalation.

## Acceptance criteria
1. Timestamp origin and meaning are explicit.
2. Freshness is assessed against a documented threshold.
3. Clock anomalies are visible and not silently normalized.
4. Stale or timestamp-deficient signals are flagged.

## Boundary
No live signal timestamp or freshness was evaluated.
