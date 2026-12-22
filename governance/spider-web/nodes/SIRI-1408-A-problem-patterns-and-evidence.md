# Spider Web Child A — Problem Patterns & Evidence

**Parent:** SIRI-1408  
**Node type:** Qualification and evidence lineage  
**Status:** Proposed

## Responsibilities
- Define a repeatable rule for grouping related synthetic observations.
- Preserve links to source records without copying unnecessary sensitive content.
- Record observation windows, denominators, exclusions, confidence, and gaps.
- Distinguish correlation, contributing condition, and confirmed cause.
- Retain competing explanations and the reason each was accepted or rejected.

## Minimum evidence tuple
`problem_id, observation_id, observed_at, category, source_ref, confidence, window_id`

Every tuple must be synthetic in this repository. A source reference is a stable placeholder, not a credential or live system locator.

## Guardrails
- Never infer recurrence from duplicate records without deduplication rules.
- Never infer root cause from temporal proximity alone.
- Never erase a prior classification; append a correction with rationale.
- Unknown or incomplete evidence is **NOT TESTED**.

## Exit criteria
A problem can move to analysis only when its recurrence rule, evidence window, and known limitations are recorded.
