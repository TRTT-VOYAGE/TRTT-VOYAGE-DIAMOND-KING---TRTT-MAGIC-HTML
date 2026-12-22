# SIRI-852 — Authority Source Verification & Registry Reconciliation

- Upstream source: [SIRI-788-CHILD-A](../spider-web/nodes/SIRI-788-CHILD-A.md)
- Child A: [SIRI-852-CHILD-A](../spider-web/nodes/SIRI-852-CHILD-A.md)
- Child B: [SIRI-852-CHILD-B](../spider-web/nodes/SIRI-852-CHILD-B.md)

## Objective
Verify authority sources and reconcile registry entries so decisions rely on current, traceable, non-conflicting authority records.

## Required record
- Authority instrument identifier and source.
- Issuer, owner, and validity period.
- Scope, limitations, and amendments.
- Registry entry/version and last reconciliation.
- Conflicting or stale records and disposition.

## Acceptance criteria
1. Authority entries link to an identifiable source instrument.
2. Validity and amendments are checked.
3. Registry state is reconciled against source authority.
4. Conflicts and stale entries remain visible until resolved.
5. Both child nodes link to this parent and upstream lineage.

## Boundaries
Documentation only; no external authority instrument or registry was validated.

## Verification
Tests/CI: NOT RUN. Live authority verification/reconciliation: NOT TESTED.
