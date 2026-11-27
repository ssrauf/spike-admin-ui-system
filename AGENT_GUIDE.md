# Agent Guide

Instructions for AI coding agents (and developers) who use this repository as a **UI reference** or **code
base**. Read this file first, then the document for your task in the table below.

## 1. What this repository is

A component-level rebuild of the **Spike Admin** dashboard template (React, TypeScript, MUI v7), made from 158
reference screenshots stored in `reference/screenshots/`. Every page, card, table, chart, form, menu and
dropdown in those screenshots exists here as typed, commented code with the same colours, spacing and text. On
top of the replica there is a full theming system (12 colour presets plus a custom colour, dark mode, RTL,
layouts, radius, fonts) driven by the Settings drawer.

Use it to:

- **look up** how a screen or element is built (which component, which tokens, which icon, which size);
- **copy** components, patterns or whole pages into another project;
- **extend** it with new pages that look native to the system;
- **brief** designers: image specifications and icon names are documented.

## 2. Where to look

| Task | Read |
|---|---|
| Find the code for a screen | [docs/SCREENSHOT_INDEX.md](docs/SCREENSHOT_INDEX.md) (screenshot → route → module), then [docs/ROUTES.md](docs/ROUTES.md) (route → page file) |
| Find a component | [docs/COMPONENT_INDEX.md](docs/COMPONENT_INDEX.md) (every `.tsx` with its purpose) |
| Colours, type, radius, shadows, spacing | [docs/THEME_TOKENS.md](docs/THEME_TOKENS.md) |
| Settings drawer and theme state | [docs/CUSTOMIZER.md](docs/CUSTOMIZER.md) |
| Sidebar, header, dropdowns, layouts | [docs/LAYOUT_SHELL.md](docs/LAYOUT_SHELL.md) |
| Shared building blocks and recurring patterns | [docs/COMPONENTS.md](docs/COMPONENTS.md) |
| Rules for adding or editing a module | [docs/CONVENTIONS.md](docs/CONVENTIONS.md) |
| Icons | [icons/README.md](icons/README.md), [icons/ICON_CATALOG.md](icons/ICON_CATALOG.md), `icons/icon-names.json` |
| Images | [docs/IMAGE_SPECIFICATIONS.md](docs/IMAGE_SPECIFICATIONS.md), `docs/image-specs.json` |
| Folder map and data flow | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Per-screen analysis | `src/modules/<module>/README.md` |
| Find a source-pulled library | `vendor/<name>/CATALOG.md` and `ATTRIBUTION.md`; review `DEPENDENCIES.md` and `USE_CASES.md` when present |
| Find a source-pulled full project | `vendor/<name>/CATALOG.md`, `ATTRIBUTION.md`, and `DEPENDENCIES.md`; see [`vendor/cooked-folio/`](vendor/cooked-folio/README.md) for a standalone Next.js example |

Machine-readable indexes for tools: `docs/routes.json`, `docs/image-specs.json`, `icons/icon-names.json`,
`reference/modules.json`.

## 3. Rules

1. **Colours come from the theme.** Use palette keys in `sx` (`'primary.main'`, `'success.light'`,
   `'text.secondary'`, `'background.paper'`, `'divider'`). Never hard-code hex values in components; if a value
   is missing, add a token in `src/theme/tokens/` instead.
2. **Icons come from `@/icons`.** Solar: `<SolarIcon icon="solar:name" />` with a string literal name. Tabler:
   `import { IconName } from '@/icons'`. Never import icon libraries directly.
3. **Images go through `<ImageSlot id>`.** Declare an `ImageSpec` in the module's `images.ts` first. Never use
   a raw `<img>` for content images.
4. **Reuse shared blocks.** `PageContainer`, `Breadcrumb`, `DashboardCard`, `ParentCard`, `ChildCard`,
   `BlankCard` and the form theme elements cover almost every screen.
5. **Modules are self-contained.** A module edits only `src/modules/<id>/`. Shared changes go in
   `src/components/shared`, `src/theme` or `src/layouts`, and must keep all existing screens unchanged.
6. **Comment what to change and where.** Every file starts with a header comment: what it is, its reference
   screenshots, measurements tagged `[measured] NNN`, and a "Customise:" line.
7. **Do not edit generated files** (`icons/*` except `README.md`, `docs/IMAGE_SPECIFICATIONS.md`,
   `docs/image-specs.*`, `docs/ROUTES.md`, `docs/routes.json`, `docs/SCREENSHOT_INDEX.md`,
   `docs/COMPONENT_INDEX.md`, `src/icons/solar/solar-subset.json`). Run `npm run docs` instead.
8. **Keep it light, dark and RTL safe.** Use theme keys and logical spacing (`ms`, `me`, `ps`, `pe`) where
   direction matters.

## 4. Recipes

### Add a page

1. Pick the module (or create `src/modules/<new-id>/` following [CONVENTIONS.md](docs/CONVENTIONS.md) and add
   its routes and images to `src/routes/moduleRoutes.ts` and `src/assets/imageRegistry.ts`).
2. Create `pages/<Name>Page.tsx` (default export) using `PageContainer`, `Breadcrumb` and a `Grid` of cards.
3. Register it in the module's `routes.tsx`:
   `{ path: '/apps/thing', title: 'Thing', layout: 'full', screenshots: [], element: lazyPage(() => import('./pages/ThingPage')) }`.
4. Add a sidebar entry in `src/layouts/full/vertical/sidebar/MenuItems.ts` (the horizontal nav uses it too).
5. Run `npm run typecheck` and `npm run docs`.

### Change the brand

- Colours: add or edit a preset in `src/theme/tokens/presets.ts`; set `activeTheme` in `DEFAULT_CUSTOMIZER`.
- Name and user: `BRAND` in `src/config/theme.config.ts`.
- Logo: `src/icons/custom/SpikeLogoMark.tsx` and `src/layouts/full/shared/logo/Logo.tsx`.
- Font: `FONT_FAMILIES` in `src/theme/tokens/typography.ts`.
- Images: follow [docs/IMAGE_SPECIFICATIONS.md](docs/IMAGE_SPECIFICATIONS.md).

### Port a component to another project

Copy the component file and anything it imports from its module's `data/` and `components/` folders. In the
target project, provide an MUI theme with the same palette keys (copy `src/theme/`), or replace the theme keys
with your own. Replace `ImageSlot` with `<img>` and `SolarIcon` with `@iconify/react`'s `Icon` if you do not take
the image registry or the icon subset along.

### Add an extra component (not in the screenshots)

Give it a clear name; put it in `src/components/<group>/<kebab-name>/` with a `README.md` (purpose, effect,
customising table); export it from the group's `index.ts`; add a demo page and route in `src/modules/extras/`;
list it in `docs/COMPONENTS.md` ("Extra components"); run `npm run docs`. Example: `ThemeRevealToggle` (animated
light/dark mode switch) in `src/components/animated/theme-reveal-toggle/`.

### Pull supplied components from their source (do not recreate)

When the user provides a component repository or registry, first retrieve the exact source components. Do not recreate them from screenshots, rewrite them, or combine them into a replacement component. Keep every component as a separate file and preserve its original groups/categories. Use the repository's documented installation method (for example, the shadcn CLI); verify resulting source against upstream if the installer transforms it. Add attribution/licence notes and a directory README with component names and import paths. If the repository is private and cannot be accessed, skip it and tell the user rather than approximating it. Example: `src/modules/hugeicons-animated/`.

For preserved third-party libraries and complete projects, use the matching `vendor/<name>/CATALOG.md` to locate exact files and their categories, then check its attribution and dependency notes. Do not assume vendor code is compatible with the host MUI stack; keep framework-specific sources isolated unless the user separately requests integration.

### Verify visually against a reference screenshot

```bash
npm run dev                                   # http://localhost:5173
pip install playwright pillow numpy && python3 -m playwright install chromium
python3 scripts/dev/snap.py /apps/invoice/list --compare 012 --out /tmp/inv.png
# writes /tmp/inv.png, /tmp/inv-ref.png and /tmp/inv-compare.png and prints the mean pixel difference
```

Options: `--mode dark`, `--dir rtl`, `--sidebar mini`, `--layout horizontal`, `--theme PURPLE_THEME`,
`--click "<selector>"`, `--scroll 600`. `scripts/dev/shot-geometry.json` knows the browser viewport inside every
reference capture, so the comparison is 1:1.

### Audit many screenshots at once

```bash
python3 scripts/dev/audit.py                    # every shot listed in docs/routes.json
python3 scripts/dev/audit.py --module auth      # one module (ids from reference/modules.json)
python3 scripts/dev/audit.py 018 019 063        # selected shots
python3 scripts/dev/audit.py --out .cache/audit-mine --base http://localhost:5174
```

Each shot produces `<out>/NNN.png` (reference on the left, ours on the right, 50 % scale), `<out>/NNN-ours.png` and
a row in `<out>/report.csv` (shot, route, size, mean difference). The UI state each screenshot was taken in (dark
mode, mini sidebar, an open tab or dialog, a scroll offset) lives in `reference/shot-states.json`, with per-module
overrides in `reference/shot-states/<module>.json`; `"scroll": "auto"` finds the best-matching scroll offset by
itself. The difference value only ranks shots, because fonts anti-alias differently and the references contain live
data. Always look at the sheets.

Two more helpers support fine measurement: `scripts/dev/rows.py` prints the vertical profile of text rows and lines
in an image (for measuring spacing), and `scripts/dev/fontsolve.py ITEMS.json [BASE]` estimates a font size from the
ink width of a known string.

`reference/coverage.json` records the replication status of every screenshot (`match`, `close` or `partial`, plus a
note on what remains different).


## Materialm module (second design system)

`src/modules/materialm/` is a separate, self-contained React + MUI port of the open-source Materialm template. Use it when the target
app should look like Materialm (Inter font, 24px cards, pill buttons, light-blue active menu) rather than Spike. Rules:

* Every route lives under `/materialm/*` with layout `none`; pages are wrapped in `MaterialmLayout` or `AuthLayout` in `routes.tsx`.
* Style tokens: `theme/tokens.ts` only (do not hard-code colours). Primitives: `components/shared/` (`MButton`, `MChip`, `MAlert`, `VTable`, `UiCards`).
* Original Vue source is read-only in `vendor/materialm-nuxtjs-free/`; never import it. Licence/attribution: its `ATTRIBUTION.md`.
* The original's dev build ignores some utility classes (`font-weight-semibold`, `textSecondary`, `text-12`, `text-muted`), so its Dashboard/Cards screenshots look plainer than the markup intends; the port applies the intended styles (documented in the module README).
