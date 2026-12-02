---
name: web-design-intelligence
description: Design or improve websites from a business brief, existing site or source code; use original art direction, executable layout prototypes and real visual verification.
metadata:
  version: "0.3.0"
---

# Web Design Intelligence
A repository link with a business document can indicate a website-design request when intent is clear. Honor explicit intent. Read accessible content, identify real offer, primary user journey, conversion goal, brand assets and constraints. Ask only for genuinely missing requirements. For existing websites inventory routes, functionality, metadata, integrations, forms and analytics before changing anything; preserve them. Never deploy or send private data without authorization.

## Mandatory clean-design profile
Default to the following explicit restrictions for new builds and redesigns, unless the user expressly overrides a restriction. Do not reintroduce them under another name.
- No purple gradients or decorative gradients: solid brand colors, intentional contrast, restrained surfaces.
- No pill badges, ornamental chips or status capsules: plain text and clear, restrained controls.
- No fake macOS/browser windows, traffic-light dots or invented dashboard frames: use the real product or user-supplied screenshots when available.
- No generic decorative icon sets or icon bubbles: use meaningful content, licensed relevant imagery, and only necessary accessible functional icons.
- No card-based landing-page sections, bento mosaics, repeated rounded feature boxes or floating panels: use open editorial sections, meaningful typography, columns, lists, dividers and real imagery. Functional CSS Grid is allowed; decorative background grids are not.
- No floating, bobbing, pulsing or perpetual decorative animations: purposeful feedback only, reduced-motion support.
- No decorative grid/dot backgrounds.
- No generic AI-style copy, fabricated facts, fake testimonials, invented metrics or placeholder claims. Prefer actual client-provided text, or concise factual copy grounded in verified brief details, marked for client approval when newly drafted. No claim that an automated tool can determine AI authorship.
Run the strict audit before delivery; known matched patterns are blocking errors. Inspect the real rendered site at mobile and desktop widths for patterns the static scanner cannot see. External stylesheets, CSS variables, runtime markup, visually disguised cards, relevance of icons and copy provenance need manual/browser inspection. Never claim guaranteed visual compliance solely from a passing static check. Preserve functional behavior, accessibility and existing content on redesign.


## Licensed upstream design references
Consult [the reference routing guide](references/UPSTREAM-ROUTING.md) when local repository access is available. Hallmark, Huashu Design, Anthropic frontend-design, Claude frontend-stack, Impeccable and Figma reference materials are available under vendor/. Use only relevant documents as references; the clean-design profile and explicit user constraints take precedence. No upstream installation or automatic execution. If the host can only read this single page, proceed with the original WDI workflow and disclose unavailable references.

## Workflow
1. Develop three contrasting art directions based on subject matter, content hierarchy and audience. Explicitly justify composition, typography, palette, imagery and interaction. Avoid repeating one aesthetic across industries. Reference professional work without copying brands or assets.
2. Use node wdi.mjs plan brief.json for initial tokens and options. Treat keyword matching as a starting point, not an AI design decision. Run render for a dependency-free, content-driven landing-page preview. Use real product images or licensed assets supplied by user; do not invent logos, metrics or customer quotes.
3. For full projects, preserve the stack; choose one appropriate component system only after licensing, compatibility and accessibility review. Implement actual states, navigation, forms and error handling; do not simulate backend success. Prefer purposeful motion, reduced-motion support and keyboard access.
4. Run static audit and optional browser checks; inspect mobile and desktop screenshots. Judge typography, spacing, hierarchy, content fit, distinctiveness and functionality separately. Fix issues, rerender and verify. Do not call heuristic findings proof of aesthetic quality.
5. Use Playwright, axe-core, Lighthouse or Chrome DevTools where installed and authorized; report exact tests and unavailable tools. See references/INTEGRATIONS.md. Do not automatically download or execute upstream code.
6. Deliver working source with actual verification and remaining limitations. No fake screenshots, tests or performance scores.

Chat-only fallback: perform manual art direction and design critique; label code and browser verification unavailable. No universal automatic execution.
