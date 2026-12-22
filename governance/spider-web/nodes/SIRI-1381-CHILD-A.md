# SIRI-1381 — Child A: Action Plan Design & Ownership

- Parent: [SIRI-1381](../../siri-jaal/SIRI-1381.md)
- Upstream: [SIRI-1380](../../siri-jaal/SIRI-1380.md)

## Action plan controls
1. Reference the originating finding and report version.
2. Describe the risk or control gap without overstating root cause; unknown remains UNKNOWN.
3. Identify accountable and responsible owners, approver, and decision authority.
4. Define measurable deliverables, milestones, dependencies, target dates, and acceptance criteria.
5. Record alternatives considered, rejected proposals, and management rationale.
6. Assess feasibility, resource dependencies, and interim safeguards where applicable.
7. Record approved changes to scope or dates with reason and authorization.
8. Keep risk acceptance distinct from action approval and completion.
9. Preserve every plan revision and its decision history.
10. Block approval when required ownership, linkage, or acceptance criteria are missing.

## Synthetic cases
- ACTION-NO-FINDING-001 => LINKAGE_REQUIRED.
- ACTION-NO-OWNER-001 => APPROVAL_BLOCKED.
- ACTION-CRITERIA-MISSING-001 => VERIFICATION_BLOCKED.
- ACTION-CAUSE-UNKNOWN-001 => retain UNKNOWN; no invented root cause.
- ACTION-DEPENDENCY-BLOCKED-001 => BLOCKED; preserve dependency.
- ACTION-PLAN-REVISED-001 => append revision and authorization.
- ACTION-DATE-CHANGED-001 => record rationale and approver.
- ACTION-RISK-ACCEPTED-001 => separate authorized risk decision.

Fixtures are synthetic.