# Schema Deprecation & Sunset Policy

**Status:** PROPOSED — NOT IMPLEMENTED OR EXECUTED  
**Lineage:** SIRI-1364 → PR #315 → schema lifecycle policy

## Purpose

Deprecation requires a published successor, usage inventory, consumer notice, migration evidence, a sunset date with timezone and effective boundary, and a rollback plan. Unknown consumers block removal. Historical records retain their original schema version. No release or publication is authorized by this policy document.

## Required decision record

- Schema family, exact version, and immutable schema digest.
- Published successor and compatibility statement.
- Known producers and consumers, with unknown inventory explicitly marked UNKNOWN.
- Consumer notice date, migration window, and accountable owner.
- Positive and negative migration evidence, including consumer-specific results.
- Sunset date, timezone, and effective boundary, plus exception process.
- Rollback or read-only retention plan and residual risks.
- Decision authority and review record.

## Acceptance evidence

- Explicit source scope and version are recorded where relevant.
- Unknown or partial consumer inventory blocks retirement.
- Uncertainty and partial outcomes remain visible.
- Historical observations are append-only; no silent rewrite or deletion.
- No source mutation, autonomous credential change, or unapproved retry is permitted.
- PASS requires a future, inspectable execution record; prose alone is not execution evidence.

## Verification boundary

Design artifact only. Runtime implementation, integration, CI enforcement, security enforcement, and operational behavior are NOT TESTED. This document does not implement a retirement controller, compatibility registry, migration executor, or consumer scanner.
