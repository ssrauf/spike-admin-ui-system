# Architecture

This repository is a **UI design system and reference codebase**. It rebuilds every screen of the Spike Admin
dashboard template from 158 screenshots, as working, themeable React components. It is meant to be read, copied
from and extended (by people and AI agents), not deployed as a product.

## 1. Stack

| Layer | Choice | Why |
|---|---|---|
| Language | **TypeScript 5** (strict, `noUnusedLocals`, `noUnusedParameters`) | Typed props and tokens make the system self-documenting and safe to refactor |
| UI runtime | **React 19** | Industry-standard component model |
| Component library | **MUI v7** (Material UI) with Emotion | The reference template is built on MUI; every control, menu and table is themeable from one place |
| Routing | **React Router v7** (`react-router`) | URL paths match the reference address bar |
| Build | **Vite 8** | Instant dev server and hot reload |
| Icons | **Solar** (Iconify, bundled offline) and **Tabler** (`@tabler/icons-react`) | The same two families as the reference |
| Font | **Plus Jakarta Sans** (`@fontsource`, offline) | Measured from the reference |
| i18n | `i18next` and `react-i18next` (en, zh, fr, ar) | Header language menu |
| RTL | `stylis-plugin-rtl` and Emotion cache | Settings → Theme Direction |
| Charts | ApexCharts (`react-apexcharts`) and MUI X Charts | Same libraries as the reference pages |
| Data and editors | TanStack Table, dnd-kit, MUI X Tree View and Date Pickers, react-big-calendar, Tiptap, Formik and Yup, jsvectormap | Same features as the reference pages |

## 2. Folder map

```
spike-admin-ui-system/
├── README.md                     start here
├── AGENT_GUIDE.md                instructions for AI agents using this repo as a reference
├── docs/                         design-system documentation (see the docs index in README)
├── icons/                        icon catalog, name lists, SVG previews (generated)
├── reference/
│   ├── screenshots/NNN-<module>.webp   the 158 reference screenshots (lossless WebP, sRGB)
│   └── modules.json              which screenshots each module replicates
├── public/
│   ├── favicon.svg
│   └── images/                   put your brand images here (see docs/IMAGE_SPECIFICATIONS.md)
├── scripts/
│   ├── build-solar-subset.mjs    bundles the Solar icons used in src/ (also a Vite plugin)
│   ├── generate-icon-catalog.mjs → icons/
│   ├── generate-image-specs.mjs  → docs/IMAGE_SPECIFICATIONS.md, image-specs.json/.csv
│   ├── generate-index-docs.mjs → docs/ROUTES.md, SCREENSHOT_INDEX.md, COMPONENT_INDEX.md
│   └── dev/                      verification tools (snap.py, icon_match.py, solar.cjs, shot-geometry.json)
├── vendor/                       pinned third-party source/registry snapshots, catalogs and attribution, including the isolated Cooked-folio app
└── src/
    ├── main.tsx                  entry: providers (Customizer → Theme → i18n → Router)
    ├── App.tsx
    ├── config/theme.config.ts    ★ defaults of every setting, layout constants, brand
    ├── theme/                    ★ design tokens and the MUI theme factory
    │   ├── tokens/palette.ts     colours (light and dark), shadows
    │   ├── tokens/presets.ts     12 colour presets plus the custom colour builder
    │   ├── tokens/typography.ts  fonts and type scale
    │   ├── createAppTheme.ts     state → MUI theme and global component overrides
    │   ├── ThemeRoot.tsx         ThemeProvider, CssBaseline, RTL cache
    │   └── mui-augment.d.ts      types for theme.tokens
    ├── context/CustomizerContext.tsx   live settings state, persistence, <html dir/lang>
    ├── layouts/                  the shell (see docs/LAYOUT_SHELL.md)
    │   ├── full/                 sidebar, header, dropdowns, horizontal nav, customizer, welcome toast
    │   └── blank/                no-chrome layout (auth, error, maintenance)
    ├── routes/                   Router.tsx, moduleRoutes.ts (one import per module), lazyPage, types
    ├── components/
    │   ├── shared/               PageContainer, Breadcrumb, DashboardCard, ParentCard, ChildCard, BlankCard,
    │   │                         ImageSlot, Scrollbar
    │   └── forms/theme-elements/ CustomFormLabel, CustomTextField, CustomSelect, CustomCheckbox, …
    ├── icons/                    icon barrel (@/icons), SolarIcon, custom icons and logo mark
    ├── assets/                   ImageSpec types, shell image specs, image registry
    ├── i18n/                     i18next setup and locales (en, zh, fr, ar)
    ├── pages/                    NotCaptured (menu links without a reference screen), NotFound
    └── modules/                  ★ one folder per feature area, 18 in total
        └── <module-id>/
            ├── README.md         per-screenshot analysis and component map
            ├── routes.tsx        the module's pages (AppRoute[])
            ├── images.ts         the module's image slots (ImageSpec[])
            ├── pages/            one file per route
            ├── components/       module components
            └── data/             typed demo data copied from the screenshots
```

### The 18 modules

| Module | Screens (routes) | Shots |
|---|---|---|
| `dashboards` | Dashboard 1 (`/`): light, dark, mini sidebar, Latest Reviews table | 001–009, 157 |
| `invoice` | Invoice list, detail, create, edit (`/apps/invoice/*`); Roll Base Access (`/theme-pages/casl`) | 012–016, 042–045 |
| `account-pricing-faq` | Pricing, Account Settings (Account, Notifications, Bills, Security tabs), FAQ (`/theme-pages/*`) | 017–022, 046, 047 |
| `user-profile` | Chats (`/apps/chats`); User profile: profile, followers, friends, gallery (`/apps/user-profile/*`) | 023–029, 158 |
| `user-profile-v2` | Users v2: profile, teams, projects, connections (`/apps/user-profile2/*`) | 030–036 |
| `notes-calendar` | Notes (`/apps/notes`); Calendar month, week, day, agenda (`/apps/calendar`) | 037–041 |
| `widgets` | Widget cards, banners, charts (`/widgets/*`) | 048–055 |
| `form-elements` | Autocomplete, button, checkbox, radio, date/time, slider, switch (`/forms/form-elements/*`) | 056–063 |
| `form-layouts` | Form layout, vertical form, form wizard, form validation, Tiptap editor (`/forms/*`) | 064–072 |
| `tables` | MUI tables: basic, collapsible, enhanced, fixed header, pagination, search (`/tables/*`) | 073–083 |
| `react-tables` | TanStack tables: dense, filter, row selection, pagination, sorting, column visibility, drag and drop, editable, empty, expanding, sticky (`/react-tables/*`) | 084–095 |
| `mui-charts` | MUI X charts: pie, bar, line, area, scatter, sparkline, gauge (`/muicharts/*`) | 010, 011, 096–104 |
| `mui-trees` | MUI X Simple Tree: items, selection, expansion, customization, focus (`/mui-trees/simpletree/*`) | 105–110 |
| `ui-components-a` | Alert, accordion, avatar, chip, dialog, list, popover (`/ui-components/*`) | 111–120 |
| `ui-components-b` | Rating, tabs, tooltip, transfer list, typography (`/ui-components/*`) | 121–128 |
| `apex-charts` | ApexCharts: line, gradient, area, candlestick, column, doughnut, radialbar (`/charts/*`) | 129–135, 152 |
| `auth` | Login (side and boxed), forgot password, two steps (side and boxed), error, maintenance, `/l1` (`/auth/*`, blank layout) | 136–143 |
| `frontend-pages` | Marketing pages without the admin shell: homepage, about, portfolio, blog, blog detail (`/frontend-pages/*`) | 153–156 |
| `extras` | Extra components that are not in the screenshots, with demo pages: animated light/dark switch (`/extras/theme-reveal-toggle`) | none |
| `materialm` | Second design system: the open-source Materialm template hand-ported to React + MUI, own nested theme and layout (`/materialm/*`, layout `none`). Source/licence: `vendor/materialm-nuxtjs-free/ATTRIBUTION.md` | none (reference: `reference/materialm/*.png`) |
| *shell* | Settings gear and drawer, header dropdowns (profile, notifications, cart, language, search) (`src/layouts/`) | 144–151 |

Exact routes and screenshots per module: [ROUTES.md](./ROUTES.md) and [SCREENSHOT_INDEX.md](./SCREENSHOT_INDEX.md).

## 3. How it fits together

```mermaid
flowchart LR
  subgraph Settings
    C[Customizer drawer] -->|set / patch| S[(CustomizerContext state)]
    H[Header buttons] -->|toggleMode / toggleSidebar / language| S
  end
  S -->|persist| LS[(localStorage)]
  S --> F[createAppTheme]
  T1[tokens/palette.ts] --> F
  T2[tokens/presets.ts] --> F
  T3[tokens/typography.ts] --> F
  F --> TR[ThemeRoot: ThemeProvider + RTL cache]
  TR --> R[Router]
  R --> FL[FullLayout: sidebar + header + gear]
  R --> BL[BlankLayout]
  FL --> P[Module pages]
  BL --> P
  P --> SB[Shared blocks + ImageSlot + icons]
  IR[(Image registry)] --> SB
```

1. **State.** `CustomizerContext` holds every setting (mode, direction, preset, layout, radius, font…). The
   Settings drawer and header buttons write to it; it is saved to `localStorage`.
2. **Theme.** `createAppTheme(state)` merges the tokens with the active preset and returns a full MUI theme,
   including global component overrides. `ThemeRoot` provides it (plus the RTL Emotion cache).
3. **Routing.** Each module exports `routes.tsx` (`path`, `title`, `layout`, `element`, `screenshots`).
   `routes/moduleRoutes.ts` concatenates them; `Router.tsx` places each route in `FullLayout`, `BlankLayout`
   or at the top level, and gives sidebar links without a page the `NotCaptured` placeholder.
4. **Pages.** Pages compose shared blocks, MUI components, icons from `@/icons` and images through
   `<ImageSlot id>`. Colours always come from theme keys, so a page needs no code for dark mode, presets or RTL.
5. **Docs from code.** Icons, image specs, routes, screenshot coverage and the component index are generated
   from the source by the scripts in `scripts/`, so documentation cannot drift from the code.

## 4. Commands

| Command | Does |
|---|---|
| `npm install` | Install dependencies (Node 20+) |
| `npm run dev` | Dev server at <http://localhost:5173> (rebuilds the Solar icon subset first) |
| `npm run build` | Type-check and production build into `dist/` |
| `npm run typecheck` | TypeScript only |
| `npm run lint` | ESLint |
| `npm run docs` | Regenerate the icon subset, `icons/`, image specifications and the route, screenshot and component indexes |
| `python3 scripts/dev/snap.py <path> --compare <NNN>` | Screenshot a route (Playwright) and diff it against reference `NNN` (needs `pip install playwright pillow numpy` and the dev server running) |
| `python3 scripts/dev/audit.py [NNN …] [--module id]` | Batch audit: capture every route at its reference viewport (states from `reference/shot-states*.json`) and write side-by-side sheets plus `report.csv` to `.cache/audit/` |
| `python3 scripts/dev/rows.py IMG x0 x1` / `fontsolve.py items.json` | Measuring helpers: vertical rhythm of text and border lines in a column band; font size of a reference text line from its ink width |

## 5. Design decisions

- **One source of truth per concern.** Colours in `palette.ts` and `presets.ts`, defaults in `theme.config.ts`,
  the menu in `MenuItems.ts`, images in `images.ts` per module, icons through `@/icons`.
- **Measured, then tokenised.** Numbers read from the screenshots are tagged `[measured] NNN` in comments so they
  can be traced back to the reference image.
- **Modules are independent.** A module only touches its own folder; shared needs go into `src/components/shared`.
- **Offline by default.** Fonts, icons and flags are bundled; nothing loads from a CDN at runtime.
- **Every image has a specification.** Each image slot declares its purpose, placement, size and format. Where
  useful, a sample file is included in `public/images/` (cropped from the reference screenshots, or a simple
  generated SVG) so screens look like the reference; overwrite it with your brand art at the same path. Slots
  without a file render a sized, labelled placeholder.
