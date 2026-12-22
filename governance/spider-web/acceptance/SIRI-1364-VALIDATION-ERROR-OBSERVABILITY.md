# Validation Error Observability Contract

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #351 — Validation Error Taxonomy & Stable Codes

## Event fields
Error code, taxonomy version, schema version, safe field path, source component, correlation ID, timestamp, and disposition.

## Observability rules
- Aggregate by stable code and component; avoid logging raw payloads.
- Keep validator failures separate from invalid-input counts.
- Sample high-volume events only under a documented policy that preserves critical errors.
- Redact identifiers and sensitive values before export.
- Metrics include their observation window and dropped-event count.

## Acceptance evidence
Synthetic telemetry should cover invalid payload, internal validator error, redaction, sampling, and dropped event accounting.

## Limits
No metrics pipeline or logging policy is configured. Privacy and telemetry validation: **NOT TESTED**.
