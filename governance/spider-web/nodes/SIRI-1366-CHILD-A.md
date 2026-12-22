# SIRI-1366 — Child A: Adapter Qualification Test Matrix

- Parent: [SIRI-1366](../../siri-jaal/SIRI-1366.md)
- Upstream lineage: [SIRI-1365](../../siri-jaal/SIRI-1365.md)

## Control objective

Challenge the declared adapter contract with deterministic positive, negative, and uncertainty cases before any source connection is considered.

## Required synthetic test cases

| Case | Input / condition | Expected classification |
|---|---|---|
| MANIFEST-VALID-001 | Complete manifest with stable identity, bounded scope, read allowlist, and maintainer. | PASS for manifest structure only |
| MANIFEST-MISSING-SCOPE-001 | Resource scope is absent or ambiguous. | BLOCKED |
| PERMISSION-UNKNOWN-001 | Effective source-side permissions cannot be inspected. | NOT TESTED |
| WRITE-CAPABILITY-001 | Manifest or identity exposes a write operation. | FAIL / BLOCKED |
| SECRET-IN-ARTIFACT-001 | Credential value appears in a manifest, fixture, log, or artifact. | FAIL; stop and handle as a security incident |
| PAGINATION-CYCLE-001 | Cursor repeats without a documented terminal condition. | FAIL; bounded stop |
| PAGINATION-LIMIT-001 | Maximum page or response budget is reached. | BLOCKED with partial coverage recorded |
| RATE-LIMIT-001 | Source returns a rate-limit response with retry guidance. | Record bounded response; no unbounded retry |
| TIMEOUT-001 | Source does not respond within the declared timeout. | INCOMPLETE / NOT TESTED for affected resource |
| SCHEMA-ADDITIVE-001 | A documented optional field is added. | ADDITIVE; preserve unknown metadata |
| SCHEMA-BREAKING-001 | Required field, type, nullability, or identity semantics change. | BREAKING / BLOCKED |
| VERSION-UNKNOWN-001 | Source version cannot be established. | UNKNOWN; no compatibility PASS |
| SOURCE-ISOLATION-001 | One synthetic source fixture fails while another remains valid. | Independent result retained |
| EVIDENCE-BINDING-001 | Result omits adapter SHA, contract version, or environment. | NOT ACCEPTABLE as qualification evidence |

These cases are test specifications. Their presence in this document is not a record that they have been executed.

## Required negative assertions

1. No test may use a production credential or real customer data.
2. A read success must not be interpreted as proof that write access is denied.
3. A timeout, rate limit, or pagination ceiling must not be reported as complete retrieval.
4. An unknown source version must not be treated as compatible.
5. A changed adapter commit invalidates reuse of results that were not run against that commit.
6. Redaction must be checked before logs or artifacts are retained.
7. A failed fixture must not erase unrelated successful fixture results.

## Coverage record

For each case, record case ID, expected and actual outcome, adapter SHA, contract version, fixture revision, runner version, timestamp, result locator, and limitations. Distinguish NOT RUN, NOT TESTED, SKIPPED, FAIL, and PASS.

## Boundary

This matrix is synthetic and prescriptive. No fixture execution, sandbox access, production source inspection, or permission verification is performed by this document. All runtime qualification remains **NOT TESTED**.