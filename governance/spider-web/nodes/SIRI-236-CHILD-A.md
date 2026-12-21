# Siri 236 — Child A: Core Content & No-Script Resilience

**Parent:** [Siri 236 — Progressive Enhancement & Resilient Interaction](../../siri-jaal/SIRI-236.md)

## Scope

Set expectations for core content and navigation when JavaScript is unavailable, delayed, blocked, or fails.

## Guardrails

- Render essential page content in the initial document wherever practical.
- Keep primary navigation as real links with meaningful destinations.
- Do not require JavaScript merely to read key information or reach essential pages.
- Treat client-side widgets, animations, and personalization as optional enhancements unless the product requirement explicitly says otherwise.
- Provide useful fallback text or links when an embedded resource cannot load.
- Avoid hiding the main content until a script reports successful initialization.
- Ensure error states explain what failed and provide a safe next step where possible.

## Review checklist

- [ ] Core content is present before optional scripts execute.
- [ ] Primary navigation works as standard links.
- [ ] Non-essential script failure does not hide essential information.
- [ ] Embedded-resource failures have useful fallbacks.
- [ ] Any JavaScript dependency is justified and documented.

## Evidence boundary

These are proposed guidelines. No no-script, blocked-script, or offline behavior was tested in this PR.
