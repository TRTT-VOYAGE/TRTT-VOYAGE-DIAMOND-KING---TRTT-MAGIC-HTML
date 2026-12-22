import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1390.md";
const a = "governance/spider-web/nodes/SIRI-1390-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1390-CHILD-B.md";
const continuity = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1390.md";
const workflow = ".github/workflows/siri-1390-change-risk-approval.yml";

test("parent contains exactly two child references and files exist", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("intake and impact controls include risk and dependency assessment", () => {
  const d = read(parent) + read(a);
  for (const id of [
    "CHANGE-NO-OWNER-001",
    "CHANGE-IMPACT-NOT-ASSESSED-001",
    "CHANGE-ROLLBACK-UNDEFINED-001",
    "CHANGE-DEPENDENCY-OMITTED-001",
    "CHANGE-RISK-TIER-UNJUSTIFIED-001"
  ]) assert.ok(d.includes(id), id);
  assert.match(d, /risk/i);
  assert.match(d, /dependency/i);
  assert.match(d, /rollback/i);
});

test("approval and release controls block unsafe changes", () => {
  const d = read(parent) + read(b);
  for (const id of [
    "CHANGE-HIGH-RISK-SELF-APPROVED-001",
    "CHANGE-SCOPE-DRIFT-AFTER-APPROVAL-001",
    "CHANGE-TEST-EVIDENCE-MISSING-001",
    "CHANGE-EMERGENCY-NO-RETRO-REVIEW-001",
    "CHANGE-POST-RELEASE-VERIFY-MISSING-001",
    "CHANGE-UNDECLARED-ROLLBACK-TRIGGER-001"
  ]) assert.ok(d.includes(id), id);
  assert.match(d, /independent/i);
  assert.match(d, /retrospective/i);
  assert.match(d, /acceptance criteria/i);
});

test("continuity is additive and records upstream", () => {
  const d = read(continuity);
  assert.match(d, /SIRI-1389/);
  assert.match(d, /SIRI-1390/);
  assert.match(d, /zero deletions/i);
});

test("workflow has read-only permissions and executes tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1390-change-risk-approval\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
