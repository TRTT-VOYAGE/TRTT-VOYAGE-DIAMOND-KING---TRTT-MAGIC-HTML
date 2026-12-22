# SIRI-1372 — Child B: Evidence Review, Exceptions & Audit Trail

- Parent: [SIRI-1372](../../siri-jaal/SIRI-1372.md)
- Upstream: [SIRI-1371](../../siri-jaal/SIRI-1371.md)

## Evidence review

Review only the minimum metadata required to substantiate the decision. Verify policy-version binding, owner/reviewer separation, review timing, declared scope, expiry, disposition references, and evidence provenance. A digest alone is not proof of authenticity; evidence origin and integrity controls must be independently established.

## Exception handling

Each exception receives a stable ID, severity, owner, due date, evidence references, proposed mitigation, and disposition. Overdue, disputed, or unsupported exceptions remain OPEN or UNKNOWN. Closure requires a recorded reviewer decision and evidence; elapsed time alone does not close an exception.

## Audit trail

Append review-opened, evidence-observed, finding-raised, mitigation-proposed, decision-recorded, and review-closed events. Preserve the original event and append corrections as superseding records; do not overwrite history. Record metadata references, not raw payloads or credentials.

## Synthetic cases

- AUDIT-POLICY-VERSION-MISMATCH-001 => INCOMPLETE.
- AUDIT-REVIEWER-SELF-APPROVAL-001 => INCOMPLETE.
- AUDIT-EVIDENCE-STALE-001 => NOT_ASSESSED.
- AUDIT-DIGEST-ONLY-001 => evidence insufficient for authenticity.
- AUDIT-EXCEPTION-OVERDUE-001 => OPEN; escalation required.
- AUDIT-CORRECTION-APPEND-001 => original retained; correction appended.
- AUDIT-PAYLOAD-LEAK-001 => FAIL; minimize and investigate exposure.

These are design fixtures, not executed operational checks.

## Boundary

No production audit ledger, evidence-signing service, exception tracker, or retention enforcement is implemented.
