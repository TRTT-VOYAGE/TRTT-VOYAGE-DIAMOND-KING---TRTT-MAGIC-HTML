# SIRI-272 — Configuration & Environment Separation

**Series:** Siri-Jaal  
**Status:** Append-only governance record  
**Theme:** Configuration management and environment boundaries  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Purpose

Establish clear practices for managing configuration safely across development, staging, and production without mixing secrets, assumptions, or environment-specific behavior.

## Principles

1. Keep environment-specific configuration explicit and separately scoped.
2. Keep credentials and secrets out of source control, documentation examples, logs, and client-side bundles.
3. Validate required configuration at startup or deployment boundaries.
4. Provide safe, non-secret defaults only where their behavior is understood.
5. Document configuration ownership, expected format, and operational impact.
6. Treat configuration changes as reviewable changes with traceable provenance.
7. Prevent development or test settings from silently reaching production.
8. Rotate exposed credentials through the appropriate owner-controlled process; never copy secrets into issue or PR text.
9. Record whether a setting is configured, validated, deployed, and operational as distinct states.

## Child nodes

- [Child A — Environment Profiles & Configuration Validation](../spider-web/nodes/SIRI-272-CHILD-A.md)
- [Child B — Secret Boundaries & Change Governance](../spider-web/nodes/SIRI-272-CHILD-B.md)

## Evidence boundary

This document is governance guidance only. It does not inspect repository secrets, configure deployment environments, validate live settings, or certify secret-management controls.

---
**Siri-Jaal rule:** one Siri parent, exactly two child nodes; append-only; no deletion.
