# Architecture

Winter Palette has one model and three surfaces. The model is a palette object with four roles; the surfaces are the on-screen newsletter preview, the CSS/text exports, and the PNG card. They all derive from the same draft object, which is the entire consistency story.

## The model

`src/lib/palettes.js` owns the catalog and the math. `PALETTES` is twelve presets, each exactly Paper, Ink, Accent and Mist. Roles stay abstract on purpose: the preview mock decides what each role means visually (Paper is the ground, Ink is the text, Accent paints buttons and links, Mist is the inner card), and the exports just transcribe the values.

Contrast is computed the WCAG way (`relativeLuminance` with sRGB linearization, ratio between the lighter and darker partner). It drives three things: the AA badge for ink on paper, the per-role "vs paper" figures in the editor rows, and `bestTextOn`, which picks black or white labels for filled swatches and buttons by measured contrast instead of by guessing from the hue.

`normalizeHex` is the single entry point for user-supplied color text (native color inputs already emit lowercase `#rrggbb`; preset cards copy from stored uppercase values). Everything downstream can therefore assume `#RRGGBB`.

## The surfaces

The preview mock in `App.svelte` is plain markup styled inline from the draft palette, so what renders is definitionally what the hexes produce. The CSS export (`cssVariables`) and the plain list (`paletteListText`) are string builders over the same four values. The PNG card (`src/lib/card.js`) repaints the composition on an offscreen canvas at a fixed 1200x800: swatch blocks with role and hex burned in, then a heading, body bars, a pill button and a link echoing the preview. Because all three surfaces read one draft, a tweak made in a color input is visible in the mock, the variables and the download within the same frame.

Selection also lives in the shell only: picking a preset clones it into the draft, role edits mutate the clone, and the heading marks modified palettes as tweaked. Nothing persists across visits by design; the copy or the download is the archive.

## Stack: Svelte plus the house kit

Svelte owns rendering and the kit owns the chrome (Button, Badge, Toaster on the kit's Tailwind preset, gruvbox light/dark), the same stack as the sibling projects. The model and card drawing stay plain dependency-free JavaScript that Node tests directly. Vite is only the dev server and bundler for `dist/`, which GitHub Pages deploys; the relative `base` keeps that bundle working under the `/winter-palette/` sub-path.
