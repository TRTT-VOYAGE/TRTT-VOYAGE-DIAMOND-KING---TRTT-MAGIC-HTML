# SIRI-1383 — Child B: Version Integrity, Supersession & Recovery

- Parent: [SIRI-1383](../../siri-jaal/SIRI-1383.md)
- Upstream: [SIRI-1382](../../siri-jaal/SIRI-1382.md)

## Version and recovery controls
- Assign a distinct version identifier to every approved material change.
- Preserve the exact prior version and link old and new records bidirectionally.
- Record author, approver, timestamps, rationale, effective time, and verification reference.
- Distinguish correction, amendment, supersession, revocation, and rollback.
- A correction adds a corrected record and links the original; it never silently overwrites the original.
- Superseded versions remain readable and clearly marked as superseded, not erased.
- Rollback is a new authorized change that points to the restored baseline and the version being reversed.
- Verify dependencies and downstream consumers after implementation or rollback.
- Record failed verification, partial implementation, and compensating actions.
- Close only when authorization, implementation, verification, and history links are complete.

## Synthetic cases
- CHANGE-ROLLBACK-001 => NEW_VERSION_REQUIRED.
- CHANGE-SUPERSESSION-001 => PRIOR_VERSION_RETAINED.
- CHANGE-CORRECTION-OVERWRITE-001 => INTEGRITY_FAILURE.
- CHANGE-VERSION-LINK-MISSING-001 => CLOSURE_BLOCKED.
- CHANGE-VERIFY-FAILED-001 => IMPLEMENTATION_NOT_ACCEPTED.
- CHANGE-EFFECTIVE-TIME-MISSING-001 => BLOCKED.
- CHANGE-EMERGENCY-REVIEW-COMPLETE-001 => REVIEW_RECORDED.
- CHANGE-PRIOR-STATE-ERASED-001 => INTEGRITY_FAILURE.

Synthetic fixtures only. No live rollback, version store, or policy update is implemented.
