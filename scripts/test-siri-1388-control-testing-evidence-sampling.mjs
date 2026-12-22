import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1388.md";
const a = "governance/spider-web/nodes/SIRI-1388-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1388-CHILD-B.md";
const continuity = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1388.md";
const workflow = ".github/workflows/siri-1388-control-testing-evidence-sampling.yml";

test("parent links two existing child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.match(d, /Child A:/);
  assert.match(d, /Child B:/);
});

test("test design and sampling controls are present", () => {
  const d = read(parent) + read(a);
  for (const id of ["TEST-POPULATION-INCOMPLETE-001","TEST-SAMPLE-NONREPRODUCIBLE-001","TEST-SCOPE-OVERCLAIM-001","TEST-POPULATION-CUTOFF-MISSING-001","TEST-EXCLUSION-UNJUSTIFIED-001","TEST-SAMPLE-SIZE-UNJUSTIFIED-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /population/i);
  assert.match(d, /reproducible/i);
});

test("execution evidence and conclusion safeguards are present", () => {
  const d = read(parent) + read(b);
  for (const id of ["TEST-SAMPLE-FAILURE-001","TEST-EVIDENCE-MISSING-001","TEST-DESIGN-ONLY-CLAIMED-OPERATING-001","TEST-REVIEWER-CONFLICT-001","TEST-REMEDIATION-RETEST-OMITTED-001","TEST-CONTRADICTORY-EVIDENCE-001","TEST-UNSUPPORTED-PASS-001","TEST-NOT-TESTED-REPORTED-PASS-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /not tested/i);
  assert.match(d, /contradictory/i);
});

test("continuity addendum is append-only and names upstream", () => {
  const d = read(continuity);
  assert.match(d, /SIRI-1387/);
  assert.match(d, /SIRI-1388/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow permissions remain read-only", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1388-control-testing-evidence-sampling\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
