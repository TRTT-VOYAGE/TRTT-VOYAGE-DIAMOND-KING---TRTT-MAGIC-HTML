import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const parent = "governance/siri-jaal/SIRI-1386.md";
const a = "governance/spider-web/nodes/SIRI-1386-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1386-CHILD-B.md";
const addendum = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1386.md";
const workflow = ".github/workflows/siri-1386-assurance-reporting-disclosure.yml";

test("parent links exactly two existing Spider Web child nodes", () => {
  const d = read(parent);
  assert.ok(existsSync(resolve(root, a)));
  assert.ok(existsSync(resolve(root, b)));
  assert.equal((d.match(/Child [AB]:/g) || []).length, 2);
});

test("report integrity covers evidence, qualifications and adverse findings", () => {
  const d = read(parent) + read(a);
  for (const id of ["REPORT-EVIDENCE-UNLINKED-001","REPORT-POPULATION-OMITTED-001","REPORT-ADVERSE-FINDING-SUPPRESSED-001","REPORT-SELF-APPROVAL-001","REPORT-SOURCE-STALE-001","REPORT-RECONCILIATION-FAILED-001","REPORT-PLANNED-CONTROL-AS-OPERATING-001","REPORT-UNVERSIONED-METRIC-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /evidence/i);
  assert.match(d, /limitations/i);
  assert.match(d, /correction/i);
});

test("distribution and stakeholder response preserve authorization and history", () => {
  const d = read(parent) + read(b);
  for (const id of ["REPORT-UNAUTHORIZED-RECIPIENT-001","REPORT-RELEASE-NO-APPROVAL-001","REPORT-MATERIAL-ERROR-001","REPORT-CHALLENGE-UNANSWERED-001","REPORT-CORRECTION-RECIPIENT-OMITTED-001","REPORT-UNAPPROVED-CHANNEL-001","REPORT-CHALLENGE-NEW-EVIDENCE-001","REPORT-RETENTION-UNDEFINED-001"]) assert.ok(d.includes(id), id);
  assert.match(d, /recipient/i);
  assert.match(d, /supersession/i);
});

test("continuity addendum is append-only and names upstream", () => {
  const d = read(addendum);
  assert.match(d, /SIRI-1385/);
  assert.match(d, /SIRI-1386/);
  assert.match(d, /append-only/i);
  assert.match(d, /zero deletions/i);
});

test("workflow is least-privilege and runs deterministic tests", () => {
  const d = read(workflow);
  assert.match(d, /contents: read/);
  assert.match(d, /node --test scripts\/test-siri-1386-assurance-reporting-disclosure\.mjs/);
  assert.doesNotMatch(d, /contents: write|pull-requests: write|secrets\./i);
});
