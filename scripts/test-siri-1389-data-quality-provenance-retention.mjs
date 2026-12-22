import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1389.md";
const a = "governance/spider-web/nodes/SIRI-1389-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1389-CHILD-B.md";
const continuity = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1389.md";
const workflow = ".github/workflows/siri-1389-data-quality-provenance-retention.yml";

test("parent links exactly two existing child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("data quality and lineage scenarios are represented", () => {
  const d = read(parent) + read(a);
  for (const id of [
    "DATA-REQUIRED-FIELD-MISSING-001",
    "DATA-SOURCE-STALE-001",
    "DATA-DUPLICATE-UNRESOLVED-001",
    "DATA-LINEAGE-GAP-001",
    "DATA-TRANSFORM-UNVERSIONED-001",
    "DATA-RECONCILIATION-VARIANCE-UNEXPLAINED-001",
    "DATA-EXCLUSION-UNDOCUMENTED-001",
    "DATA-DERIVED-VALUE-SOURCE-MISSING-001"
  ]) assert.ok(d.includes(id), id);
  assert.match(d, /reconcil/i);
  assert.match(d, /lineage/i);
  assert.match(d, /synthetic/i);
});

test("retention and access safeguards block unsafe disposition", () => {
  const d = read(parent) + read(b);
  for (const id of [
    "DATA-RETENTION-UNASSIGNED-001",
    "DATA-UNAUTHORIZED-ACCESS-001",
    "DATA-HOLD-IGNORED-001",
    "DATA-DISPOSITION-NO-APPROVAL-001",
    "DATA-INTEGRITY-EVENT-MISSING-001",
    "DATA-RETENTION-REVIEW-OVERDUE-001",
    "DATA-ACCESS-REVIEW-OMITTED-001",
    "DATA-SYNTHETIC-MISLABELLED-PRODUCTION-001"
  ]) assert.ok(d.includes(id), id);
  assert.match(d, /least-privilege/i);
  assert.match(d, /hold/i);
  assert.match(d, /disposition/i);
});

test("continuity addendum is append-only and names upstream", () => {
  const d = read(continuity);
  assert.match(d, /SIRI-1388/);
  assert.match(d, /SIRI-1389/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow is least-privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1389-data-quality-provenance-retention\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
