import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (path) => readFileSync(resolve(root, path), "utf8");
const parentPath = "governance/siri-jaal/SIRI-1365.md";
const childAPath = "governance/spider-web/nodes/SIRI-1365-CHILD-A.md";
const childBPath = "governance/spider-web/nodes/SIRI-1365-CHILD-B.md";
const addendumPath = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1365.md";
const workflowPath = ".github/workflows/siri-1365-adapter-contract.yml";

test("SIRI-1365 parent links to exactly two existing child nodes", () => {
  const parent = read(parentPath);
  assert.match(parent, /\[SIRI-1365-CHILD-A\]\(\.\.\/spider-web\/nodes\/SIRI-1365-CHILD-A\.md\)/);
  assert.match(parent, /\[SIRI-1365-CHILD-B\]\(\.\.\/spider-web\/nodes\/SIRI-1365-CHILD-B\.md\)/);
  assert.equal((parent.match(/Child [AB]:/g) || []).length, 2);
  assert.ok(existsSync(resolve(root, childAPath)));
  assert.ok(existsSync(resolve(root, childBPath)));
});

test("both child nodes link back to the same parent and upstream contract", () => {
  for (const path of [childAPath, childBPath]) {
    const doc = read(path);
    assert.match(doc, /\[SIRI-1365\]\(\.\.\/\.\.\/siri-jaal\/SIRI-1365\.md\)/);
    assert.match(doc, /\[SIRI-1364\]\(\.\.\/\.\.\/siri-jaal\/SIRI-1364\.md\)/);
  }
});

test("capability manifest requires identity, scope, read permissions, and bounded retrieval", () => {
  const doc = read(childAPath);
  for (const field of [
    "adapter_id",
    "contract_version",
    "source_system",
    "resource_scope",
    "maintainer",
    "operations",
    "prohibited_operations",
    "auth_reference",
    "effective_permissions_evidence",
    "limits",
    "pagination_model",
    "source_version",
    "timestamp_semantics",
    "limitations",
  ]) {
    assert.ok(doc.includes(field), `missing manifest field: ${field}`);
  }
  assert.match(doc, /UNKNOWN/);
  assert.match(doc, /NOT TESTED/);
  assert.match(doc, /tokens, passwords, private keys, cookies, or credential values/i);
});

test("compatibility contract classifies breaking, identity, temporal, and unknown changes", () => {
  const doc = read(childBPath);
  for (const classification of [
    "ADDITIVE",
    "BREAKING",
    "IDENTITY_BREAK",
    "RETRIEVAL_CONTRACT_CHANGE",
    "TEMPORAL_SEMANTICS_CHANGE",
    "DEPRECATION_PENDING",
  ]) {
    assert.ok(doc.includes(classification), `missing compatibility classification: ${classification}`);
  }
  for (const state of [
    "PROPOSED",
    "UNDER_REVIEW",
    "ACCEPTED_FOR_TEST",
    "VERIFIED_FOR_DECLARED_SCOPE",
    "DEPRECATED",
    "RETIRED",
  ]) {
    assert.ok(doc.includes(state), `missing lifecycle state: ${state}`);
  }
  assert.match(doc, /No lifecycle state is inferred/i);
  assert.match(doc, /NOT TESTED \/ NOT IMPLEMENTED/);
});

test("continuity addendum records parent-child lineage without claiming runtime integration", () => {
  const doc = read(addendumPath);
  assert.match(doc, /SIRI-1360 → SIRI-1364 → SIRI-1365 → Child A \+ Child B/);
  assert.match(doc, /navigation record, not a third child/i);
  assert.match(doc, /does not create an adapter, credential, source connection, or runtime integration/i);
  assert.match(doc, /NOT IMPLEMENTED \/ NOT TESTED/);
});

test("CI workflow is read-only and runs only the SIRI-1365 static contract tests", () => {
  const workflow = read(workflowPath);
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /push:/);
  assert.match(workflow, /branches:\s*\n\s+- main/);
  assert.match(workflow, /permissions:\s*\n\s+contents:\s*read/);
  assert.match(workflow, /node --test scripts\/test-siri-1365-adapter-contract\.mjs/);
  assert.doesNotMatch(workflow, /contents:\s*write|pull-requests:\s*write|actions:\s*write|write-all/i);
  assert.doesNotMatch(workflow, /workflow_dispatch|workflow_run|pull_request_target|deploy|auto-merge/i);
});
