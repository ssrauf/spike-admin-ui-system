#!/usr/bin/env node
/**
 * ============================================================================
 *  generate-icon-catalog.mjs — builds the /icons folder (npm run docs:icons)
 * ============================================================================
 *  Scans src/ for every icon the UI uses and writes:
 *
 *    icons/ICON_CATALOG.md          tables of every used icon: preview, name to
 *                                   copy, React usage snippet, files that use it
 *    icons/icon-names.json          { solar: [...], tabler: [...] } used names
 *    icons/icon-names.txt           same, one name per line (easy copy/paste)
 *    icons/svg/solar/<name>.svg     standalone SVG of every used Solar icon
 *    icons/svg/tabler/<name>.svg    standalone SVG of every used Tabler icon
 *    icons/library/solar-all.txt    ALL 9,700+ Solar names (pick new icons here)
 *    icons/library/tabler-all.txt   ALL Tabler React component names + kebab ids
 *
 *  Detection rules (keep code compatible with them):
 *    • Solar  : string literals  "solar:<name>"  anywhere in src/
 *    • Tabler : named imports    import { IconX, IconY } from '@/icons'
 *
 *  Run after adding/removing icons:  npm run docs:icons
 * ----------------------------------------------------------------------------
 */
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { getIconData, iconToSVG, iconToHTML, replaceIDs } from '@iconify/utils';

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'icons');
/** Colour baked into the preview SVG files (readable on light and dark GitHub themes). */
const PREVIEW_COLOR = '#5A6A85';

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return walk(p);
    return /\.(tsx?|jsx?)$/.test(name) ? [p] : [];
  });

/* ── 1. scan sources ─────────────────────────────────────────────────────── */
const SOLAR_RE = /["'`]solar:([a-z0-9]+(?:-[a-z0-9]+)*)["'`]/g;
const IMPORT_RE = /import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*["']@\/icons["']/g;
const solarUse = new Map(); // name -> Set(files)
const tablerUse = new Map(); // ComponentName -> Set(files)
const add = (map, key, file) => {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(relative(ROOT, file));
};
for (const file of walk(SRC)) {
  if (file.includes(`${join('icons', 'solar')}`)) continue; // skip the generated subset
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(SOLAR_RE)) add(solarUse, m[1], file);
  for (const m of text.matchAll(IMPORT_RE)) {
    for (const raw of m[1].split(',')) {
      const name = raw.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim();
      if (/^Icon[A-Z0-9]/.test(name)) add(tablerUse, name, file);
    }
  }
}

/* ── 2. libraries ────────────────────────────────────────────────────────── */
const solarSet = require('@iconify-json/solar/icons.json');
const tablerMeta = require('@tabler/icons/icons.json'); // { name: { category, tags, styles } }
const tablerDir = dirname(require.resolve('@tabler/icons/package.json'));

/** IconChevronDown → { kebab: 'chevron-down', style: 'outline' }; IconStarFilled → star / filled */
const tablerId = (component) => {
  let base = component.replace(/^Icon/, '');
  let style = 'outline';
  if (base.endsWith('Filled')) {
    style = 'filled';
    base = base.slice(0, -'Filled'.length);
  }
  const kebab = base
    .replace(/([a-z])([A-Z0-9])/g, '$1-$2')
    .replace(/([0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
  return { kebab, style };
};

/* ── 3. write SVG previews ───────────────────────────────────────────────── */
for (const sub of ['svg/solar', 'svg/tabler', 'library']) {
  const dir = join(OUT, sub);
  if (sub.startsWith('svg') && existsSync(dir)) rmSync(dir, { recursive: true });
  mkdirSync(dir, { recursive: true });
}
const missingSolar = [];
for (const name of solarUse.keys()) {
  const data = getIconData(solarSet, name);
  if (!data) {
    missingSolar.push(name);
    continue;
  }
  const svg = iconToSVG(data, { height: 24 });
  const html = iconToHTML(replaceIDs(svg.body), svg.attributes).replaceAll('currentColor', PREVIEW_COLOR);
  writeFileSync(join(OUT, 'svg/solar', `${name}.svg`), `${html}\n`);
}
const missingTabler = [];
for (const comp of tablerUse.keys()) {
  const { kebab, style } = tablerId(comp);
  const file = join(tablerDir, 'icons', style, `${kebab}.svg`);
  if (!existsSync(file)) {
    missingTabler.push(comp);
    continue;
  }
  const svg = readFileSync(file, 'utf8').replaceAll('currentColor', PREVIEW_COLOR);
  writeFileSync(join(OUT, 'svg/tabler', `${kebab}${style === 'filled' ? '-filled' : ''}.svg`), svg);
}

/* ── 4. name lists ───────────────────────────────────────────────────────── */
const solarNames = [...solarUse.keys()].sort();
const tablerNames = [...tablerUse.keys()].sort();
writeFileSync(
  join(OUT, 'icon-names.json'),
  JSON.stringify(
    {
      generatedBy: 'scripts/generate-icon-catalog.mjs',
      solar: solarNames.map((n) => ({ name: `solar:${n}`, files: [...solarUse.get(n)].sort() })),
      tabler: tablerNames.map((c) => ({ component: c, id: tablerId(c).kebab, style: tablerId(c).style, files: [...tablerUse.get(c)].sort() })),
    },
    null,
    2,
  ) + '\n',
);
writeFileSync(
  join(OUT, 'icon-names.txt'),
  [
    '# Solar icons used (use with <SolarIcon icon="..." />)',
    ...solarNames.map((n) => `solar:${n}`),
    '',
    '# Tabler icons used (import { Name } from "@/icons")',
    ...tablerNames,
    '',
  ].join('\n'),
);
const allSolar = [...Object.keys(solarSet.icons), ...Object.keys(solarSet.aliases || {})].sort();
writeFileSync(
  join(OUT, 'library', 'solar-all.txt'),
  [
    `# All ${allSolar.length} Solar icon names (@iconify-json/solar). Styles: -line-duotone, -linear, -bold, -bold-duotone, -broken, -outline`,
    '# Use: <SolarIcon icon="solar:NAME" />  — preview any name at https://icon-sets.iconify.design/solar/',
    ...allSolar.map((n) => `solar:${n}`),
    '',
  ].join('\n'),
);
const pascal = (kebab) => kebab.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('');
const tablerAll = Object.entries(tablerMeta)
  .flatMap(([name, meta]) => {
    const styles = Object.keys(meta.styles || { outline: 1 });
    return styles.map((s) => `Icon${pascal(name)}${s === 'filled' ? 'Filled' : ''}\t${name}${s === 'filled' ? ' (filled)' : ''}\t${meta.category || ''}`);
  })
  .sort();
writeFileSync(
  join(OUT, 'library', 'tabler-all.txt'),
  [
    `# All ${tablerAll.length} Tabler icons: ReactComponent<TAB>id<TAB>category`,
    '# Use: import { IconName } from "@/icons";  <IconName size={20} stroke={1.5} />  — browse https://tabler.io/icons',
    ...tablerAll,
    '',
  ].join('\n'),
);

/* ── 5. ICON_CATALOG.md ──────────────────────────────────────────────────── */
const area = (files) => {
  const tags = new Set();
  for (const f of files) {
    const m = f.match(/src\/modules\/([^/]+)/);
    if (m) tags.add(m[1]);
    else if (f.includes('layouts/full/vertical/sidebar')) tags.add('sidebar');
    else if (f.includes('layouts/full/vertical/header')) tags.add('header');
    else if (f.includes('layouts/full/horizontal')) tags.add('horizontal-nav');
    else if (f.includes('customizer')) tags.add('customizer');
    else if (f.includes('layouts')) tags.add('layout');
    else tags.add('shared');
  }
  return [...tags].sort().join(', ');
};
const fileList = (files) => [...files].sort().map((f) => `\`${f.replace(/^src\//, '')}\``).join('<br>');
const lines = [];
lines.push('# Icon Catalog');
lines.push('');
lines.push('> Generated by `npm run docs:icons` (scripts/generate-icon-catalog.mjs). Do not edit by hand.');
lines.push('');
lines.push(`This UI uses **${solarNames.length} Solar icons** and **${tablerNames.length} Tabler icons**. Every icon below is used somewhere in \`src/\`.`);
lines.push('Copy a name from the **Name** column; see [README.md](./README.md) for how to swap in your own icons.');
lines.push('');
lines.push('| Family | How to use | Where to find more |');
lines.push('|---|---|---|');
lines.push('| Solar (Iconify) | `<SolarIcon icon="solar:bell-bing-line-duotone" size={24} />` | [library/solar-all.txt](./library/solar-all.txt) · https://icon-sets.iconify.design/solar/ |');
lines.push('| Tabler | `import { IconChevronDown } from \'@/icons\'` then `<IconChevronDown size={18} />` | [library/tabler-all.txt](./library/tabler-all.txt) · https://tabler.io/icons |');
lines.push('');
lines.push('## Solar icons used');
lines.push('');
lines.push('| Preview | Name (copy) | Area | Files |');
lines.push('|:-:|---|---|---|');
for (const n of solarNames) {
  const files = solarUse.get(n);
  const prev = missingSolar.includes(n) ? '⚠️ missing' : `<img src="./svg/solar/${n}.svg" width="24" height="24" alt="${n}">`;
  lines.push(`| ${prev} | \`solar:${n}\` | ${area(files)} | ${fileList(files)} |`);
}
lines.push('');
lines.push('## Tabler icons used');
lines.push('');
lines.push('| Preview | Component (copy) | Tabler id | Area | Files |');
lines.push('|:-:|---|---|---|---|');
for (const c of tablerNames) {
  const files = tablerUse.get(c);
  const { kebab, style } = tablerId(c);
  const svgName = `${kebab}${style === 'filled' ? '-filled' : ''}`;
  const prev = missingTabler.includes(c) ? '—' : `<img src="./svg/tabler/${svgName}.svg" width="24" height="24" alt="${kebab}">`;
  lines.push(`| ${prev} | \`${c}\` | \`${kebab}\`${style === 'filled' ? ' (filled)' : ''} | ${area(files)} | ${fileList(files)} |`);
}
lines.push('');
if (missingSolar.length || missingTabler.length) {
  lines.push('## Warnings');
  lines.push('');
  if (missingSolar.length) lines.push(`- Solar names not found in the library (render nothing): ${missingSolar.map((n) => `\`${n}\``).join(', ')}`);
  if (missingTabler.length) lines.push(`- Tabler components without a matching SVG (non-icon exports or custom overrides): ${missingTabler.map((n) => `\`${n}\``).join(', ')}`);
  lines.push('');
}
writeFileSync(join(OUT, 'ICON_CATALOG.md'), lines.join('\n'));

console.log(
  `[icons] ${solarNames.length} solar + ${tablerNames.length} tabler used · ${allSolar.length} solar / ${tablerAll.length} tabler in library` +
    (missingSolar.length ? ` · ⚠ missing solar: ${missingSolar.join(', ')}` : '') +
    (missingTabler.length ? ` · ⚠ unmatched tabler: ${missingTabler.join(', ')}` : ''),
);
