# SIRI-248 — Child A: Incident Classification & Triage

Parent: [SIRI-248 — Incident Response & Operational Learning](../../siri-jaal/SIRI-248.md)

## Objective

Provide a consistent first-pass structure for describing an incident and deciding who should assess it. Classification supports prioritization; it does not replace human judgment or emergency procedures.

## Minimum incident record

Where safe and appropriate, record:

- Stable incident identifier.
- Date/time observed and time zone.
- Affected service or repository, using the narrowest useful scope.
- Reporter or responsible team role; avoid unnecessary personal details.
- Observable symptoms and evidence sources.
- Known impact, suspected impact, and explicitly unknown impact.
- Current status: suspected, investigating, contained, recovering, resolved, or closed.
- Incident lead and next review checkpoint.

## Triage principles

1. Address immediate risks to human safety, privacy, credentials, and data integrity first.
2. Distinguish confirmed facts from assumptions and unverified reports.
3. Use severity labels only when the project defines their criteria.
4. Escalate to the authorized human owner when impact, scope, or permissions are unclear.
5. Preserve timestamps and evidence provenance; redact secrets and sensitive data.
6. Do not publish exploit instructions, private customer data, or sensitive operational details in public incident notes.

## Response boundaries

- Take only pre-authorized containment actions.
- Do not disable services, rotate credentials, delete data, or change production settings without the required authority.
- If a security incident may be active, use the organization's approved private response channel rather than a public issue or PR.
- Never claim an incident is contained or resolved without verification.

## Verification

Incident intake workflow: NOT IMPLEMENTED by this document.  
Severity model: NOT DEFINED here.  
Alerting and escalation: NOT TESTED.  
Operational response: NOT AUDITED.
