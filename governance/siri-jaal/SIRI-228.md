# Siri 228 — Performance & Resource Budgets

**Status:** Proposed documentation node  
**Owner:** ABU TAHER  
**AI collaborator:** DIAMOND KING ASSISTANT  
**Theme:** Practical performance budgets for a static-site experience

## Purpose

Define lightweight, reviewable guardrails for page weight, asset loading, and runtime work without asserting that the site currently meets any target.

## Two Spider Web children

- [Child A — Asset Weight & Loading Strategy](../spider-web/nodes/SIRI-228-CHILD-A.md)
- [Child B — Runtime Work & Performance Verification](../spider-web/nodes/SIRI-228-CHILD-B.md)

## Operating principles

1. Prefer appropriately sized, compressed assets and modern formats where supported.
2. Avoid loading non-critical resources before they are needed.
3. Keep third-party scripts limited, justified, and documented.
4. Set measurable budgets only after collecting a representative baseline.
5. Record test conditions and distinguish measured results from targets or assumptions.

## Evidence boundary

This PR adds governance documentation only. It does not change application code, assets, hosting configuration, or production behavior. No performance benchmark, browser test, Lighthouse audit, or deployment verification is claimed.

## Append-only rule

This Siri record is additive. Existing Siri records and Spider Web nodes are not modified or deleted.
