# Replay Difference Classification

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #339 — Replay Determinism & Reproducibility Contract

## Difference classes
INPUT_DRIFT, CODE_DRIFT, DEPENDENCY_DRIFT, CONFIGURATION_DRIFT, CLOCK_DRIFT, RANDOMNESS_DRIFT, EXTERNAL_STUB_DRIFT, NONDETERMINISTIC_EXECUTION, and UNKNOWN.

## Comparison record
Record baseline replay, candidate replay, exact manifests, differing outputs, classification, impact, reviewer, and disposition.

## Rules
- A different output is not automatically a defect; classify the cause with evidence.
- Unknown cause remains UNKNOWN and blocks claims of deterministic equivalence.
- Never normalize away differences without a documented semantic rule.
- Preserve both replay outputs and the comparison record.

## Acceptance evidence
Synthetic pairs should cover each drift class, multiple simultaneous drifts, and unexplained output divergence.

## Limits
No diff engine or deterministic execution harness is implemented. Runtime and test behavior: **NOT TESTED**.
