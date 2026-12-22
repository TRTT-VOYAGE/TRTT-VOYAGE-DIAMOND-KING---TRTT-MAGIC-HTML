# SIRI-1367 — Child A: Health, Freshness & Completeness Evidence

- Parent: [SIRI-1367](../../siri-jaal/SIRI-1367.md)
- Upstream lineage: [SIRI-1366](../../siri-jaal/SIRI-1366.md)

## Control objective

Define independent, bounded evidence for the operational condition of a future, explicitly authorized adapter. Do not collapse health, freshness, completeness, and compatibility into one green status.

## Required signal dimensions

| Dimension | Evidence required | Unsafe inference prohibited |
|---|---|---|
| HEALTH | Exact probe, adapter SHA, result, timeout, and observation time. | A heartbeat does not prove correct data. |
| FRESHNESS | Source event time, collection time, clock semantics, allowed lag, and measured lag. | A recent collection time does not prove recent source data. |
| COMPLETENESS | Expected scope, observed scope, pagination/cursor terminal evidence, and known omissions. | A successful partial page is not complete retrieval. |
| COMPATIBILITY | Source API/schema version, manifest version, and applicable contract checks. | Unknown version is not compatible. |
| AVAILABILITY | Bounded request result, retry-after handling, and outage window. | A timeout is not proof that the source is empty. |

## Synthetic case catalogue

- OBS-HEALTH-001: probe succeeds; PASS applies only to the named probe.
- OBS-FRESHNESS-001: source timestamp exceeds declared lag; STALE.
- OBS-CLOCK-UNKNOWN-001: timestamp semantics cannot be established; UNKNOWN.
- OBS-COMPLETENESS-001: cursor terminal evidence missing; INCOMPLETE.
- OBS-SCOPE-DRIFT-001: observed resources exceed declared scope; BLOCKED.
- OBS-VERSION-UNKNOWN-001: source API/schema version unavailable; NOT TESTED.
- OBS-PARTIAL-001: bounded request returns partial data; PARTIAL, never COMPLETE.
- OBS-TIMEOUT-001: request exceeds its declared time budget; INCOMPLETE.

These are test specifications, not executed observations.

## Evidence envelope

Each signal record must include case/signal ID, adapter ID, exact adapter SHA, contract and manifest versions, source identity/scope, source version, observation window, source and collection timestamps, collector version, expected/observed values, result, evidence locator, limitations, and next safe action.

Missing fields remain UNKNOWN or NOT TESTED. Historical results are immutable; a changed adapter revision requires fresh applicable evidence.

## Boundary

No telemetry is collected and no live source is accessed by this document. Monitoring implementation, source freshness, completeness, availability, and production behavior remain NOT IMPLEMENTED / NOT TESTED.
