import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ledger = JSON.parse(readFileSync(new URL("../genesis/staircase-ledger.json", import.meta.url), "utf8"));
assert.equal(ledger.schema_version, 1);
assert.ok(Array.isArray(ledger.steps) && ledger.steps.length >= 1);

const allowed = new Set(["proposed", "in_progress", "merged", "blocked"]);
const ids = new Set();
const mergeShas = new Set();
const headShas = new Set();
const shaPattern = /^[a-f0-9]{40}$/i;

for (const step of ledger.steps) {
  assert.ok(step.id && typeof step.id === "string", "every step needs a stable id");
  assert.ok(!ids.has(step.id), `duplicate step id: ${step.id}`);
  ids.add(step.id);
  assert.ok(allowed.has(step.status), `invalid status for ${step.id}`);
  assert.ok(step.base_ref && step.base_sha, `missing base evidence for ${step.id}`);
  assert.ok(shaPattern.test(step.base_sha), `invalid base SHA for ${step.id}`);
  assert.ok(step.verification && step.next_gate, `missing gate/evidence for ${step.id}`);
  if (step.head_sha !== null) {
    assert.ok(shaPattern.test(step.head_sha), `invalid head SHA for ${step.id}`);
    assert.ok(!headShas.has(step.head_sha), `duplicate head SHA: ${step.head_sha}`);
    headShas.add(step.head_sha);
  }
  if (step.status === "merged") {
    assert.ok(step.head_sha && step.merge_sha, `merged step ${step.id} needs head and merge SHAs`);
    assert.ok(shaPattern.test(step.merge_sha), `invalid merge SHA for ${step.id}`);
    assert.ok(!mergeShas.has(step.merge_sha), `duplicate merge SHA: ${step.merge_sha}`);
    mergeShas.add(step.merge_sha);
  } else {
    assert.equal(step.merge_sha, null, `unmerged step ${step.id} must not claim a merge SHA`);
  }
}
for (const step of ledger.steps) {
  if (step.parent_id !== null) assert.ok(ids.has(step.parent_id), `missing parent for ${step.id}`);
  const seen = new Set([step.id]);
  let parentId = step.parent_id;
  while (parentId !== null) {
    assert.ok(!seen.has(parentId), `cycle detected at ${parentId}`);
    seen.add(parentId);
    const parent = ledger.steps.find((entry) => entry.id === parentId);
    assert.ok(parent, `missing parent step: ${parentId}`);
    parentId = parent.parent_id;
  }
}
const root = ledger.steps.find((step) => step.id === "GENESIS-000");
assert.equal(root?.status, "merged");
assert.equal(root?.merge_sha, "959df76c875e00fdd4c25310d5945081f1ba2520");
console.log("PASS: staircase ledger evidence is valid, unique, and acyclic.");
