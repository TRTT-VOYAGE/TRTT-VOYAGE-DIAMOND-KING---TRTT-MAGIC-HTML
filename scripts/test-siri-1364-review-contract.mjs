import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (path) => readFileSync(resolve(root, path), "utf8");
const acceptance = "governance/spider-web/acceptance/";
const fixturePath = acceptance + "SIRI-1364-SCHEMA-CONFORMANCE-CASES.json";
const casesDoc = acceptance + "SIRI-1364-DECISION-AUDIT-RECONCILIATION-TEST-VECTORS.md";
const runbook = acceptance + "SIRI-1364-DECISION-AUDIT-REVIEWER-EXECUTION-RUNBOOK.md";
const workedExample = "governance/spider-web/fixtures/SIRI-1364-SCHEMA-DIFF-REVIEW-WORKED-EXAMPLE.md";
const workflowPath = ".github/workflows/siri-1364-review-contract.yml";

test("synthetic conformance fixture parses and points to an existing schema", () => {
  const fixture = JSON.parse(read(fixturePath));
  assert.equal(fixture.status, "SYNTHETIC_CONFORMANCE_CASES_NOT_EXECUTED");
  assert.ok(fixture.schema, "schema path must be declared");
  assert.ok(existsSync(resolve(root, fixture.schema)), "referenced schema must exist");
  assert.ok(Array.isArray(fixture.cases) && fixture.cases.length > 0);
  assert.ok(Array.isArray(fixture.notes) && fixture.notes.length > 0);
});

test("conformance case identifiers are unique and outcomes are controlled", () => {
  const fixture = JSON.parse(read(fixturePath));
  const ids = fixture.cases.map((item) => item.id);
  const allowed = new Set(["ACCEPT", "REJECT", "ACCEPT_WITH_UNKNOWN", "ACCEPT_WITH_LIMITATION"]);
  assert.equal(new Set(ids).size, ids.length, "duplicate case IDs are not allowed");
  for (const item of fixture.cases) {
    assert.match(item.id, /^[A-Z0-9-]+$/);
    assert.ok(allowed.has(item.expect), `unexpected expected outcome for ${item.id}`);
    assert.ok(typeof item.reason === "string" && item.reason.trim().length > 0);
  }
  for (const requiredId of [
    "VALID-001",
    "MISSING-EVENT-ID-001",
    "WRITE-MODE-001",
    "INVALID-OUTCOME-001",
    "UNKNOWN-FRESHNESS-001",
    "NULL-SOURCE-TIME-001",
    "EXTRA-FIELD-001",
  ]) {
    assert.ok(ids.includes(requiredId), `missing required synthetic case: ${requiredId}`);
  }
});

test("decision record preserves revision binding, evidence, and append-only history", () => {
  const doc = read(acceptance + "SIRI-1364-SCHEMA-DIFF-REVIEW-DECISION-RECORD.md");
  for (const phrase of [
    "Base revision",
    "Target revision",
    "Immutable reference / digest",
    "NOT TESTED",
    "ACCEPT_WITH_MIGRATION",
    "Supersedes",
    "Superseded by",
    "Do not edit historical decisions",
  ]) {
    assert.ok(doc.includes(phrase), `decision record missing: ${phrase}`);
  }
});

test("decision event template includes causal, authority, and integrity fields", () => {
  const doc = read(acceptance + "SIRI-1364-SCHEMA-DECISION-AUDIT-EVENT.md");
  for (const field of [
    "event_id",
    "event_type",
    "occurred_at_utc",
    "recorded_at_utc",
    "actor_authority",
    "prior_event_id",
    "supersedes_event_id",
    "integrity_digest",
  ]) {
    assert.ok(doc.includes(field), `event template missing: ${field}`);
  }
  assert.match(doc, /original remains inspectable/i);
  assert.match(doc, /NOT IMPLEMENTED/i);
});

test("state gate prohibits acceptance with missing or untested mandatory evidence", () => {
  const doc = read(acceptance + "SIRI-1364-SCHEMA-DECISION-STATE-GATE.md");
  assert.match(doc, /Mandatory gate before acceptance/);
  assert.match(doc, /NOT TESTED is not a pass/);
  assert.match(doc, /DEFERRED or UNKNOWN/);
  assert.match(doc, /No state machine.*implemented/i);
});

test("reconciliation vector set contains the declared positive and negative controls", () => {
  const doc = read(casesDoc);
  for (const id of ["P-01", "P-02", "P-03", "P-04"]) {
    assert.ok(doc.includes(id), `missing positive vector ${id}`);
  }
  for (let i = 1; i <= 14; i += 1) {
    const id = `N-${String(i).padStart(2, "0")}`;
    assert.ok(doc.includes(id), `missing negative/uncertainty vector ${id}`);
  }
  assert.match(doc, /SYNTHETIC REVIEW FIXTURES; NOT EXECUTED/);
  assert.match(doc, /No automated test runner/i);
});

test("reviewer runbook preserves the ten-step manual boundary and Owner authority", () => {
  const doc = read(runbook);
  assert.match(doc, /manual operator procedure/i);
  assert.match(doc, /Owner retains approval and merge authority/i);
  assert.match(doc, /Do not use synthetic fixture IDs.*production evidence/i);
  const steps = [...doc.matchAll(/^\d+\.\s+\*\*/gm)].map((match) => match[0]);
  assert.equal(steps.length, 10, "runbook must retain ten numbered execution steps");
  assert.match(doc, /does not execute test vectors/i);
});

test("worked example remains synthetic and cannot imply compatibility approval", () => {
  const doc = read(workedExample);
  assert.match(doc, /SYNTHETIC EXAMPLE ONLY; NOT EXECUTED/);
  assert.match(doc, /SECURITY_BOUNDARY_CHANGE/);
  assert.match(doc, /Illustrative disposition:\*\* BLOCKED/);
  assert.match(doc, /No real source system was inspected/i);
  assert.match(doc, /does not execute schema validation/i);
});

test("CI workflow remains least-privilege and has no deployment or auto-merge path", () => {
  const workflow = read(workflowPath);
  assert.match(workflow, /permissions:\s*\n\s+contents:\s*read/);
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /push:/);
  assert.match(workflow, /branches:\s*\n\s+- main/);
  assert.match(workflow, /node --test scripts\/test-siri-1364-review-contract\.mjs/);
  assert.doesNotMatch(workflow, /contents:\s*write|pull-requests:\s*write|actions:\s*write|write-all/i);
  assert.doesNotMatch(workflow, /workflow_dispatch|workflow_run|pull_request_target|deploy|auto-merge/i);
});


test("CI evidence register distinguishes tested and untested PRs without overstating runtime coverage", () => {
  const register = read(acceptance + "SIRI-1364-CI-EVIDENCE-REGISTER-2026-12-22.md");
  for (const id of ["#416", "#417", "#418", "#419"]) {
    assert.ok(register.includes(id), `evidence register missing ${id}`);
  }
  const rows = register.split("\n");
  for (const [id, result] of [
    ["#416", "CI NOT TESTED"],
    ["#417", "CI NOT TESTED"],
    ["#418", "PASS"],
    ["#419", "PASS"],
  ]) {
    assert.ok(rows.some((line) => line.includes(id) && line.includes(result)), `incorrect evidence classification for ${id}`);
  }
  assert.match(register, /No pull-request workflow run returned for this head SHA/);
  assert.match(register, /do not execute the synthetic schema examples as production validation/i);
  assert.match(register, /Owner retains final authority/i);
});


test("CI evidence register rows bind complete revision and workflow evidence", () => {
  const register = read(acceptance + "SIRI-1364-CI-EVIDENCE-REGISTER-2026-12-22.md");
  const rows = register.split("\n").filter((line) => /^\| #[0-9]+ \|/.test(line));
  assert.equal(rows.length, 4, "register must contain exactly the four declared PR evidence rows");

  const seen = new Set();
  for (const line of rows) {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    assert.equal(cells.length, 6, "each evidence row must preserve all six columns");
    const [pr, change, headSha, mergeSha, workflowEvidence, result] = cells;
    assert.match(pr, /^#[0-9]+$/);
    assert.ok(change.length > 0, "change description must not be empty");
    for (const [label, sha] of [["head", headSha], ["merge", mergeSha]]) {
      assert.ok(sha.startsWith("`") && sha.endsWith("`"), `${label} SHA must be code-formatted`);
      assert.match(sha.slice(1, -1), /^[a-f0-9]{40}$/, `${label} SHA must be a full Git commit identifier`);
    }
    assert.ok(!seen.has(pr), `duplicate PR evidence row: ${pr}`);
    seen.add(pr);

    if (result === "PASS") {
      assert.match(workflowEvidence.replace(/`/g, ""), /Run [0-9]+/);
    } else {
      assert.equal(result, "CI NOT TESTED");
      assert.match(workflowEvidence, /No pull-request workflow run returned for this head SHA/);
    }
  }
});


test("post-merge evidence update preserves cancelled, failed, and successful CI history", () => {
  const record = read(acceptance + "SIRI-1364-CI-EVIDENCE-REGISTER-UPDATE-2026-12-22.md");
  for (const [run, sha, outcome] of [
    ["51121731921", "c4094fb060e84d290f27776611a79f7ef2d1ffcd", "CANCELLED"],
    ["51121828644", "32df0a36bdc1df53231a380504a1af4ae12cf2d0", "FAILURE"],
    ["51121947771", "cd95d0f19b388add4585d32f59c6a18f98cda78f", "PASS"],
  ]) {
    const row = record.split("\\n").find((line) => line.includes(run));
    assert.ok(row, `missing historical workflow run ${run}`);
    assert.ok(row.includes(sha), `run ${run} is not bound to its exact head SHA`);
    assert.ok(row.includes(outcome), `run ${run} has an incorrect outcome label`);
  }
  assert.match(record, /11 tests, 11 pass, 0 fail/);
  assert.match(record, /No production schema validation/i);
  assert.match(record, /does not rewrite the earlier dated register/i);
});


test("CI workflow runs and watches the offline schema-diff contract on PR and main pushes", () => {
  const workflow = read(workflowPath);
  const [pullRequestSection, pushSection] = workflow.split("  push:");
  for (const section of [pullRequestSection, pushSection]) {
    assert.ok(section.includes("scripts/siri-1364-schema-diff.mjs"));
    assert.ok(section.includes("scripts/test-siri-1364-schema-diff.mjs"));
    assert.ok(section.includes("SIRI-1364-SCHEMA-DIFF-SYNTHETIC-BASE.json"));
    assert.ok(section.includes("SIRI-1364-SCHEMA-DIFF-SYNTHETIC-TARGET.json"));
    assert.ok(section.includes("SIRI-1364-SCHEMA-DIFF-REPORT-1.0.0.schema.json"));
  }
  assert.match(workflow, /node --test scripts\/test-siri-1364-review-contract\.mjs scripts\/test-siri-1364-schema-diff\.mjs/);
});


test("schema deprecation policy preserves consumer, evidence, and rollback gates", () => {
  const policy = read("governance/spider-web/acceptance/SIRI-1364-SCHEMA-DEPRECATION-SUNSET-POLICY.md");
  for (const phrase of [
    "PROPOSED — NOT IMPLEMENTED OR EXECUTED",
    "Unknown consumers block removal",
    "immutable schema digest",
    "consumer notice",
    "sunset date, timezone, and effective boundary",
    "rollback plan",
    "append-only",
    "NOT TESTED",
    "does not implement a retirement controller"
  ]) {
    assert.ok(policy.toLowerCase().includes(phrase.toLowerCase()), `policy missing required boundary: ${phrase}`);
  }
});


test("schema validator readiness contract distinguishes execution from design", () => {
  const readiness = read("governance/spider-web/acceptance/SIRI-1364-SCHEMA-VALIDATOR-READINESS.md");
  for (const phrase of [
    "PROPOSED — NO VALIDATOR EXECUTED",
    "Pin schema path, version, and content digest",
    "Pin validator implementation/version",
    "known-good and every documented negative fixture",
    "PASS: pinned validator ran",
    "NOT RUN: no execution evidence exists",
    "BLOCKED: execution could not proceed",
    "NOT TESTED",
    "does not install a validator"
  ]) {
    assert.ok(readiness.toLowerCase().includes(phrase.toLowerCase()), `readiness contract missing boundary: ${phrase}`);
  }
});


test("negative validation catalog distinguishes proposed expectations from executed results", () => {
  const catalog = read("governance/spider-web/acceptance/SIRI-1364-NEGATIVE-VALIDATION-FIXTURE-CATALOG.md");
  for (const phrase of [
    "PROPOSED — SYNTHETIC CASES NOT EXECUTED",
    "MISSING-EVENT-ID-001",
    "INVALID-OUTCOME-001",
    "MALFORMED-TIMESTAMP-001",
    "UNSUPPORTED-VERSION-001",
    "INVALID-EVIDENCE-LOCATOR-001",
    "WRITE-MODE-001",
    "UNKNOWN-FRESHNESS-001",
    "NOT RUN",
    "NOT TESTED"
  ]) assert.ok(catalog.includes(phrase), `negative catalog missing: ${phrase}`);
});

test("CI evidence template binds every result to exact commit and attempt", () => {
  const record = read("governance/spider-web/acceptance/SIRI-1364-CI-VALIDATION-EVIDENCE-RECORD.md");
  for (const phrase of [
    "PROPOSED TEMPLATE — NO RUN CLAIMED",
    "Exact head commit SHA",
    "workflow-definition revision",
    "run ID, and attempt number",
    "SHA-256 digest",
    "A rerun creates a distinct attempt",
    "older head does not validate a newer head",
    "NOT TESTED"
  ]) assert.ok(record.toLowerCase().includes(phrase.toLowerCase()), `evidence template missing: ${phrase}`);
});


test("schema compatibility support window keeps dates, consumers, and rollback explicit", () => {
  const policy = read("governance/spider-web/acceptance/SIRI-1364-SCHEMA-COMPATIBILITY-SUPPORT-WINDOW.md");
  for (const phrase of [
    "PROPOSED — NOT ADOPTED",
    "immutable schema digest",
    "supported version set",
    "sunset date, each with timezone and effective boundary",
    "COMPLETE, PARTIAL, or UNKNOWN",
    "unknown or partial consumer inventory blocks routine retirement",
    "NOT TESTED"
  ]) assert.ok(policy.toLowerCase().includes(phrase.toLowerCase()), `support-window policy missing: ${phrase}`);
});

test("emergency retirement guard requires authority, bounded scope, and append-only reversal", () => {
  const guard = read("governance/spider-web/acceptance/SIRI-1364-EMERGENCY-SCHEMA-RETIREMENT-GUARD.md");
  for (const phrase of [
    "PROPOSED — NOT IMPLEMENTED",
    "explicit authority",
    "bounded scope",
    "does not waive required repository reviews",
    "new append-only decision",
    "remain BLOCKED",
    "NOT TESTED"
  ]) assert.ok(guard.toLowerCase().includes(phrase.toLowerCase()), `emergency guard missing: ${phrase}`);
});


test("SIRI-1364 pull-request and main-push path filters stay identical", () => {
  const workflow = read(workflowPath);
  const lines = workflow.split("\n");
  const pathsFor = (trigger) => {
    const start = lines.findIndex((line) => line === `  ${trigger}:`);
    assert.notEqual(start, -1, `missing ${trigger} trigger`);
    let end = lines.findIndex((line, index) => index > start && /^  [a-z_]+:$/.test(line));
    if (end === -1) end = lines.length;
    const section = lines.slice(start, end);
    const pathsIndex = section.findIndex((line) => line.trim() === "paths:");
    assert.notEqual(pathsIndex, -1, `${trigger} must declare paths`);
    return section.slice(pathsIndex + 1)
      .map((line) => line.match(/^\s+- "([^"]+)"$/)?.[1])
      .filter(Boolean)
      .sort();
  };
  assert.deepEqual(pathsFor("push"), pathsFor("pull_request"),
    "main pushes must watch every path that activates pull-request contract CI");
});
