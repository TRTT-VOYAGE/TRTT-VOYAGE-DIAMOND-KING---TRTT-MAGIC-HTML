import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1391.md";
const a = "governance/spider-web/nodes/SIRI-1391-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1391-CHILD-B.md";
const continuity = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1391.md";
const workflow = ".github/workflows/siri-1391-third-party-supplier-assurance.yml";

test("parent references exactly two existing child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("supplier intake and risk tiering block missing scope and ownership", () => {
  const d = read(parent) + read(a);
  for (const id of ["SUPPLIER-OWNER-MISSING-001","SUPPLIER-SERVICE-SCOPE-UNKNOWN-001","SUPPLIER-SUBPROCESSOR-UNDECLARED-001","SUPPLIER-EVIDENCE-EXPIRED-001","SUPPLIER-CRITICALITY-UNJUSTIFIED-001","SUPPLIER-PRIVILEGED-ACCESS-UNASSESSED-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /risk tier/i);
  assert.match(d, /subcontractor/i);
  assert.match(d, /NOT TESTED|BLOCKED/);
});

test("contract, monitoring and exit controls preserve evidence", () => {
  const d = read(parent) + read(b);
  for (const id of ["SUPPLIER-CRITICAL-NO-EXIT-PLAN-001","SUPPLIER-CERTIFICATE-OVERCLAIM-001","SUPPLIER-CONTRACT-OBLIGATION-UNOWNED-001","SUPPLIER-MATERIAL-CHANGE-UNREVIEWED-001","SUPPLIER-EXIT-DATA-EVIDENCE-MISSING-001","SUPPLIER-INCIDENT-NOT-ESCALATED-001","SUPPLIER-RENEWAL-EVIDENCE-STALE-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /contractual obligations/i);
  assert.match(d, /data return\/deletion evidence/i);
  assert.match(d, /SIRI-1390/);
});

test("continuity addendum records upstream and zero deletions", () => {
  const d = read(continuity);
  assert.match(d, /SIRI-1390/);
  assert.match(d, /SIRI-1391/);
  assert.match(d, /zero deletions/i);
});

test("workflow uses read-only permissions and deterministic node tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1391-third-party-supplier-assurance\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});