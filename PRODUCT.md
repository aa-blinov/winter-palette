# Product

<!-- impeccable:product-schema 1 -->

## Platform

Web. A single-page palette tool that runs entirely in the browser and is published on GitHub Pages. No server, no account, no uploads: palettes are data in the repository and edits live in the page until copied or downloaded.

## Users

Newsletter writers, podcasters and other solo creators dressing a post, an episode page or show notes for winter. They pick colors by feel, sanity-check them in two seconds, and paste the result somewhere it will be seen by readers. They are not running a design system team.

## Product Purpose

Winter Palette pairs four winter hexes (Paper, Ink, Accent, Mist) into twelve ready moods and proves each one live in heading, card and button previews, so a creator can choose, tweak and post a palette without opening a design tool. Success is a palette copied into a real post within a minute, with readable contrast and no fifth color invented along the way.

## Positioning

Generic color pickers hand you a wheel and leave. Winter Palette hands you a finished decision: curated four-color sets, previewed inside the shapes a newsletter uses, with the CSS variables and a postable PNG one click away. The constraint is the feature: four roles, no more, so any result stays balanced by construction.

## Operating Context

The creator opens the hosted page, clicks a mood that matches the post, nudges one or two hexes with the color inputs while watching the preview, checks the contrast badge, then copies the CSS variables into their template, the plain list into show notes, or downloads the PNG card for the post itself. Tweaks are session-local by design: the post, not this page, is the archive.

## Capabilities and Constraints

Confirmed capabilities:

- Twelve preset palettes (First Snow, Evergreen, Fireside, Midnight Aurora, Cranberry Frost, Sugarplum, Nordic Bakery, Alpine Dusk, Peppermint, Gingerbread Market, Ice Hotel, New Year Gold), each exactly Paper, Ink, Accent, Mist.
- Click-to-copy hex from any preset swatch.
- Live newsletter preview (eyebrow, serif headline, body, primary button, text link, inner card) repainted from the selected palette.
- Per-role color editing via native color inputs, with live per-role contrast against paper and an overall AA badge for ink on paper.
- One-click exports: CSS variables, plain palette text for show notes, and a 1200x800 PNG card with swatches, hex codes and a preview mock.
- Light/dark themes from the house kit, persisted locally.

Constraints that future work must preserve:

- Exactly four roles per palette, in the presets, the preview, the CSS output and the PNG. A fifth color needs a product argument, not a swatch.
- Preview, CSS text and PNG must derive from the same draft palette object; they can never show different colors.
- Presets keep ink-on-paper at AA or better out of the box; if a curated preset ever fails, the badge must say so.
- The output must stay paste-ready: uppercase hexes, stable variable names, no build step at the destination.

Explicitly not built, and not to be assumed: accounts, saved custom palettes across visits, palette sharing links, image-based color extraction, gradients, dark-mode variant generation, and any analytics.

## Brand Commitments

The name Winter Palette in the top bar (`winter-palette`) with the descriptor "Winter Mood Palettes for Creators". The voice is plain and useful: buttons say "Download PNG card", not "Unwrap". The twelve preset names and their hexes are the public catalog; retuning one is a product change, because posts already copied will not match.

## Evidence on Hand

Real and verifiable in this repository: the running palette page (`src/App.svelte` on `@monos/ui`), the pure palette/contrast/export modules and their unit tests (`tests/winter-palette.test.mjs`, 8 checks), the production build into `dist/`, the screenshot in `docs/screenshots/main.png`, and the deployed site at <https://aa-blinov.github.io/winter-palette/>.

Not on hand, and not to be invented: download counts, testimonials, or claims that a preset matches any publication's real brand. The moods are original curations, labeled by mood rather than borrowed from publications.

## Product Principles

1. **Post-ready beats endless choice.** Four roles, twelve moods, two exports: the tool ends in a copied artifact, not in another hour of tweaking.
2. **Preview in the real shapes.** Headings, buttons and cards, not abstract color theory. If it does not survive the mock, it does not ship.
3. **Contrast is stated, not implied.** Ratios are printed next to the colors they judge, including when a tweak fails AA.
4. **Built on the house kit.** Chrome comes from `@monos/ui`; palette colors stay user content and never leak into the page chrome.
5. **Tweaks are honest.** A modified preset says "tweaked by you" instead of silently impersonating the curated one.

## Accessibility & Inclusion

Swatches are focusable buttons with hex values in their labels, color inputs are native labeled controls, contrast is always text (a numeric ratio plus an AA badge), status never rides on color alone, and themes come from the kit with a persisted light/dark choice. Known limits, stated honestly: preset swatches rely on the hex text beneath them for non-visual identification, which is present but small; and the PNG export is an image, so its information is duplicated in the copyable text exports for anyone who cannot read the card.
