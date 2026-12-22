import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1382.md";
const a = "governance/spider-web/nodes/SIRI-1382-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1382-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1382.md";
const workflow = ".github/workflows/siri-1382-assurance-monitoring-reassessment.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("signal governance distinguishes unknown, stale and conflict", () => {
  const d = read(parent) + read(a);
  for (const id of ["MONITOR-SOURCE-MISSING-001","MONITOR-SIGNAL-STALE-001","MONITOR-SIGNAL-CONFLICT-001","MONITOR-THRESHOLD-BREACH-001","MONITOR-NO-OWNER-001","MONITOR-THRESHOLD-CHANGED-001","MONITOR-SIGNAL-CORRECTED-001","MONITOR-GREEN-NO-VERIFICATION-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /UNKNOWN/);
  assert.match(d, /never as healthy/i);
});

test("reassessment and closure require evidence and authority", () => {
  const d = read(parent) + read(b);
  for (const id of ["MONITOR-INCIDENT-NEW-EVIDENCE-001","MONITOR-REASSESS-NO-EVIDENCE-001","MONITOR-REASSESS-RISK-CHANGED-001","MONITOR-CLOSE-NO-AUTHORITY-001","MONITOR-NORMAL-AFTER-BREACH-001","MONITOR-DISSENT-OMITTED-001","MONITOR-SUCCESSOR-MISSING-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /CLOSURE_BLOCKED/);
  assert.match(d, /no automatic closure/i);
});

test("continuity addendum preserves upstream and append-only boundary", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1381/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow is least-privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1382-assurance-monitoring-reassessment\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
