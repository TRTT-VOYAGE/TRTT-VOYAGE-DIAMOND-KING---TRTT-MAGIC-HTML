# Schema Diff Review — Synthetic Worked Example

**Status:** PROPOSED — SYNTHETIC EXAMPLE ONLY; NOT EXECUTED  
**Parent:** PR #416 — Reviewer Execution Runbook  
**Related contract:** PR #410 — Schema Diff Review Evidence Bundle  
**Purpose:** Demonstrate how a reviewer can populate the evidence bundle without treating illustrative values as real source evidence or assuming compatibility.

## 1. Example boundary

Every repository, schema, field, revision, consumer, and evidence identifier in this example is fictional. The example is not derived from a production schema, customer record, deployed service, or live consumer inventory.

The example demonstrates evidence recording and conservative classification. It does not validate a schema, execute a migration, or establish that any real system is safe.

## 2. Synthetic target identity

| Field | Illustrative value |
|---|---|
| review_id | SYN-SIRI-1364-EX-001 |
| repository | example-org/example-contracts |
| schema_path | schemas/customer-record.json |
| base_revision | SYNTHETIC-BASE-v1 |
| proposed_revision | SYNTHETIC-TARGET-v2 |
| base_digest | NOT GENERATED — synthetic example |
| target_digest | NOT GENERATED — synthetic example |
| evidence_bundle_revision | SYNTHETIC-BUNDLE-001 |
| reviewer / authority | NOT ASSIGNED |
| review timestamp | NOT RECORDED |

No real digest or timestamp is supplied. A reviewer must not copy these placeholders into a real review record.

## 3. Synthetic before/after change

**Base v1 — simplified contract**

```json
{
  "type": "object",
  "required": ["customer_ref"],
  "properties": {
    "customer_ref": {
      "type": "string",
      "description": "Globally unique customer reference"
    }
  },
  "uniqueBy": ["customer_ref"]
}
```

**Proposed v2 — simplified contract**

```json
{
  "type": "object",
  "required": ["tenant_id", "customer_ref"],
  "properties": {
    "tenant_id": {
      "type": "string",
      "description": "Owning tenant identifier"
    },
    "customer_ref": {
      "type": "string",
      "description": "Customer reference unique within a tenant"
    }
  },
  "uniqueBy": ["tenant_id", "customer_ref"]
}
```

These snippets are explanatory pseudo-schema, not a standards-compliant schema or executable fixture.

## 4. Normalized semantic diff

| Change ID | Before | Proposed | Initial classification |
|---|---|---|---|
| D-01 | No tenant_id field | Required tenant_id string added | ADDITIVE_REQUIRED |
| D-02 | customer_ref globally unique | customer_ref unique only within tenant | SEMANTIC_CHANGE; IDENTITY_CHANGE |
| D-03 | No tenant boundary in uniqueness rule | Uniqueness now scoped by tenant_id | SECURITY_BOUNDARY_CHANGE |
| D-04 | Consumer behavior not inventoried | Consumer behavior still unknown | UNKNOWN impact |

A line-oriented diff alone would understate the impact. D-02 changes the meaning of an existing identifier, while D-03 changes the isolation boundary used to interpret identity.

## 5. Affected-consumer evidence

| Consumer | Evidence reference | Observed behavior | Result |
|---|---|---|---|
| Consumer-A | SYNTHETIC-REF-A | Not supplied | NOT TESTED |
| Consumer-B | SYNTHETIC-REF-B | Not supplied | NOT TESTED |
| Unknown consumers | No complete inventory supplied | Cannot establish population or behavior | BLOCKED |

The names above are placeholders. They do not identify actual applications. Missing inventory is uncertainty; it is not evidence that no consumers exist.

## 6. Compatibility and migration assessment

| Review question | Evidence available in this example | Disposition |
|---|---|---|
| Can old records be assigned a tenant_id reliably? | None | BLOCKED |
| Can every producer supply tenant_id? | None | NOT TESTED |
| Do consumers assume global customer_ref uniqueness? | None | UNKNOWN |
| Are cross-tenant collision cases covered? | Scenario identified; no execution record | NOT TESTED |
| Is a backfill plan reviewed? | None | NOT TESTED |
| Is rollback behavior evidenced? | None | NOT TESTED |
| Are authorization and tenant-isolation checks evidenced? | None | BLOCKED |

No compatibility claim or migration approval can be made from this example.

## 7. Review decision

**Illustrative classification:** HIGH-RISK / SECURITY-BOUNDARY REVIEW REQUIRED.

**Illustrative disposition:** BLOCKED — incomplete consumer inventory, no verified tenant backfill, no producer/consumer test results, and no authority evidence.

This is a demonstration of conservative reasoning, not a real decision or a production finding. The proposed schema must not be accepted solely because the new field appears additive.

## 8. Required evidence before a real decision

1. Pin the real base and target revisions and retrieve their exact content digests.
2. Produce a complete, bounded consumer inventory with source and freshness evidence.
3. Identify every producer and consumer that reads, writes, compares, indexes, or deduplicates customer_ref.
4. Provide synthetic positive and negative fixtures for missing tenant_id, cross-tenant collisions, duplicate references, and legacy records.
5. Record observed compatibility results against exact revisions; plans and expected results are not execution evidence.
6. Document tenant_id backfill provenance, exception handling, rollback triggers, and accountable owners.
7. Obtain security-boundary review and explicit authorization from the responsible Owner.
8. Complete the PR #410 evidence bundle and follow the PR #416 reviewer runbook using a newly pinned review boundary.

## 9. Reviewer record — blank template

| Field | Value |
|---|---|
| real_review_id | |
| base_revision_and_digest | |
| target_revision_and_digest | |
| complete_consumer_inventory_ref | |
| normalized_diff_ref | |
| risk_classification_and_rationale | |
| compatibility_results_ref | |
| migration_and_rollback_evidence_ref | |
| security_review_ref | |
| reviewer_and_authority_ref | |
| unresolved_questions | |
| outcome | PASS / FAIL / NOT TESTED / BLOCKED / UNKNOWN |
| Owner_disposition_ref | |

## Acceptance boundary

This worked example is synthetic documentation only. It does not execute schema validation, consumer discovery, compatibility tests, migration, tenant-isolation tests, or reviewer authentication. No real source system was inspected. All operational outcomes remain **NOT TESTED** until an authorized reviewer evaluates real, pinned, inspectable evidence.