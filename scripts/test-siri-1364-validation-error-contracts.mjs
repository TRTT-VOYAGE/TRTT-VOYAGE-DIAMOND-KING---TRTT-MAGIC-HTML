import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(`governance/spider-web/acceptance/${name}`, "utf8");

test("validation error taxonomy separates invalid input from validator failure", () => {
  const text = read("SIRI-1364-VALIDATION-ERROR-TAXONOMY.md");
  for (const phrase of ["PROPOSED — NOT IMPLEMENTED", "SCHEMA_REQUIRED", "SCHEMA_TYPE", "SCHEMA_ENUM", "SCHEMA_FORMAT", "SCHEMA_VERSION", "SCHEMA_REFERENCE", "SCHEMA_LIMIT", "VALIDATOR_INTERNAL", "must never be reported as payload rejection", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `error taxonomy missing: ${phrase}`);
  }
});

test("validation error compatibility preserves stable codes and safe unknown handling", () => {
  const text = read("SIRI-1364-VALIDATION-ERROR-COMPATIBILITY.md");
  for (const phrase of ["PROPOSED — NOT IMPLEMENTED", "machine-readable codes", "branch on codes, not message text", "Unknown codes are handled safely", "meaning is never repurposed", "must not leak secrets", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `error compatibility missing: ${phrase}`);
  }
});

test("error observability redacts sensitive data and separates validator failures", () => {
  const text = read("SIRI-1364-VALIDATION-ERROR-OBSERVABILITY.md");
  for (const phrase of ["PROPOSED — NOT ADOPTED", "safe field path", "avoid logging raw payloads", "validator failures separate from invalid-input counts", "Redact identifiers and sensitive values", "dropped-event count", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `error observability missing: ${phrase}`);
  }
});
