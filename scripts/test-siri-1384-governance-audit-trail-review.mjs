import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1384.md";
const a = "governance/spider-web/nodes/SIRI-1384-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1384-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1384.md";
const workflow = ".github/workflows/siri-1384-governance-audit-trail-review.yml";

test("parent links exactly two present child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("event capture preserves actor, authorizer, failures and history", () => {
  const d = read(parent) + read(a);
  for (const id of ["AUDIT-EVENT-ACTOR-MISSING-001","AUDIT-AUTHORIZER-UNLINKED-001","AUDIT-FAILED-ACTION-OMITTED-001","AUDIT-EVENT-ORDER-CONFLICT-001","AUDIT-EXPORT-NOT-RECORDED-001","AUDIT-DUPLICATE-EVENT-ID-001","AUDIT-PRIOR-STATE-OVERWRITTEN-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /never silently replace/i);
  assert.match(d, /failed, rejected, interrupted/i);
});

test("periodic review discloses population, independence and limitations", () => {
  const d = read(parent) + read(b);
  for (const id of ["AUDIT-POPULATION-UNDEFINED-001","AUDIT-REVIEWER-CONFLICT-001","AUDIT-EXCEPTION-OVERDUE-001","AUDIT-REVIEW-LIMITATION-HIDDEN-001","AUDIT-SAMPLE-BIAS-UNDISCLOSED-001","AUDIT-FINDING-NO-OWNER-001","AUDIT-FOLLOWUP-NO-EVIDENCE-001","AUDIT-CLOSE-WITH-OPEN-EXCEPTION-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /limitations/i);
  assert.match(d, /NOT_VERIFIED/);
});

test("continuity addendum is append-only and references upstream", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1383/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow has read-only permissions and deterministic node tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1384-governance-audit-trail-review\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
