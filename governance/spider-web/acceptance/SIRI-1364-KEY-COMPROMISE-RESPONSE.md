# Key Compromise Response Contract

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #334 — Subject Key Lifecycle & Rotation

## Response record
Incident reference, affected key identifiers, detection evidence, suspected exposure interval, impacted subject scope, authorized responder, containment decision, revocation reference, and follow-up review.

## Response sequence
1. Preserve detection evidence without copying secret material.
2. Restrict affected key use through the authorized key-management process.
3. Mark the impacted trust interval and dependent records for reassessment.
4. Rotate or replace credentials only through approved infrastructure.
5. Re-evaluate records signed or attributed during the exposure interval.
6. Append findings and residual uncertainty; do not rewrite historical events.

## Guardrails
A suspected compromise is not proof of which records were altered. Do not silently restore trust after rotation. Emergency action must follow the configured authority and incident process.

## Acceptance evidence
Synthetic cases should cover suspected compromise, confirmed revocation, unknown exposure window, dependent-record review, and false-positive closure.

## Limits
No key revocation service or incident automation is implemented. Security response and runtime behavior: **NOT TESTED**.
