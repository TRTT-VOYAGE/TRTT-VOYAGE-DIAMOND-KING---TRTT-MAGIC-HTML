import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const index = read("../genesis/README.md");
const contract = read("../genesis/spider-web-staircase-operating-contract.md");

assert.match(index, /Spider Web \+ Staircase/i);
assert.match(index, /independent starting point/i);
assert.match(contract, /## 1\. Two growth dimensions/);
assert.match(contract, /### Spider Web: breadth/);
assert.match(contract, /### Staircase: depth/);
assert.match(contract, /## 4\. PR lifecycle/);
assert.match(contract, /## 5\. Merge gates/);
assert.match(contract, /exact PR head SHA/i);
assert.match(contract, /no branch deletion/i);
assert.match(contract, /does not revive, copy, or depend on earlier PR work/i);

console.log("PASS: genesis contract structure and safety gates are present.");
