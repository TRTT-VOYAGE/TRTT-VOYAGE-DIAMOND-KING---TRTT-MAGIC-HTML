import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1381.md";
const a = "governance/spider-web/nodes/SIRI-1381-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1381-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1381.md";
const workflow = ".github/workflows/siri-1381-assurance-action-tracking.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("action plan requires finding linkage, ownership and criteria", () => {
  const d = read(parent) + read(a);
  for (const id of ["ACTION-NO-FINDING-001","ACTION-NO-OWNER-001","ACTION-CRITERIA-MISSING-001","ACTION-CAUSE-UNKNOWN-001","ACTION-DEPENDENCY-BLOCKED-001","ACTION-PLAN-REVISED-001","ACTION-DATE-CHANGED-001","ACTION-RISK-ACCEPTED-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /UNKNOWN/);
  assert.match(d, /acceptance criteria/i);
});

test("verification distinguishes completion from verified remediation", () => {
  const d = read(parent) + read(b);
  for (const id of ["ACTION-TASK-COMPLETE-001","ACTION-EVIDENCE-REJECTED-001","ACTION-OVERDUE-001","ACTION-DEPENDENCY-BLOCKED-001","ACTION-VERIFIER-CONFLICT-001","ACTION-ACCEPTANCE-FAIL-001","ACTION-RISK-ACCEPTED-001","ACTION-NEW-EVIDENCE-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /NOT_VERIFIED/);
  assert.match(d, /REOPEN_LINKED_FINDING/);
});

test("continuity addendum preserves upstream and append-only boundary", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1380/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow is least-privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1381-assurance-action-tracking\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
