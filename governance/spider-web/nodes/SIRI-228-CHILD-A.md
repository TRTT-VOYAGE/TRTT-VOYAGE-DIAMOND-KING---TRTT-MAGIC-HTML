# Siri 228 — Child A: Asset Weight & Loading Strategy

**Parent:** [Siri 228 — Performance & Resource Budgets](../../siri-jaal/SIRI-228.md)

## Scope

Document practical controls for images, fonts, stylesheets, scripts, and other page resources.

## Guardrails

- Serve images at dimensions appropriate to their rendered size; avoid shipping oversized originals to small display slots.
- Prefer efficient image formats when browser support and source quality allow.
- Provide intrinsic image dimensions or aspect-ratio hints to reduce layout shifts.
- Lazy-load below-the-fold images where appropriate; do not lazy-load the primary above-the-fold image by default.
- Load non-critical scripts with deferred or asynchronous strategies only when their dependencies permit it.
- Use font subsets and a restrained font-weight range; avoid downloading unused font files.
- Keep third-party embeds and trackers opt-in or deferred when practical, and document their purpose.

## Review checklist

- [ ] Asset purpose and owner are clear.
- [ ] Image dimensions and format are appropriate.
- [ ] Critical content is not delayed by unnecessary lazy loading.
- [ ] Third-party resources have a documented reason.
- [ ] Any proposed byte budget is based on a measured baseline.

## Evidence boundary

These are recommendations, not verified properties of the current site. No assets were changed or measured in this PR.
