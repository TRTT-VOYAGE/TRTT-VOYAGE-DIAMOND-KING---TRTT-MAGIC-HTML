# SIRI-1365 — Child A: Adapter Identity, Scope & Capability Manifest

- Parent: [SIRI-1365](../../siri-jaal/SIRI-1365.md)
- Upstream lineage: [SIRI-1364](../../siri-jaal/SIRI-1364.md)

## Control objective

Make every proposed source adapter identifiable, bounded, and reviewable before it is allowed to supply observations to a future TRTT LOOP observer.

## Required manifest fields

| Field | Required declaration | Missing-value treatment |
|---|---|---|
| adapter_id | Stable, unique adapter identifier. | BLOCKED |
| contract_version | Version of this manifest contract. | BLOCKED |
| source_system | Named source system and canonical locator. | BLOCKED |
| resource_scope | Exact repositories, projects, endpoints, or resource classes in scope. | UNKNOWN; registration blocked |
| maintainer | Accountable human/team and escalation route. | BLOCKED |
| operations | Explicit allowlist of read operations. | BLOCKED |
| prohibited_operations | Write, delete, permission, approval, merge, dispatch, and deployment actions excluded. | BLOCKED |
| auth_reference | Secret-manager reference or auth mechanism identifier only. | UNKNOWN; never substitute a credential |
| effective_permissions_evidence | Source-side evidence for the identity and its effective permissions. | NOT TESTED until inspected |
| limits | Rate limit, page size, maximum pages, response size, and timeout bounds. | BLOCKED if retrieval is unbounded |
| pagination_model | Cursor/offset semantics and termination condition. | UNKNOWN |
| source_version | API/schema version or explicit NOT EXPOSED. | UNKNOWN |
| timestamp_semantics | Meaning and timezone of source timestamps, or UNKNOWN. | UNKNOWN |
| limitations | Known gaps, unsupported resources, and assumptions. | Required |

## Capability declaration rules

1. Declare only capabilities supported by source documentation or observed permission evidence.
2. Separate API feature availability from permissions granted to the actual adapter identity.
3. Treat undocumented behavior as UNKNOWN.
4. Never infer write permission from a successful read or infer read permission from a public URL.
5. Do not place tokens, passwords, private keys, cookies, or credential values in the manifest.
6. Do not broaden source scope silently; a scope change requires a new reviewed manifest revision.
7. Record the evidence locator and immutable revision for each material capability claim when available.

## Review checklist

- [ ] Adapter ID is stable and not reused for a different source.
- [ ] Resource scope is explicit and least-privilege.
- [ ] Effective identity and source-side permissions are inspectable.
- [ ] Read operations are allowlisted; write capabilities are excluded.
- [ ] Pagination and resource consumption have hard bounds.
- [ ] Secrets are represented only by references, never values.
- [ ] Unsupported and unknown capabilities are visible.
- [ ] Maintainer and escalation route are named.

## Boundary

This is a registration template and review contract only. No adapter registry, identity, credential, source permission, or connector is created. Permission inspection and all runtime behavior are **NOT TESTED**.
