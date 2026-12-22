import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const schemaPath = "governance/spider-web/schemas/SIRI-1364-SCHEMA-SUNSET-DECISION-RECORD-1.0.0.schema.json";
const schema = JSON.parse(readFileSync(resolve(process.cwd(), schemaPath), "utf8"));

test("sunset decision schema requires immutable identity and all decision gates", () => {
  for (const key of [
    "record_id", "schema_family", "schema_version", "schema_digest",
    "recorded_at_utc", "successor", "consumer_inventory", "notice",
    "sunset", "rollback", "disposition", "limitations"
  ]) {
    assert.ok(schema.required.includes(key), `missing required decision field: ${key}`);
    assert.ok(Object.hasOwn(schema.properties, key), `missing declared property: ${key}`);
  }
  assert.equal(schema.additionalProperties, false);
  assert.match(schema.properties.schema_digest.pattern, /64/);
});

test("unknown or partial consumer inventory remains explicit and cannot be relabeled complete", () => {
  const inventory = schema.properties.consumer_inventory;
  assert.equal(inventory.additionalProperties, false);
  assert.deepEqual(inventory.properties.status.enum, ["COMPLETE", "PARTIAL", "UNKNOWN"]);
  assert.ok(inventory.required.includes("unknown_consumer_risk"));
  assert.ok(inventory.required.includes("known_consumers"));
});

test("notice, sunset, rollback, and limitations cannot be silently omitted", () => {
  for (const [name, required] of [
    ["notice", ["status", "issued_at_utc", "migration_window"]],
    ["sunset", ["date", "timezone", "effective_boundary"]],
    ["rollback", ["plan", "read_only_retention"]]
  ]) {
    assert.equal(schema.properties[name].additionalProperties, false);
    for (const field of required) assert.ok(schema.properties[name].required.includes(field));
  }
  assert.equal(schema.properties.limitations.minItems, 1);
});

test("record dispositions remain non-executing and do not imply retirement approval", () => {
  assert.deepEqual(schema.properties.disposition.enum, ["PROPOSED", "DEFERRED", "BLOCKED", "REVIEW_REQUIRED"]);
  assert.match(schema.description, /does not authorize or execute schema retirement/i);
  assert.match(schema.properties.recorded_at_utc.format, /date-time/);
});
