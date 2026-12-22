# Replay Environment Manifest

**Status:** PROPOSED — NOT IMPLEMENTED
**Parent:** PR #339 — Replay Determinism & Reproducibility Contract

## Manifest fields
Replay ID, input snapshot reference, code revision, dependency lock reference, runtime version, configuration digest, locale/timezone, feature flags, random seed, and external-service stubs.

## Reproducibility rules
- Record exact versions rather than labels such as “latest”.
- External side effects are disabled or replaced with deterministic synthetic stubs.
- Missing environment fields are listed as UNKNOWN.
- Secrets are referenced through secure identifiers only; never embedded in manifests.
- A replay result is comparable only when material environment differences are understood.

## Acceptance evidence
Synthetic manifests should demonstrate exact match, dependency drift, configuration drift, missing seed, and unavailable external stub.

## Limits
No replay runner, container image, or environment capture tool is implemented. Reproducibility: **NOT TESTED**.
