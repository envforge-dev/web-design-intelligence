# Web Design Intelligence v0.1.0

A provider-neutral design workflow and executable static prototype engine for websites that feel deliberately designed. Share this repository link and your business document with an assistant that can read both. No special prompt is required by the intended workflow, but host capabilities differ.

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

## Start here
[SKILL.md](SKILL.md) · [AI.md](AI.md) · [Upstream review](research/UPSTREAM.md) · [Integration plan](references/INTEGRATIONS.md) · [Benchmark protocol](benchmarks/PROTOCOL.md) · [Initial results](benchmarks/RESULTS.md)

No upstream code copied. No complete license or source audit claimed. No comparison proving superiority. Actual code tests, browser checks and human evaluation are separate gates.
