# SIRI-280 — Child A: Dependency Inventory & Update Discipline

**Parent:** [SIRI-280 — Dependency Governance & Supply-Chain Integrity](../../siri-jaal/SIRI-280.md)  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Objective

Make dependency selection and maintenance explicit, reviewable, and reproducible.

## Inventory and lifecycle

- Identify package managers, manifests, lockfiles, and generated dependency metadata.
- Distinguish direct dependencies from transitive dependencies.
- Record package purpose and criticality for important runtime or build dependencies.
- Prefer supported versions and documented upgrade paths.
- Review release notes, compatibility, and breaking changes before upgrades.
- Avoid unbounded version ranges where they undermine reproducibility.
- Remove unused dependencies only through a separately authorized, reviewed change; this node itself performs no removals.
- Document temporary pins and exceptions with an owner and reassessment date.

## Verification

A written inventory policy is not proof of an accurate inventory. Repository manifests, lockfiles, and update automation remain NOT REVIEWED / NOT TESTED by this documentation change.
