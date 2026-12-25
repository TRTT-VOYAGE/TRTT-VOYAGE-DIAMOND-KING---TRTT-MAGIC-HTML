import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const graph = readJson("../genesis/spider-web-graph.json");
const ledger = readJson("../genesis/staircase-ledger.json");

assert.equal(graph.schema_version, 1);
assert.equal(ledger.schema_version, 1);
assert.equal(graph.root_node, "GENESIS-000");
assert.ok(Array.isArray(graph.nodes) && graph.nodes.length >= 1);
assert.ok(Array.isArray(ledger.steps), "ledger steps must be an array");

const ledgerById = new Map(ledger.steps.map((step) => [step.id, step]));
const ids = new Set();
const allowedStatuses = new Set(["proposed", "in_progress", "merged", "blocked"]);

for (const node of graph.nodes) {
  assert.ok(node.id && typeof node.id === "string", "every node needs a stable id");
  assert.ok(!ids.has(node.id), `duplicate node id: ${node.id}`);
  ids.add(node.id);
  assert.ok(node.kind && node.scope, `node ${node.id} is incomplete`);
  assert.ok(allowedStatuses.has(node.status), `invalid graph status for ${node.id}`);
  if (node.status === "merged" || ledgerById.has(node.id)) {
    const step = ledgerById.get(node.id);
    assert.ok(step, `graph node ${node.id} needs a matching ledger step`);
    assert.equal(step.status, node.status, `status mismatch for ${node.id}`);
    assert.equal(step.parent_id, node.parent_id, `parent mismatch for ${node.id}`);
  }
}
assert.ok(ids.has(graph.root_node), "root node must exist");
const roots = graph.nodes.filter((node) => node.parent_id === null);
assert.equal(roots.length, 1, "graph must contain exactly one parentless root");
assert.equal(roots[0].id, graph.root_node, "root_node must identify the only parentless root");
assert.equal(roots[0].kind, "foundation", "root node must be a foundation node");

for (const step of ledger.steps) {
  const node = graph.nodes.find((entry) => entry.id === step.id);
  assert.ok(node, `ledger step ${step.id} needs a graph node`);
  assert.equal(node.status, step.status, `ledger/graph status mismatch for ${step.id}`);
  assert.equal(node.parent_id, step.parent_id, `ledger/graph parent mismatch for ${step.id}`);
}

for (const node of graph.nodes) {
  const seen = new Set([node.id]);
  let parentId = node.parent_id;
  while (parentId !== null) {
    assert.ok(!seen.has(parentId), `cycle detected at ${parentId}`);
    seen.add(parentId);
    const parent = graph.nodes.find((entry) => entry.id === parentId);
    assert.ok(parent, `missing parent node: ${parentId}`);
    parentId = parent.parent_id;
  }
}
console.log("PASS: Spider Web graph and staircase ledger agree on lifecycle and lineage.");
