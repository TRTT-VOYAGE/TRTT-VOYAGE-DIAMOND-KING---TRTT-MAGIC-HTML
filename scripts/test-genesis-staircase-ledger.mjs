import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ledger = JSON.parse(readFileSync(new URL("../genesis/staircase-ledger.json", import.meta.url), "utf8"));
assert.equal(ledger.schema_version, 1);
assert.ok(Array.isArray(ledger.steps) && ledger.steps.length >= 1);

const allowed = new Set(["proposed", "in_progress", "merged", "blocked"]);
const ids = new Set();
for (const step of ledger.steps) {
  assert.ok(step.id && typeof step.id === "string", "every step needs a stable id");
  assert.ok(!ids.has(step.id), `duplicate step id: ${step.id}`);
  ids.add(step.id);
  assert.ok(allowed.has(step.status), `invalid status for ${step.id}`);
  assert.ok(step.base_ref && step.base_sha, `missing base evidence for ${step.id}`);
  assert.ok(step.verification && step.next_gate, `missing gate/evidence for ${step.id}`);
  if (step.status === "merged") {
    assert.ok(step.head_sha && step.merge_sha, `merged step ${step.id} needs head and merge SHAs`);
  }
}
for (const step of ledger.steps) {
  if (step.parent_id !== null) assert.ok(ids.has(step.parent_id), `missing parent for ${step.id}`);
}
const root = ledger.steps.find((step) => step.id === "GENESIS-000");
assert.equal(root?.status, "merged");
assert.equal(root?.merge_sha, "959df76c875e00fdd4c25310d5945081f1ba2520");
console.log("PASS: staircase ledger records lineage, evidence, and merge gates.");
