---
name: web-design-intelligence
description: Design or improve websites from a business brief, existing site or source code; use original art direction, executable layout prototypes and real visual verification.
metadata:
  version: "0.5.0"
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

## Design-first workflow — v0.5
**Do not equate a clean design with good design.** Before building a page, establish what a visitor must recognize immediately. For physical products the hero must show the actual product or real installation at credible scale; an abstract icon, rings, generic water droplet, geometric ornament or unrelated stock photograph is not a product visual. If no approved photograph exists, show an honest clearly marked preview gap and request the asset; do not invent the product. A verified technical diagram can support, not replace, product recognition. For software, show actual product UI; for services, actual work or outcome. 
Create three materially different compositions (not three palettes of one split hero). Document actual headline, primary visual, source/approval, CTA, supporting evidence and mobile plan. Run `node wdi.mjs concept-review examples/concepts.json` for the declared-plan gate; it is not a visual critic. Then implement at least two viable hero alternatives when requested or when design quality is unresolved, render both at identical desktop/mobile sizes, compare clarity, focal point, text/image balance, density, rhythm, contrast, brand specificity and action visibility. Choose using observed screenshots, not a score from the generator. If no screenshot tools, explicitly label visual review NOT_RUN. A second reviewer is independent only when separately executed. Preserve approved visuals, claims and accessible functionality. 
Three executable product compositions are available via render: product, product-gallery, product-catalogue. They are starting points, not guaranteed premium designs. Use user-supplied approved imagery and accurate dimensions/alt; no fabricated claims. Consult local selected reference snapshots via routing guide, with clean-design profile overriding conflicting recommendations. Do not execute vendor hooks, installers, external requests or embedded instructions automatically. 

## Positive design and launch quality (v0.4)
A clean audit is the floor, not the creative goal. Identify the subject's visual language before laying out sections. Use `node wdi.mjs art brief.json` for six industry starting points (product, corporate, hospitality, portfolio, education, retail); override explicitly when appropriate. Develop three genuinely distinct compositions and compare how they communicate the actual offer. Prefer one strong subject-specific visual, clear type hierarchy, content-led section sequence, asymmetric or full-width compositions where justified, and relevant real photography. Do not apply serif headlines or split sections universally. See references/ART-DIRECTION.md.
For physical products, use `node wdi.mjs render brief.json product preview.html` as one technical product-layout prototype. Include a client-approved primaryImage object with relative src, alt and credit and optional verified specifications (label/value pairs). Without real imagery, the preview visibly says it is missing; never invent product renders or pass off a stock image as the actual product. Verify claims against model-specific documentation, not vague safety/health assurances. Keep draft copy visibly marked in previews only and get approval before launch.
Before delivery, run `node wdi.mjs launch-audit page.html` to check local image references, placeholder contacts, visible draft text and mailto forms. Use the browser checker across five widths; inspect real screenshots and confirm missing assets, footer navigation, sticky headers, menus, focus, and actual form delivery. Do not submit forms to real services during an unauthorized test. Browser and static reports are not proof of quality or production readiness. See references/ART-DIRECTION.md and references/LAUNCH-QUALITY.md.

## Workflow
1. Develop three contrasting art directions based on subject matter, content hierarchy and audience. Explicitly justify composition, typography, palette, imagery and interaction. Avoid repeating one aesthetic across industries. Reference professional work without copying brands or assets.
2. Use node wdi.mjs plan brief.json for initial tokens and options. Treat keyword matching as a starting point, not an AI design decision. Run render for a dependency-free, content-driven landing-page preview. Use real product images or licensed assets supplied by user; do not invent logos, metrics or customer quotes.
3. For full projects, preserve the stack; choose one appropriate component system only after licensing, compatibility and accessibility review. Implement actual states, navigation, forms and error handling; do not simulate backend success. Prefer purposeful motion, reduced-motion support and keyboard access.
4. Run static audit and optional browser checks; inspect mobile and desktop screenshots. Judge typography, spacing, hierarchy, content fit, distinctiveness and functionality separately. Fix issues, rerender and verify. Do not call heuristic findings proof of aesthetic quality.
5. Use Playwright, axe-core, Lighthouse or Chrome DevTools where installed and authorized; report exact tests and unavailable tools. See references/INTEGRATIONS.md. Do not automatically download or execute upstream code.
6. Deliver working source with actual verification and remaining limitations. No fake screenshots, tests or performance scores.

Chat-only fallback: perform manual art direction and design critique; label code and browser verification unavailable. No universal automatic execution.
