# SIRI-692 — Child A: Event Identity & Core Fields

- Parent: [SIRI-692](../../siri-jaal/SIRI-692.md)
- Upstream lineage: [SIRI-556-CHILD-A](./SIRI-556-CHILD-A.md)

## Control objective
Define the minimum identity and context fields needed to understand an individual handling event.

## Proposed field catalogue
| Field | Meaning | Requirement |
|---|---|---|
| event_id | Stable unique event identifier | Required |
| event_type | Controlled event category | Required |
| occurred_at | Event occurrence timestamp with timezone | Required |
| recorded_at | Time the record was persisted | Required where available |
| actor_ref | Actor or service reference | Required; unknown must be explicit |
| source_ref | Originating system or document | Required |
| subject_ref | Affected record/entity | Conditional |
| correlation_id | Related workflow or event chain | Conditional |
| schema_version | Version of this event contract | Required |

## Acceptance criteria
1. Each field has a documented definition and requirement level.
2. Unknown values are represented explicitly rather than fabricated.
3. Timestamps specify timezone and distinguish occurrence from recording time.
4. Identifiers are stable and suitable for traceability.

## Boundary
These are proposed documentation fields, not an implemented or approved production schema.
