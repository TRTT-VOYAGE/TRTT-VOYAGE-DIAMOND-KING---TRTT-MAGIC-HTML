# SIRI-1371 — Child B: Revocation, Suspension & In-Flight Reconciliation

- Parent: [SIRI-1371](../../siri-jaal/SIRI-1371.md)
- Upstream: [SIRI-1370](../../siri-jaal/SIRI-1370.md)

## Suspension and revocation

Suspend immediately when compromise is suspected, ownership cannot be confirmed, policy violations are under investigation, or receipt integrity is uncertain. Revoke when unauthorized use is confirmed, purpose is prohibited, or the accountable Owner directs revocation.

Suspension is reversible only after documented review. Revocation is terminal for that consumer registration identity. Neither action rewrites historical approvals or receipts.

## In-flight dispatch reconciliation

1. Snapshot affected dispatch IDs and their last evidenced disposition.
2. Mark unresolved dispatches for reconciliation; do not infer cancellation, delivery, or acknowledgement.
3. Block new eligibility decisions while SUSPENDED or REVOKED.
4. Record any cancellation request separately from confirmed cancellation.
5. Reconcile late receipts against the original dispatch and policy version.
6. Escalate ambiguous or conflicting outcomes as UNKNOWN.
7. Require a new registration identity and review for post-revocation onboarding.

## Synthetic cases

- REV-SUSPECTED-COMPROMISE-001 => SUSPENDED; new dispatch denied.
- REV-CONFIRMED-ABUSE-001 => REVOKED; new dispatch denied.
- REV-INFLIGHT-UNKNOWN-001 => UNKNOWN pending evidence.
- REV-LATE-RECEIPT-001 => attach to original dispatch; do not create new success.
- REV-REACTIVATE-WITHOUT-REVIEW-001 => DENIED.
- REV-OWNER-REVOKE-001 => REVOKED with immutable reason evidence.

These are design fixtures, not operational tests.

## Boundary

No live kill switch, queue cancellation, consumer disablement, or incident response integration is implemented. Revocation enforcement remains NOT TESTED.
