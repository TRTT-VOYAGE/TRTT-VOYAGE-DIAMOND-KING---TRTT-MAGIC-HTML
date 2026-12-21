# SIRI-280 — Child B: Provenance, Vulnerability & Supply-Chain Controls

**Parent:** [SIRI-280 — Dependency Governance & Supply-Chain Integrity](../../siri-jaal/SIRI-280.md)  
**Owner:** ABU TAHER — Human Owner  
**AI collaborator:** DIAMOND KING ASSISTANT

## Objective

Improve confidence in dependency origin and integrity without overstating what automated alerts prove.

## Controls

1. Use trusted registries and explicit package coordinates.
2. Protect against dependency confusion through namespace and registry configuration.
3. Verify package integrity or signatures where supported by the ecosystem.
4. Review maintainer, ownership, release cadence, and provenance signals for critical packages.
5. Assess vulnerabilities using exploitability, exposure, reachability, and available remediation.
6. Prioritize security updates and document accepted residual risk.
7. Generate and retain software bills of materials when appropriate and supported.
8. Keep scanner output and remediation records free of credentials and other secrets.
9. Treat unknown provenance as a risk requiring investigation, not as a PASS.

## Verification boundary

No SBOM was generated, package signature verified, vulnerability scan run, or dependency changed in this documentation-only node. Those controls remain NOT TESTED.
