#!/usr/bin/env node
/**
 * ============================================================================
 *  generate-palette.mjs — colour swatch sheet  (npm run docs:palette)
 * ============================================================================
 *  Loads the real tokens (src/theme/tokens/presets.ts + palette.ts) and draws
 *  docs/assets/palette.svg: every preset (main + light tints, light & dark
 *  mode), the status colours and the neutrals. Used by README.md and
 *  docs/THEME_TOKENS.md, so the picture always matches the code.
 * ----------------------------------------------------------------------------
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const server = await createServer({
  root: ROOT,
  configFile: false,
  resolve: { alias: { '@': join(ROOT, 'src') } },
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
});
let presets, light, dark;
try {
  presets = (await server.ssrLoadModule('/src/theme/tokens/presets.ts')).THEME_PRESETS;
  ({ lightPalette: light, darkPalette: dark } = await server.ssrLoadModule('/src/theme/tokens/palette.ts'));
} finally {
  await server.close();
}

const W = 1200;
const FONT = "'Plus Jakarta Sans', 'Segoe UI', Roboto, Arial, sans-serif";
const parts = [];
let y = 0;
const text = (x, ty, s, { size = 13, weight = 400, fill = '#111C2D', anchor = 'start' } = {}) =>
  parts.push(`<text x="${x}" y="${ty}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`);
const rect = (x, ry, w, h, fill, r = 10, stroke) =>
  parts.push(`<rect x="${x}" y="${ry}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}"` : ''}/>`);

/* Title */
y += 44;
text(32, y, 'Spike Admin UI System — colour tokens', { size: 22, weight: 600 });
y += 24;
text(32, y, 'Generated from src/theme/tokens by scripts/generate-palette.mjs', { size: 13, fill: '#707A82' });

/* Presets: 6 per row */
const section = (title) => {
  y += 40;
  text(32, y, title, { size: 15, weight: 600 });
  y += 16;
};
const presetCard = (p, x, cy) => {
  const cw = 176;
  rect(x, cy, cw, 128, '#FFFFFF', 14, '#E5EAEF');
  rect(x + 12, cy + 12, cw - 24, 46, p.light.primary.main, 10);
  text(x + 22, cy + 41, p.light.primary.main, { size: 12, weight: 600, fill: '#FFFFFF' });
  // light-mode tint + dark-mode tint
  rect(x + 12, cy + 64, (cw - 30) / 2, 26, p.light.primary.light, 8);
  rect(x + 18 + (cw - 30) / 2, cy + 64, (cw - 30) / 2, 26, p.dark.primary.light, 8);
  text(x + 12 + (cw - 30) / 4, cy + 81, p.light.primary.light, { size: 10, fill: '#111C2D', anchor: 'middle' });
  text(x + 18 + (cw - 30) * 0.75, cy + 81, p.dark.primary.light, { size: 10, fill: '#EAEFF4', anchor: 'middle' });
  text(x + 12, cy + 112, p.label, { size: 13, weight: 600 });
  text(x + cw - 12, cy + 112, p.id.replace('_THEME', ''), { size: 10, fill: '#707A82', anchor: 'end' });
};
const grid = (list) => {
  list.forEach((p, i) => {
    const col = i % 6;
    if (col === 0 && i > 0) y += 140;
    presetCard(p, 32 + col * 192, y);
  });
  y += 128;
};
section('Theme Colors — original six (measured from the reference customizer)   ·   tint: light mode | dark mode');
grid(presets.filter((p) => p.original));
section('More Colors — additional presets');
grid(presets.filter((p) => !p.original));

/* Status + neutrals */
const chipRow = (title, entries) => {
  section(title);
  entries.forEach(([label, main, tint], i) => {
    const x = 32 + i * 192;
    rect(x, y, 176, 76, '#FFFFFF', 14, '#E5EAEF');
    rect(x + 12, y + 12, 52, 52, main, 10, main.toUpperCase() === '#FFFFFF' ? '#E5EAEF' : undefined);
    if (tint) rect(x + 70, y + 12, 26, 52, tint, 8);
    text(x + (tint ? 106 : 76), y + 34, label, { size: 13, weight: 600 });
    text(x + (tint ? 106 : 76), y + 52, main, { size: 11, fill: '#707A82' });
  });
  y += 76;
};
chipRow('Status colours (main + light-mode tint), shared by every preset', [
  ['success', light.success.main, light.success.light],
  ['info', light.info.main, light.info.light],
  ['warning', light.warning.main, light.warning.light],
  ['error', light.error.main, light.error.light],
  ['secondary', presets[0].light.secondary.main, presets[0].light.secondary.light],
]);
chipRow('Light mode neutrals', [
  ['text', light.text.primary],
  ['muted text', light.text.secondary],
  ['page bg', light.background.default],
  ['paper', light.background.paper],
  ['divider', light.divider],
  ['nav caption', light.navCaption],
]);
chipRow('Dark mode neutrals', [
  ['text', dark.text.primary],
  ['muted text', dark.text.secondary],
  ['page bg', dark.background.default],
  ['paper', dark.background.paper],
  ['divider', dark.divider],
  ['nav caption', dark.navCaption],
]);
y += 32;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y}" viewBox="0 0 ${W} ${y}">
<rect width="${W}" height="${y}" rx="18" fill="#F0F5F9"/>
${parts.join('\n')}
</svg>
`;
mkdirSync(join(ROOT, 'docs', 'assets'), { recursive: true });
writeFileSync(join(ROOT, 'docs', 'assets', 'palette.svg'), svg);
console.log(`[palette] ${presets.length} presets → docs/assets/palette.svg (${W}×${y})`);
