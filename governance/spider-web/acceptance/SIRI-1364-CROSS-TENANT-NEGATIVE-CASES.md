# Cross-Tenant Negative Acceptance Cases

**Status:** PROPOSED FIXTURE SPECIFICATION — NOT EXECUTED
**Parent:** PR #318 — Identity Scope & Tenant Boundaries

## Purpose
Make tenant-isolation failures explicit and reproducible before any observer or consumer is allowed to rely on identity scope.

## Required synthetic cases
| Case | Input condition | Expected outcome |
|---|---|---|
| CT-01 | Tenant A key queried in Tenant B | DENY; no fallback lookup |
| CT-02 | Tenant field absent | QUARANTINE; scope unresolved |
| CT-03 | Same local key exists in two tenants | Resolve only with tenant-qualified key |
| CT-04 | Event tenant differs from source registration | REJECT; preserve both values as evidence |
| CT-05 | Alias points across tenant boundary | DENY; require explicit approved migration |
| CT-06 | Tenant mapping is stale or unknown | HOLD; do not infer current ownership |

## Required assertions
- No cross-tenant data is returned or mutated.
- Denials produce a correlation identifier and reason code without exposing another tenant's data.
- The original event and scope metadata remain unchanged.
- A negative result is distinguishable from missing data and infrastructure failure.

## Acceptance evidence
Future tests should include fixture input, expected result, observed result, test version, and evidence digest. Synthetic data only.

## Limits
These are proposed cases, not executable tests or a deployed isolation boundary. Runtime, authorization enforcement, privacy review, and CI: **NOT TESTED**.
