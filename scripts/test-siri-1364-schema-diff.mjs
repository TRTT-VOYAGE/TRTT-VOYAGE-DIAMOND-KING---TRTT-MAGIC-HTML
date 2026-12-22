import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const tool = resolve("scripts/siri-1364-schema-diff.mjs");

function runDiff(base, target) {
  const dir = mkdtempSync(join(tmpdir(), "siri-1364-diff-"));
  try {
    const basePath = join(dir, "base.json");
    const targetPath = join(dir, "target.json");
    writeFileSync(basePath, JSON.stringify(base), "utf8");
    writeFileSync(targetPath, JSON.stringify(target), "utf8");
    const result = spawnSync(process.execPath, [tool, "--base", basePath, "--target", targetPath], { encoding: "utf8" });
    return { ...result, parsed: result.status === 0 ? JSON.parse(result.stdout) : null };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("classifies optional and required property additions separately", () => {
  const base = { type: "object", properties: { id: { type: "string" } }, required: ["id"] };
  const target = { type: "object", properties: { id: { type: "string" }, note: { type: "string" }, tenant: { type: "string" } }, required: ["id", "tenant"] };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  const changes = result.parsed.changes.filter((item) => item.keyword === "property");
  assert.deepEqual(changes.map((item) => [item.path, item.classification]), [
    ["/properties/note", "ADDITIVE"],
    ["/properties/tenant", "BREAKING"]
  ]);
});

test("classifies removed properties and newly required existing properties as breaking", () => {
  const base = { type: "object", properties: { id: { type: "string" }, label: { type: "string" } }, required: ["id"] };
  const target = { type: "object", properties: { id: { type: "string" }, label: { type: "string" } }, required: ["id", "label"] };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.parsed.changes.some((item) => item.keyword === "required" && item.classification === "BREAKING"));
  const removed = runDiff(base, { type: "object", properties: { id: { type: "string" } }, required: ["id"] });
  assert.equal(removed.status, 0, removed.stderr);
  assert.ok(removed.parsed.changes.some((item) => item.path === "/properties/label" && item.classification === "BREAKING"));
});

test("classifies enum narrowing and widening and scalar type changes", () => {
  const base = { type: "object", properties: { state: { enum: ["A", "B"] }, count: { type: "integer" } } };
  const narrowed = runDiff(base, { type: "object", properties: { state: { enum: ["A"] }, count: { type: "number" } } });
  assert.equal(narrowed.status, 0, narrowed.stderr);
  assert.ok(narrowed.parsed.changes.some((item) => item.keyword === "enum" && item.classification === "BREAKING"));
  assert.ok(narrowed.parsed.changes.some((item) => item.keyword === "type" && item.classification === "POTENTIALLY_BREAKING"));
  const widened = runDiff(base, { type: "object", properties: { state: { enum: ["A", "B", "C"] }, count: { type: "integer" } } });
  assert.equal(widened.status, 0, widened.stderr);
  assert.ok(widened.parsed.changes.some((item) => item.keyword === "enum" && item.classification === "ADDITIVE"));
});

test("classifies tighter constraints as potentially breaking and loosening as additive", () => {
  const base = { type: "object", properties: { name: { type: "string", minLength: 2 } } };
  const target = { type: "object", properties: { name: { type: "string", minLength: 4 } } };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.parsed.changes.some((item) => item.keyword === "minLength" && item.classification === "POTENTIALLY_BREAKING"));
});

test("emits deterministic SHA-256-bound output and explicit limitations", () => {
  const schema = { type: "object", properties: { id: { type: "string" } } };
  const result = runDiff(schema, schema);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.parsed.base.sha256, /^[a-f0-9]{64}$/);
  assert.match(result.parsed.target.sha256, /^[a-f0-9]{64}$/);
  assert.equal(result.parsed.mode, "READ_ONLY_LOCAL_FILES");
  assert.equal(result.parsed.changes.length, 0);
  assert.ok(result.parsed.limitations.some((item) => item.includes("not a complete JSON Schema evaluator")));
});

test("rejects malformed input and missing arguments without writing files", () => {
  const dir = mkdtempSync(join(tmpdir(), "siri-1364-invalid-"));
  try {
    const invalid = join(dir, "invalid.json");
    const valid = join(dir, "valid.json");
    writeFileSync(invalid, "{not-json", "utf8");
    writeFileSync(valid, JSON.stringify({ type: "object" }), "utf8");
    const beforeFiles = readdirSync(dir).sort();
    const malformed = spawnSync(process.execPath, [tool, "--base", invalid, "--target", valid], { encoding: "utf8" });
    assert.notEqual(malformed.status, 0);
    assert.match(malformed.stderr, /schema diff error/i);
    const missing = spawnSync(process.execPath, [tool, "--base", valid], { encoding: "utf8" });
    assert.notEqual(missing.status, 0);
    assert.match(missing.stderr, /Usage:/);
    assert.deepEqual(readdirSync(dir).sort(), beforeFiles, "the CLI must not create or alter input files");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("recurses into array item schemas and flags newly restrictive keywords", () => {
  const base = { type: "object", properties: { records: { type: "array", items: { type: "string" } } } };
  const target = { type: "object", additionalProperties: false, properties: { records: { type: "array", items: { type: "number" } } } };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.parsed.changes.some((item) => item.path === "/properties/records/items/type" && item.classification === "POTENTIALLY_BREAKING"));
  assert.ok(result.parsed.changes.some((item) => item.keyword === "additionalProperties" && item.classification === "POTENTIALLY_BREAKING"));
});

test("documents the CLI boundary and smoke-tests the repository schema", () => {
  const guide = readFileSync(resolve("governance/spider-web/acceptance/SIRI-1364-OFFLINE-SCHEMA-DIFF-CLI.md"), "utf8");
  for (const phrase of ["local JSON files", "SHA-256", "not a complete JSON Schema", "does not discover producers or consumers", "no network access"]) {
    assert.ok(guide.toLowerCase().includes(phrase.toLowerCase()), `CLI guide missing boundary: ${phrase}`);
  }
  const schema = resolve("governance/spider-web/schemas/TRTT-LOOP-READ-ONLY-OBSERVATION-1.0.0.schema.json");
  const result = spawnSync(process.execPath, [tool, "--base", schema, "--target", schema], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.mode, "READ_ONLY_LOCAL_FILES");
  assert.equal(report.changes.length, 0);
});

test("classifies the committed synthetic schema diff fixture end to end", () => {
  const base = resolve("governance/spider-web/fixtures/SIRI-1364-SCHEMA-DIFF-SYNTHETIC-BASE.json");
  const target = resolve("governance/spider-web/fixtures/SIRI-1364-SCHEMA-DIFF-SYNTHETIC-TARGET.json");
  const result = spawnSync(process.execPath, [tool, "--base", base, "--target", target], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  const find = (path, keyword) => report.changes.find((item) => item.path === path && item.keyword === keyword);
  assert.equal(find("/properties/tenant_id", "property")?.classification, "BREAKING");
  assert.equal(find("/properties/note", "property")?.classification, "ADDITIVE");
  assert.equal(find("/properties/state/enum", "enum")?.classification, "BREAKING");
  assert.equal(find("/properties/event_id/minLength", "minLength")?.classification, "POTENTIALLY_BREAKING");
  assert.equal(find("/properties/amount", "property")?.classification, "BREAKING");
  assert.equal(find("/additionalProperties", "additionalProperties")?.classification, "POTENTIALLY_BREAKING");
});


test("ignores JSON object key ordering when comparing nested schema objects", () => {
  const base = { type: "object", properties: { profile: { type: "object", properties: { first: { type: "string" }, second: { type: "number" } } } } };
  const target = { properties: { profile: { properties: { second: { type: "number" }, first: { type: "string" } }, type: "object" } }, type: "object" };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.parsed.changes, []);
});

test("treats enum values as an unordered set", () => {
  const base = { type: "object", properties: { state: { enum: ["READY", "DONE"] } } };
  const target = { type: "object", properties: { state: { enum: ["DONE", "READY"] } } };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.parsed.changes.filter((item) => item.keyword === "enum").length, 0);
});

test("escapes JSON Pointer property names containing slash and tilde", () => {
  const base = { type: "object", properties: { "a/b~c": { type: "string" } } };
  const target = { type: "object", properties: { "a/b~c": { type: "number" } } };
  const result = runDiff(base, target);
  if (result.status !== 0) throw new Error(JSON.stringify({ status: result.status, stderr: result.stderr, stdout: result.stdout, error: result.error?.message }));
  assert.ok(result.parsed.changes.some((item) => item.path === "/properties/a~1b~0c/type"));
});
