# Components Guide

How to build screens with this system. Every page in `src/modules/` is assembled from the same small set of
**shared building blocks**, plus module-specific components that follow the same patterns. For a list of every
component file with its purpose, see [COMPONENT_INDEX.md](./COMPONENT_INDEX.md) (generated).

| Import from | What |
|---|---|
| `@/components/shared` | `PageContainer`, `Breadcrumb`, `DashboardCard`, `ParentCard`, `ChildCard`, `BlankCard` |
| `@/components/shared/ImageSlot` | `ImageSlot`: every image (avatar, banner, illustration, product photo) |
| `@/components/shared/Scrollbar` | `Scrollbar`: thin overlay scrollbar (SimpleBar) |
| `@/components/forms/theme-elements` | `CustomFormLabel`, `CustomTextField`, `CustomSelect`, `CustomCheckbox`, `CustomRadio`, `CustomSwitch` |
| `@/icons` | `SolarIcon`, every Tabler `Icon*`, `SpikeLogoMark` (see [../icons/README.md](../icons/README.md)) |
| `@mui/material` | Everything else; already themed globally by `createAppTheme.ts` |

---

## 1. Page skeleton

Every admin page follows the same structure: `PageContainer` → `Breadcrumb` → a `Grid` of cards.

```tsx
import { Grid } from '@mui/material';
import { PageContainer, Breadcrumb, ParentCard } from '@/components/shared';

const BasicTablePage = () => (
  <PageContainer title="Basic Table" description="Basic table examples">
    <Breadcrumb title="Basic Table" items={[{ title: 'Home', to: '/' }, { title: 'Basic Table' }]} />
    <Grid container spacing={3}>
      <Grid size={12}>
        <ParentCard title="Basic Table">{/* … */}</ParentCard>
      </Grid>
    </Grid>
  </PageContainer>
);
export default BasicTablePage;
```

Card grids use `spacing={3}` (24 px gutters), as in the reference.

## 2. Shared building blocks

### `PageContainer`

| Prop | Type | Notes |
|---|---|---|
| `title` | `string` | Sets `document.title` to "*title* \| Spike Admin UI System" |
| `description` | `string` | Sets `<meta name="description">` |
| `children` | `ReactNode` | Page content |

### `Breadcrumb` (screenshot 152)

White card at the top of most pages: about 84 px tall, page title (20 px / 600) on the left, "Home • Page" trail
on the right, 30 px bottom margin.

| Prop | Type | Notes |
|---|---|---|
| `title` | `string` | Left-hand title |
| `items` | `{ title: string; to?: string }[]` | Trail; items with `to` are links. Separator is a 4 px dot |
| `children` | `ReactNode` | Optional element at the far right (illustration, buttons) |

### `DashboardCard`

KPI and dashboard card: 30 px padding, `h5` title, muted `subtitle2` subtitle, optional top-right action.

| Prop | Type | Notes |
|---|---|---|
| `title`, `subtitle` | `ReactNode` | Header |
| `action` | `ReactNode` | Top-right (value, chip, select, dots menu) |
| `middleContent` | `ReactNode` | Between header and body (for example tabs) |
| `footer` | `ReactNode` | Below the content, outside the padding |
| `sx`, `contentSx` | `SxProps` | Card and content overrides |

```tsx
<DashboardCard title="Revenue Forecast" subtitle="Overview of Profit" action={<Select size="small" … />}>
  <Chart options={…} series={…} type="bar" height={300} />
</DashboardCard>
```

### `ParentCard` (screenshot 152)

Demo/section card used by the UI, form, table and chart pages: header row (18 px / 600 title, 16 × 24 px
padding, at least 56 px tall), a divider, and a 24 px content area.

| Prop | Type | Notes |
|---|---|---|
| `title` | `ReactNode` | Header title |
| `action` | `ReactNode` | Right side of the header |
| `footer` | `ReactNode` | Optional footer with its own divider |
| `children` | `ReactNode` | Content |
| `sx`, `contentSx` | `SxProps` | Overrides |

### `ChildCard` and `BlankCard`

`ChildCard` is a bordered inner card for grids inside a `ParentCard` (optional `title` and `action`).
`BlankCard` is a card without padding, for tables, media and galleries.

### `ImageSlot`

Every image goes through `ImageSlot` so that each one has a documented specification
([IMAGE_SPECIFICATIONS.md](./IMAGE_SPECIFICATIONS.md)).

```tsx
<ImageSlot id="dashboards.welcome.character" />
<ImageSlot id="shell.user.avatar" width={40} height={40} shape="circle" compact />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `id` | `string` | — | Spec id from the registry (`<module>.<area>.<name>`) |
| `width`, `height` | `number \| string` | spec `displaySize` | Override the display size |
| `shape` | `'rect' \| 'rounded' \| 'circle'` | `'rounded'` | Crop |
| `src` | `string` | spec `src` | Override the URL (for example API data) |
| `fit` | `object-fit` | `'cover'` | |
| `alt` | `string` | spec `alt` | |
| `compact` | `boolean` | `false` | Hide the placeholder label in tiny slots |

Without a file, `ImageSlot` draws a themed placeholder at the exact display size. When Settings → Image Specs is
on, the placeholder prints the slot id and export size, and hovering shows the full specification. A broken
URL falls back to the placeholder.

**Add a new image slot:** declare an `ImageSpec` in `src/modules/<module>/images.ts` (see the type in
`src/assets/imageSpec.types.ts`), render `<ImageSlot id="…" />`, then run `npm run docs:images`.

### `Scrollbar`

`<Scrollbar sx={{ height: 400 }}>…</Scrollbar>` gives a thin overlay scrollbar (SimpleBar) that appears on hover,
as in the sidebar, dropdown lists and chat panes. On touch devices it falls back to native scrolling.

### Form theme elements

| Component | Look |
|---|---|
| `CustomFormLabel` | 14 px / 600 label placed **above** the field (20 px top, 6 px bottom margin) |
| `CustomTextField` | Outlined `TextField` with muted placeholder and themed border |
| `CustomSelect` | Outlined `Select` matching the text fields |
| `CustomCheckbox`, `CustomRadio` | Ripple-free, primary by default, accept `color` |
| `CustomSwitch` | Ripple-free iOS-style switch |

```tsx
<CustomFormLabel htmlFor="email">Email</CustomFormLabel>
<CustomTextField id="email" placeholder="john.deo@gmail.com" fullWidth />
```

## 3. Recurring patterns

These patterns appear on many screens. Copy them rather than inventing new styles.

| Pattern | Recipe |
|---|---|
| **Tinted icon box** | 45–48 px square, radius 8–12 px, `bgcolor: '<color>.light'`, `color: '<color>.main'`, Solar `*-line-duotone` icon at 24 px |
| **Status chip** | `<Chip size="small" label="Paid" sx={{ bgcolor: 'success.light', color: 'success.main' }} />` (also warning, error, info, primary) |
| **Trend badge** | Small round tinted icon (`IconArrowUpRight` / `IconArrowDownRight`) plus "+9%" in `success.main` or `error.main` |
| **Avatar stack** | `AvatarGroup` with 30–40 px avatars from `ImageSlot`, `max={4}` |
| **Dots menu** | `IconButton` with `IconDotsVertical` (18 px) opening a `Menu` |
| **Card header with select** | `DashboardCard` with `action={<Select size="small" value="March 2025" />}` |
| **Data table** | `Table` inside `BlankCard` or `ParentCard`; header 15 px / 600, rows 14 px, `divider` row borders, avatar plus two-line cell for people |
| **Progress row** | Label and value above a 5 px `LinearProgress` in a status colour |

Colours always come from theme keys (`'primary.main'`, `'success.light'`, `'text.secondary'`, `'divider'`), never
hex values, so every pattern follows the active preset, dark mode and RTL.

## 4. Charts, tables and other libraries

| Need | Library | Notes |
|---|---|---|
| Dashboard and Apex chart pages | `react-apexcharts` | Read colours from `useTheme()` (`theme.palette.primary.main`); set `chart.fontFamily: 'inherit'`, `toolbar.show: false` |
| MUI chart pages | `@mui/x-charts` | Themed automatically |
| Tree views | `@mui/x-tree-view` | |
| Date and time pickers | `@mui/x-date-pickers` (Day.js adapter) | |
| React tables (sorting, filtering, pagination, drag and drop) | `@tanstack/react-table`, `@dnd-kit/*` | |
| Calendar | `react-big-calendar` | |
| Rich text | `@tiptap/react` + `@tiptap/starter-kit` | |
| World maps | `jsvectormap` | |
| Form validation | `formik` + `yup` | |

## 5. Module components

Each module keeps its own components under `src/modules/<module>/components/`, its demo data in `data/`, its
image specs in `images.ts` and its page files in `pages/`. The module's `README.md` lists every component with
the screenshot it reproduces. The full folder contract is in [CONVENTIONS.md](./CONVENTIONS.md).

---

## Extra components (not in the reference screenshots)

Reusable components added by this repository. Each has a name, its own README in its folder and a live demo page
in the `extras` module (`src/modules/extras/`).

| Component | Import | What it does | Docs / demo |
|---|---|---|---|
| **ThemeRevealToggle**: animated **light / dark mode** switch | `import { ThemeRevealToggle } from '@/components/animated'` | A switch button whose icon morphs sun ⇄ moon, and which reveals the new theme over the page as a soft, blob-shaped wipe starting from a different screen position each time (View Transitions API; instant switch when unsupported or "reduce motion" is on). Keeps the customizer's `mode` and `<html data-mode>` in sync. | [`src/components/animated/theme-reveal-toggle/README.md`](../src/components/animated/theme-reveal-toggle/README.md) · route `/extras/theme-reveal-toggle` |
| **Materialm module**: complete admin template (React + MUI port of the open-source WrapPixel *Materialm Nuxt.js Free*) | `src/modules/materialm/` (own `MaterialmLayout`, `MaterialmThemeProvider`) | Dashboard (Sales Profit, Total followers/income, Popular Products, Earning Reports, blog cards), Alerts, Buttons, Cards (props, slots, content wrap, media, weather, Twitter), Tables (general, dark, fixed header), Icons, Sample page, Shadow, Typography, Login, Register. Reusable primitives: `MButton`, `MChip`, `MAlert`, `VTable`, `UiParentCard`, `UiChildCard`. Colours/radii/shadows in one file: `theme/tokens.ts`. Vendor promo bar hidden by default (`SHOW_PROMO_TOPBAR`). | [`src/modules/materialm/README.md`](../src/modules/materialm/README.md) · routes `/materialm/*` · licence: [`vendor/materialm-nuxtjs-free/ATTRIBUTION.md`](../vendor/materialm-nuxtjs-free/ATTRIBUTION.md) |
| **Hugeicons Animated**: 26 registry-pulled animated icons, preserved as individual upstream TSX files in five categories | `src/modules/hugeicons-animated/<category>/<icon>.tsx` | Navigation (5), notifications/feedback (5), actions (5), application controls (6), accounts/communication (5); each has a group `index.ts`. Source files are byte-identical to upstream GitHub; one shared animation helper is at `src/lib/use-icon-animation.ts`. | [`src/modules/hugeicons-animated/README.md`](../src/modules/hugeicons-animated/README.md) · install/update: `scripts/install-hugeicons-animated.sh` · MIT attribution: [`vendor/hugeicons-animated/ATTRIBUTION.md`](../vendor/hugeicons-animated/ATTRIBUTION.md) |
| **mindmapcn**: exact registry-pulled Mind Elixir mind map package (MindMap, MindMapControls, useMindMap) | `src/modules/mindmapcn/components/ui/mindmap.tsx` | The official registry supplies the three exports in a single source file; preserved in that upstream packaging, with a separate `index.ts` barrel. Uses `mind-elixir`, `lucide-react`, and `@zumer/snapdom`; `mind-elixir` is pinned to upstream-compatible 5.x. The React app has no Tailwind layer, so the source is isolated and not wired into MUI pages. | [`src/modules/mindmapcn/README.md`](../src/modules/mindmapcn/README.md) · registry install URL in module guide · MIT attribution: [`vendor/mindmapcn/ATTRIBUTION.md`](../vendor/mindmapcn/ATTRIBUTION.md) |
| **TailwindAdmin React Free Dashboard**: full source project copied from the official multi-framework repository | `vendor/tailwind-admin/tailwind-admin-reactjs-free-package/` | The complete React package subtree is retained with upstream assets, configuration, and internal folders unchanged; other framework variants were not copied. This is a standalone Vite/React/Tailwind project and is not merged into the MUI app. | [`src/modules/tailwind-admin-reactjs-free/README.md`](../src/modules/tailwind-admin-reactjs-free/README.md) · MIT attribution: [`vendor/tailwind-admin/ATTRIBUTION.md`](../vendor/tailwind-admin/ATTRIBUTION.md) |
| **Liquid Glass**: exact registry-pulled WebGL2 glass lens component | `src/modules/liquid-glass/components/ui/liquid-glass.tsx` | Single upstream React file preserved exactly from the supplied shadcn registry. No npm dependencies; isolated because the host app does not include Tailwind CSS. | [`src/modules/liquid-glass/README.md`](../src/modules/liquid-glass/README.md) · registry snapshot and MIT attribution: [`vendor/liquid-glass/ATTRIBUTION.md`](../vendor/liquid-glass/ATTRIBUTION.md) |
| **@sveltecraft/annotate**: Svelte 5 hand-drawn annotation package | `vendor/sveltecraft-annotate/` | Full source repo snapshot and exact npm 0.0.2 release retained in separate subfolders. Svelte-only; deliberately not integrated into the React/MUI build. | [`src/modules/sveltecraft-annotate/README.md`](../src/modules/sveltecraft-annotate/README.md) · MIT attribution: [`vendor/sveltecraft-annotate/ATTRIBUTION.md`](../vendor/sveltecraft-annotate/ATTRIBUTION.md) |
| **Snapcn Free Remotion Registry**: 63 free video components plus 3 shared UI entries | `vendor/snapcn/installed/` | Each of the 63 components remains an individual file, categorized in the catalog by official docs group; shared helpers are separate. Pro catalog excluded. Remotion-only; not integrated into the host MUI app. | [`src/modules/snapcn/README.md`](../src/modules/snapcn/README.md) · categorized files: [`vendor/snapcn/CATALOG.md`](../vendor/snapcn/CATALOG.md) · MIT attribution: [`vendor/snapcn/ATTRIBUTION.md`](../vendor/snapcn/ATTRIBUTION.md) |
| **Solid Glass**: MIT glass theme, 12 agent UI components, and Agent Workspace block | `vendor/solid-glass/installed/` | Exact source and manifests from the official GitHub-backed registry; 63 separate Base Nova primitive source files are kept in a clearly distinct reference folder. Requires React 19, Tailwind 4, and shadcn Base UI; not integrated into the host MUI app. | [`src/modules/solid-glass/README.md`](../src/modules/solid-glass/README.md) · categorized files: [`vendor/solid-glass/CATALOG.md`](../vendor/solid-glass/CATALOG.md) · MIT attribution/NOTICE: [`vendor/solid-glass/ATTRIBUTION.md`](../vendor/solid-glass/ATTRIBUTION.md) |
| **shadcn-animated**: 14 MIT animated React registry components plus two package support primitives | `vendor/shadcn-animated/packages/ui/src/components/` | Each component and support primitive is a separate upstream file. The pinned CLI registry and utility are kept alongside the sources. Requires Tailwind/shadcn and Base UI dependencies; not imported into the host MUI app. | [`src/modules/shadcn-animated/README.md`](../src/modules/shadcn-animated/README.md) · categorized files: [`vendor/shadcn-animated/CATALOG.md`](../vendor/shadcn-animated/CATALOG.md) · MIT attribution: [`vendor/shadcn-animated/ATTRIBUTION.md`](../vendor/shadcn-animated/ATTRIBUTION.md) |
| **Cloudflare Kumo**: 49 MIT npm component entrypoints, generated Base UI export stubs, and three separate CLI blocks | `vendor/cloudflare-kumo/source/` and the exact `@cloudflare/kumo@2.19.1` npm archive | Preserves the complete upstream package source subtree and the published npm distribution. Entry points are distinct from the 37 Base UI primitives documented upstream and from the three copy-and-own blocks. Requires Kumo's React peers and styling setup; not installed or imported into the host MUI app. | [`src/modules/cloudflare-kumo/README.md`](../src/modules/cloudflare-kumo/README.md) · categorized source: [`vendor/cloudflare-kumo/CATALOG.md`](../vendor/cloudflare-kumo/CATALOG.md) · per-entrypoint ecommerce/portfolio use cases: [`vendor/cloudflare-kumo/USE_CASES.md`](../vendor/cloudflare-kumo/USE_CASES.md) · MIT attribution: [`vendor/cloudflare-kumo/ATTRIBUTION.md`](../vendor/cloudflare-kumo/ATTRIBUTION.md) |
| **SmoothUI**: 44 current registry components and 28 requested block variants, plus one preserved deprecated `ai-input` alias | `vendor/smoothui/upstream-source/packages/smoothui/` and `vendor/smoothui/registry/` | The pinned MIT source package, exact registry manifests, and individual output files are retained by category. The `ai-input` alias is a Morph Surface shim; missing Matrix Card source is not fabricated. Tailwind/Base UI dependencies are not added to the host MUI app. | Categorized [catalog](../vendor/smoothui/CATALOG.md) · [per-item use cases](../vendor/smoothui/USE_CASES.md) · [dependencies](../vendor/smoothui/DEPENDENCIES.md) · MIT attribution: [vendor notes](../vendor/smoothui/ATTRIBUTION.md) |
| **CommerCN**: 12 separate ecommerce registry blocks—carts, checkout, order summary, product detail/cards, promo banners, and review | `vendor/commercn/registry/block/<category>/<id>/` | Each block has its own raw JSON manifest and one extracted TSX file. Nine payloads match same-path source at the pinned repo commit; three Promo Banner payloads retain the exact live registry version instead. Requires Tailwind and shadcn primitives; UI only, not a commerce backend. Upstream README states MIT, but no full LICENSE file is present. | [Catalog](../vendor/commercn/CATALOG.md) · [per-block use cases](../vendor/commercn/USE_CASES.md) · [dependencies](../vendor/commercn/DEPENDENCIES.md) · [attribution](../vendor/commercn/ATTRIBUTION.md) |
| **Lina Adaptive ScrollArea**: separate Radix and Base UI registry variants | `vendor/lina/radix/` and `vendor/lina/base/` | Exact live registry manifests and source files, including the per-variant touch-detection hook. Choose the primitive matching the consuming app; source APIs differ slightly (`scrollHideDelay` versus `type`). Tailwind/shadcn and `cn` helper are required; not integrated into the host MUI app. | [Catalog](../vendor/lina/CATALOG.md) · [ecommerce and portfolio use cases](../vendor/lina/USE_CASES.md) · [dependencies](../vendor/lina/DEPENDENCIES.md) · MIT [attribution](../vendor/lina/ATTRIBUTION.md) |

## Standalone source-pulled projects

**Cooked-folio** is a complete MIT-licensed Next.js 14/React 18/Tailwind portfolio project, not an individual component or a port into this app. Its exact pinned upstream tree is under [`vendor/cooked-folio/upstream-source/`](../vendor/cooked-folio/upstream-source/); it is not wired into the host MUI app. Review its [catalog](../vendor/cooked-folio/CATALOG.md), [attribution](../vendor/cooked-folio/ATTRIBUTION.md), [dependency and environment notes](../vendor/cooked-folio/DEPENDENCIES.md), and [use cases](../vendor/cooked-folio/USE_CASES.md) before using it.

**shadcn-components-blocks** is preserved as an exact 290-entry upstream Next.js/React/Tailwind source snapshot in [`vendor/shadcn-components-blocks/upstream-source/`](../vendor/shadcn-components-blocks/upstream-source/). It contains the 46 user-listed categories and 105 example pages, plus a separate upstream-only Toggle example. The source remains isolated from the host MUI app; the supplied registry host was unavailable and no upstream license was found. See its [catalog](../vendor/shadcn-components-blocks/CATALOG.md), [per-category use cases](../vendor/shadcn-components-blocks/USE_CASES.md), [dependencies](../vendor/shadcn-components-blocks/DEPENDENCIES.md), and [attribution](../vendor/shadcn-components-blocks/ATTRIBUTION.md).

**Crenspire Glass UI** is preserved as a complete, pinned Next.js/React/Tailwind project in [`vendor/glass-ui/upstream-source/`](../vendor/glass-ui/upstream-source/). It contains 49 individual glass component entries and one shared Liquid Glass engine item; its 51 registry JSON files were verified against the live endpoint. The project is separate from the earlier single-file Liquid Glass component and the Solid Glass library. Nothing was integrated into the host MUI app. The upstream README claims MIT, but the pinned tree contains no LICENSE file or package license field. See its [catalog](../vendor/glass-ui/CATALOG.md), [per-component use cases](../vendor/glass-ui/USE_CASES.md), [dependencies](../vendor/glass-ui/DEPENDENCIES.md), and [attribution/license caveat](../vendor/glass-ui/ATTRIBUTION.md).

**captions.events** is a complete, separate Next.js/React/Supabase captioning application in [`vendor/captions-events/upstream-source/`](../vendor/captions-events/upstream-source/), not a component port. The snapshot includes 113 upstream files, three database migrations, and both broadcaster and viewer routes. The migrations enable public reads for event and caption data; review the exact policies before using sensitive content. The source has no license file or package license field. See the [catalog](../vendor/captions-events/CATALOG.md), [use cases](../vendor/captions-events/USE_CASES.md), [dependencies and data-access notes](../vendor/captions-events/DEPENDENCIES.md), and [attribution](../vendor/captions-events/ATTRIBUTION.md).

**Astro Starter** is preserved as a separate 40-file Astro website template in [`vendor/astro-starter/upstream-source/`](../vendor/astro-starter/upstream-source/), including the upstream MIT license, site layout and metadata, public icon/OG assets, CI workflows, and Git hooks. It is not integrated into the MUI app. Its current manifest requires Node.js `>=22.13.0` and pnpm `>=10.0.0`; use a separate clone/worktree when installing so the upstream Husky `prepare` script cannot configure hooks in this repository. See the [catalog](../vendor/astro-starter/CATALOG.md), [use cases](../vendor/astro-starter/USE_CASES.md), [dependencies/setup](../vendor/astro-starter/DEPENDENCIES.md), and [attribution](../vendor/astro-starter/ATTRIBUTION.md).

Rule for every new extra component: give it a clear name, put it in its own folder with a README (purpose, effect,
customising table); export it from the group's `index.ts`, add a demo page under `src/modules/extras/`, list it here,
then run `npm run docs`.
