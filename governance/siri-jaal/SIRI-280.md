# SIRI-280 — Dependency Governance & Supply-Chain Integrity

**Series:** Siri-Jaal  
**Status:** Append-only governance record  
**Theme:** Dependency lifecycle, provenance, and supply-chain risk  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Purpose

Define practical controls for selecting, updating, and reviewing third-party dependencies while preserving traceability and minimizing supply-chain risk.

## Principles

1. Keep a clear inventory of direct and transitive dependencies.
2. Prefer maintained packages from verifiable, authoritative sources.
3. Pin or constrain versions according to the project's reproducibility and security needs.
4. Review release notes and breaking changes before upgrades.
5. Evaluate dependency permissions, install scripts, and transitive impact.
6. Use lockfiles and integrity metadata where the ecosystem supports them.
7. Apply vulnerability advisories with risk-based prioritization and documented remediation.
8. Avoid untrusted package sources and dependency-confusion risks.
9. Record exceptions, owners, and expiry or reassessment dates.
10. Do not claim a dependency is safe merely because no alert was observed.

## Child nodes

- [Child A — Dependency Inventory & Update Discipline](../spider-web/nodes/SIRI-280-CHILD-A.md)
- [Child B — Provenance, Vulnerability & Supply-Chain Controls](../spider-web/nodes/SIRI-280-CHILD-B.md)

## Evidence boundary

This document does not inspect manifests, run dependency scanners, verify signatures, or establish repository-wide supply-chain security.

---
**Siri-Jaal rule:** one Siri parent, exactly two child nodes; append-only; no deletion.
