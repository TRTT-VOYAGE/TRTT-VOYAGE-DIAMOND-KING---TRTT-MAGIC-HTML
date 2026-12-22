# Validation Artifact Retention Metadata

**Status:** PROPOSED — NOT IMPLEMENTED  
**Parent:** PR #439 — CI Validation Evidence Record

## Metadata contract

Artifact ID, producing run ID, exact commit SHA, artifact type, creation time, storage location reference, retention class, expiry policy reference, and integrity digest.

## Rules

- Retention is determined by approved repository and legal policy, not guessed here.
- Artifact expiry must not remove the only evidence for an unresolved incident or required audit.
- Access and disposition events are logged.
- A missing artifact is reported MISSING; it is not reconstructed and presented as original.
- Derived reports link to their source artifacts and transformations.

## Acceptance evidence

Synthetic records should cover retained, expired, held, missing, and derived artifact cases.

## Limits

No artifact store or retention automation is implemented. Storage policy and enforcement are NOT TESTED.
