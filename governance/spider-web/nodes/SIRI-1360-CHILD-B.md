# SIRI-1360 — Child B: Freshness, Uncertainty & Append-Only Review

- Parent: [SIRI-1360](../../siri-jaal/SIRI-1360.md)
- Upstream lineage: [SIRI-1356-CHILD-B](./SIRI-1356-CHILD-B.md)

## Control objective

Prevent a future Loop observer from presenting old, missing, or conflicting evidence as current and conclusive.

## Freshness rules

- Use source timestamps where available and retain adapter retrieval time separately.
- Apply a freshness threshold only when an explicit policy defines it.
- If timestamp or policy is absent, freshness is `UNKNOWN`.
- A newer retrieval does not prove that the underlying source content is newer.
- When a source revision changes, append a new observation and retain the prior one.
- Do not silently rewrite prior event outcomes based on a later observation.

## Review and exception handling

- Missing or inaccessible evidence remains unresolved.
- Conflicting evidence is flagged for human review.
- Stale evidence may require a new observation, but no automatic retry is authorized here.
- Any proposed correction links to the original observation and preserves its provenance.
- A reviewer decision must be recorded separately from machine-observed metadata.
- No evidence state grants merge, deployment, approval, closure, or write permission.

## Acceptance criteria

1. Unknown freshness remains explicitly UNKNOWN.
2. Every freshness conclusion names its policy basis or states that no policy exists.
3. Conflicts and gaps retain their cause and next safe action.
4. Historical observations remain available after source changes.
5. The read-only Loop projection cannot mutate source evidence or resolve exceptions automatically.

## Boundary

This is a future control contract, not an implemented freshness monitor or review workflow. Runtime checks, alerts, human-review routing, and live behavior are NOT IMPLEMENTED / NOT TESTED.
