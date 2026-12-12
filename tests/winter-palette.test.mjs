// Unit tests for the palette model and its text exports.
// Run with plain Node: node tests/winter-palette.test.mjs

import assert from 'node:assert/strict';
import {
  PALETTES,
  ROLES,
  normalizeHex,
  isValidHex,
  relativeLuminance,
  contrastRatio,
  bestTextOn,
  paletteById,
  cssVariables,
  paletteListText,
  contrastReport,
  passesAA,
} from '../src/lib/palettes.js';

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
}

check('every preset carries exactly the four roles as valid hexes', () => {
  assert.equal(PALETTES.length, 12);
  for (const palette of PALETTES) {
    assert.deepEqual(Object.keys(palette.colors), ROLES.map((r) => r.id));
    for (const { id } of ROLES) {
      assert.ok(isValidHex(palette.colors[id]), `${palette.id}.${id} = ${palette.colors[id]}`);
    }
    assert.ok(palette.name && palette.mood);
  }
  assert.equal(new Set(PALETTES.map((p) => p.id)).size, PALETTES.length);
});

check('hex normalization accepts shorthand and bare values', () => {
  assert.equal(normalizeHex('#abc'), '#AABBCC');
  assert.equal(normalizeHex('2f6f4f'), '#2F6F4F');
  assert.equal(normalizeHex(' #f2f6fa '), '#F2F6FA');
  assert.equal(normalizeHex('#12'), null);
  assert.equal(normalizeHex('#GGGGGG'), null);
  assert.equal(normalizeHex(''), null);
});

check('contrast math matches the WCAG reference points', () => {
  assert.ok(Math.abs(contrastRatio('#000000', '#FFFFFF') - 21) < 0.01);
  assert.ok(Math.abs(contrastRatio('#FFFFFF', '#000000') - 21) < 0.01);
  assert.equal(contrastRatio('#4A90C4', '#4A90C4'), 1);
  assert.equal(relativeLuminance('#FFFFFF'), 1);
  assert.equal(relativeLuminance('#000000'), 0);
});

check('bestTextOn picks the readable label color', () => {
  assert.equal(bestTextOn('#101A2C'), '#FFFFFF');
  assert.equal(bestTextOn('#F2F6FA'), '#111111');
  assert.equal(bestTextOn('#63D2B0'), '#111111');
});

check('curated palettes keep ink readable on paper', () => {
  for (const palette of PALETTES) {
    const report = contrastReport(palette);
    assert.ok(report.inkOnPaper >= 4.5, `${palette.id} ink/paper ${report.inkOnPaper.toFixed(2)}`);
    assert.equal(passesAA(report.inkOnPaper), true);
  }
  assert.equal(passesAA(4.5), true);
  assert.equal(passesAA(4.49), false);
});

check('cssVariables emits the four roles under one prefix', () => {
  const css = cssVariables(paletteById('first-snow'));
  assert.match(css, /^:root \{/);
  assert.match(css, /--winter-paper: #F2F6FA;/);
  assert.match(css, /--winter-accent: #4A90C4;/);
  assert.match(css, /\}\n$/);
  assert.match(cssVariables(paletteById('evergreen'), 'post'), /--post-ink:/);
});

check('paletteListText is paste-ready for show notes', () => {
  const text = paletteListText(paletteById('fireside'));
  const lines = text.split('\n');
  assert.equal(lines[0], 'Fireside (Warm cabin light)');
  assert.equal(lines[1], 'Paper: #FAF3E7');
  assert.equal(lines[4], 'Mist: #F0DEC8');
});

check('paletteById falls back to the first preset', () => {
  assert.equal(paletteById('nope'), PALETTES[0]);
  assert.equal(paletteById('midnight-aurora').colors.paper, '#101A2C');
});

console.log(`\nAll ${passed} checks passed.`);
