import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(`governance/spider-web/acceptance/${name}`, "utf8");

test("consumer inventory keeps unknown consumers visible and excludes secrets", () => {
  const text = read("SIRI-1364-SCHEMA-CONSUMER-INVENTORY.md");
  for (const phrase of ["PROPOSED — NOT IMPLEMENTED", "evidence-backed and time-stamped", "remain UNKNOWN", "not proof of no usage", "active, dormant, retired, and unverified", "Sensitive endpoints and credentials are excluded", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `consumer inventory missing: ${phrase}`);
  }
});

test("migration readiness blocks unknown critical consumers and failed mandatory gates", () => {
  const text = read("SIRI-1364-SCHEMA-MIGRATION-READINESS.md");
  for (const phrase of ["PROPOSED CHECKLIST — NOT ADOPTED", "unknown critical consumers", "non-production samples", "exact target schema version", "leaves the migration BLOCKED", "rollback unavailable", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `migration readiness missing: ${phrase}`);
  }
});

test("emergency communications require authority and delivery evidence", () => {
  const text = read("SIRI-1364-EMERGENCY-RETIREMENT-COMMUNICATIONS.md");
  for (const phrase of ["PROPOSED — NOT ADOPTED", "approved decision reference", "sender authority", "delivery failures", "Do not claim notification success without delivery evidence", "unauthorized announcement", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `communications plan missing: ${phrase}`);
  }
});

test("emergency reversal preserves history and bounds restoration", () => {
  const text = read("SIRI-1364-EMERGENCY-RETIREMENT-REVERSAL.md");
  for (const phrase of ["PROPOSED — NOT IMPLEMENTED", "original emergency action remains in history", "requires evidence that the original risk is mitigated", "decision authority", "Scope is limited to the versions and consumers explicitly reviewed", "retain restricted or read-only behavior", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `reversal criteria missing: ${phrase}`);
  }
});
