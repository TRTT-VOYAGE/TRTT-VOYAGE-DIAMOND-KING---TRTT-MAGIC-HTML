import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (path) => readFileSync(resolve(root, path), "utf8");
const parentPath = "governance/siri-jaal/SIRI-1366.md";
const childAPath = "governance/spider-web/nodes/SIRI-1366-CHILD-A.md";
const childBPath = "governance/spider-web/nodes/SIRI-1366-CHILD-B.md";
const addendumPath = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1366.md";
const workflowPath = ".github/workflows/siri-1366-adapter-qualification.yml";

test("SIRI-1366 parent links to exactly two existing children", () => {
  const parent = read(parentPath);
  assert.match(parent, /\[SIRI-1366-CHILD-A\]\(\.\.\/spider-web\/nodes\/SIRI-1366-CHILD-A\.md\)/);
  assert.match(parent, /\[SIRI-1366-CHILD-B\]\(\.\.\/spider-web\/nodes\/SIRI-1366-CHILD-B\.md\)/);
  assert.equal((parent.match(/Child [AB]:/g) || []).length, 2);
  assert.ok(existsSync(resolve(root, childAPath)));
  assert.ok(existsSync(resolve(root, childBPath)));
});

test("both qualification children link to the parent and SIRI-1365", () => {
  for (const path of [childAPath, childBPath]) {
    const doc = read(path);
    assert.match(doc, /\[SIRI-1366\]\(\.\.\/\.\.\/siri-jaal\/SIRI-1366\.md\)/);
    assert.match(doc, /\[SIRI-1365\]\(\.\.\/\.\.\/siri-jaal\/SIRI-1365\.md\)/);
  }
});

test("qualification matrix contains positive, negative, and uncertainty cases", () => {
  const doc = read(childAPath);
  for (const id of ["MANIFEST-VALID-001","MANIFEST-MISSING-SCOPE-001","PERMISSION-UNKNOWN-001","WRITE-CAPABILITY-001","SECRET-IN-ARTIFACT-001","PAGINATION-CYCLE-001","PAGINATION-LIMIT-001","RATE-LIMIT-001","TIMEOUT-001","SCHEMA-ADDITIVE-001","SCHEMA-BREAKING-001","VERSION-UNKNOWN-001","SOURCE-ISOLATION-001","EVIDENCE-BINDING-001"]) {
    assert.ok(doc.includes(id), `missing qualification case: ${id}`);
  }
  assert.match(doc, /test specifications/i);
  assert.match(doc, /NOT TESTED/);
});

test("sandbox gate requires exact identity, bounded scope, evidence, and Owner decision", () => {
  const doc = read(childBPath);
  for (const phrase of ["non-production environment","read-only permissions","Maximum request","Effective permission evidence","per-case outcomes","READY FOR OWNER REVIEW","SANDBOX-QUALIFIED ONLY","A sandbox PASS is not production authorization"]) {
    assert.ok(doc.includes(phrase), `missing sandbox control: ${phrase}`);
  }
  assert.match(doc, /No sandbox was provisioned/i);
  assert.match(doc, /NOT TESTED \/ NOT IMPLEMENTED/);
});

test("continuity addendum preserves the SIRI-1364 to SIRI-1366 lineage", () => {
  const doc = read(addendumPath);
  assert.match(doc, /SIRI-1364 → SIRI-1365 → SIRI-1366 → Child A \+ Child B/);
  assert.match(doc, /navigation record, not a third child/i);
  assert.match(doc, /No source adapter, credential, sandbox, or runtime integration is created/i);
});

test("qualification workflow is least-privilege and has no deployment or activation path", () => {
  const workflow = read(workflowPath);
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /push:/);
  assert.match(workflow, /permissions:\s*\n\s+contents:\s*read/);
  assert.match(workflow, /node --test scripts\/test-siri-1366-adapter-qualification\.mjs/);
  assert.doesNotMatch(workflow, /contents:\s*write|pull-requests:\s*write|actions:\s*write|write-all/i);
  assert.doesNotMatch(workflow, /workflow_dispatch|workflow_run|pull_request_target|deploy|production activation|auto-merge/i);
});