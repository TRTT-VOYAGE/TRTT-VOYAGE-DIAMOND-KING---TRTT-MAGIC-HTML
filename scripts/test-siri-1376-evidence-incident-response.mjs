import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1376.md";
const a = "governance/spider-web/nodes/SIRI-1376-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1376-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1376.md";
const workflow = ".github/workflows/siri-1376-evidence-incident-response.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("intake preserves incomplete reports and distinguishes facts from unknowns", () => {
  const d = read(parent) + read(a);
  for (const id of ["INCIDENT-REPORT-INCOMPLETE-001", "INCIDENT-FACT-ASSUMPTION-MIXED-001", "INCIDENT-SCOPE-UNKNOWN-001", "INCIDENT-HOLD-CONFLICT-001", "INCIDENT-ESCALATION-NO-ACK-001"]) assert.ok(d.includes(id), id);
  for (const state of ["INSUFFICIENT_INFORMATION", "UNKNOWN", "BLOCKED"]) assert.ok(d.includes(state), state);
});

test("containment and recovery require authority and independent verification", () => {
  const d = read(b);
  for (const id of ["RESPONSE-NO-AUTHORITY-001", "RESPONSE-PRESERVATION-GAP-001", "RESPONSE-CONTAINMENT-NOT-VERIFIED-001", "RESPONSE-SERVICE-RESTORED-INTEGRITY-UNKNOWN-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /Verify containment independently/i);
});

test("closure is evidence-based and reopen preserves history", () => {
  const d = read(parent) + read(b);
  for (const id of ["RESPONSE-REMEDIATION-OVERDUE-001", "RESPONSE-NOTIFICATION-UNCONFIRMED-001", "RESPONSE-CLOSURE-EVIDENCE-MISSING-001", "RESPONSE-REOPEN-NEW-FACTS-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /REOPENED/);
  assert.match(d, /append-only/i);
});

test("continuity is stacked on PR 466 and append-only", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1375 → SIRI-1376/);
  assert.match(d, /stacked on PR #466/i);
  assert.match(d, /Append-only/i);
});

test("workflow is least privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /pull_request:/);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /node --test scripts\/test-siri-1376-evidence-incident-response\.mjs/);
  assert.doesNotMatch(d, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
