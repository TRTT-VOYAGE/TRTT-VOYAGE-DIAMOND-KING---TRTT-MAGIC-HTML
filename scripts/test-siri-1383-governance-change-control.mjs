import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1383.md";
const a = "governance/spider-web/nodes/SIRI-1383-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1383-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1383.md";
const workflow = ".github/workflows/siri-1383-governance-change-control.yml";

test("parent links exactly two existing child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("change requests require ownership, impact and authorization", () => {
  const d = read(parent) + read(a);
  for (const id of ["CHANGE-MISSING-OWNER-001","CHANGE-IMPACT-INCOMPLETE-001","CHANGE-UNAUTHORIZED-001","CHANGE-DEPENDENCY-UNRESOLVED-001","CHANGE-RETROACTIVE-HIDE-001","CHANGE-EMERGENCY-NO-REVIEW-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /prior state preserved/);
  assert.match(d, /unknowns/i);
});

test("versioning preserves prior state and records rollback as a new change", () => {
  const d = read(parent) + read(b);
  for (const id of ["CHANGE-ROLLBACK-001","CHANGE-SUPERSESSION-001","CHANGE-CORRECTION-OVERWRITE-001","CHANGE-VERSION-LINK-MISSING-001","CHANGE-VERIFY-FAILED-001","CHANGE-EFFECTIVE-TIME-MISSING-001","CHANGE-PRIOR-STATE-ERASED-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /never silently overwrites/i);
  assert.match(d, /new authorized change/i);
});

test("continuity addendum is append-only and references upstream", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1382/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow uses read-only permissions and deterministic node tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1383-governance-change-control\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
