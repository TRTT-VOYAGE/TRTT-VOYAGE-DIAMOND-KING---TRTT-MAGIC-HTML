import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
const read = (p) => readFileSync(resolve(process.cwd(), p), "utf8");
const parent = "governance/siri-jaal/SIRI-1392.md";
const a = "governance/spider-web/nodes/SIRI-1392-CHILD-A.md";
const b = "governance/spider-web/nodes/SIRI-1392-CHILD-B.md";
const continuity = "governance/spider-web/CONTINUITY-ADDENDUM-SIRI-1392.md";
const workflow = ".github/workflows/siri-1392-incident-response-resilience.yml";

test("parent links exactly two existing children", () => {
 const d=read(parent); assert.ok(existsSync(resolve(process.cwd(),a))); assert.ok(existsSync(resolve(process.cwd(),b)));
 assert.equal((d.match(/Child [AB]:/g)||[]).length,2);
});
test("triage preserves facts, severity and evidence custody", () => {
 const d=read(parent)+read(a);
 for(const id of ["INCIDENT-NO-OWNER-001","INCIDENT-SEVERITY-UNJUSTIFIED-001","INCIDENT-EVIDENCE-CUSTODY-GAP-001","INCIDENT-SUPPLIER-DEPENDENCY-OMITTED-001","INCIDENT-FACT-HYPOTHESIS-CONFLATED-001"]) assert.ok(d.includes(id),id);
 assert.match(d,/custody/i); assert.match(d,/hypotheses/i);
});
test("recovery and communications require validation and ownership", () => {
 const d=read(parent)+read(b);
 for(const id of ["INCIDENT-COMMS-UNAUTHORIZED-001","INCIDENT-RECOVERY-UNVALIDATED-001","INCIDENT-LESSON-NO-OWNER-001","INCIDENT-DATA-INTEGRITY-UNCONFIRMED-001","INCIDENT-RESIDUAL-RISK-UNACCEPTED-001"]) assert.ok(d.includes(id),id);
 assert.match(d,/acceptance criteria/i); assert.match(d,/append-only/i);
});
test("continuity is additive and records upstream", () => {
 const d=read(continuity); assert.match(d,/SIRI-1391/); assert.match(d,/SIRI-1392/); assert.match(d,/zero deletions/i);
});
test("workflow permissions are read-only and tests are deterministic", () => {
 const d=read(workflow); assert.match(d,/contents: read/);
 assert.match(d,/node --test scripts\/test-siri-1392-incident-response-resilience\.mjs/);
 assert.doesNotMatch(d,/contents: write|pull-requests: write|secrets\./i);
});