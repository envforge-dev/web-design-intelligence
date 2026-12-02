# Web Design Intelligence v0.3.0

A provider-neutral design workflow and executable static prototype engine for websites that feel deliberately designed. Share this repository link and your business document with an assistant that can read both. No special prompt is required by the intended workflow, but host capabilities differ.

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

## Run locally
Requires Node 20+; core uses only built-in modules, no paid API or package install.
```sh
node wdi.mjs plan examples/brief.json
node wdi.mjs render examples/brief.json editorial preview.html
node wdi.mjs audit preview.html
node --test tests/*.test.mjs
```
Use precision or market instead of editorial for a different composition. Render writes a new file only; it will not overwrite an existing file. Input must provide real contact and content. Example is fictional. This is a one-page static prototype generator, not an autonomous model or a full React/Next.js app generator. The host AI supplies business analysis, content, creative judgment and full implementation.

Optional browser verification (install Playwright/Chromium separately from trusted sources): `python3 tools/browser_check.py preview.html --output report`. For system Chromium, add `--chromium /path/to/chromium`. For self-contained pages when file navigation is blocked, add `--inline` (relative/external assets will not load). Use only trusted local HTML. Inspect screenshots yourself; this does not run axe/Lighthouse.

## Imported design references
Selected licensed upstream documents are now stored directly inside [vendor/](vendor/README.md), with original attribution and license files. [Routing guide](references/UPSTREAM-ROUTING.md) explains when to consult each source. The strict clean-design profile overrides conflicting upstream suggestions. These snapshots are not installed plugins or runnable upstream engines.

## Start here
[SKILL.md](SKILL.md) · [AI.md](AI.md) · [Upstream review](research/UPSTREAM.md) · [Integration plan](references/INTEGRATIONS.md) · [Benchmark protocol](benchmarks/PROTOCOL.md) · [Initial results](benchmarks/RESULTS.md)

Selected upstream documentation imported with applicable licenses; no upstream executable code or assets bundled. No complete license or source audit claimed. No comparison proving superiority. Actual code tests, browser checks and human evaluation are separate gates.
