import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const graph = JSON.parse(readFileSync(new URL("../genesis/spider-web-graph.json", import.meta.url), "utf8"));
assert.equal(graph.schema_version, 1);
assert.equal(graph.root_node, "GENESIS-000");
assert.ok(Array.isArray(graph.nodes) && graph.nodes.length >= 1);

const ids = new Set();
for (const node of graph.nodes) {
  assert.ok(node.id && typeof node.id === "string", "every node needs a stable id");
  assert.ok(!ids.has(node.id), `duplicate node id: ${node.id}`);
  ids.add(node.id);
  assert.ok(node.kind && node.status && node.scope, `node ${node.id} is incomplete`);
}
assert.ok(ids.has(graph.root_node), "root node must exist");
for (const node of graph.nodes) {
  if (node.parent_id !== null) assert.ok(ids.has(node.parent_id), `missing parent for ${node.id}`);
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
console.log("PASS: Spider Web graph IDs, parents, and acyclic lineage are valid.");
