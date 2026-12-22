# SIRI-1232 — Child B: Integrity Failure Triage & Evidence Disposition

- Parent: [SIRI-1232](../../siri-jaal/SIRI-1232.md)
- Upstream lineage: [SIRI-1084-CHILD-B](./SIRI-1084-CHILD-B.md)

## Control objective
Record integrity failures, missing verification evidence, suspected tampering indicators, containment decisions, escalation, and final disposition while preserving originals.

## Minimum evidence
- Unique source or case identifier, system scope, owner, and dated evidence location.
- Authentication or integrity method, applicable policy, and documented limitations.
- Relevant lifecycle or verification events, timestamps, and reviewer identity.
- Exception record, impact assessment, escalation path, and final disposition.

## Acceptance criteria
1. The record is attributable, time-bounded, and traceable to its upstream source.
2. Verification decisions can be reconstructed from recorded criteria and linked evidence.
3. Exceptions have an owner and documented disposition; unresolved items remain visibly open.
4. Credentials, tokens, private keys, and other secrets are never included in the documentation.

## Boundary
This document defines governance expectations; it does not prove that a live process or control is operating. Tests/CI and operational effectiveness are NOT TESTED.
