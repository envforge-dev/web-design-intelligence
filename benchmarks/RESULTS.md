# Human-design benchmark results

**NOT RUN — no blind comparisons, reviewer ratings or new screenshot evidence collected.** No claim of aesthetic improvement is supported yet. Owner must provide sample briefs and authorized assets and recruit at least five independent reviewers. Follow [PROTOCOL.md](PROTOCOL.md).

## Historical validation only — 2026-12-02
The following records describe earlier revisions, not the human-design-pass branch or its changed examples.

## Core
Nine direct JavaScript assertions passed on the authored functions; GitHub Actions core workflow completed successfully on commit 8296f1857af2e6a48efe909120510cae56627a4c: https://github.com/envforge-dev/web-design-intelligence/actions/runs/46825465967 .

## Browser smoke check
A separate local Playwright/Chromium script tested all three committed example files. Local Git blob hashes matched the retrieved GitHub file hashes:
- editorial: 669da5b62235acfdac711a0905f95268042a668a
- precision: 1ba97af32e6c9c75501b39e15bbb08deb68ac89d
- market: 454034f3cada5e21c369aaf50b924cc731faa3b0

File URL navigation was blocked by the environment. Exact HTML contents were loaded using Playwright set_content with network requests blocked. The optional --inline mode implements the same loading approach; the revised CLI itself has not been independently executed. At widths 360, 390, 768, 1440 px, all 12 layout/viewport combinations had no horizontal overflow, no page JavaScript errors, a first keyboard focus target of "Skip to content", and functional Details anchor navigation. Screenshots were captured locally. Sampled editorial desktop and market mobile screenshots showed readable hierarchy, but plain, text-heavy prototypes lacking real project imagery, so visual quality needs further design work. This does not certify accessibility, performance, or aesthetic superiority.

## Upstream comparisons
Not run. The sandbox cannot resolve github.com for clone/install; the GitHub connector provided metadata and selected files only. No complete license audit or upstream source-code review is claimed. See PROTOCOL.md for fair comparison design and research/UPSTREAM.md for the preliminary license inventory.
