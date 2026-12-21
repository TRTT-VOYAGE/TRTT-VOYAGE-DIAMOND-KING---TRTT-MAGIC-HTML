# Siri 228 — Child B: Runtime Work & Performance Verification

**Parent:** [Siri 228 — Performance & Resource Budgets](../../siri-jaal/SIRI-228.md)

## Scope

Define how future performance checks should be run and recorded without treating unrun checks as passing.

## Runtime guardrails

- Keep client-side JavaScript proportional to the interaction actually required.
- Prefer native browser capabilities and progressive enhancement for non-essential interactions.
- Avoid repeated layout reads/writes and unnecessary long-running main-thread tasks.
- Review third-party scripts for execution cost, privacy impact, and ongoing necessity.
- Establish separate budgets for mobile and desktop only when representative data supports them.

## Verification record

For each benchmark, record:

- Page URL or route and commit being tested.
- Tool and version, device profile, network profile, and run date.
- Repeated-run results and relevant metric definitions.
- Whether the value is a target, a measured result, or a regression threshold.
- Known limitations and any environmental variability.

Suggested measures include Largest Contentful Paint, Cumulative Layout Shift, Interaction to Next Paint, transferred bytes, and JavaScript execution cost. A metric should not be marked PASS without an actual recorded measurement and agreed threshold.

## Review checklist

- [ ] Test conditions are reproducible.
- [ ] Targets are distinguished from measured results.
- [ ] Mobile and desktop findings are not conflated.
- [ ] Regressions include a traceable commit and evidence.
- [ ] Unrun checks are labeled NOT TESTED.

## Evidence boundary

No browser/runtime test, benchmark, Lighthouse audit, or repository-wide performance review was run for this documentation-only change.
