# SIRI-1374 — Child B: Disposition Authorization & Completion Evidence

- Parent: [SIRI-1374](../../siri-jaal/SIRI-1374.md)
- Upstream: [SIRI-1373](../../siri-jaal/SIRI-1373.md)

## Disposition protocol

1. Confirm the exact evidence class, record scope, owner, and schedule version.
2. Check active and pending holds, disputes, investigations, and preservation duties.
3. Confirm eligibility date and documented retention basis.
4. Obtain authorization from the designated authority, independent of the requester where required.
5. Execute only the approved scope using an authorized system.
6. Capture a minimal execution receipt without copying disposed content.
7. Independently verify completion and reconcile expected versus observed scope.
8. Record DISPOSED_VERIFIED only when evidence supports the complete approved scope.
9. Record PARTIAL, UNKNOWN, or DISPOSITION_BLOCKED when verification is incomplete.
10. Preserve the authorization and receipt metadata according to their own approved schedule.

## Failure and recovery

Partial execution must not be described as complete. Retry requires idempotent scope review and confirmation that no new hold or policy change intervened. Conflicting receipts, missing execution references, or unverifiable outcomes remain UNKNOWN and require human investigation. Backups and replicas are separate evidence locations and must not be presumed purged when a primary record is disposed.

## Synthetic cases

- DISP-ACTIVE-HOLD-001 => DISPOSITION_BLOCKED.
- DISP-APPROVAL-MISSING-001 => DISPOSITION_AUTHORIZATION_PENDING.
- DISP-SCOPE-MISMATCH-001 => FAIL; stop completion claim.
- DISP-PRIMARY-ONLY-001 => PARTIAL if replicas are in scope.
- DISP-RECEIPT-MISSING-001 => UNKNOWN.
- DISP-VERIFICATION-COMPLETE-001 => eligible for authorized DISPOSED_VERIFIED record.

These are design fixtures, not executed deletion or disposition events.

## Boundary

No deletion API, backup purge, storage connector, or production verification service is implemented.
