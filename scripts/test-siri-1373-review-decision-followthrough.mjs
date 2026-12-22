import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1373.md";
const a = "governance/spider-web/nodes/SIRI-1373-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1373-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1373.md";
const workflow = ".github/workflows/siri-1373-review-decision-followthrough.yml";

test("parent defines exactly two existing child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("recommendation, authorization, implementation and verification stay separate", () => {
  const d = read(parent) + read(a) + read(b);
  for (const term of ["OWNER_DECISION_PENDING", "APPROVED", "REJECTED", "DEFERRED", "ACTION_ASSIGNED", "EVIDENCE_PENDING", "VERIFIED", "NOT_VERIFIED"]) assert.ok(d.includes(term), term);
  assert.match(d, /recommendation, authorization, implementation, and verification as distinct events/i);
});

test("missing authority and overdue actions do not imply approval or completion", () => {
  const d = read(a);
  for (const id of ["DEC-OWNER-APPROVAL-MISSING-001", "DEC-SELF-APPROVAL-001", "DEC-SCOPE-EXCEEDS-AUTHORITY-001", "ACT-OVERDUE-001", "ACT-IMPLEMENTER-CLAIMS-DONE-001"]) assert.ok(d.includes(id), id);
});

test("closure requires evidence and supports append-only reopening", () => {
  const d = read(parent) + read(b);
  assert.match(d, /independent verification/i);
  assert.match(d, /reopens the action/i);
  for (const id of ["VERIFY-ACCEPTANCE-CRITERIA-MISSING-001", "VERIFY-SYNTHETIC-ONLY-001", "VERIFY-REGRESSION-001"]) assert.ok(d.includes(id), id);
});

test("continuity is stacked on PR 463 and append-only", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1372 → SIRI-1373/);
  assert.match(d, /stacked on PR #463/i);
  assert.match(d, /Append-only/i);
});

test("workflow is read-only and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /pull_request:/);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /node --test scripts\/test-siri-1373-review-decision-followthrough\.mjs/);
  assert.doesNotMatch(d, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
