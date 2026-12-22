import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1378.md";
const a = "governance/spider-web/nodes/SIRI-1378-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1378-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1378.md";
const workflow = ".github/workflows/siri-1378-evidence-quality-assurance.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("intake cases preserve scope, integrity limits and unknowns", () => {
  const d = read(parent) + read(a);
  for (const id of ["INTAKE-UNAUTHORIZED-SCOPE-001", "INTAKE-MANIFEST-MISSING-001", "INTAKE-CHECKSUM-MATCH-001", "INTAKE-CHECKSUM-MISMATCH-001", "INTAKE-PARTIAL-EXTRACTION-001", "INTAKE-METADATA-CONFLICT-001", "INTAKE-PURPOSE-UNDEFINED-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /authenticity remains NOT_ESTABLISHED/i);
});

test("defect correction never overwrites originals and requires revalidation", () => {
  const d = read(parent) + read(b);
  for (const id of ["DEFECT-NO-SOURCE-001", "DEFECT-ORIGINAL-OVERWRITE-001", "DEFECT-OWNER-MISSING-001", "DEFECT-CORRECTION-NO-LINEAGE-001", "DEFECT-RETEST-FAILED-001", "DEFECT-REVIEW-NOT-INDEPENDENT-001", "DEFECT-LIMITATION-UNRECORDED-001", "DEFECT-NEW-VERSION-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /never silently alter the original/i);
  assert.match(d, /previous version and decision retained/i);
});

test("quality dimensions and dispositions distinguish unknown from pass", () => {
  const d = read(parent);
  for (const term of ["provenance", "Integrity", "Completeness", "Legibility", "Consistency", "Purpose fitness", "ACCEPTED_WITH_LIMITATIONS", "INCOMPLETE", "UNKNOWN"]) assert.ok(d.toLowerCase().includes(term.toLowerCase()), term);
});

test("continuity addendum is stacked on PR 469", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1377 → SIRI-1378/);
  assert.match(d, /stacked on PR #469/i);
});

test("workflow is least-privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /pull_request:/);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /node --test scripts\/test-siri-1378-evidence-quality-assurance\.mjs/);
  assert.doesNotMatch(d, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
