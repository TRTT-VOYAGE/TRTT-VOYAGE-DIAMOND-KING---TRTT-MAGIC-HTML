import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1380.md";
const a = "governance/spider-web/nodes/SIRI-1380-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1380-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1380.md";
const workflow = ".github/workflows/siri-1380-assurance-conclusion-reporting.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("conclusion controls preserve qualification and unknown states", () => {
  const d = read(parent) + read(a);
  for (const id of ["CONCLUSION-INSUFFICIENT-EVIDENCE-001","CONCLUSION-UNTESTED-CONTROL-001","CONCLUSION-CONTRADICTORY-EVIDENCE-001","CONCLUSION-UNSUPPORTED-GENERALIZATION-001","CONCLUSION-CAUSE-UNKNOWN-001","CONCLUSION-DISSENT-OMITTED-001","CONCLUSION-CRITERIA-CHANGED-001","CONCLUSION-SCOPE-DEVIATION-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /NOT TESTED/i);
  assert.match(d, /never PASS/i);
});

test("issuance and distribution require authority and traceability", () => {
  const d = read(parent) + read(b);
  for (const id of ["REPORT-NO-AUTHORITY-001","REPORT-RECIPIENT-MISMATCH-001","REPORT-DELIVERY-UNCONFIRMED-001","REPORT-SUPERSEDED-001","REPORT-DISSENT-OMITTED-001","REPORT-CLAIM-EXCEEDS-SCOPE-001","REPORT-UNAPPROVED-EDIT-001","REPORT-WITHDRAWAL-UNRECORDED-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /UNCONFIRMED/);
  assert.match(d, /preserve the prior version/i);
});

test("continuity addendum records upstream and append-only boundary", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1379/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow is read-only and runs deterministic node tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1380-assurance-conclusion-reporting\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
