# Conventions — how every page and component in this repo is built

This document is the contract for anyone (human or AI agent) who adds or edits a
page module. Following it keeps the 18 modules consistent with each other and
with the reference screenshots.

---

## 1. Fidelity bar

The goal is a **pixel-faithful replica** of the reference screenshots in
`reference/screenshots/NNN-<module>.webp` (lossless, sRGB; the module plan is
`reference/modules.json`). For every screenshot assigned to a module:

1. Every visible element is built: cards, titles, sub-titles, numbers, chips,
   badges, buttons, inputs, tables (all visible rows, with the same text),
   charts (same type, series count, axis labels, colours, legend), avatars,
   icons, dividers, menus, tooltips and popovers that are open in the shot.
2. Text is copied **verbatim** (including odd spellings like "Try to searching").
3. Geometry matches: card widths/heights, grid columns, paddings, gaps, font
   size/weight, border radius. Measure in pixels and tag numbers in comments
   with `[measured] NNN` so they can be traced back.
4. Colours come from the theme palette only (see §5). Never hard-code hex
   values in modules, except chart data literals that the palette has no slot for. If you do, add
   `// [measured] NNN #HEX — reason`.
5. Light **and** dark mode must work without extra code. Use palette tokens
   and they will.
6. RTL must not break. Use logical spacing (`ms`/`me`, `ps`/`pe`) where direction matters.

---

## 2. Module folder layout

```
src/modules/<module-id>/
├── README.md          # per-screenshot analysis + component map (required)
├── routes.tsx         # AppRoute[] for every page of the module (required)
├── images.ts          # ImageSpec[] for every image slot used (required)
├── pages/             # one file per route: <Name>Page.tsx (default export)
├── components/        # module components, grouped by page if many:
│   └── <page>/<Component>.tsx
└── data/              # typed mock data copied from the screenshots
    └── <topic>.ts
```

Rules:

- A module only edits files inside its own folder. Shared code (theme,
  layouts, `src/components/shared`, MenuItems, icons barrel) is owned by the
  core; if you need a change there, report it instead of editing.
- File names use PascalCase for components (`RevenueCard.tsx`) and camelCase
  for data (`invoices.ts`). One component per file unless the components are tiny
  helpers used only in that file.
- Every file starts with a header comment like this:

```tsx
/**
 * RevenueForecast — "Revenue Forecast" card on Dashboard 2.
 * ----------------------------------------------------------------------------
 * Reference: 006, 007 (light), 008 (dark)
 * [measured] card 30px padding, title h5, area chart 300px tall, 2 series
 *            (primary + secondary), legend top-right.
 * Customise: series/colours in data/revenue.ts, height in CHART_HEIGHT.
 */
```

- Comments explain **what to change and where**. Put tunable numbers in named
  constants at the top of the file (`const CHART_HEIGHT = 300; // [measured] 006`).

---

## 3. Routes (`routes.tsx`)

```tsx
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  {
    path: '/apps/invoice/list',          // EXACT path from the screenshot's address bar
    title: 'Invoice List',               // document title + breadcrumb title
    layout: 'full',                      // 'full' admin shell | 'blank' auth/error | 'none' own layout
    screenshots: ['013'],
    element: lazyPage(() => import('./pages/InvoiceListPage')),
  },
];
export default routes;
```

- `routes.tsx` and `images.ts` are imported **eagerly by the whole app**. A
  syntax or type error there breaks every page. Write these two files completely in one edit,
  and type-check right after (see §10).
- Routes with params use react-router syntax (`/apps/invoice/detail/:id`).
- Pages export a default component and wrap their content in
  `<PageContainer title description>`. Admin pages that show the white title
  card use `<Breadcrumb title items={[{ to: '/', title: 'Home' }, { title: 'Invoice List' }]} />`.

---

## 4. Shared building blocks (import, don't re-implement)

| Import | Use it for |
|---|---|
| `PageContainer, Breadcrumb, DashboardCard, ParentCard, ChildCard, BlankCard` from `@/components/shared` | page wrapper, title card, KPI cards (30px padding), demo cards (header + divider + 24px body), bordered inner cards, padding-less cards |
| `Scrollbar` from `@/components/shared/Scrollbar` | SimpleBar scroll areas (chat lists, drawers) |
| `ImageSlot` from `@/components/shared/ImageSlot` | **every** image (see §6) |
| `CustomFormLabel, CustomTextField, CustomSelect, CustomCheckbox, CustomRadio, CustomSwitch` from `@/components/forms/theme-elements` | form controls styled like the reference |
| `SolarIcon` and all Tabler icons from `@/icons` | icons (see §7) |
| `useCustomizer()` from `@/context/CustomizerContext` | read `state.mode`, `state.direction`, etc. |
| `useTheme()` from `@mui/material/styles` | palette values for charts |

Theme defaults you get for free: `Card` (radius from customizer, shadow or
border by "Card With" setting), `CardContent` 30px padding, `Button` no
uppercase and 500 weight, `Chip` 12px/500, `TableCell` 14px with 16px side padding and
head 15px/600, typography h1–h6 (36/30/24/21/18/16px, 600), body1 14px,
body2 12px, font Plus Jakarta Sans.

If a pattern repeats inside your module, make it a component in
`components/`. If it is generic (useful for other modules), still keep it in your
module and list it under `shared_candidates` in your result so it can be
promoted to `src/components/shared` later.

---

## 5. Colours

Use palette keys through `sx` / `color` props, never hex:

| Token | Light | Use |
|---|---|---|
| `primary.main` / `primary.light` / `primary.dark` | #0085DB / #E5F3FB / … (changes with the Theme Colors preset) | brand, active, links, primary buttons |
| `secondary.main` / `.light` | #707A82 / #E7ECF0 (preset-dependent) | neutral accents |
| `success` | #4BD08B / #DFFFF3 | positive, "Paid", up trends |
| `info` | #46CAEB / #E1F5FA | info badges, cyan series |
| `warning` | #F8C076 / #FFF6EA | pending, stars |
| `error` | #FB977D / #FFEDE9 | negative, "Cancelled", down trends |
| `text.primary` / `text.secondary` | #111C2D / #707A82 | headings & body / muted |
| `grey[100…600]` | #F2F6FA … #111C2D | neutral fills |
| `divider` | #E5EAEF | lines |
| `background.default` / `.paper` | #F0F5F9 / #FFFFFF | page / cards |

- Tinted pill or chip = `bgcolor: '<color>.light', color: '<color>.main'`.
- Charts: build series colours from `theme.palette.*.main` so presets and dark
  mode re-tint them.
- If a screenshot shows a colour that has no token, use the closest one and note
  it under `notes` in your result.

---

## 6. Images (`images.ts` + `<ImageSlot>`)

Do **not** download or hot-link images. Declare each slot once:

```ts
import type { ImageSpec } from '@/assets/imageSpec.types';
const images: ImageSpec[] = [
  {
    id: 'invoice.detail.logo',                 // <module>.<page>.<thing>
    kind: 'logo',                              // avatar | banner | illustration | product | thumbnail | logo | flag | icon-image | background
    description: 'Company logo printed at the top-left of the invoice',
    purpose: 'Brands the invoice header; replace with your own logo',
    usedIn: ['modules/invoice/pages/InvoiceDetailPage.tsx'],
    screenshots: ['014'],
    displaySize: { width: 120, height: 40 },   // CSS px as rendered at reference width
    recommendedSize: { width: 240, height: 80 }, // ≥ 2× for retina
    aspectRatio: '3:1',
    formats: ['svg', 'png'],
    transparent: true,
    notes: 'Left aligned, keep 8px safe area',
    suggestedPath: 'public/images/invoice/logo.svg',
    alt: 'Company logo',
  },
];
export default images;
```

Render it with `<ImageSlot id="invoice.detail.logo" width={120} height={40} shape="rounded" />`.
Use `shape="circle"` for avatars. For many similar images (e.g. 8 product
photos, 12 avatars) declare one spec per distinct image. Ids must be unique
across the repo, so always prefix with your module id. Until a file is uploaded,
the slot shows a tinted placeholder with the id and size. Users swap in real images by
setting `src`.

Shell slots already exist and can be reused: `shell.user.avatar` (Mike
Nielsen 3D avatar), `shell.notifications.user1…user5` (Roman, Salma, a person
on blue, Jolly, Roman), `shell.cart.empty`, `shell.flag.en|zh|fr|ar`. See
`src/assets/shellImages.ts`. The shell (sidebar, header and dropdowns,
customizer, welcome snackbar) is already built, so modules only build the page
content area.

---

## 7. Icons

- **Solar** (most icons in cards, menus, buttons):
  `<SolarIcon icon="solar:cart-3-line-duotone" size={24} />`.
  The name must be a **string literal** in the source. A build script scans
  for literals and bundles only those icons offline, and the dev server re-scans
  automatically when files change. Validate names with
  `node scripts/dev/solar.cjs check solar:xxx` and search with
  `node scripts/dev/solar.cjs find cart duotone`.
- **Tabler** (chevrons, dots, close, arrows, checks, generic glyphs):
  `import { IconChevronDown } from '@/icons'`.
- To identify an icon in a screenshot, run
  `python3 scripts/dev/icon_match.py --shot NNN --box X Y W H --sets solar-duotone,tabler`
  (box in full screenshot pixel coordinates). It ranks the libraries by similarity.
- Reference style: line-duotone Solar icons for most UI, filled Tabler icons
  for small action glyphs. Match what you see.

---

## 8. Data

- Mock data lives in `data/*.ts` as typed, exported constants. Copy names,
  numbers, dates, prices and statuses exactly from the screenshot.
- Interactive behaviour should work like a real UI where cheap: tabs switch,
  dialogs open and close, sorting and pagination work, forms validate, checkboxes
  toggle. Use React state; no backend.

---

## 9. Charts, tables, editors, calendars

| Need | Library (already installed) |
|---|---|
| Apex-style charts (dashboards, widgets, `/charts/*`) | `react-apexcharts` (`import Chart from 'react-apexcharts'`), options typed `ApexOptions` from `apexcharts` |
| MUI X charts (`/muicharts/*`) | `@mui/x-charts` |
| Tree views | `@mui/x-tree-view` |
| Date/time pickers | `@mui/x-date-pickers` + `AdapterDayjs` + `dayjs` |
| React Table pages | `@tanstack/react-table` |
| Calendar app | `react-big-calendar` (+ its CSS) |
| Rich text | `@tiptap/react` + `@tiptap/starter-kit` |
| Drag & drop | `@dnd-kit/*` |
| Forms/validation | `formik` + `yup` |
| Vector map | `jsvectormap` (world maps only) |
| MUI Lab (Timeline, LoadingButton, Masonry) | `@mui/lab` |

Do not install packages. If something is truly missing, implement it with MUI
and list the package under `deps_needed` in your result.

---

## 10. Verify before you finish

1. **Type-check your folder** (whole project, filtered to yours; ~10 s):

   ```bash
   cd /home/ubuntu/spike-admin-ui-system
   npx tsc -p tsconfig.app.json --noEmit --incremental false --tsBuildInfoFile null 2>&1 | grep "src/modules/<module-id>/"
   ```

   No output means no errors. Strict mode is on: no unused vars/params and no implicit any.

2. **Visual compare** against each screenshot (dev server already running on
   :5173; do not start or restart it):

   ```bash
   python3 scripts/dev/snap.py /apps/invoice/list --compare 013 --out /tmp/<module-id>/013.png
   # optional: --mode dark  --scroll 600  --click "text=Add Invoice"  --full-page
   ```

   It writes `013-ref.png` (reference viewport crop), `013.png` (ours) and
   `013-compare.png` (side by side), and prints a mean pixel difference. Look at the
   images, fix the differences, then repeat. Scrolled references need `--scroll Y`.
   Reference geometry per shot is in `scripts/dev/shot-geometry.json`.

3. Check the browser console output printed by snap.py: no errors.

4. **Batch audit** of a whole module once the single pages look right:

   ```bash
   python3 scripts/dev/audit.py --module <module-id> --out .cache/audit-<module-id>
   ```

   This writes one side-by-side sheet per screenshot (`NNN.png`, reference left) and
   `report.csv`. If a screenshot shows a state other than the page's default (a
   selected tab, an open dialog, dark mode, a scroll offset), record it in
   `reference/shot-states/<module-id>.json` so that everyone reproduces the same view:

   ```json
   { "019": { "click": ["role=tab[name='Notifications']"], "scroll": "auto" } }
   ```

   Keys: `click`, `hover`, `scroll` (number or `"auto"`), `scrollEl`, `mode`, `dir`,
   `sidebar`, `layout`, `boxed`, `theme`, `wait`. Finally, update the shot's entry in
   `reference/coverage.json` (`match` / `close` / `partial` and a short note).

---

## 11. Module README (`README.md`)

Required sections:

```md
# Module: <id> — <title>

## Pages
| Route | Page file | Screenshots | Layout |

## Screenshot analysis
### NNN — <what it shows>
- Layout: grid columns / card sizes
- Elements: bullet list of every card/control with key measurements & colours
- Interactions: what is clickable / open in the shot
- Images: slot ids used

## Components
| Component | File | Used on | Customise |

## Customisation notes
Where to change data, colours, sizes.
```

---

## 12. Don'ts

- Don't edit outside `src/modules/<your-id>/` (no MenuItems, theme, shared, package.json).
- Don't run `npm install`, start or restart the dev server, or commit to git.
- Don't use hex colours, `!important`, inline `<style>`, or external image URLs.
- Don't compute Solar icon names dynamically, e.g. `icon={'solar:' + name}`.
- Don't leave `console.log`, TODO placeholders, or lorem ipsum that the screenshot doesn't show.
