# Siri 232 — Child A: Language Metadata & Content Structure

**Parent:** [Siri 232 — Localization & Language Readiness](../../siri-jaal/SIRI-232.md)

## Scope

Describe how language-specific pages and interface text should be represented when localization is implemented.

## Guardrails

- Use the correct BCP 47 language tag for each page, such as `en`, `it`, or `bn`, where applicable.
- Set the document language accurately; do not use a generic or incorrect language value.
- Keep one canonical URL per language version when separate localized pages exist.
- Add reciprocal `hreflang` references only when equivalent language/region alternatives genuinely exist and are accessible.
- Provide a visible language switcher that names languages in their own native form where practical.
- Preserve stable content identifiers so translations can be mapped to source sections.
- Do not silently redirect visitors based only on IP address or inferred geography.
- Keep untranslated sections clearly identified rather than presenting them as reviewed translations.

## Review checklist

- [ ] Language tags match actual page content.
- [ ] Canonical and alternate-language URLs are consistent.
- [ ] Language switching is discoverable and reversible.
- [ ] Source-to-translation relationships are traceable.
- [ ] Fallback behavior is documented and does not hide content.

## Evidence boundary

These are implementation guidelines. No HTML metadata or language routing was changed or tested in this PR.
