import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1370.md";
const childA = "governance/spider-web/nodes/SIRI-1370-CHILD-A.md";
const childB = "governance/spider-web/nodes/SIRI-1370-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1370.md";
const workflow = ".github/workflows/siri-1370-consumer-disposition-contract.yml";

test("parent links exactly two present child nodes", () => {
  const doc = read(parent);
  assert.match(doc, /SIRI-1370-CHILD-A/);
  assert.match(doc, /SIRI-1370-CHILD-B/);
  assert.ok(existsSync(resolve(root, childA)));
  assert.ok(existsSync(resolve(root, childB)));
  assert.equal((doc.match(/Child [AB]:/g) || []).length, 2);
});

test("children link to parent and validation upstream", () => {
  for (const path of [childA, childB]) {
    const doc = read(path);
    assert.match(doc, /SIRI-1370/);
    assert.match(doc, /SIRI-1369/);
  }
});

test("eligibility gate denies unsafe or incompatible results", () => {
  const doc = read(childA);
  for (const token of ["ACCEPTED", "QUARANTINED", "PARTIAL", "UNKNOWN", "EMPTY", "ELIGIBLE", "DENIED"]) {
    assert.ok(doc.includes(token), `missing state: ${token}`);
  }
  for (const fixture of ["CONSUMER-UNKNOWN-001", "CONSUMER-RESULT-QUARANTINED-001", "CONSUMER-EMPTY-NOT-ALLOWED-001", "CONSUMER-SCHEMA-MISMATCH-001", "CONSUMER-STALE-001"]) {
    assert.ok(doc.includes(fixture), `missing fixture: ${fixture}`);
  }
});

test("receipt contract distinguishes acknowledgement, rejection, and unknown", () => {
  const doc = read(childB);
  for (const state of ["ACKNOWLEDGED", "REJECTED", "UNKNOWN", "EXPIRED"]) {
    assert.ok(doc.includes(state), `missing disposition: ${state}`);
  }
  for (const fixture of ["RECEIPT-MISMATCH-001", "RECEIPT-VALID-ACK-001", "RECEIPT-EXPLICIT-REJECT-001", "REPLAY-DUPLICATE-001", "REPLAY-QUARANTINE-BYPASS-001"]) {
    assert.ok(doc.includes(fixture), `missing fixture: ${fixture}`);
  }
});

test("continuity addendum is stacked and append-only", () => {
  const doc = read(addendum);
  assert.match(doc, /SIRI-1364 → SIRI-1365 → SIRI-1366 → SIRI-1367 → SIRI-1368 → SIRI-1369 → SIRI-1370/);
  assert.match(doc, /stacked on PR #460/i);
  assert.match(doc, /Append-only/i);
});

test("workflow is least privilege and runs deterministic contract tests", () => {
  const doc = read(workflow);
  assert.match(doc, /pull_request:/);
  assert.match(doc, /push:/);
  assert.match(doc, /contents:\s*read/);
  assert.match(doc, /node --test scripts\/test-siri-1370-consumer-disposition-contract\.mjs/);
  assert.doesNotMatch(doc, /contents:\s*write|pull-requests:\s*write|write-all|deploy|auto-merge/i);
});
