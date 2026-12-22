# SIRI-1364 Offline Schema Diff CLI

**Status:** Implemented as a bounded, local-only structural comparison utility.  
**Command:** `scripts/siri-1364-schema-diff.mjs`  
**Runtime:** Node.js built-ins only; no package installation.

## Usage

Run from the repository root:

```sh
node scripts/siri-1364-schema-diff.mjs --base path/to/base.schema.json --target path/to/target.schema.json
```

The command reads the two explicitly supplied local JSON files and writes a JSON report to standard output. It does not modify either input or create output files.

Each input is fingerprinted with SHA-256. Changes are sorted by JSON Pointer path and keyword so repeated runs over the same byte-identical inputs produce stable ordering. JSON Schema `type` unions are compared as sets, so reordering equivalent type names does not create a false-positive change. For the `items` and `additionalProperties` keywords, omitted, boolean `true`, and an empty schema object are treated as the same unconstrained schema.

## Current classification signals

| Change | Classification |
|---|---|
| Optional property added | ADDITIVE |
| Required member added (declared or undeclared under `properties`) | BREAKING |
| Existing property removed | BREAKING |
| Required member removed (declared or undeclared under `properties`) | ADDITIVE |

| Enum narrowed | BREAKING |
| Enum widened | ADDITIVE |
| Type or const changed | POTENTIALLY_BREAKING |
| Numeric/string/array/object constraint tightened | POTENTIALLY_BREAKING |
| Supported constraint loosened | ADDITIVE |
| `additionalProperties: true` changed to `false` | POTENTIALLY_BREAKING |
| Other structural keyword change | SEMANTIC_CHANGE |

These are review signals, not universal compatibility proofs. The report retains the before/after values and a JSON Pointer path for each detected change.

## Supported structural surface

The current implementation recursively compares object `properties`, `required` membership, object/array `items`, object-valued `additionalProperties`, `type`, `enum`, `const`, and common numeric, string, array, and object-size constraints.

## Explicit limitations

- This is not a complete JSON Schema Draft 2020-12 evaluator or validator.
- It does not resolve `$ref`, remote references, `allOf`, `anyOf`, `oneOf`, conditional schemas, `patternProperties`, `prefixItems`, or `unevaluatedProperties`.
- It does not discover producers or consumers, test compatibility, inspect production systems, execute migrations, or approve a schema.
- It compares local JSON files only. It has no network access and makes no repository or filesystem writes.
- A result must be reviewed alongside exact revision references, consumer evidence, migration/rollback plans, and security/privacy review before any decision.

## Exit behavior

- Exit code `0`: both JSON inputs parsed and a structural report was emitted.
- Non-zero exit: invalid arguments, unreadable files, or malformed/non-object JSON input; the error is written to standard error.

**Acceptance boundary:** A successful command means only that this bounded structural comparison completed. It is not a production validation PASS or a schema approval.


## Synthetic end-to-end fixture

The committed synthetic pair `SIRI-1364-SCHEMA-DIFF-SYNTHETIC-BASE.json` and `SIRI-1364-SCHEMA-DIFF-SYNTHETIC-TARGET.json` demonstrates a required-property addition, optional-property addition, removed property, enum narrowing, constraint tightening, and a restrictive `additionalProperties` change. The Node contract suite executes this pair and asserts the resulting classifications. Both files contain fictional schema content only.

## Machine-readable report contract

The output shape is described by `governance/spider-web/schemas/SIRI-1364-SCHEMA-DIFF-REPORT-1.0.0.schema.json`. The contract pins the read-only mode, SHA-256 input fingerprints, change record fields, controlled classification labels, summary counters, and explicit limitations. The Node suite checks the emitted report against these declared fields; it does not claim to run a full JSON Schema validator.
