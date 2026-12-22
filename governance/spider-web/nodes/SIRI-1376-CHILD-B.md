# SIRI-1376 — Child B: Containment, Recovery & Closure

- Parent: [SIRI-1376](../../siri-jaal/SIRI-1376.md)
- Upstream: [SIRI-1375](../../siri-jaal/SIRI-1375.md)

## Controlled response

1. Identify the authority and scope for each proposed containment action.
2. Preserve relevant source evidence and chain-of-custody context before changes where feasible.
3. Record action, actor, authorization, timestamp, target, expected effect, and rollback conditions.
4. Verify containment independently; an attempted action is not proof of containment.
5. Coordinate evidence access, export, retention, and holds under SIRI-1374 and SIRI-1375.
6. Recover through an approved plan with integrity and provenance checks.
7. Verify service restoration separately from evidence integrity and access-control restoration.
8. Track remediation to explicit acceptance criteria; overdue or unverifiable actions remain open.
9. Record notification decisions and delivery evidence without asserting unverified receipt.
10. Close only after authorized review confirms required evidence, residual-risk acceptance, and follow-up ownership.
11. Reopen when new facts invalidate scope, containment, recovery, or closure assumptions.

## Synthetic cases

- RESPONSE-NO-AUTHORITY-001 => BLOCKED; no containment action.
- RESPONSE-PRESERVATION-GAP-001 => PARTIAL; preservation gap disclosed.
- RESPONSE-CONTAINMENT-NOT-VERIFIED-001 => containment remains UNKNOWN.
- RESPONSE-SERVICE-RESTORED-INTEGRITY-UNKNOWN-001 => service restored; evidence integrity NOT_ASSESSED.
- RESPONSE-REMEDIATION-OVERDUE-001 => escalation; closure blocked.
- RESPONSE-NOTIFICATION-UNCONFIRMED-001 => delivery UNKNOWN.
- RESPONSE-CLOSURE-EVIDENCE-MISSING-001 => closure BLOCKED.
- RESPONSE-REOPEN-NEW-FACTS-001 => REOPENED with prior history retained.

Fixtures are synthetic; no real response action is performed.

## Boundary

No endpoint isolation, credential revocation, forensic imaging, restoration, external notification, or automated case closure is implemented.
