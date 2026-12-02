# Launch quality gate

Run static clean-design audit, launch-audit, then Chromium checks. Verify each image file and its rights, actual product identity, alt and dimensions. Local resolver checks only files under the HTML folder; remote images, srcset, CSS backgrounds and runtime assets need browser/manifest verification. Check desktop and mobile navigation, sticky-header anchor offsets, form error messages, keyboard focus and usable tap targets. Use approved staging for actual delivery, avoid submitting customer data on unapproved sites.

Draft markers, placeholder contacts and mailto booking flow are launch blockers. A mailto link can be valid as a contact link; a form with email handoff needs explicit product approval or a real endpoint. Review product/health claims against actual source documents. For water products, smell/taste alone cannot establish safety; verify model-specific removal claims, operating conditions and actual regional data. Do not treat the static detector as proof of factual accuracy or accessibility.

Regression observations from a user-provided prototype: missing relative image files, visible draft notes, placeholder contact channels, email-client handoff, hidden footer navigation on mobile, and unsupported claims. The original customer file and brand are not stored in this public repository. Tests use fictional content.

## Evidence checklist
All items below are critical for applicable functionality. For each use CHECKED_MANUALLY, NOT_RUN or FAILED with a quote or screenshot name, actual test evidence and rationale. If a feature is genuinely absent, cite source evidence of absence and mark CHECKED_MANUALLY with that explanation; never use this to waive an applicable test.

- Static clean-design and launch-audit results; inspect external CSS and runtime DOM.
- Images: existence, rights, actual identity, alt, dimensions and responsive crops.
- Approved text, real contacts, verified model-specific claims and no draft/placeholder content.
- Rendered mobile and desktop screenshots (five widths); overflow, hierarchy, footer navigation and sticky-header offsets.
- Menus, links, keyboard focus, tap targets, reduced motion and functional states.
- Forms: real authorized staging delivery, validation, errors and success; do not submit without authorization.
- Distinctiveness evidence and unresolved flags; record actual browser/accessibility/performance checks separately.
