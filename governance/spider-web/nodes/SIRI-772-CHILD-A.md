# SIRI-772 — Child A: Method Registry & Version Control

- Parent: [SIRI-772](../../siri-jaal/SIRI-772.md)
- Upstream lineage: [SIRI-744-CHILD-B](./SIRI-744-CHILD-B.md)
- Prior lineage: [SIRI-732-CHILD-A](./SIRI-732-CHILD-A.md)

## Control objective
Maintain a controlled registry of approved verification methods and their version lifecycle.

## Minimum evidence
- Method name, identifier, and version.
- Intended use and supported input types.
- Owner, approval, and effective date.
- Known limitations and deprecation status.
- Change history and compatibility notes.

## Acceptance criteria
1. Method version is identifiable for each result.
2. Deprecated methods are not silently treated as current.
3. Method changes preserve historical references.
4. Use outside the documented scope is flagged.

## Boundary
No verification tool was installed, configured, or executed.
