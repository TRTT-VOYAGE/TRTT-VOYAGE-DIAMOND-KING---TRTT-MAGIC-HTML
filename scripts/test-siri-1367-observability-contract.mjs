import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (path) => readFileSync(resolve(root, path), "utf8");
const parentPath = "governance/siri-jaal/SIRI-1367.md";
const childAPath = "governance/spider-web/nodes/SIRI-1367-CHILD-A.md";
const childBPath = "governance/spider-web/nodes/SIRI-1367-CHILD-B.md";
const addendumPath = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1367.md";
const workflowPath = ".github/workflows/siri-1367-observability-contract.yml";

test("SIRI-1367 parent links to exactly two existing child nodes", () => {
  const parent = read(parentPath);
  assert.match(parent, /\[SIRI-1367-CHILD-A\]\(\.\.\/spider-web\/nodes\/SIRI-1367-CHILD-A\.md\)/);
  assert.match(parent, /\[SIRI-1367-CHILD-B\]\(\.\.\/spider-web\/nodes\/SIRI-1367-CHILD-B\.md\)/);
  assert.equal((parent.match(/Child [AB]:/g) || []).length, 2);
  assert.ok(existsSync(resolve(root, childAPath)));
  assert.ok(existsSync(resolve(root, childBPath)));
});

test("both children link back to SIRI-1367 and upstream SIRI-1366", () => {
  for (const path of [childAPath, childBPath]) {
    const doc = read(path);
    assert.match(doc, /\[SIRI-1367\]\(\.\.\/\.\.\/siri-jaal\/SIRI-1367\.md\)/);
    assert.match(doc, /\[SIRI-1366\]\(\.\.\/\.\.\/siri-jaal\/SIRI-1366\.md\)/);
  }
});

test("health, freshness, completeness, and compatibility remain independent", () => {
  const doc = read(childAPath);
  for (const dimension of ["HEALTH", "FRESHNESS", "COMPLETENESS", "COMPATIBILITY", "AVAILABILITY"]) {
    assert.ok(doc.includes(dimension), `missing signal dimension: ${dimension}`);
  }
  for (const caseId of ["OBS-HEALTH-001", "OBS-FRESHNESS-001", "OBS-CLOCK-UNKNOWN-001", "OBS-COMPLETENESS-001", "OBS-SCOPE-DRIFT-001", "OBS-VERSION-UNKNOWN-001", "OBS-PARTIAL-001", "OBS-TIMEOUT-001"]) {
    assert.ok(doc.includes(caseId), `missing synthetic case: ${caseId}`);
  }
  assert.match(doc, /test specifications, not executed observations/i);
  assert.match(doc, /NOT IMPLEMENTED \/ NOT TESTED/);
});

test("drift and incident records require evidence and human decision boundaries", () => {
  const doc = read(childBPath);
  for (const phrase of ["CONTRACT_DRIFT", "SOURCE_SCHEMA_DRIFT", "PERMISSION_DRIFT", "SCOPE_DRIFT", "TEMPORAL_DRIFT", "EVIDENCE_DRIFT", "OWNER_REVIEW", "recovery criteria", "No automatic adapter upgrade"]) {
    assert.ok(doc.includes(phrase), `missing incident control: ${phrase}`);
  }
  assert.match(doc, /No alerting, incident management, remediation/i);
});

test("continuity addendum preserves the 1364-to-1367 lineage and exactly two children", () => {
  const doc = read(addendumPath);
  assert.match(doc, /SIRI-1364 → SIRI-1365 → SIRI-1366 → SIRI-1367 → Child A \+ Child B/);
  assert.match(doc, /navigation record, not a third child/i);
  assert.match(doc, /No live source, production data, credentials, telemetry/i);
});

test("CI workflow is read-only and runs only deterministic SIRI-1367 contract tests", () => {
  const workflow = read(workflowPath);
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /push:/);
  assert.match(workflow, /permissions:\s*\n\s+contents:\s*read/);
  assert.match(workflow, /node --test scripts\/test-siri-1367-observability-contract\.mjs/);
  assert.doesNotMatch(workflow, /contents:\s*write|pull-requests:\s*write|actions:\s*write|write-all/i);
  assert.doesNotMatch(workflow, /workflow_dispatch|workflow_run|pull_request_target|deploy|auto-merge/i);
});
