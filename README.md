# Web Design Intelligence v0.5.0

A provider-neutral design workflow and executable static prototype engine for websites that feel deliberately designed. Share this repository link and your business document with an assistant that can read both. No special prompt is required by the intended workflow, but host capabilities differ.

## Design policy
[SKILL.md](SKILL.md) is the single authoritative clean-design, anti-template, positive-design and launch-quality policy. Start with the client's real assets, words and visitor question; use the checks as evidence, not a guarantee of aesthetic quality or AI authorship.

## Run locally
Requires Node 20+; core uses only built-in modules, no paid API or package install.
```sh
node wdi.mjs intake examples/brief.json # intentionally incomplete; exits 1
node wdi.mjs plan examples/brief.json
node wdi.mjs render examples/brief.json editorial preview.html
node wdi.mjs audit preview.html
node wdi.mjs distinct preview.html
node --test tests/*.test.mjs
```
Use precision or market instead of editorial for a different composition. Render writes a new file only; it will not overwrite an existing file. Input must provide real contact and content. Example is fictional. This is a one-page static prototype generator, not an autonomous model or a full React/Next.js app generator. Its layouts are intentionally limited; do not ship them unchanged as a substitute for client-specific art direction. An incomplete intake is a blocker for finished work, even though the legacy render command can create an explicitly authorized prototype. The host AI supplies business analysis, content, creative judgment and full implementation.

Optional browser verification (install Playwright/Chromium separately from trusted sources): `python3 tools/browser_check.py preview.html --output report`. For system Chromium, add `--chromium /path/to/chromium`. For self-contained pages when file navigation is blocked, add `--inline` (relative/external assets will not load). Use only trusted local HTML. Inspect screenshots yourself; this does not run axe/Lighthouse.

## Imported design references
Selected licensed upstream documents are now stored directly inside [vendor/](vendor/README.md), with original attribution and license files. [Routing guide](references/UPSTREAM-ROUTING.md) explains when to consult each source. Follow [SKILL.md](SKILL.md) for policy and precedence. These snapshots are not installed plugins or runnable upstream engines.

## Start here
[SKILL.md](SKILL.md) · [AI.md](AI.md) · [Upstream review](research/UPSTREAM.md) · [Integration plan](references/INTEGRATIONS.md) · [Benchmark protocol](benchmarks/PROTOCOL.md) · [Initial results](benchmarks/RESULTS.md)

Selected upstream documentation imported with applicable licenses; no upstream executable code or assets bundled. No complete license or source audit claimed. No comparison proving superiority. Actual code tests, browser checks and human evaluation are separate gates.

**Owner decision required:** choose MIT or Apache-2.0 for original WDI. See [NOTICE.md](NOTICE.md) for the independent vendored notice inventory. Blind human-design comparison: **NOT RUN**.

## Engineering intelligence addition
21 selected skill documents from five additional upstream projects are pinned locally. Run `node wdi.mjs route browser` (or plan, design, copy, implement, debug, accessibility, performance, seo, security, review, launch). Run `node wdi.mjs gate examples/evidence-incomplete.json` for an intentionally blocked report. See [Engineering workflow](references/ENGINEERING-WORKFLOW.md). No upstream executable tools or installations are bundled. Evidence recording is not independent verification.

## Mobile and text intelligence
See [Mobile and text workflow](references/MOBILE-TEXT.md). New commands: `node wdi.mjs route mobile`, `node wdi.mjs route typography`, `node wdi.mjs copy-audit page.html`, `node wdi.mjs mobile-audit page.html`, `node wdi.mjs typography examples/typography.json`. Optional browser tool covers ten viewport/height pairs and Chromium or WebKit (`--engine webkit`); separately install trusted Playwright/browser. Static checks are not visual or real-device verification.
