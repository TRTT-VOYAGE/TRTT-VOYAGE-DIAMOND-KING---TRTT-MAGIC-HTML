# SIRI-1375 — Child B: Export, Disclosure & Receipt Control

- Parent: [SIRI-1375](../../siri-jaal/SIRI-1375.md)
- Upstream: [SIRI-1374](../../siri-jaal/SIRI-1374.md)

## Controlled export sequence

1. Revalidate the approved request, requester, purpose, scope, recipient, and destination immediately before export.
2. Confirm that export/disclosure is explicitly authorized; view permission alone is insufficient.
3. Select only approved records and fields; record selection criteria and source/version references.
4. Inspect for secrets, unrelated personal data, privileged material, and out-of-scope content.
5. Apply documented redactions and have a second authorized reviewer verify them when required.
6. Produce an integrity reference or fingerprint where appropriate without exposing sensitive content.
7. Deliver only through an approved secure channel to a verified recipient.
8. Record dispatch reference and timestamp; do not claim receipt from dispatch evidence alone.
9. Capture a minimal recipient receipt or record DELIVERY_UNKNOWN when confirmation is unavailable.
10. Revoke temporary access and close the request only when all required evidence is present.

## Failure and recovery

- A changed recipient, destination, scope, or purpose requires renewed authorization.
- Redaction failure or unexpected sensitive content blocks export.
- A partial package is PARTIAL and must not be described as complete.
- Delivery timeout or missing acknowledgement is DELIVERY_UNKNOWN, not RECEIPT_CONFIRMED.
- A wrong-recipient event is an incident escalation; do not silently resend or erase the audit trail.
- Re-export requires a new scoped decision and a check for changed holds or policy.
- Store only minimal receipt metadata; the exported payload follows its own approved retention schedule.

## Synthetic cases

- EXPORT-VIEW-ONLY-001 => BLOCKED; view access does not imply export.
- EXPORT-REDACTION-FAIL-001 => BLOCKED.
- EXPORT-RECIPIENT-CHANGED-001 => reauthorization required.
- EXPORT-PARTIAL-PACKAGE-001 => PARTIAL.
- EXPORT-DISPATCH-NO-RECEIPT-001 => DELIVERY_UNKNOWN.
- EXPORT-WRONG-RECIPIENT-001 => incident escalation.
- EXPORT-RECEIPT-VERIFIED-001 => RECEIPT_CONFIRMED only with supporting evidence.

These are design fixtures, not actual exports or disclosures.

## Boundary

No export job, file transfer, external disclosure, redaction engine, or receipt integration is implemented.
