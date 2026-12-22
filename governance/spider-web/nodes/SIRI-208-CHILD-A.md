# SIRI-208-A — Static Asset Integrity

- **Node ID:** TRTT-MAGIC-208-A
- **Parent:** [SIRI-208](../../siri-jaal/SIRI-208.md)

## Scope

For static assets and HTML changes:

- Keep file names and relative paths explicit.
- Preserve source and licence attribution where known.
- Check internal links and referenced assets.
- Avoid embedding credentials, private URLs, or user data.
- Prefer additive changes and inspect the resulting diff.
- Record checks that were actually run.

A successful file commit does not prove browser rendering or production availability.

## Boundary

This record defines review guidance; it does not claim that an asset scan or browser test has run. No production settings changed.
