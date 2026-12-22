# SIRI-252 — Child A: Append-Only Continuity & Record Integrity

Parent: [SIRI-252 — Capacity, Continuity & Sustainable Expansion](../../siri-jaal/SIRI-252.md)

## Objective

Preserve a reliable, navigable history as new Siri records and Spider Web nodes are added.

## Record requirements

Each new Siri generation should record:

- Its stable Siri identifier and descriptive theme.
- Exactly two unique child-node paths.
- The owner and AI collaborator roles.
- The scope and explicit non-goals of the change.
- Read-back and link-validation results.
- Deletion count and any existing files intentionally left untouched.
- The GitHub PR URL and verified merge state, when applicable.

## Integrity rules

1. Treat prior Siri records as immutable history; add corrections as dated, linked records.
2. Never infer a Siri number from a PR number.
3. Check that each parent names exactly two intended children.
4. Check that both children point back to the correct parent.
5. Avoid duplicate identifiers, paths, and overlapping open changes.
6. Report a PR as OPEN, CLOSED, or MERGED only from a fresh GitHub status check.
7. Keep unverified implementation and test claims explicitly marked NOT TESTED or NOT VERIFIED.

## Recovery and auditability

Prefer repository history and reviewable commits as the evidence trail. Do not publish credentials, private incident details, or unnecessary personal information in public records.

## Verification

Automated link checker: NOT IMPLEMENTED by this document.  
Repository-wide duplicate audit: NOT PERFORMED.  
Backup and restore process: NOT TESTED.