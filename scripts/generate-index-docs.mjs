#!/usr/bin/env node
/**
 * ============================================================================
 *  generate-index-docs.mjs — route, screenshot and component indexes
 *  (npm run docs:index)
 * ============================================================================
 *  Reads the code itself, so the indexes can never drift from it:
 *
 *    docs/ROUTES.md            every URL: title, layout, module, page file,
 *                              sidebar path, reference screenshots
 *    docs/SCREENSHOT_INDEX.md  every reference screenshot (001–158): what it
 *                              shows, which route / shell part rebuilds it,
 *                              coverage notes, link to the image
 *    docs/COMPONENT_INDEX.md   every component file in src/ with its one-line
 *                              purpose (first line of its header comment)
 *    docs/routes.json          machine-readable route list (for agents)
 *
 *  Inputs: src/routes/moduleRoutes.ts and sidebar/MenuItems.ts (loaded with
 *  Vite SSR so TypeScript + `@/` work), reference/modules.json (module plan),
 *  reference/coverage.json (optional per-screenshot notes), src/ file headers.
 * ----------------------------------------------------------------------------
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname, relative, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(ROOT, 'docs');
const SHOTS_DIR = join(ROOT, 'reference', 'screenshots');
const plan = JSON.parse(readFileSync(join(ROOT, 'reference', 'modules.json'), 'utf8'));
const coverage = existsSync(join(ROOT, 'reference', 'coverage.json'))
  ? JSON.parse(readFileSync(join(ROOT, 'reference', 'coverage.json'), 'utf8'))
  : {};

/* ── load routes + menu through Vite SSR (no project plugins) ─────────────── */
const server = await createServer({
  root: ROOT,
  configFile: false,
  resolve: { alias: { '@': join(ROOT, 'src') } },
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
});
let menu = [];
/** module id → its AppRoute[] (each routes.tsx is loaded on its own, so attribution is exact). */
const routesByModule = new Map();
try {
  menu = (await server.ssrLoadModule('/src/layouts/full/vertical/sidebar/MenuItems.ts')).default;
  for (const m of plan.modules) {
    if (!existsSync(join(ROOT, 'src', 'modules', m.id, 'routes.tsx'))) continue;
    try {
      routesByModule.set(m.id, (await server.ssrLoadModule(`/src/modules/${m.id}/routes.tsx`)).default ?? []);
    } catch (err) {
      console.warn(`[index] could not load ${m.id}/routes.tsx: ${err.message.split('\n')[0]}`);
    }
  }
} finally {
  await server.close();
}

/**
 * Page file of a route, read from the module's routes.tsx source: the text
 * after the route's path literal up to the next `path:` holds either
 * `import('./pages/X')` (lazy) or `<X />` where X is imported from './pages/…'.
 */
const pageFileFor = (moduleId, path) => {
  const file = join(ROOT, 'src', 'modules', moduleId, 'routes.tsx');
  const text = readFileSync(file, 'utf8');
  const at = text.search(new RegExp(`path:\\s*['"\`]${path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"\`]`));
  if (at < 0) return '';
  const rest = text.slice(at + 5);
  const chunk = rest.slice(0, rest.search(/\bpath:/) >= 0 ? rest.search(/\bpath:/) : undefined);
  const resolve = (spec) => {
    const rel = spec.replace(/^\.\//, '');
    for (const ext of ['.tsx', '/index.tsx', '.ts']) if (existsSync(join(ROOT, 'src', 'modules', moduleId, rel + ext))) return `src/modules/${moduleId}/${rel}${ext}`;
    return `src/modules/${moduleId}/${rel}`;
  };
  const lazy = chunk.match(/import\(\s*['"](\.\/[^'"]+)['"]\s*\)/);
  if (lazy) return resolve(lazy[1]);
  const el = chunk.match(/<([A-Z]\w*)/);
  if (el) {
    const imp = text.match(new RegExp(`import\\s+${el[1]}\\s+from\\s+['"](\\./[^'"]+)['"]`)) ?? text.match(new RegExp(`import\\s*\\{[^}]*\\b${el[1]}\\b[^}]*\\}\\s*from\\s*['"](\\./[^'"]+)['"]`));
    if (imp) return resolve(imp[1]);
  }
  return '';
};

/* Sidebar breadcrumb of every href: "Apps › Invoice › List". */
const menuPath = new Map();
let caption = '';
const visit = (entries, trail) => {
  for (const e of entries) {
    if (e.navlabel) {
      caption = e.subheader;
      continue;
    }
    const t = trail.length ? [...trail, e.title] : [caption, e.title];
    if (e.href && !menuPath.has(e.href)) menuPath.set(e.href, t.filter(Boolean).join(' › '));
    if (e.children) visit(e.children, t);
  }
};
visit(menu, []);
const hrefs = [...menuPath.keys()];
const matches = (pattern, href) => {
  const re = new RegExp('^' + pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\:\w+|:\w+/g, '[^/]+').replace(/\\\*/g, '.*') + '/?$');
  return re.test(href);
};
const sidebarFor = (path) => menuPath.get(path) ?? menuPath.get(hrefs.find((h) => matches(path, h))) ?? '';

const rows = [...routesByModule].flatMap(([moduleId, list]) =>
  list.map((r) => ({
    path: r.path,
    title: r.title,
    layout: r.layout,
    module: moduleId,
    page: pageFileFor(moduleId, r.path),
    sidebar: sidebarFor(r.path),
    screenshots: r.screenshots ?? [],
  })),
);

/* ── helpers ─────────────────────────────────────────────────────────────── */
const shotFiles = existsSync(SHOTS_DIR) ? readdirSync(SHOTS_DIR).sort() : [];
const shotFile = (n) => shotFiles.find((f) => f.startsWith(n));
const shotLink = (n, prefix = '../reference/screenshots/') => (shotFile(n) ? `[${n}](${prefix}${shotFile(n)})` : n);
const esc = (t = '') => String(t).replaceAll('|', '\\|').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('\n', ' ');
const LAYOUT_LABEL = { full: 'Full (sidebar + header)', blank: 'Blank', none: 'Own chrome' };

/* ── ROUTES.md ───────────────────────────────────────────────────────────── */
const md = [];
md.push('# Routes');
md.push('');
md.push('> Generated by `npm run docs:index` (scripts/generate-index-docs.mjs) from `src/modules/*/routes.tsx`. Do not edit by hand.');
md.push('');
md.push(`**${rows.length} routes** in **${new Set(rows.map((r) => r.module)).size} modules**. Paths match the reference app's address bar.`);
md.push('Layouts: **Full** = sidebar, header and Settings gear; **Blank** = no chrome (auth, error, maintenance);');
md.push('**Own chrome** = front-end pages with their own header and footer. Sidebar links without a captured page open the');
md.push('`NotCaptured` placeholder.');
md.push('');
for (const m of plan.modules) {
  const list = rows.filter((r) => r.module === m.id);
  if (!list.length) continue;
  md.push(`## ${m.title}`);
  md.push('');
  md.push(`Module folder: \`src/modules/${m.id}/\``);
  md.push('');
  md.push('| Path | Title | Layout | Sidebar | Page file | Screenshots |');
  md.push('|---|---|---|---|---|---|');
  for (const r of list) {
    md.push(`| \`${r.path}\` | ${esc(r.title)} | ${LAYOUT_LABEL[r.layout] ?? r.layout} | ${esc(r.sidebar) || '—'} | ${r.page ? `\`${r.page.replace(`src/modules/${m.id}/`, '')}\`` : '—'} | ${r.screenshots.map((s) => shotLink(s)).join(' ')} |`);
  }
  md.push('');
}
const uncaptured = hrefs.filter((h) => !/^https?:/.test(h) && !rows.some((r) => matches(r.path, h)));
if (uncaptured.length) {
  md.push('## Sidebar links without a captured page');
  md.push('');
  md.push('These menu entries exist in the reference sidebar, but their pages were not in the screenshots. They open the');
  md.push('`NotCaptured` placeholder (`src/pages/NotCaptured.tsx`). Build them by adding a route to the matching module.');
  md.push('');
  md.push('| Sidebar | Path |');
  md.push('|---|---|');
  for (const h of uncaptured) md.push(`| ${esc(menuPath.get(h))} | \`${h}\` |`);
  md.push('');
}
writeFileSync(join(DOCS, 'ROUTES.md'), md.join('\n'));
writeFileSync(join(DOCS, 'routes.json'), JSON.stringify({ generatedBy: 'scripts/generate-index-docs.mjs', routes: rows, uncaptured }, null, 2) + '\n');

/* ── SCREENSHOT_INDEX.md ─────────────────────────────────────────────────── */
const SHELL_PARTS = {
  '144': ['Settings gear button and tooltip', 'src/layouts/full/shared/customizer/Customizer.tsx'],
  '145': ['Settings drawer (top)', 'src/layouts/full/shared/customizer/Customizer.tsx'],
  '146': ['Settings drawer (scrolled)', 'src/layouts/full/shared/customizer/Customizer.tsx'],
  '147': ['Header: User Profile dropdown', 'src/layouts/full/vertical/header/Profile.tsx'],
  '148': ['Header: Notifications dropdown', 'src/layouts/full/vertical/header/Notifications.tsx'],
  '149': ['Header: Shopping Cart drawer', 'src/layouts/full/vertical/header/Cart.tsx'],
  '150': ['Header: Language menu', 'src/layouts/full/vertical/header/Language.tsx'],
  '151': ['Header: Search / Quick Page Links', 'src/layouts/full/vertical/header/Search.tsx'],
};
const moduleOfShot = new Map();
for (const m of [...plan.modules, plan.shell]) for (const s of m.shots) moduleOfShot.set(s, m);
const allShots = [...new Set([...moduleOfShot.keys(), ...shotFiles.map((f) => f.slice(0, 3))])].sort();
const si = [];
si.push('# Screenshot Index');
si.push('');
si.push('> Generated by `npm run docs:index`. Reference images live in `reference/screenshots/` (lossless WebP, sRGB).');
si.push('');
si.push(`All **${allShots.length} reference screenshots** of the Spike Admin template, and where each one is rebuilt. Open a`);
si.push('route with `npm run dev`, or compare automatically with `python3 scripts/dev/snap.py <path> --compare <NNN>`.');
si.push('');
si.push('| # | Module | Rebuilt by | Notes |');
si.push('|---|---|---|---|');
for (const s of allShots) {
  const m = moduleOfShot.get(s);
  const byRoute = rows.filter((r) => r.screenshots.includes(s));
  let target = byRoute.map((r) => `\`${r.path}\``).join('<br>');
  if (!target && SHELL_PARTS[s]) target = `${SHELL_PARTS[s][0]}<br>\`${SHELL_PARTS[s][1]}\``;
  const note = coverage[s]?.note ?? coverage[s] ?? '';
  si.push(`| ${shotLink(s)} | ${m ? m.id : '—'} | ${target || '—'} | ${esc(typeof note === 'string' ? note : JSON.stringify(note))} |`);
}
si.push('');
writeFileSync(join(DOCS, 'SCREENSHOT_INDEX.md'), si.join('\n'));

/* ── COMPONENT_INDEX.md ──────────────────────────────────────────────────── */
const walk = (dir) =>
  existsSync(dir)
    ? readdirSync(dir).flatMap((name) => {
        const p = join(dir, name);
        return statSync(p).isDirectory() ? walk(p) : /\.tsx$/.test(name) ? [p] : [];
      })
    : [];
const summary = (text) => {
  const m = text.match(/^\s*\/\*\*([\s\S]*?)\*\//);
  if (!m) return '';
  // Header comment lines without the leading "*" and without ===/--- rule lines.
  const lines = m[1]
    .split('\n')
    .map((l) => l.replace(/^\s*\*\s?/, '').trim())
    .filter((l) => !/^[=\-─]{4,}$/.test(l));
  while (lines.length && !lines[0]) lines.shift();
  if (!lines.length) return '';
  const firstParagraph = (from) => {
    const out = [];
    for (const l of lines.slice(from)) {
      if (!l) {
        if (out.length) break;
        continue;
      }
      out.push(l);
    }
    return out.join(' ').replace(/\s+/g, ' ');
  };
  let out;
  const head = lines[0].split(/ [—–-] /)[0];
  if (!/[a-z]/.test(head) && lines[0].length < 80) {
    // ALL-CAPS banner ("SIDEBAR — ...") → banner + first sentence of what follows.
    const next = firstParagraph(1).split(/(?<=[.!?])\s/)[0];
    out = next ? `${lines[0]}: ${next}` : lines[0];
  } else {
    out = firstParagraph(0);
  }
  return out.length > 220 ? `${out.slice(0, 217).replace(/\s+\S*$/, '')}…` : out;
};
const groups = [
  ['Shared building blocks', join(ROOT, 'src', 'components')],
  ['Layouts and shell', join(ROOT, 'src', 'layouts')],
  ['Fallback pages', join(ROOT, 'src', 'pages')],
  ...plan.modules.map((m) => [`Module: ${m.id}`, join(ROOT, 'src', 'modules', m.id)]),
];
const ci = [];
ci.push('# Component Index');
ci.push('');
ci.push('> Generated by `npm run docs:index` from the header comment of every `.tsx` file. Do not edit by hand.');
ci.push('');
ci.push('Every React file in `src/`, grouped by area. The purpose column is the first line of the file\'s header');
ci.push('comment; open the file for its full documentation (props, measurements, customisation notes).');
ci.push('');
let total = 0;
for (const [title, dir] of groups) {
  const files = walk(dir).sort();
  if (!files.length) continue;
  total += files.length;
  ci.push(`## ${title}`);
  ci.push('');
  ci.push('| File | Purpose |');
  ci.push('|---|---|');
  for (const f of files) {
    const rel = relative(ROOT, f);
    const name = basename(f, '.tsx');
    ci.push(`| [\`${rel.replace(/^src\//, '')}\`](../${rel}) | ${esc(summary(readFileSync(f, 'utf8'))) || name} |`);
  }
  ci.push('');
}
ci.splice(6, 0, `**${total} component files.**`, '');
writeFileSync(join(DOCS, 'COMPONENT_INDEX.md'), ci.join('\n'));

console.log(`[index] ${rows.length} routes · ${allShots.length} screenshots · ${total} component files · ${uncaptured.length} uncaptured menu links`);
