import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const path = "governance/spider-web/acceptance/SIRI-1364-EMERGENCY-RETIREMENT-REVERSAL.md";
const text = readFileSync(path, "utf8");

test("emergency retirement reversal stays explicitly proposed and unimplemented", () => {
  assert.match(text, /^\*\*Status:\*\* PROPOSED — NOT IMPLEMENTED/m);
  assert.match(text, /No retirement controller or reversal workflow is implemented/i);
  assert.match(text, /Runtime and security validation:\s*\*\*NOT TESTED\*\*/i);
});

test("reversal preserves original decision history and requires evidence", () => {
  assert.match(text, /original emergency action remains in history/i);
  assert.match(text, /requires evidence that the original risk is mitigated/i);
  assert.match(text, /decision authority/i);
});

test("uncertain or partial restoration remains bounded", () => {
  assert.match(text, /Scope is limited to the versions and consumers explicitly reviewed/i);
  assert.match(text, /retain restricted or read-only behavior/i);
  assert.match(text, /does not automatically restore consumer trust/i);
});

test("synthetic acceptance cases include missing authority and incompatibility", () => {
  assert.match(text, /justified reversal, partial reversal, missing authority, unresolved risk, and consumer incompatibility/i);
});
