// Pure palette model: curated winter sets, WCAG contrast, and the text
// exports (CSS variables, plain list) that creators paste into posts.

export const ROLES = [
  { id: 'paper', label: 'Paper' },
  { id: 'ink', label: 'Ink' },
  { id: 'accent', label: 'Accent' },
  { id: 'mist', label: 'Mist' },
];

export const PALETTES = [
  {
    id: 'first-snow',
    name: 'First Snow',
    mood: 'Quiet blue hour',
    colors: { paper: '#F2F6FA', ink: '#1F2D3D', accent: '#4A90C4', mist: '#DCE9F4' },
  },
  {
    id: 'evergreen',
    name: 'Evergreen',
    mood: 'Pine forest, fresh cut',
    colors: { paper: '#F3F5EE', ink: '#20301F', accent: '#3E7C4F', mist: '#D9E4CF' },
  },
  {
    id: 'fireside',
    name: 'Fireside',
    mood: 'Warm cabin light',
    colors: { paper: '#FAF3E7', ink: '#3B2A20', accent: '#C96F2E', mist: '#F0DEC8' },
  },
  {
    id: 'midnight-aurora',
    name: 'Midnight Aurora',
    mood: 'Night sky, green fire',
    colors: { paper: '#101A2C', ink: '#E8EEF7', accent: '#63D2B0', mist: '#22344F' },
  },
  {
    id: 'cranberry-frost',
    name: 'Cranberry Frost',
    mood: 'Berry bright, cold snap',
    colors: { paper: '#FBF2F2', ink: '#40202A', accent: '#BE3455', mist: '#F3D9DE' },
  },
  {
    id: 'sugarplum',
    name: 'Sugarplum',
    mood: 'Ballet sweets at dusk',
    colors: { paper: '#F7EEF7', ink: '#3A2340', accent: '#9B6BC7', mist: '#E9DBF3' },
  },
];

export function normalizeHex(value) {
  const raw = String(value ?? '').trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return `#${raw.split('').map((c) => c + c).join('').toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) return `#${raw.toUpperCase()}`;
  return null;
}

export function isValidHex(value) {
  return normalizeHex(value) !== null;
}

function channelLuminance(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex) {
  const normalized = normalizeHex(hex);
  if (!normalized) return 0;
  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);
  return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}

export function contrastRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

// Whichever of black or white reads better on this fill (button labels).
export function bestTextOn(hex) {
  return contrastRatio(hex, '#FFFFFF') >= contrastRatio(hex, '#000000') ? '#FFFFFF' : '#111111';
}

export function paletteById(id) {
  return PALETTES.find((p) => p.id === id) ?? PALETTES[0];
}

export function clonePalette(palette) {
  return { ...palette, colors: { ...palette.colors } };
}

export function cssVariables(palette, prefix = 'winter') {
  const lines = ROLES.map(({ id }) => `  --${prefix}-${id}: ${palette.colors[id]};`);
  return `:root {\n${lines.join('\n')}\n}\n`;
}

export function paletteListText(palette) {
  const lines = [`${palette.name} (${palette.mood})`];
  for (const { id, label } of ROLES) lines.push(`${label}: ${palette.colors[id]}`);
  return lines.join('\n');
}

export function contrastReport(palette) {
  const { paper, ink, accent, mist } = palette.colors;
  return {
    inkOnPaper: contrastRatio(ink, paper),
    accentOnPaper: contrastRatio(accent, paper),
    inkOnMist: contrastRatio(ink, mist),
    accentOnInk: contrastRatio(accent, ink),
  };
}

export function passesAA(ratio) {
  return ratio >= 4.5;
}
