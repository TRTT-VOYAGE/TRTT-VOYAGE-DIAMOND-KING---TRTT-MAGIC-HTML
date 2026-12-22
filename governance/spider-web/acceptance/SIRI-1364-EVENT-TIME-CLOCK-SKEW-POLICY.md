# Event-Time Clock Skew Policy

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #338 — Watermark & Late-Arrival Acceptance

## Clock evidence
Record source clock identity, event timestamp, receipt timestamp, offset estimate, measurement time, confidence, and correction policy version.

## Rules
- Preserve the original event timestamp; corrections are separate derived values.
- Define acceptable skew by source class and evidence, not by convenience.
- Unknown clock quality yields an explicit uncertainty state.
- Do not use receiver time to overwrite source time.
- Large or changing skew triggers quarantine or manual review according to policy.
- Time synchronization assumptions and leap-second handling must be documented by implementation owners.

## Acceptance evidence
Synthetic streams should cover stable offset, drift, sudden jump, negative offset, missing timezone, and untrusted clock metadata.

## Limits
No clock monitor or timestamp correction service is implemented. Clock accuracy and tests: **NOT TESTED**.
