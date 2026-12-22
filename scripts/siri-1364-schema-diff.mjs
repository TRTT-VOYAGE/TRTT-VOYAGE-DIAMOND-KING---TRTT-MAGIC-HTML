#!/usr/bin/env node
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const usage = "Usage: node scripts/siri-1364-schema-diff.mjs --base <schema.json> --target <schema.json>";

function argumentsFrom(argv) {
  const values = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (key !== "--base" && key !== "--target") {
      throw new Error(usage);
    }
    const value = argv[index + 1];
    if (!value || value.startsWith("--")) throw new Error(usage);
    if (values[key]) throw new Error(`Duplicate argument: ${key}`);
    values[key] = value;
    index += 1;
  }
  if (!values["--base"] || !values["--target"]) throw new Error(usage);
  return { basePath: resolve(values["--base"]), targetPath: resolve(values["--target"]) };
}

function readSchema(path) {
  const raw = readFileSync(path, "utf8");
  const schema = JSON.parse(raw);
  if (!schema || typeof schema !== "object" || Array.isArray(schema)) {
    throw new Error(`Schema root must be a JSON object: ${path}`);
  }
  return { schema, raw };
}

function digest(raw) {
  return createHash("sha256").update(raw, "utf8").digest("hex");
}

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])]));
  }
  return value;
}
function same(left, right) {
  return JSON.stringify(canonical(left)) === JSON.stringify(canonical(right));
}

function pointer(path, key) {
  const escaped = String(key).replace(/~/g, "~0").replace(/\//g, "~1");
  return `${path}/${escaped}`;
}

function compareEnum(before, after) {
  if (!Array.isArray(before) || !Array.isArray(after)) return "SEMANTIC_CHANGE";
  const oldValues = new Set(before.map((value) => JSON.stringify(canonical(value))));
  const newValues = new Set(after.map((value) => JSON.stringify(canonical(value))));
  const narrowed = [...newValues].every((value) => oldValues.has(value));
  const widened = [...oldValues].every((value) => newValues.has(value));
  if (narrowed && widened) return "UNCHANGED";
  if (narrowed) return "BREAKING";
  if (widened) return "ADDITIVE";
  return "SEMANTIC_CHANGE";
}

function sameType(left, right) {
  const values = (value) => new Set(Array.isArray(value) ? value : [value]);
  const oldTypes = values(left);
  const newTypes = values(right);
  return oldTypes.size === newTypes.size && [...oldTypes].every((value) => newTypes.has(value));
}

function isUnconstrainedSchema(value) {
  return value === undefined || value === true || (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.keys(value).length === 0
  );
}

function sameKeyword(keyword, before, after) {
  if (before === undefined && after === undefined) return true;
  if (keyword === "type") return sameType(before, after);
  if (keyword === "enum") return compareEnum(before, after) === "UNCHANGED";
  if (keyword === "additionalProperties" || keyword === "items") {
    if (isUnconstrainedSchema(before) && isUnconstrainedSchema(after)) return true;
  }
  return same(before, after);
}
function classifyKeyword(keyword, before, after) {
  if (keyword === "enum") {
    if (!Array.isArray(before) && Array.isArray(after)) return "POTENTIALLY_BREAKING";
    if (Array.isArray(before) && !Array.isArray(after)) return "ADDITIVE";
    return compareEnum(before, after);
  }
  if (keyword === "type" || keyword === "const") return "POTENTIALLY_BREAKING";
  if (keyword === "additionalProperties") {
    if ((before === true || before === undefined) && after === false) return "POTENTIALLY_BREAKING";
    if (before === false && (after === true || after === undefined)) return "ADDITIVE";
    return "SEMANTIC_CHANGE";
  }
  const tighterWhenGreater = new Set(["minimum", "exclusiveMinimum", "minLength", "minItems", "minProperties"]);
  const tighterWhenSmaller = new Set(["maximum", "exclusiveMaximum", "maxLength", "maxItems", "maxProperties"]);
  if (tighterWhenGreater.has(keyword) && before === undefined && typeof after === "number") return "POTENTIALLY_BREAKING";
  if (tighterWhenGreater.has(keyword) && typeof before === "number" && after === undefined) return "ADDITIVE";
  if (tighterWhenGreater.has(keyword) && typeof before === "number" && typeof after === "number") {
    return after > before ? "POTENTIALLY_BREAKING" : "ADDITIVE";
  }
  if (tighterWhenSmaller.has(keyword) && before === undefined && typeof after === "number") return "POTENTIALLY_BREAKING";
  if (tighterWhenSmaller.has(keyword) && typeof before === "number" && after === undefined) return "ADDITIVE";
  if (tighterWhenSmaller.has(keyword) && typeof before === "number" && typeof after === "number") {
    return after < before ? "POTENTIALLY_BREAKING" : "ADDITIVE";
  }
  return "SEMANTIC_CHANGE";
}
function diffSchemas(base, target) {
  const changes = [];
  const add = (path, keyword, before, after, classification) => {
    changes.push({ path: path || "/", keyword, before: before ?? null, after: after ?? null, classification });
  };

  function walk(oldNode, newNode, currentPath) {
    const oldProps = oldNode.properties && typeof oldNode.properties === "object" ? oldNode.properties : {};
    const newProps = newNode.properties && typeof newNode.properties === "object" ? newNode.properties : {};
    const names = [...new Set([...Object.keys(oldProps), ...Object.keys(newProps)])].sort();

    for (const name of names) {
      const fieldPath = pointer(pointer(currentPath, "properties"), name);
      const hadOld = Object.prototype.hasOwnProperty.call(oldProps, name);
      const hasNew = Object.prototype.hasOwnProperty.call(newProps, name);
      if (!hadOld) {
        const required = Array.isArray(newNode.required) && newNode.required.includes(name);
        add(fieldPath, "property", null, newProps[name], required ? "BREAKING" : "ADDITIVE");
      } else if (!hasNew) {
        add(fieldPath, "property", oldProps[name], null, "BREAKING");
      } else if (oldProps[name] && newProps[name] && typeof oldProps[name] === "object" && typeof newProps[name] === "object") {
        walk(oldProps[name], newProps[name], fieldPath);
      } else if (!same(oldProps[name], newProps[name])) {
        add(fieldPath, "property", oldProps[name], newProps[name], "SEMANTIC_CHANGE");
      }
    }

    const oldRequired = new Set(Array.isArray(oldNode.required) ? oldNode.required : []);
    const newRequired = new Set(Array.isArray(newNode.required) ? newNode.required : []);
    for (const name of [...new Set([...oldRequired, ...newRequired])].sort()) {
      if (oldRequired.has(name) !== newRequired.has(name)) {
        add(pointer(pointer(currentPath, "required"), name), "required", oldRequired.has(name), newRequired.has(name), newRequired.has(name) ? "BREAKING" : "ADDITIVE");
      }
    }

    const handled = new Set(["properties", "required"]);
    const metadata = new Set(["$schema", "$id", "$comment", "title", "description", "examples", "default", "deprecated", "readOnly", "writeOnly"]);
    const keywords = [...new Set([...Object.keys(oldNode), ...Object.keys(newNode)])].sort();
    for (const keyword of keywords) {
      if (handled.has(keyword) || metadata.has(keyword)) continue;
      const hasOld = Object.prototype.hasOwnProperty.call(oldNode, keyword);
      const hasNew = Object.prototype.hasOwnProperty.call(newNode, keyword);
      if (sameKeyword(keyword, hasOld ? oldNode[keyword] : undefined, hasNew ? newNode[keyword] : undefined)) continue;
      if (
        (keyword === "items" || keyword === "additionalProperties") &&
        hasOld && hasNew &&
        oldNode[keyword] && newNode[keyword] &&
        typeof oldNode[keyword] === "object" && !Array.isArray(oldNode[keyword]) &&
        typeof newNode[keyword] === "object" && !Array.isArray(newNode[keyword])
      ) {
        walk(oldNode[keyword], newNode[keyword], pointer(currentPath, keyword));
      } else {
        const classification = classifyKeyword(keyword, hasOld ? oldNode[keyword] : undefined, hasNew ? newNode[keyword] : undefined);
        add(pointer(currentPath, keyword), keyword, oldNode[keyword], newNode[keyword], classification);
      }
    }
  }

  walk(base, target, "");
  const order = ["BREAKING", "POTENTIALLY_BREAKING", "SEMANTIC_CHANGE", "ADDITIVE"];
  changes.sort((a, b) => a.path.localeCompare(b.path) || a.keyword.localeCompare(b.keyword));
  return {
    changes,
    summary: Object.fromEntries(order.map((label) => [label, changes.filter((item) => item.classification === label).length]))
  };
}

try {
  const { basePath, targetPath } = argumentsFrom(process.argv.slice(2));
  const base = readSchema(basePath);
  const target = readSchema(targetPath);
  const result = diffSchemas(base.schema, target.schema);
  process.stdout.write(JSON.stringify({
    tool: "SIRI-1364 offline JSON Schema structural diff",
    mode: "READ_ONLY_LOCAL_FILES",
    base: { path: basePath, sha256: digest(base.raw) },
    target: { path: targetPath, sha256: digest(target.raw) },
    ...result,
    limitations: [
      "Structural comparison only; this is not a complete JSON Schema evaluator.",
      "References, conditional schemas, composition keywords, and consumer compatibility are not resolved.",
      "No production schemas, remote sources, migrations, or runtime systems are accessed.",
      "Classifications are review signals, not approval or migration decisions."
    ]
  }, null, 2) + "\n");
} catch (error) {
  process.stderr.write(`SIRI-1364 schema diff error: ${error.message}\n`);
  process.exitCode = 1;
}
