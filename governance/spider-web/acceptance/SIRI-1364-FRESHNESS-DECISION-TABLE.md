# Freshness Decision Table and Clock Uncertainty

**Status:** Proposed contract; not implemented or executed.

## Keep timestamps distinct
Separate source-created, source-updated, retrieved, observed, and evaluated timestamps. Record timezone/offset and clock provenance. Never replace a missing source timestamp with retrieval time.

| Evidence condition | State | Explanation |
|---|---|---|
| Valid source timestamp within configured window | FRESH | Name policy version and evaluation time |
| Valid timestamp older than configured window | STALE | Preserve original timestamp and measured age |
| Source timestamp missing | UNKNOWN | Source age cannot be established |
| Timestamp malformed/timezone ambiguous | UNKNOWN | Preserve raw value safely and explain limitation |
| Clock skew exceeds tolerance | UNKNOWN | Record clock source and uncertainty |
| Policy version unavailable | UNKNOWN | No freshness claim |

If clock uncertainty could change classification, return UNKNOWN. Record policy version, tolerance, source clock, evaluator clock, and evaluation timestamp. Later evaluation is a new observation, never a rewrite of history.

Freshness is not proof of correctness, authenticity, or completion. No clock monitor, evaluator, collector, or scheduler is implemented. Clock reliability, policy thresholds, and CI: NOT TESTED.