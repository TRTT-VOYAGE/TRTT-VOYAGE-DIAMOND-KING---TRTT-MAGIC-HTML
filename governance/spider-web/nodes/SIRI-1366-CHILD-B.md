# SIRI-1366 — Child B: Sandbox Evidence, Release Gate & Rollback

- Parent: [SIRI-1366](../../siri-jaal/SIRI-1366.md)
- Upstream lineage: [SIRI-1365](../../siri-jaal/SIRI-1365.md)

## Control objective

Ensure that any future sandbox qualification is bounded, reproducible, and incapable of silently becoming production activation.

## Sandbox prerequisites

Before a sandbox test begins, the proposal must identify:

- Named non-production environment and source owner.
- Exact adapter commit SHA and SIRI-1365 manifest version.
- Source API/schema version and resource scope.
- Dedicated identity with documented read-only permissions.
- Maximum request, page, response-size, and time budgets.
- Secret storage reference and redaction procedure; no secret values in Git or test output.
- Test window, operator, stop conditions, and incident contact.
- Explicit confirmation that no production data or production credentials are in scope.

If any prerequisite is missing, the sandbox test is **BLOCKED** and must not start.

## Evidence package

A qualification package must preserve:

1. Test plan and case inventory, including excluded cases.
2. Exact adapter commit and manifest digest/version.
3. Environment identity and source version.
4. Effective permission evidence for the actual test identity.
5. Commands, tool versions, timestamps, and per-case outcomes.
6. Redacted logs and immutable artifact references.
7. Failures, timeouts, rate limits, partial coverage, and unresolved limitations.
8. Reviewer identity and the final human Owner decision.

A green summary without inspectable per-case evidence is insufficient.

## Release decision table

| Evidence state | Decision |
|---|---|
| All mandatory evidence present and applicable tests pass | READY FOR OWNER REVIEW; not automatic approval |
| Any mandatory case not run or not tested | NOT QUALIFIED |
| Any write permission or secret exposure is detected | BLOCKED; security response required |
| Source/API version is unknown or incompatible | BLOCKED for affected scope |
| Evidence is incomplete, stale, or not bound to exact commit | NOT QUALIFIED |
| Sandbox result passes but production boundary is untested | SANDBOX-QUALIFIED ONLY; production remains NOT TESTED |

## Rollback and stop conditions

- Stop on unexpected write capability, secret exposure, scope expansion, repeated pagination cursor, or unbounded retry behavior.
- Preserve the failing run and its evidence; do not overwrite or delete it.
- Revert to a prior adapter contract only through a new linked, reviewed record.
- Do not automatically rotate credentials, change source permissions, switch adapters, or activate production.
- A later test must identify the new adapter SHA and must not inherit a previous PASS without rerunning applicable cases.

## Owner decision

The Owner may accept, reject, defer, or request additional evidence. The decision must identify the exact adapter SHA, manifest version, environment, scope, and evidence package. A sandbox PASS is not production authorization.

## Boundary

This is a future qualification and release-control specification. No sandbox was provisioned, no credentials were issued, no source was queried, and no production connection or rollback was performed. Live qualification remains **NOT TESTED / NOT IMPLEMENTED**.