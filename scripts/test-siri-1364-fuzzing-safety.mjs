import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(`governance/spider-web/acceptance/${name}`, "utf8");

test("fuzzing plan uses synthetic inputs and disables network and writes", () => {
  const text = read("SIRI-1364-SCHEMA-FUZZING-BOUNDARIES.md");
  for (const phrase of ["PROPOSED TEST PLAN — NOT EXECUTED", "synthetic fixtures only", "CPU, memory, payload-size, and execution-time limits", "network and write access disabled", "A timeout is not a pass", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `fuzzing boundary missing: ${phrase}`);
  }
});

test("fuzz corpus contract redacts sensitive data and preserves minimization lineage", () => {
  const text = read("SIRI-1364-FUZZ-CORPUS-RETENTION-REDACTION.md");
  for (const phrase of ["PROPOSED — NOT IMPLEMENTED", "synthetic data only", "Remove secrets and personal data", "approved policy", "legal hold", "link to the original case without overwriting it", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `corpus contract missing: ${phrase}`);
  }
});

test("fuzz budget contract stops safely and never reports incomplete as pass", () => {
  const text = read("SIRI-1364-FUZZ-RESOURCE-BUDGET-STOP-CONDITIONS.md");
  for (const phrase of ["PROPOSED — NOT ADOPTED", "Maximum wall time, CPU budget, memory ceiling", "sandbox escape indicator", "unexpected network access", "A stopped run is INCOMPLETE, not PASS", "Never increase limits automatically", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `fuzz budget contract missing: ${phrase}`);
  }
});
