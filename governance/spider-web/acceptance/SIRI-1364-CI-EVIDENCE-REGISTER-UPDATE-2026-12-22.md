# SIRI-1364 CI Evidence Register Update — PRs #421–#422

**Record type:** Append-only post-merge evidence update  
**Observed date:** 2026-12-22  
**Repository:** `TRTT-VOYAGE/TRTT-VOYAGE-DIAMOND-KING---TRTT-MAGIC-HTML`  
**Parent chain:** PR #410 → #411 → #412 → #413 → #414 → #415 → #416 → #417 → #418 → #419 → #420 → #421 → #422  
**Boundary:** GitHub pull-request metadata and Actions run/check evidence. No production schema, consumer inventory, migration, tenant-isolation, or runtime validation is claimed.

## Verified merge records

| PR | Final head SHA | Workflow evidence | Merge commit | Result |
|---|---|---|---|---|
| #421 — Guard CI evidence register truth labels | `75f987126ba0be47764f3c06ae0036935024b01e` | Run [51119374162](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-DIAMOND-KING---TRTT-MAGIC-HTML/actions/runs/51119374162), completed success | `71e8063fc41d067dc87303dacbebe4ebc59580e8` | MERGED |
| #422 — Validate evidence register revision integrity | `cd95d0f19b388add4585d32f59c6a18f98cda78f` | Run [51121947771](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-DIAMOND-KING---TRTT-MAGIC-HTML/actions/runs/51121947771), completed success; 11 tests passed, 0 failed | `ddc8f9d243ed6f3610e0c5356428ef67124cceba` | MERGED |

## PR #422 validation chronology

The first implementation exposed a test assertion defect. The evidence register formats workflow run IDs with Markdown backticks, while the initial regular expression expected an unformatted number.

| Run | Head SHA | Observed result | Interpretation |
|---|---|---|---|
| [51121731921](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-DIAMOND-KING---TRTT-MAGIC-HTML/actions/runs/51121731921) | `c4094fb060e84d290f27776611a79f7ef2d1ffcd` | CANCELLED | Superseded while the branch was being corrected; not a pass. |
| [51121828644](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-DIAMOND-KING---TRTT-MAGIC-HTML/actions/runs/51121828644) | `32df0a36bdc1df53231a380504a1af4ae12cf2d0` | FAILURE | Assertion rejected backtick-formatted run IDs. |
| [51121947771](https://github.com/TRTT-VOYAGE/TRTT-VOYAGE-DIAMOND-KING---TRTT-MAGIC-HTML/actions/runs/51121947771) | `cd95d0f19b388add4585d32f59c6a18f98cda78f` | PASS | Corrected assertion; all 11 static contract tests passed. |

The correction strips Markdown backticks from the workflow-evidence cell before checking for the run-number pattern. It does not weaken the full-SHA, unique-row, table-column, or PASS/NOT TESTED assertions.

## Scope and limitations

- PR #421 and PR #422 were merged only after their final exact head SHAs and successful workflow runs were observed.
- PR #422's final workflow log reports **11 tests, 11 pass, 0 fail**.
- The checks validate static documentation and evidence-register contracts only.
- No production schema validation, runtime audit store, migration executor, consumer scanner, or automated approval mechanism is implemented.
- This update records historical evidence; it does not rewrite the earlier dated register or retroactively turn failed/cancelled runs into passes.

**Status:** Metadata-verified post-merge record; documentation only.
