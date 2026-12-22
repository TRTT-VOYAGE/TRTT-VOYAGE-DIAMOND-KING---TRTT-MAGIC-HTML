import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1369.md";
const childA = "governance/spider-web/nodes/SIRI-1369-CHILD-A.md";
const childB = "governance/spider-web/nodes/SIRI-1369-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1369.md";
const workflow = ".github/workflows/siri-1369-result-validation-contract.yml";

test("parent links exactly two present child nodes", () => {
  const doc = read(parent);
  assert.match(doc, /SIRI-1369-CHILD-A/);
  assert.match(doc, /SIRI-1369-CHILD-B/);
  assert.ok(existsSync(resolve(root, childA)));
  assert.ok(existsSync(resolve(root, childB)));
  assert.equal((doc.match(/Child [AB]:/g) || []).length, 2);
});

test("children link to parent and bounded-read authorization upstream", () => {
  for (const path of [childA, childB]) {
    const doc = read(path);
    assert.match(doc, /SIRI-1369/);
    assert.match(doc, /SIRI-1368/);
  }
});

test("validation contract distinguishes completeness and invalid outcomes", () => {
  const doc = read(childA);
  for (const state of ["ACCEPTED", "QUARANTINED", "PARTIAL", "EMPTY", "UNKNOWN"]) {
    assert.ok(doc.includes(state), `missing result state: ${state}`);
  }
  for (const fixture of ["RESULT-PROVENANCE-MISMATCH-001", "RESULT-SCHEMA-MISSING-001", "RESULT-TRUNCATED-001", "RESULT-DUPLICATE-001", "RESULT-OVERSIZE-001"]) {
    assert.ok(doc.includes(fixture), `missing validation fixture: ${fixture}`);
  }
});

test("minimization contract excludes secrets and blocks unapproved raw retention", () => {
  const doc = read(childB);
  for (const control of ["allowlist", "tokens", "private keys", "raw payload retention disabled", "MIN-RAW-RETENTION-001", "INTEGRITY-DIGEST-001", "DOWNSTREAM-QUARANTINE-001"]) {
    assert.ok(doc.toLowerCase().includes(control.toLowerCase()), `missing minimization control: ${control}`);
  }
  assert.match(doc, /NOT IMPLEMENTED \/ NOT TESTED/);
});

test("continuity addendum is stacked and append-only", () => {
  const doc = read(addendum);
  assert.match(doc, /SIRI-1364 → SIRI-1365 → SIRI-1366 → SIRI-1367 → SIRI-1368 → SIRI-1369/);
  assert.match(doc, /stacked on the SIRI-1368 branch/i);
  assert.match(doc, /Append-only/i);
});

test("workflow is least privilege and runs only deterministic contract tests", () => {
  const doc = read(workflow);
  assert.match(doc, /pull_request:/);
  assert.match(doc, /push:/);
  assert.match(doc, /contents:\s*read/);
  assert.match(doc, /node --test scripts\/test-siri-1369-result-validation-contract\.mjs/);
  assert.doesNotMatch(doc, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
