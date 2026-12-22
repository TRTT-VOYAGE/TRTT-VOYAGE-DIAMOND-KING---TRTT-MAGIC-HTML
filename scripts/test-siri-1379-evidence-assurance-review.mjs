import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1379.md";
const a = "governance/spider-web/nodes/SIRI-1379-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1379-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1379.md";
const workflow = ".github/workflows/siri-1379-evidence-assurance-review.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("sampling plan preserves mandate, population and reproducibility limits", () => {
  const d = read(parent) + read(a);
  for (const id of ["PLAN-NO-MANDATE-001","PLAN-POPULATION-UNRECONCILED-001","PLAN-EXCLUSIONS-HIDDEN-001","PLAN-SEED-NOT-RECORDED-001","PLAN-REPLACEMENT-UNAUTHORIZED-001","PLAN-CRITERIA-AFTER-TEST-001","PLAN-SAMPLE-ONLY-001","PLAN-ACCESS-GAP-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /no unsupported population-wide inference/i);
});

test("findings retain challenge, verification and unknown causes", () => {
  const d = read(parent) + read(b);
  for (const id of ["FINDING-NO-CRITERIA-001","FINDING-EVIDENCE-CONTRADICTS-001","FINDING-CAUSE-UNKNOWN-001","FINDING-RESPONSE-OMITTED-001","FINDING-ACTION-COMPLETE-NO-TEST-001","FINDING-OVERDUE-001","FINDING-DISSENT-REMOVED-001","FINDING-NEW-EVIDENCE-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /cause UNKNOWN/i);
  assert.match(d, /NOT_VERIFIED/);
});

test("review lifecycle and assurance boundaries are explicit", () => {
  const d = read(parent);
  for (const s of ["AUTHORIZED","POPULATION_DEFINED","SAMPLE_SELECTED","TESTING","FINDINGS_CHALLENGED","CLOSED","REOPENED","independent"]) assert.ok(d.toLowerCase().includes(s.toLowerCase()), s);
  assert.match(d, /No live audit/i);
});

test("continuity addendum is stacked on PR 470", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1378 → SIRI-1379/);
  assert.match(d, /stacked on PR #470/i);
});

test("workflow is least-privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /pull_request:/);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /node --test scripts\/test-siri-1379-evidence-assurance-review\.mjs/);
  assert.doesNotMatch(d, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
