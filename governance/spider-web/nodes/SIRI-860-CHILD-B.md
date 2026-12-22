# SIRI-860 — Child B: Independent Confirmation & Residual Authority Sign-Off

- Parent: [SIRI-860](../../siri-jaal/SIRI-860.md)
- Upstream lineage: [SIRI-792-CHILD-A](./SIRI-792-CHILD-A.md)
- Prior lineage: [SIRI-756-CHILD-B](./SIRI-756-CHILD-B.md)

## Control objective
Require a separate confirmation that revocation affected the intended authority and did not leave unreviewed downstream permissions.

## Minimum evidence
- Original authorization and target scope.
- Independent verifier and verification method.
- Observed post-revocation state.
- Downstream delegation/residual authority assessment.
- Exception owner and final sign-off.

## Acceptance criteria
1. Verifier is independent of the execution actor where practicable.
2. Observed state is compared with intended outcome.
3. Residual authority is checked and documented.
4. Incomplete confirmation remains an open exception.

## Boundary
No live independent confirmation or residual-authority sign-off occurred.
