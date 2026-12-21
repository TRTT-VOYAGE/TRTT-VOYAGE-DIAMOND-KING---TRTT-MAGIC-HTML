# Siri 232 — Child B: Translation Quality & Language QA

**Parent:** [Siri 232 — Localization & Language Readiness](../../siri-jaal/SIRI-232.md)

## Scope

Define a review process for translated text, locale-sensitive formatting, and language-specific accessibility.

## Quality guardrails

- Maintain a glossary for product names, recurring terms, and approved translations.
- Preserve meaning, tone, links, numbers, dates, and units; adapt locale-specific formatting deliberately.
- Review right-to-left layout behavior before claiming support for RTL languages.
- Check text expansion, truncation, line wrapping, and navigation labels at narrow viewport widths.
- Ensure translated image alternatives and captions remain accurate and useful.
- Use qualified human review for high-impact content and record reviewer/date where appropriate.
- Track stale translations when the source text changes; do not silently treat old translations as current.

## QA record

For each language release, record:

- Source revision and translated revision.
- Language/locale and pages covered.
- Translation method and human review status.
- Layout, link, and accessibility checks performed.
- Known untranslated content and unresolved issues.

## Review checklist

- [ ] Terminology is consistent.
- [ ] Locale formatting is intentional.
- [ ] Text fits supported layouts.
- [ ] RTL behavior is tested when relevant.
- [ ] Human review status is explicit.
- [ ] Unchecked languages or pages are marked NOT TESTED.

## Evidence boundary

No translations, locale formatting, RTL checks, or language-specific browser tests were performed for this documentation-only PR.
