# Winter palette

Twelve winter mood palettes for creators: four paired hexes each, shown live in heading, card and button previews, ready to copy, tweak and post.

[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Live site](https://img.shields.io/badge/live_site-GitHub_Pages-blue)](https://aa-blinov.github.io/winter-palette/)

---

## Quick start

Hosted version: <https://aa-blinov.github.io/winter-palette/> — nothing to install. Click a palette, tweak a hex if you like, copy the result.

From a clean machine, with Node 20 or newer:

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173). The production build is `npm run build` into `dist/`, and `npm run preview` serves that build locally.

## What it does

- **Twelve curated winter moods.** First Snow, Evergreen, Fireside, Midnight Aurora, Cranberry Frost, Sugarplum, Nordic Bakery, Alpine Dusk, Peppermint, Gingerbread Market, Ice Hotel and New Year Gold. Each palette is exactly four roles: Paper, Ink, Accent and Mist.
- **Live UI previews.** Selecting a palette instantly repaints a newsletter-style mock: eyebrow, serif headline, body copy, a primary button and text link, and an inner card. What you see is what the hexes do.
- **Copy by swatch.** Click any swatch on a preset card (or its editor row) to copy its hex code, with a toast confirming the value.
- **Tweak before you ship.** Native color inputs per role edit the selected palette live; the preview, the CSS output and the PNG all follow, and the heading marks the palette as tweaked.
- **Contrast, stated plainly.** Ink-on-paper WCAG ratio with an AA badge, plus a per-role contrast against paper in the editor rows, so a tweaked palette that stops being readable says so before it is posted.
- **Ready-to-post exports.** Copy CSS variables for your stylesheet, copy the palette as plain text for show notes, or download a 1200x800 PNG card with swatches, hex codes and the preview mock baked in.
- **Light and dark themes.** Built from the house `@monos/ui` kit (gruvbox theme), remembered across visits.

## Screenshots

| Palette grid and live preview |
| :---: |
| ![Winter Palette presets with the First Snow newsletter preview](docs/screenshots/main.png) |

## Configuration

There is no config file; the palettes themselves are the configuration, in `src/lib/palettes.js`.

| Option | Default | What it does |
| --- | --- | --- |
| Roles | Paper, Ink, Accent, Mist | The four hexes every palette carries, nothing more. |
| Presets | 12 moods | First Snow to New Year Gold; see What it does for the full list. |
| CSS prefix | `winter` | Variable namespace in the copied CSS (`--winter-paper` and friends). |
| PNG card | 1200x800 | Export size for the postable palette card. |

## How it works

All color logic is a pure module, `src/lib/palettes.js`: the preset table, hex normalization, WCAG luminance and contrast ratios, readable-label choice for fills, and the two text exports (CSS variables and the plain list). `src/lib/card.js` draws the export PNG from the same palette object the page previews, so the card and the screen cannot drift apart. `src/App.svelte` is the interface, built from `@monos/ui` components: it holds a draft palette cloned from the selected preset, repaints the preview from the draft on every keystroke of a color input, and copies/downloads through the same derivations the tests pin down.

## Development

```bash
npm ci              # bootstrap, from the committed lockfile
npm test            # unit tests for palettes, contrast and exports
npm run check       # svelte-check over the Svelte sources
npm run build       # production build into dist/
npm run dev         # local development server
```

Before opening a pull request, also run the house-standard check from the `golden-repo` checkout (see `AGENTS.md`). CI runs the tests, the check and the build on every push and pull request; GitHub Pages deploys `dist/` from `main`.

## License

[MIT](LICENSE), © Alexander Blinov.
