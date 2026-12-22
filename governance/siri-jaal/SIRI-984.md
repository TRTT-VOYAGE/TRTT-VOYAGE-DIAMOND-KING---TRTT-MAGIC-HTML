# SIRI-984 — Result Comparability & Revalidation Triggers

- Series: Siri-Jaal append-only expansion
- Source node: [SIRI-960-CHILD-B](../spider-web/nodes/SIRI-960-CHILD-B.md)
- Child A: [Comparability Assessment](../spider-web/nodes/SIRI-984-CHILD-A.md)
- Child B: [Revalidation Trigger Register](../spider-web/nodes/SIRI-984-CHILD-B.md)

## Control objective
Prevent unlike validation results from being presented as directly comparable and define when a new validation is required.

## Required evidence
- Compared result identifiers, dates, scopes, and method versions.
- Known differences in data, environment, thresholds, and tooling.
- Comparability decision, rationale, and limitations.
- Trigger condition, owner, due date, and revalidation outcome.

## Acceptance criteria
1. Comparisons state whether they are equivalent, qualified, or not comparable.
2. Material method or environment changes create a documented revalidation decision.
3. Unresolved comparability gaps remain visible in downstream reporting.

## Governance boundary
Documentation and evidence expectations only. No live validation or independent assurance is asserted. Unknowns remain NOT TESTED or BLOCKED.

## Append-only rule
Preserve prior results and decisions. Add corrections and reassessments as traceable entries; do not delete historical evidence.
