# SIRI-324 — Bulkhead Isolation & Queue Containment

**Lineage:** Expanded from SIRI-300-CHILD-B.  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Purpose
Contain resource exhaustion so a slow or failing component cannot consume all capacity needed by unrelated service paths.

## Child nodes
- [Child A — Resource Pools & Concurrency Limits](../spider-web/nodes/SIRI-324-CHILD-A.md)
- [Child B — Queue Bounds & Load Shedding](../spider-web/nodes/SIRI-324-CHILD-B.md)

## Evidence boundary
Documentation only; no concurrency limits or queue policies changed.

---
Append-only Siri-Jaal node: exactly two children; no deletion.
