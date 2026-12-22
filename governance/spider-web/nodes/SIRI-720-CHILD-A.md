# SIRI-720 — Child A: Comparison Criteria & Variance Classification

- Parent: [SIRI-720](../../siri-jaal/SIRI-720.md)
- Upstream lineage: [SIRI-568-CHILD-B](./SIRI-568-CHILD-B.md)

## Control objective
Make expected-versus-observed comparisons reproducible, scoped, and explicit about discrepancies.

## Minimum evidence
Record identifier; expected outcome and authoritative source; observed outcome and source; comparison scope; timestamps; method/version; variance description; owner; limitations.

## Acceptance criteria
1. Expected and observed values are separately identified and sourced.
2. Comparison scope and method/version are recorded.
3. Variances are classified without silently normalizing differences.
4. Missing or conflicting evidence is logged as an exception with an owner.

## Boundary
No production data was evaluated. Comparison execution and control effectiveness were NOT TESTED.
