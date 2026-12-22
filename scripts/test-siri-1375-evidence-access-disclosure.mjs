import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1375.md";
const a = "governance/spider-web/nodes/SIRI-1375-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1375-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1375.md";
const workflow = ".github/workflows/siri-1375-evidence-access-disclosure.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("authorization is purpose-bound, scoped and independently approved", () => {
  const d = read(parent) + read(a);
  for (const id of ["ACCESS-IDENTITY-UNVERIFIED-001", "ACCESS-PURPOSE-MISSING-001", "ACCESS-SCOPE-OVERBROAD-001", "ACCESS-ROLE-NOT-AUTHORIZED-001", "ACCESS-APPROVER-CONFLICT-001"]) assert.ok(d.includes(id), id);
  for (const state of ["NEEDS_CLARIFICATION", "DENIED", "BLOCKED", "EXPIRED", "REVOKED"]) assert.ok(d.includes(state), state);
});

test("view, export and disclosure remain distinct actions", () => {
  const d = read(parent) + read(b);
  assert.match(d, /viewing, retrieving, exporting, and disclosing/i);
  assert.ok(d.includes("EXPORT-VIEW-ONLY-001"));
  assert.match(d, /view permission alone is insufficient/i);
});

test("export requires redaction, verified recipient and receipt evidence", () => {
  const d = read(b);
  for (const id of ["EXPORT-REDACTION-FAIL-001", "EXPORT-RECIPIENT-CHANGED-001", "EXPORT-PARTIAL-PACKAGE-001", "EXPORT-DISPATCH-NO-RECEIPT-001", "EXPORT-WRONG-RECIPIENT-001", "EXPORT-RECEIPT-VERIFIED-001"]) assert.ok(d.includes(id), id);
  assert.ok(d.includes("DELIVERY_UNKNOWN"));
  assert.ok(d.includes("RECEIPT_CONFIRMED"));
});

test("continuity is stacked on PR 465 and append-only", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1374 → SIRI-1375/);
  assert.match(d, /stacked on PR #465/i);
  assert.match(d, /Append-only/i);
});

test("workflow is least privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /pull_request:/);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /node --test scripts\/test-siri-1375-evidence-access-disclosure\.mjs/);
  assert.doesNotMatch(d, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
