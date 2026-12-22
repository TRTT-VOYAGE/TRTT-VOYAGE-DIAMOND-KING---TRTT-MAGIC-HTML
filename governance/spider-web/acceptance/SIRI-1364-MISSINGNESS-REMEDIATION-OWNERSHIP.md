# Missingness Remediation Ownership

**Status:** PROPOSED — NOT ADOPTED
**Parent:** PR #345 — Missing Data Taxonomy & Handling

## Ownership record
Missingness ID, category, affected data scope, source owner, remediation owner, expected action, due review, evidence needed, and disposition.

## Rules
- Assign ownership to a role with authority over the source or transformation.
- A downstream consumer cannot claim source remediation without evidence from the source owner.
- Unassigned gaps remain visible and escalate under approved policy.
- Closure requires evidence that the cause was addressed or an explicit accepted residual-risk decision.
- Repeated missingness is linked across episodes without collapsing distinct occurrences.

## Acceptance evidence
Synthetic cases should cover assigned, unassigned, disputed ownership, accepted residual risk, and recurring source omission.

## Limits
No ownership registry or remediation workflow is implemented. Operational adoption: **NOT TESTED**.
