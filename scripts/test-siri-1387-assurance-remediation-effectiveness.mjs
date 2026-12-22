import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1387.md";
const a = "governance/spider-web/nodes/SIRI-1387-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1387-CHILD-B.md";
const continuity = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1387.md";
const workflow = ".github/workflows/siri-1387-assurance-remediation-effectiveness.yml";

test("parent links two existing Spider Web children", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.match(d, /Child A:/);
  assert.match(d, /Child B:/);
});

test("intake and root-cause safeguards are specified", () => {
  const d = read(parent) + read(a);
  for (const id of ["EXCEPTION-OWNER-MISSING-001","EXCEPTION-ROOT-CAUSE-MISSING-001","EXCEPTION-OVERDUE-001","EXCEPTION-RISK-ACCEPTANCE-UNAUTHORIZED-001","EXCEPTION-SCOPE-UNKNOWN-001","EXCEPTION-ORIGINAL-FINDING-OVERWRITTEN-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /root cause/i);
  assert.match(d, /append/i);
});

test("verification and effectiveness safeguards are specified", () => {
  const d = read(parent) + read(b);
  for (const id of ["EXCEPTION-NO-EVIDENCE-001","EXCEPTION-SELF-VERIFICATION-001","EXCEPTION-RECURRENCE-001","EXCEPTION-EFFECTIVENESS-UNTESTED-001","EXCEPTION-ACCEPTANCE-CRITERIA-CHANGED-001","EXCEPTION-REGRESSION-001","EXCEPTION-RESIDUAL-RISK-UNDOCUMENTED-001","EXCEPTION-SAMPLE-FAILURE-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /independent/i);
  assert.match(d, /observation window/i);
});

test("continuity addendum records upstream and additive preservation", () => {
  const d = read(continuity);
  assert.match(d, /SIRI-1386/);
  assert.match(d, /SIRI-1387/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow uses read-only permissions and deterministic node tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1387-assurance-remediation-effectiveness\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
