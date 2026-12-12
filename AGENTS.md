# AGENTS.md — agent context for `winter-palette`

Winter Palette is a mood palette tool for creators: twelve curated winter palettes of exactly four hexes (Paper, Ink, Accent, Mist), previewed live in a newsletter-style heading/card/button mock, tweakable per role, and exportable as CSS variables, plain text, or a 1200x800 PNG card ready to post.

## Run / build / test

```bash
npm ci                            # install from the committed lockfile (Node >= 20)
npm run dev                       # Vite dev server
npm test                          # node tests/winter-palette.test.mjs
npm run check                     # svelte-check over src/**/*.svelte
npm run build                     # production build into dist/
npm run preview                   # serve the production build locally
python ../golden-repo/scripts/housecheck.py --strict .   # house standard check
```

On this machine the sibling `golden-repo` directory is empty and the standard lives in `../_ref/golden-repo`, so the local command is `python ../_ref/golden-repo/scripts/housecheck.py --strict .`. In CI the pinned `house-style` workflow runs the same checker from `aa-blinov/golden-repo`.

## Where things live

| Path | What it is |
| --- | --- |
| `src/lib/palettes.js` | Pure palette model: preset table, hex normalization, WCAG luminance/contrast, CSS and text exports. No DOM. |
| `src/lib/card.js` | Pure-with-inputs drawing of the 1200x800 export card (swatches, mock heading/button). |
| `src/App.svelte` | The interface on `@monos/ui`: preset grid, live preview, role editors, copy/download actions, theme toggle. |
| `src/app.css` | Kit styles import plus Tailwind directives and the theme-switch guard. |
| `src/main.js` | Mounts `App.svelte`. Nothing else. |
| `tests/winter-palette.test.mjs` | Plain-Node unit tests for palettes, contrast and exports. |

## Commands

- `npm run dev` starts the Vite dev server.
- `npm test` runs the unit tests directly with Node, no bundling.
- `npm run check` runs `svelte-check`.
- `npm run build` produces the production bundle in `dist/` for GitHub Pages.

## Traps

- **Four roles, everywhere.** Paper, Ink, Accent, Mist is the whole model. The preview mock, the CSS output and the PNG must not invent a fifth color; if a design seems to need one, the palette is wrong.
- **One draft object feeds every surface.** `App.svelte` clones the selected preset into `draft` and derives the preview, the CSS text and the PNG from it. Formatting a hex inline instead of through `src/lib/palettes.js` will eventually make the copy and the picture disagree.
- **Presets must pass AA out of the box.** A test asserts ink-on-paper >= 4.5 for every preset. Retuning a preset hex without rechecking the ratio turns the badge red in production and the test red in CI; both are the system working.
- **Button labels use `bestTextOn`.** Accent buttons choose black or white text by measured contrast. Hardcoding white text breaks on light accents (Midnight Aurora) and dark accents alike.
- **Edits are session-local on purpose.** There is no persistence and no URL state: the copy/download is the archive. Do not add localStorage drafts without a product reason recorded in `PRODUCT.md`.
- **`@monos/ui` comes from GitHub**, as in `pixel-font-lab`: `"@monos/ui": "github:aa-blinov/monos-ui"`. `npm ci` fetches it in CI without credentials (the sibling projects prove the workflow), but a local npm configured with `allow-git: none` refuses git dependencies; install with `npm install --allow-git all` there.
- **Reach for a kit component before hand-rolling.** Custom markup stays for swatches, the preview mock and color rows; a second lookalike button next to a kit one is a defect.

## Style / safety rails

- **Comments explain *why*, never *what*.**
- **No emojis**, in any file. The house style bans them and the checker fails the build.
- **Keep `src/lib/` DOM-free** (card.js takes a context, it never queries one) so `npm test` runs under plain Node.
- **Hexes are normalized uppercase** at the lib boundary (`normalizeHex`); UI code should not invent its own casing or shorthand handling.
