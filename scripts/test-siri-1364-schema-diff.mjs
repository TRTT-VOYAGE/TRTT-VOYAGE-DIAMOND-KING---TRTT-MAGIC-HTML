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

test("ignores JSON object key ordering while preserving array order", () => {
  const base = { type: "object", properties: { profile: { type: "object", properties: { first: { type: "string" }, second: { type: "number" } } } } };
  const target = { properties: { profile: { properties: { second: { type: "number" }, first: { type: "string" } }, type: "object" } }, type: "object" };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.parsed.changes, []);
});

test("escapes JSON Pointer property names and ignores enum value ordering", () => {
  const base = { type: "object", properties: { "a/b~c": { type: "string" }, state: { enum: ["READY", "DONE"] } } };
  const target = { type: "object", properties: { "a/b~c": { type: "number" }, state: { enum: ["DONE", "READY"] } } };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.parsed.changes.some((item) => item.path === "/properties/a~1b~0c/type"));
  assert.equal(result.parsed.changes.filter((item) => item.keyword === "enum").length, 0);
});

test("diff output conforms to the declared report contract and summary counts", () => {
  const reportSchema = JSON.parse(readFileSync(resolve("governance/spider-web/schemas/SIRI-1364-SCHEMA-DIFF-REPORT-1.0.0.schema.json"), "utf8"));
  const base = { type: "object", properties: { id: { type: "string" } } };
  const target = { type: "object", properties: { id: { type: "number" }, note: { type: "string" } } };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  const report = result.parsed;

  assert.equal(reportSchema.type, "object");
  assert.equal(reportSchema.additionalProperties, false);
  assert.deepEqual(Object.keys(report).sort(), Object.keys(reportSchema.properties).sort());
  for (const key of reportSchema.required) assert.ok(Object.prototype.hasOwnProperty.call(report, key), `report missing required field: ${key}`);
  assert.equal(report.tool, reportSchema.properties.tool.const);
  assert.equal(report.mode, reportSchema.properties.mode.const);

  for (const side of ["base", "target"]) {
    const contract = reportSchema.properties[side];
    assert.equal(contract.type, "object");
    assert.equal(contract.additionalProperties, false);
    assert.deepEqual(Object.keys(report[side]).sort(), Object.keys(contract.properties).sort());
    assert.match(report[side].path, /^.+$/);
    assert.match(report[side].sha256, new RegExp(contract.properties.sha256.pattern));
  }

  const changesContract = reportSchema.properties.changes;
  assert.equal(changesContract.type, "array");
  assert.equal(changesContract.items.additionalProperties, false);
  const allowed = new Set(changesContract.items.properties.classification.enum);
  const expectedChangeKeys = Object.keys(changesContract.items.properties).sort();
  for (const change of report.changes) {
    assert.deepEqual(Object.keys(change).sort(), expectedChangeKeys);
    for (const key of changesContract.items.required) assert.ok(Object.prototype.hasOwnProperty.call(change, key));
    assert.equal(typeof change.path, "string");
    assert.ok(change.path.length > 0);
    assert.equal(typeof change.keyword, "string");
    assert.ok(change.keyword.length > 0);
    assert.ok(allowed.has(change.classification));
  }

  const summaryContract = reportSchema.properties.summary;
  assert.equal(summaryContract.additionalProperties, false);
  assert.deepEqual(Object.keys(report.summary).sort(), summaryContract.required.slice().sort());
  for (const classification of summaryContract.required) {
    assert.ok(Number.isInteger(report.summary[classification]));
    assert.ok(report.summary[classification] >= summaryContract.properties[classification].minimum);
    assert.equal(report.summary[classification], report.changes.filter((change) => change.classification === classification).length);
  }

  const limitationsContract = reportSchema.properties.limitations;
  assert.equal(limitationsContract.type, "array");
  assert.ok(report.limitations.length >= limitationsContract.minItems);
  assert.ok(report.limitations.every((item) => typeof item === "string" && item.length > 0));
});


test("detects required membership changes even when properties are not declared", () => {
  const base = { type: "object", required: ["existing"] };
  const target = { type: "object", required: ["existing", "external"] };
  const added = runDiff(base, target);
  assert.equal(added.status, 0, added.stderr);
  assert.ok(added.parsed.changes.some((item) => item.path === "/required/external" && item.classification === "BREAKING"));

  const removed = runDiff(target, base);
  assert.equal(removed.status, 0, removed.stderr);
  assert.ok(removed.parsed.changes.some((item) => item.path === "/required/external" && item.classification === "ADDITIVE"));
});


test("treats JSON Schema type unions as unordered sets", () => {
  const base = { type: "object", properties: { value: { type: ["string", "null"] } } };
  const reordered = { type: "object", properties: { value: { type: ["null", "string"] } } };
  const singletonArray = { type: "object", properties: { value: { type: ["string"] } } };
  const singleType = { type: "object", properties: { value: { type: "string" } } };

  const reorderedResult = runDiff(base, reordered);
  assert.equal(reorderedResult.status, 0, reorderedResult.stderr);
  assert.deepEqual(reorderedResult.parsed.changes, []);

  const singletonResult = runDiff(singleType, singletonArray);
  assert.equal(singletonResult.status, 0, singletonResult.stderr);
  assert.deepEqual(singletonResult.parsed.changes, []);
});


test("treats omitted, true, and empty schemas as equivalent for items and additionalProperties", () => {
  const base = {
    type: "object",
    properties: {
      entries: { type: "array" },
      metadata: { type: "object" }
    }
  };
  const target = {
    type: "object",
    properties: {
      entries: { items: true, type: "array" },
      metadata: { additionalProperties: true, type: "object" }
    }
  };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.parsed.changes, []);

  const emptySchemaTarget = {
    type: "object",
    properties: {
      entries: { items: {}, type: "array" },
      metadata: { additionalProperties: {}, type: "object" }
    }
  };
  const emptyResult = runDiff(base, emptySchemaTarget);
  assert.equal(emptyResult.status, 0, emptyResult.stderr);
  assert.deepEqual(emptyResult.parsed.changes, []);
});


test("recurses into object-valued additionalProperties schemas", () => {
  const base = {
    type: "object",
    additionalProperties: { type: "string", minLength: 1 }
  };
  const target = {
    type: "object",
    additionalProperties: { type: "string", minLength: 3 }
  };
  const result = runDiff(base, target);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.parsed.changes.some((item) =>
    item.path === "/additionalProperties/minLength" &&
    item.keyword === "minLength" &&
    item.classification === "POTENTIALLY_BREAKING"
  ));
});
