# Clean design rules

The authoritative policy is [SKILL.md](../SKILL.md#mandatory-clean-design-profile). Do not maintain a separate copy here.

## Audit usage
`node wdi.mjs audit page.html` returns a nonzero exit status for detected blocking issues. The scanner examines inline HTML/CSS and recognizable class names. It does not resolve external CSS, compute visual appearance or detect authorship. Treat ambiguous matches as a reason for human review; if the owner explicitly authorizes an exception, document it rather than silently suppressing it.
