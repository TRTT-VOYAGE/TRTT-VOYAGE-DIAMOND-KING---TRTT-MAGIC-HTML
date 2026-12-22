# Watermark Regression Case Catalog

**Status:** PROPOSED FIXTURE PLAN — NOT EXECUTED
**Parent:** PR #338 — Watermark & Late-Arrival Acceptance

## Case dimensions
Source partition, event time, arrival time, current watermark, allowed lateness, prior watermark, and expected late/on-time classification.

## Required scenarios
Monotonic advance, equal watermark, late event within allowance, event beyond allowance, idle partition, resumed partition, clock skew, and out-of-order arrival. Include boundary values immediately before, at, and after configured thresholds.

## Oracle rules
Watermarks must not move backward unless an explicit versioned reset/recovery event exists. A partition's silence must not advance global completeness without an approved idle-partition policy. Rejected late events remain traceable.

## Limits
No stream processor or regression suite is implemented. Event-time behavior: **NOT TESTED**.
