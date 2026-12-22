import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1374.md";
const a = "governance/spider-web/nodes/SIRI-1374-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1374-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1374.md";
const workflow = ".github/workflows/siri-1374-evidence-retention-disposition.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("retention basis is approved and no universal duration is invented", () => {
  const d = read(parent) + read(a);
  assert.match(d, /invents no universal duration/i);
  assert.ok(d.includes("RET-UNKNOWN-BASIS-001"));
  assert.ok(d.includes("NOT_ASSESSED"));
});

test("hold scope and release require authority", () => {
  const d = read(a);
  for (const id of ["HOLD-SCOPE-AMBIGUOUS-001", "HOLD-UNAUTHORIZED-ISSUER-001", "HOLD-RELEASE-NO-AUTHORITY-001", "HOLD-ACCESS-OVERBROAD-001"]) assert.ok(d.includes(id), id);
});

test("disposition is authorized, scoped, evidenced and independently verified", () => {
  const d = read(parent) + read(b);
  for (const state of ["DISPOSITION_AUTHORIZATION_PENDING", "DISPOSITION_APPROVED", "DISPOSITION_VERIFICATION_PENDING", "DISPOSED_VERIFIED", "PARTIAL", "UNKNOWN"]) assert.ok(d.includes(state), state);
  for (const id of ["DISP-ACTIVE-HOLD-001", "DISP-SCOPE-MISMATCH-001", "DISP-PRIMARY-ONLY-001", "DISP-RECEIPT-MISSING-001"]) assert.ok(d.includes(id), id);
});

test("continuity is stacked on PR 464 and append-only", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1373 → SIRI-1374/);
  assert.match(d, /stacked on PR #464/i);
  assert.match(d, /Append-only/i);
});

test("workflow is least privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /pull_request:/);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /node --test scripts\/test-siri-1374-evidence-retention-disposition\.mjs/);
  assert.doesNotMatch(d, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
