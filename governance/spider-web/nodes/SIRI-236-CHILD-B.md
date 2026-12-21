# Siri 236 — Child B: Input Methods & Interaction Fallbacks

**Parent:** [Siri 236 — Progressive Enhancement & Resilient Interaction](../../siri-jaal/SIRI-236.md)

## Scope

Describe resilient interaction patterns for keyboard, touch, pointer, assistive technology, and constrained devices.

## Guardrails

- Prefer native buttons, links, form controls, and landmarks over custom clickable containers.
- Ensure every interactive control is reachable and operable by keyboard.
- Provide visible focus indication and do not rely on color alone to communicate state.
- Make touch targets practical and avoid interactions that require hover as the only input.
- Keep labels, instructions, and error messages programmatically associated with their controls.
- Respect reduced-motion preferences for non-essential animation.
- Ensure focus remains predictable when dialogs, menus, or dynamic content are introduced.
- Provide a non-drag alternative for essential drag-and-drop actions.

## Verification record

For each supported interaction flow, record:

- Browser and version, device/input method, and viewport.
- Keyboard-only and touch/pointer outcomes.
- Relevant assistive-technology checks where applicable.
- Known limitations and untested combinations.

## Review checklist

- [ ] Keyboard operation and visible focus are verified.
- [ ] Touch and pointer alternatives are available.
- [ ] Hover is not the only way to access functionality.
- [ ] Motion preferences are respected where relevant.
- [ ] Unchecked combinations are marked NOT TESTED.

## Evidence boundary

No keyboard, touch, pointer, screen-reader, reduced-motion, or cross-browser test was run for this documentation-only PR.
