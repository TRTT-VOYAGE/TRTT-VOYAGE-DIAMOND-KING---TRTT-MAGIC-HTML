import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1372.md";
const a = "governance/spider-web/nodes/SIRI-1372-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1372-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1372.md";
const workflow = ".github/workflows/siri-1372-consumer-recertification.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("review outcomes distinguish recommendation from authorization", () => {
  const d = read(parent);
  for (const state of ["RETAINED", "SCOPE_REDUCED", "SUSPEND_PENDING_REVIEW", "REVOKE_RECOMMENDED", "EXPIRED", "INCOMPLETE", "NOT_ASSESSED"]) assert.ok(d.includes(state), state);
  assert.match(d, /not itself an authorization/i);
});

test("recertification denies silent renewal and includes triggers", () => {
  const d = read(a);
  for (const id of ["RECERT-OWNER-MISSING-001", "RECERT-OVERDUE-001", "RECERT-PURPOSE-CHANGED-001", "RECERT-UNKNOWN-DISPATCH-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /must not be interpreted as renewal/i);
});

test("audit evidence and exception cases are explicit", () => {
  const d = read(b);
  for (const id of ["AUDIT-POLICY-VERSION-MISMATCH-001", "AUDIT-DIGEST-ONLY-001", "AUDIT-EXCEPTION-OVERDUE-001", "AUDIT-CORRECTION-APPEND-001", "AUDIT-PAYLOAD-LEAK-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /do not overwrite history/i);
});

test("continuity is stacked on SIRI-1371 and append-only", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1371 → SIRI-1372/);
  assert.match(d, /stacked on PR #462/i);
  assert.match(d, /Append-only/i);
});

test("workflow is least privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /pull_request:/);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /node --test scripts\/test-siri-1372-consumer-recertification\.mjs/);
  assert.doesNotMatch(d, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
