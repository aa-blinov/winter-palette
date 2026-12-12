// Drawing for the shareable palette card PNG. Pure with respect to its
// inputs: the same palette always paints the same 1200x800 card, whether
// the pixels come from the live page export or a test render.

import { ROLES, bestTextOn } from './palettes.js';

export const CARD_W = 1200;
export const CARD_H = 800;

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function drawPaletteCard(ctx, palette) {
  const { paper, ink, accent, mist } = palette.colors;

  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  ctx.fillStyle = accent;
  ctx.font = '700 26px ui-monospace, monospace';
  try {
    ctx.letterSpacing = '8px';
  } catch {
    // Older canvas implementations ignore letterSpacing.
  }
  ctx.fillText('WINTER PALETTE', 80, 92);
  try {
    ctx.letterSpacing = '0px';
  } catch {
    // Ignore.
  }

  ctx.fillStyle = ink;
  ctx.font = '700 68px system-ui, sans-serif';
  ctx.fillText(palette.name, 76, 172);
  ctx.globalAlpha = 0.62;
  ctx.font = '400 32px system-ui, sans-serif';
  ctx.fillText(palette.mood, 80, 222);
  ctx.globalAlpha = 1;

  // Four swatches with role and hex burned in, so the image needs no caption.
  const swatchW = 248;
  const gap = 24;
  const swatchY = 268;
  const swatchH = 196;
  ROLES.forEach(({ id, label }, i) => {
    const x = 80 + i * (swatchW + gap);
    const hex = palette.colors[id];
    roundRectPath(ctx, x, swatchY, swatchW, swatchH, 20);
    ctx.fillStyle = hex;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.10)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = bestTextOn(hex);
    ctx.font = '600 21px ui-monospace, monospace';
    ctx.fillText(label.toUpperCase(), x + 20, swatchY + swatchH - 58);
    ctx.font = '700 34px ui-monospace, monospace';
    ctx.fillText(hex, x + 20, swatchY + swatchH - 20);
  });

  // The live-preview innards, echoed as a shareable mock: heading,
  // body lines, primary button and a text link, all in palette colors.
  const cardY = 516;
  roundRectPath(ctx, 80, cardY, CARD_W - 160, 216, 24);
  ctx.fillStyle = mist;
  ctx.fill();
  ctx.fillStyle = ink;
  ctx.font = '700 44px system-ui, sans-serif';
  ctx.fillText('Winter, written weekly.', 124, cardY + 66);
  ctx.globalAlpha = 0.38;
  roundRectPath(ctx, 124, cardY + 92, 620, 16, 8);
  ctx.fill();
  roundRectPath(ctx, 124, cardY + 122, 520, 16, 8);
  ctx.fill();
  ctx.globalAlpha = 1;

  roundRectPath(ctx, 124, cardY + 156, 272, 60, 30);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.fillStyle = bestTextOn(accent);
  ctx.font = '700 30px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Subscribe', 124 + 136, cardY + 156 + 41);
  ctx.textAlign = 'left';

  ctx.fillStyle = accent;
  ctx.font = '600 28px system-ui, sans-serif';
  ctx.fillText('Read the archive ->', 440, cardY + 196);
  ctx.fillRect(440, cardY + 204, 238, 3);
}
