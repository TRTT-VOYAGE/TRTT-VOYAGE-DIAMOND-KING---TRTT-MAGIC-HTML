# Required Check Policy Inventory

**Status:** PROPOSED INVENTORY TEMPLATE — NOT VERIFIED
**Parent:** PR #327 — CI Validation Evidence Record Template

## Inventory fields
For each protected target branch, record the ruleset/branch-protection source, required status-check context, expected workflow, required review count, code-owner review requirement, stale-review dismissal behavior, merge queue policy, and last verified timestamp.

## Verification rules
- Read the live repository configuration before declaring a check required or optional.
- Distinguish “no check configured” from “check configured but not yet reported”.
- Do not infer branch protection from a green status badge.
- Re-verify after ruleset or workflow changes.
- Never bypass required reviews or checks to make a PR mergeable.

## Acceptance evidence
A future audit should attach the exact configuration snapshot and verify each listed rule against live GitHub settings.

## Limits
No live repository ruleset was queried or captured in this document. This is not a claim about current protection settings. Verification and CI: **NOT TESTED**.
