# SIRI-240 — Child B: Indexing Controls & Verification

**Parent:** [SIRI-240 — Search Discoverability & Metadata Integrity](../../siri-jaal/SIRI-240.md)

## Objective

Make publication and indexing intent explicit, then verify the relevant files and responses rather than assuming that a published URL is indexed.

## Guidance

- Distinguish public pages intended for discovery from drafts, private material, and pages intentionally excluded from indexing.
- Keep sitemap entries limited to canonical, public, indexable URLs that should be discoverable.
- Keep robots directives consistent with publication intent. A robots.txt disallow is not a confidentiality control.
- Do not expose private, sensitive, or unpublished URLs through sitemaps or public metadata.
- Avoid accidental noindex directives on pages intended for discovery, and avoid removing intentional exclusions without Owner approval.
- Verify representative page responses, canonical targets, robots directives, sitemap URLs, and structured-data validity using appropriate tools.
- Treat search-engine indexing and ranking as external outcomes; submission or validation does not guarantee inclusion or position.

## Evidence checklist for a future implementation review

- [ ] Representative public URL and HTTP response checked.
- [ ] Canonical target resolves and matches the intended page.
- [ ] Robots directives match publication intent.
- [ ] Sitemap entries are canonical and publicly accessible.
- [ ] Structured data is consistent with visible content.
- [ ] Private and draft content is not disclosed.

## Boundaries

No live website, robots.txt, sitemap, Search Console, or deployment was accessed or changed as part of this documentation-only node. All verification items remain NOT TESTED.

**Parent-child link:** PASS (document link authored in this PR).