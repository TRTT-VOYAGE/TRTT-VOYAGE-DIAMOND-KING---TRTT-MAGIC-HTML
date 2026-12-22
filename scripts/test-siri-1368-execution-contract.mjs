import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1368.md";
const childA = "governance/spider-web/nodes/SIRI-1368-CHILD-A.md";
const childB = "governance/spider-web/nodes/SIRI-1368-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1368.md";
const workflow = ".github/workflows/siri-1368-execution-contract.yml";

test("parent links exactly two present child nodes", () => {
  const doc = read(parent);
  assert.match(doc, /SIRI-1368-CHILD-A/);
  assert.match(doc, /SIRI-1368-CHILD-B/);
  assert.ok(existsSync(resolve(root, childA)));
  assert.ok(existsSync(resolve(root, childB)));
  assert.equal((doc.match(/Child [AB]:/g) || []).length, 2);
});

test("both children link to parent and upstream observability contract", () => {
  for (const path of [childA, childB]) {
    const doc = read(path);
    assert.match(doc, /SIRI-1368/);
    assert.match(doc, /SIRI-1367/);
  }
});

test("permit envelope binds exact identity, scope, expiry, and human approval", () => {
  const doc = read(childA);
  for (const field of ["permit_id", "approver_ref", "expires_at", "adapter_sha", "manifest_version", "source_id", "resource_scope", "READ_ONLY", "revocation_ref"]) {
    assert.ok(doc.includes(field), `missing permit field: ${field}`);
  }
  for (const state of ["UNKNOWN and DENY", "PERMIT-EXPIRED-001", "PERMIT-SHA-MISMATCH-001", "PERMIT-SCOPE-EXPANSION-001"]) {
    assert.ok(doc.includes(state), `missing deny case: ${state}`);
  }
});

test("runtime guardrails deny mutation and enforce bounded execution", () => {
  const doc = read(childB);
  for (const term of ["read-only", "duration", "request count", "page count", "bytes", "retry budget", "RUNTIME-WRITE-001", "RUNTIME-REVOKE-001", "UNKNOWN means no dispatch"]) {
    assert.ok(doc.toLowerCase().includes(term.toLowerCase()), `missing runtime control: ${term}`);
  }
  assert.match(doc, /NOT IMPLEMENTED \/ NOT TESTED/);
});

test("continuity addendum declares stacked dependency and additive preservation", () => {
  const doc = read(addendum);
  assert.match(doc, /SIRI-1364 → SIRI-1365 → SIRI-1366 → SIRI-1367 → SIRI-1368/);
  assert.match(doc, /stacked on the SIRI-1367 pull request/i);
  assert.match(doc, /append-only/i);
});

test("workflow is least privilege and runs only deterministic contract tests", () => {
  const doc = read(workflow);
  assert.match(doc, /pull_request:/);
  assert.match(doc, /push:/);
  assert.match(doc, /contents:\s*read/);
  assert.match(doc, /node --test scripts\/test-siri-1368-execution-contract\.mjs/);
  assert.doesNotMatch(doc, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
