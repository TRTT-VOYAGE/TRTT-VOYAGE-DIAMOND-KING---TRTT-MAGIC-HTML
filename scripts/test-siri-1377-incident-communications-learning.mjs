import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1377.md";
const a = "governance/spider-web/nodes/SIRI-1377-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1377-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1377.md";
const workflow = ".github/workflows/siri-1377-incident-communications-learning.yml";

test("parent links exactly two present children", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("communication authority, minimization and delivery states are explicit", () => {
  const d = read(parent) + read(a);
  for (const id of ["COMM-NO-AUTHORITY-001", "COMM-FACTS-UNCONFIRMED-001", "COMM-OVERDISCLOSURE-001", "COMM-DISPATCH-NO-DELIVERY-001", "COMM-ACK-NOT-RECEIVED-001", "COMM-CORRECTION-001", "COMM-EXTERNAL-OBLIGATION-001"]) assert.ok(d.includes(id), id);
  for (const state of ["BLOCKED", "FACT_CHECK_PENDING", "DELIVERY_UNKNOWN", "UNKNOWN"]) assert.ok(d.includes(state), state);
});

test("learning distinguishes hypotheses and verifies effectiveness", () => {
  const d = read(parent) + read(b);
  for (const id of ["LEARN-SOURCE-PROVENANCE-MISSING-001", "LEARN-HYPOTHESIS-AS-FACT-001", "LEARN-DISSENT-OMITTED-001", "LEARN-ACTION-NO-OWNER-001", "LEARN-IMPLEMENTED-NOT-VERIFIED-001", "LEARN-OVERDUE-ACTION-001", "LEARN-RESIDUAL-RISK-UNACCEPTED-001", "LEARN-NEW-EVIDENCE-REOPEN-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /independent effectiveness evidence/i);
});

test("append-only corrections and reopened reviews preserve history", () => {
  const d = read(parent) + read(a) + read(b);
  assert.match(d, /append-only/i);
  assert.match(d, /REOPENED/);
  assert.match(d, /supersedes but does not erase/i);
});

test("continuity is stacked on PR 467", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1376 → SIRI-1377/);
  assert.match(d, /stacked on PR #467/i);
});

test("workflow is read-only and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /pull_request:/);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /node --test scripts\/test-siri-1377-incident-communications-learning\.mjs/);
  assert.doesNotMatch(d, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
