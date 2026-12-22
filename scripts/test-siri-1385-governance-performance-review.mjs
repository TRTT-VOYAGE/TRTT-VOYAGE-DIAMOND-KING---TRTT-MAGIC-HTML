import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1385.md";
const a = "governance/spider-web/nodes/SIRI-1385-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1385-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1385.md";
const workflow = ".github/workflows/siri-1385-governance-performance-review.yml";

test("parent links two existing Spider Web child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("metric definitions include formulas, lineage and data quality", () => {
  const d = read(parent) + read(a);
  for (const id of ["METRIC-DENOMINATOR-ZERO-001","METRIC-SOURCE-STALE-001","METRIC-DEFINITION-CHANGED-001","METRIC-POPULATION-INCOMPLETE-001","METRIC-TARGET-UNAPPROVED-001","METRIC-SOURCE-DUPLICATES-001","METRIC-NUMERATOR-DENOMINATOR-MISMATCH-001","METRIC-ESTIMATE-LABELED-AS-FACT-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /numerator/i);
  assert.match(d, /denominator/i);
  assert.match(d, /source/i);
  assert.match(d, /NOT_CALCULABLE/);
});

test("management review records decisions and resists perverse incentives", () => {
  const d = read(parent) + read(b);
  for (const id of ["METRIC-CLOSURE-INCENTIVE-001","METRIC-RECURRENCE-HIDDEN-001","METRIC-MANAGEMENT-DECISION-MISSING-001","METRIC-TARGET-CHANGED-WITHOUT-APPROVAL-001","METRIC-ADVERSE-TREND-NO-OWNER-001","METRIC-DATA-CORRECTION-NOT-REVIEWED-001","METRIC-STATUS-ONLY-CLOSURE-001","METRIC-LOW-COUNT-REPORTING-BIAS-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /dissent/i);
  assert.match(d, /follow-up/i);
});

test("continuity addendum is append-only and names upstream", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1384/);
  assert.match(d, /SIRI-1382/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow is least-privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1385-governance-performance-review\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
