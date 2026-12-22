# SIRI-704 — Child A: Review Handoffs & Evidence Exceptions

- Parent: [SIRI-704](../../siri-jaal/SIRI-704.md)
- Upstream lineage: [SIRI-560-CHILD-B](./SIRI-560-CHILD-B.md)

## Control objective
Make review transitions accountable and preserve evidence exceptions across handoffs.

## Minimum evidence
Record ID; handoff ID; sending and receiving roles; scope; handoff timestamp; evidence references; review outcome; missing/conflicting evidence; exception ID; next action and owner.

## Acceptance criteria
1. Every handoff identifies sender, recipient, scope, and timestamp.
2. Evidence references remain attached to the record.
3. Missing, conflicting, stale, or failed evidence is recorded as an exception.
4. The receiving role acknowledges or records an unresolved handoff.
5. Review conclusions remain within the evidence available.

## Boundary
No operational handoff or evidence review was executed.
