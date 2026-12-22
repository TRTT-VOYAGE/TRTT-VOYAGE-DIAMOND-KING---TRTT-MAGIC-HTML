import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const read = (p) => readFileSync(resolve(process.cwd(), p), "utf8");
const parent = "governance/siri-jaal/SIRI-1371.md";
const a = "governance/spider-web/nodes/SIRI-1371-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1371-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1371.md";
const workflow = ".github/workflows/siri-1371-consumer-policy-lifecycle.yml";

test("parent has exactly two existing child links", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(process.cwd(), a)));
  assert.ok(existsSync(resolve(process.cwd(), b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("lifecycle defines approval and terminal revocation states", () => {
  const d = read(parent) + read(a) + read(b);
  for (const s of ["PROPOSED", "REVIEW_PENDING", "ACTIVE", "SUSPENDED", "REVOKED", "REJECTED", "EXPIRED"]) assert.ok(d.includes(s), s);
  assert.match(d, /distinct human approval/i);
  assert.match(d, /terminal/i);
});

test("policy change and revocation fixtures are documented", () => {
  const d = read(a) + read(b);
  for (const id of ["REG-SELF-APPROVAL-001", "REG-SCOPE-EXPANSION-001", "REG-EXPIRED-APPROVAL-001", "REV-SUSPECTED-COMPROMISE-001", "REV-INFLIGHT-UNKNOWN-001", "REV-REACTIVATE-WITHOUT-REVIEW-001"]) assert.ok(d.includes(id), id);
});

test("in-flight outcomes are not inferred", () => {
  const d = read(b);
  assert.match(d, /do not infer cancellation, delivery, or acknowledgement/i);
  assert.match(d, /UNKNOWN/);
});

test("continuity is stacked and append-only", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1370 → SIRI-1371/);
  assert.match(d, /stacked on PR #461/i);
  assert.match(d, /Append-only/i);
});

test("workflow is read-only and runs this test", () => {
  const d = read(workflow);
  assert.match(d, /pull_request:/);
  assert.match(d, /contents:\s*read/);
  assert.match(d, /node --test scripts\/test-siri-1371-consumer-policy-lifecycle\.mjs/);
  assert.doesNotMatch(d, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
