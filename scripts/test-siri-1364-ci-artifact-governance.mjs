import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(`governance/spider-web/acceptance/${name}`, "utf8");

test("check-run lineage binds evidence to exact head, workflow, and attempt", () => {
  const text = read("SIRI-1364-CHECK-RUN-ARTIFACT-LINEAGE.md");
  for (const phrase of ["exact head commit SHA", "run ID, attempt number", "workflow definition revision", "rerun creates a distinct attempt", "older head does not validate a newer head", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `lineage contract missing: ${phrase}`);
  }
});

test("required-check inventory never infers live protection from a green badge", () => {
  const text = read("SIRI-1364-REQUIRED-CHECK-POLICY-INVENTORY.md");
  for (const phrase of ["PROPOSED INVENTORY TEMPLATE — NOT VERIFIED", "ruleset/branch-protection source", "no check configured", "not yet reported", "Do not infer branch protection from a green status badge", "Never bypass required reviews or checks", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `required-check inventory missing: ${phrase}`);
  }
});

test("artifact retention preserves missing and derived evidence distinctions", () => {
  const text = read("SIRI-1364-VALIDATION-ARTIFACT-RETENTION.md");
  for (const phrase of ["PROPOSED — NOT IMPLEMENTED", "exact commit SHA", "unresolved incident", "reported MISSING", "not reconstructed and presented as original", "Derived reports link to their source artifacts", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `retention contract missing: ${phrase}`);
  }
});

test("attestation boundaries do not overclaim trust or cryptographic assurance", () => {
  const text = read("SIRI-1364-VALIDATION-ARTIFACT-ATTESTATION-BOUNDARIES.md");
  for (const phrase of ["PROPOSED — NOT ADOPTED", "subject digest", "trust chain is verified", "Expired, revoked, or unknown trust roots", "unsigned metadata record", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `attestation boundary missing: ${phrase}`);
  }
});

test("required-check drift remains advisory until trusted execution exists", () => {
  const text = read("SIRI-1364-REQUIRED-CHECK-DRIFT-DETECTION.md");
  for (const phrase of ["PROPOSED — NOT IMPLEMENTED", "CHECK_ADDED", "CHECK_REMOVED", "REVIEW_POLICY_CHANGED", "escalated for Owner review", "advisory until its own trusted execution", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `drift contract missing: ${phrase}`);
  }
});

test("merge readiness requires exact-head checks and blocks missing policy evidence", () => {
  const text = read("SIRI-1364-MERGE-READINESS-EVIDENCE-GATE.md");
  for (const phrase of ["PROPOSED — NOT ADOPTED", "Exact PR head SHA", "A missing check is not PASS", "Never self-approve or bypass", "UNKNOWN/BLOCKED", "Owner delegation", "NOT TESTED"]) {
    assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `merge readiness gate missing: ${phrase}`);
  }
});
