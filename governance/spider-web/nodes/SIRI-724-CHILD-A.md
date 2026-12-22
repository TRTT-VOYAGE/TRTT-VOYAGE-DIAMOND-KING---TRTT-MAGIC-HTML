# SIRI-724 — Child A: Sender Preparation & Authorized Release

- Parent: [SIRI-724](../../siri-jaal/SIRI-724.md)
- Upstream lineage: [SIRI-572-CHILD-A](./SIRI-572-CHILD-A.md)

## Control objective
Ensure every evidence release has an identified sender, a legitimate purpose, an approved recipient, and a bounded scope.

## Minimum release record
1. Evidence identifier and source reference.
2. Sender identity, accountable owner, and recipient.
3. Purpose, scope, classification, and permitted handling.
4. Approval reference and authorization timestamp.
5. Transfer method/version and integrity baseline, where applicable.
6. Explicit exclusions, redactions, and known limitations.

## Acceptance criteria
- Release is denied when recipient, purpose, or authority is unclear.
- Only the minimum necessary evidence is included.
- Sensitive values and credentials are excluded from documentation and transfer records.
- The release record is immutable by convention; corrections are appended with provenance.

## Boundary
No real evidence was released and no production access or permission was changed.
