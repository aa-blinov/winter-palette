---
name: Winter Palette
description: Visual system for Winter Palette, built on the @monos/ui kit with the gruvbox theme in light and dark modes.
colors:
  canvas: "#282828"
  surface: "#3c3836"
  ink: "#ebdbb2"
  ink-soft: "#b1a491"
  line: "#504945"
  accent: "#83a598"
  danger: "#fb4934"
typography:
  body:
    fontFamily: "\"Medeo Mono\", ui-monospace, SFMono-Regular, monospace"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  title:
    fontFamily: "\"Medeo Mono\", ui-monospace, SFMono-Regular, monospace"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
rounded:
  md: "8px"
spacing:
  sm: "8px"
  md: "16px"
---

# Design system: Winter Palette

## Overview

**Creative North Star: "A swatch book left open on the desk"**

Winter Palette is a swatch book built from the owner's `@monos/ui` kit, in the gruvbox theme, dark by default with a persisted light mode, like its sibling projects. The page has two jobs: show twelve curated winter moods as big calm blocks of color, and prove each one instantly in a newsletter-style preview (heading, body text, button, card). The kit chrome stays quiet and monospace; the palette colors do the talking, because they are the product and they leave the page with the user.

Key characteristics:

- Built from kit components: Button, Badge and Toaster; swatches and the preview mock are hand-built because they are the product, not chrome.
- Each palette is exactly four roles: Paper, Ink, Accent, Mist. No fifth color sneaks in anywhere, preview included.
- The selected palette is marked by border alone in the grid; inside the preview, its own colors take over completely.
- Flat chrome: no shadows. The only elevation is the preview card sitting on the page ground.

## Colors

The kit's gruvbox tokens carry the chrome values (frontmatter shows the dark set). Palette colors are user content and live in `src/lib/palettes.js`; they are never mixed into the chrome.

### Semantic tokens

- **Canvas** (`#282828` dark): the page ground.
- **Surface** (`#3c3836` dark): panels and palette cards.
- **Ink scale** (`#ebdbb2`, `#b1a491` dark): text, soft text, faint hints.
- **Line** (`#504945` dark): every 1px border. The selected palette card swaps it for ink.
- **Success** (kit token): the AA contrast badge when ink on paper passes 4.5:1, warning when a tweaked palette drops below.

### Palette roles

- **Paper:** the background everything sits on inside the preview and the PNG card.
- **Ink:** headline and body text. Every preset keeps ink-on-paper at AA or better, and the badge says so.
- **Accent:** buttons, eyebrows, links. Its label color is chosen by contrast (`bestTextOn`), never assumed.
- **Mist:** the secondary surface (inner card, chips). Quiet by construction, always between paper and ink in lightness intent.

### Named rules

**The kit rule.** If a control exists in `@monos/ui`, Winter Palette uses it instead of hand-rolling a lookalike. Custom markup stays for swatches and the preview mock.

**The four-color rule.** A palette is Paper, Ink, Accent, Mist. If a fifth color seems needed, the palette is wrong, not incomplete.

## Typography

**Display Font:** Medeo Mono (the kit's monospace) for chrome; Georgia serif inside the preview mock only, because newsletters set headings in serif and the preview must show that honestly
**Body Font:** Medeo Mono, ui-monospace fallback stack from the kit preset

Hierarchy, real values:

- **Wordmark:** 16-18px semibold — `winter-palette` plus a faint descriptor.
- **Panel heading:** 12px semibold uppercase, tracked — Ready to post.
- **Preview heading:** 36-40px serif bold, ink on paper — the sample headline.
- **Preview body:** 14px relaxed leading, ink at full strength; secondary text in the inner card at reduced opacity steps the design itself defines.
- **Hex codes:** 11-12px tabular monospace everywhere, under swatches and beside editors.

## Layout

A preset grid first (1/2/3 columns holding twelve palette cards), then the working area: preview panel flexible beside a 360px export column. Below the large breakpoint everything stacks: presets, preview, export. Each palette card is a name row over four tall swatches with hex codes beneath on a shared tabular baseline. The preview mock is a real miniature newsletter issue: eyebrow, headline, paragraph, primary button and link row, then an inner Mist card. Nothing scrolls horizontally at any width.

## Elevation & Depth

Flat, per the kit. No shadows anywhere. Separation is border plus the paper/mist contrast inside the preview. The selected preset card carries the ink border; the preview panel itself needs no marker because its heading names the palette.

## Shapes

One radius strategy, the kit's: `rounded-ui` (8px) on panels and buttons, 6px on swatches and color fields. Swatches are tall rectangles in a 4-up row, never circles: creators compare areas of color, not dots. The preview button is a full pill because newsletter buttons are pills, and it is the one deliberate exception, inside the mock only.

## Components

### Buttons

Kit `Button`, `size="sm"`: primary for Download PNG card, secondary for Copy CSS vars, and a full-width secondary for Copy palette text on its own row. Equal halves in the first row, full width in the second: the composition rule the sibling projects converged on. Copies flip to a check label and fire a kit toast.

### Swatches

Preset swatches are buttons (click copies the hex) with a keyboard path (Enter/Space) and a title naming the value. The selected palette's swatches are display blocks; editing happens in the role rows, where each role gets a native color input, its hex, and its contrast against paper.

### Preview mock and export well

The preview is hand-built from the draft palette: paper ground, ink text, accent eyebrow/button/link, mist inner card. The export well shows the exact CSS variables text that the copy button sends to the clipboard, live, so what you paste is what you saw. The PNG card draws the same four swatches plus a heading/button mock on Canvas at 1200x800.

## Do's and Don'ts

### Do:

- **Do** reach for a kit component first; hand-rolled controls need a reason the kit cannot cover.
- **Do** keep hex codes tabular and adjacent to their swatches; creators compare values, not vibes.
- **Do** show the contrast badge whenever ink changes; a tweaked palette that fails AA should say so before it is posted.

### Don't:

- **Don't** let a fifth color into a palette, a preview or an export.
- **Don't** put chrome colors inside the preview mock; every pixel there belongs to the palette being judged.
- **Don't** add shadows or gradients to the swatches; flat blocks are how palettes get compared honestly.
- **Don't** hide the CSS output behind a toggle; the copied text is the product and stays visible.
