# Spider Web — SIRI-1403 Child A: Knowledge Capture, Validation & Ownership

- Parent: [SIRI-1403](../../siri-jaal/SIRI-1403.md).
- Upstream: [SIRI-1402](../../siri-jaal/SIRI-1402.md).

## Knowledge governance
1. Capture the source, purpose, scope, owner and intended audience.
2. Label records as draft, under review, verified, superseded or withdrawn.
3. Validate factual accuracy, applicability, dependencies and safety implications.
4. Require accountable review before marking guidance verified.
5. Record version, effective date, validation date and next review date.
6. Link superseded versions rather than overwriting historical evidence.
7. Identify conflicting instructions and route them for owner resolution.
8. Restrict publication authority to designated roles in the real operating environment.
9. Revalidate knowledge after material service, security or process changes.
10. Preserve review decisions and corrections append-only.

## Synthetic cases
- KNOWLEDGE-OWNER-MISSING-001 => PUBLICATION-BLOCKED.
- KNOWLEDGE-SOURCE-UNVERIFIED-001 => VALIDATION-REQUIRED.
- PROCEDURE-REVIEW-OVERDUE-001 => REVIEW-ESCALATION.
- KNOWLEDGE-CONFLICTING-VERSIONS-001 => RECONCILIATION-REQUIRED.

No live knowledge base is modified.
