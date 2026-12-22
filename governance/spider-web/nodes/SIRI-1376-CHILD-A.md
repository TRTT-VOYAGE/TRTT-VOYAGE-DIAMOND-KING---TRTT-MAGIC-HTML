# SIRI-1376 — Child A: Incident Intake & Triage

- Parent: [SIRI-1376](../../siri-jaal/SIRI-1376.md)
- Upstream: [SIRI-1375](../../siri-jaal/SIRI-1375.md)

## Intake contract

Capture:
- Unique incident reference and intake channel.
- Reporter identity/reference and safe contact route, where available.
- Discovery and report timestamps with timezone/source.
- Affected evidence classes, identifiers, repositories, systems, and custodians.
- What was observed, what is reported by others, and what remains unknown.
- Potential confidentiality, integrity, availability, provenance, retention, or disclosure impact.
- Immediate safety concerns and any actions already taken.

Do not reject an incomplete report solely because scope or impact is unknown. Mark gaps explicitly and request clarification safely.

## Triage sequence

1. Preserve the original report and record its provenance.
2. Separate observed facts, second-hand reports, hypotheses, and unknowns.
3. Assess sensitivity, scope, exposure likelihood, integrity risk, continuity impact, and applicable holds.
4. Check for conflicts with active investigations or legal/governance holds.
5. Assign provisional priority using the organization's approved criteria.
6. Escalate to designated authorities; record acknowledgement or escalation failure.
7. Reassess when material facts change; retain prior decisions and rationale.

## Synthetic cases

- INCIDENT-REPORT-INCOMPLETE-001 => INSUFFICIENT_INFORMATION; intake remains recorded.
- INCIDENT-FACT-ASSUMPTION-MIXED-001 => separate facts from hypotheses.
- INCIDENT-SCOPE-UNKNOWN-001 => UNKNOWN; initiate bounded assessment.
- INCIDENT-HOLD-CONFLICT-001 => BLOCKED pending designated authority.
- INCIDENT-ESCALATION-NO-ACK-001 => escalation failure recorded and re-routed.
- INCIDENT-SEVERITY-CHANGED-001 => append a new triage decision; preserve prior state.

Fixtures are synthetic and do not describe actual incidents.

## Boundary

No alert pipeline, case-management integration, forensic collection, or live severity classifier is implemented.
