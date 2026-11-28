# Spike Admin UI System

A complete **UI design system and reference codebase** rebuilt from 158 screenshots of the Spike Admin
dashboard template. Every screen (dashboards, apps, account pages, widgets, forms, tables, charts, UI components,
auth and front-end pages) is reproduced as typed, commented **React + TypeScript + MUI** code, with the measured
colours, spacing and text of the original. A live **Settings** drawer (gear button, bottom-right) re-themes
everything: 12 colour presets plus a custom colour, light and dark, LTR and RTL, vertical or horizontal layout,
boxed or full width, full or mini sidebar, border or shadow cards, radius, font and font size.

It is a guide and a code base to copy from, not a hosted product.

![Dashboard, light mode](docs/assets/preview-dashboard-light.png)

| Dark mode | Settings drawer |
|---|---|
| ![Dashboard, dark mode](docs/assets/preview-dashboard-dark.png) | ![Settings customizer](docs/assets/preview-customizer.png) |

---

## What is inside

| | |
|---|---|
| **Reference** | 158 screenshots in [`reference/screenshots/`](reference/screenshots) (lossless WebP), each mapped to the code that rebuilds it in [`docs/SCREENSHOT_INDEX.md`](docs/SCREENSHOT_INDEX.md) |
| **Pages** | 108 routes in 20 feature modules: [`docs/ROUTES.md`](docs/ROUTES.md) |
| **Components** | 214 Spike/Materialm UI component files: [`docs/COMPONENT_INDEX.md`](docs/COMPONENT_INDEX.md), plus 26 Hugeicons Animated icons, 14 `shadcn-animated` registry components, 49 Kumo npm entrypoints, 44 current SmoothUI components with 28 blocks ([catalog](vendor/smoothui/CATALOG.md)), 12 CommerCN registry blocks ([catalog](vendor/commercn/CATALOG.md)), and the separate Radix and Base UI Lina ScrollArea variants ([catalog](vendor/lina/CATALOG.md)) |
| **Theme** | Measured colour, type, radius, shadow and layout tokens: [`docs/THEME_TOKENS.md`](docs/THEME_TOKENS.md) |
| **Extra components** | Components added beyond the screenshots, each named and documented: **ThemeRevealToggle** (animated light/dark mode switch with a blob page reveal), see [`docs/COMPONENTS.md`](docs/COMPONENTS.md#extra-components-not-in-the-reference-screenshots) |
| **Customizer** | Every Settings option and how to add more: [`docs/CUSTOMIZER.md`](docs/CUSTOMIZER.md) |
| **Icons** | 178 used icons (99 Solar + 79 Tabler), with copyable names, previews and full name lists: [`icons/`](icons); plus a grouped, copyable list of the [26 source-pulled animated Hugeicons](icons/HUGEICONS_ANIMATED.md) |
| **Images** | 139 image slots, each with placement, purpose, type, size and format: [`docs/IMAGE_SPECIFICATIONS.md`](docs/IMAGE_SPECIFICATIONS.md); plain-language shopping list with AI prompts: [`docs/IMAGES_TO_CREATE.md`](docs/IMAGES_TO_CREATE.md) |
| **Coverage** | Status of all 158 reference screenshots (19 match, 121 close, 18 partial, each with a note): [`reference/coverage.json`](reference/coverage.json) |


## Second design system: Materialm (open source, React + MUI port)

Besides Spike, the repo contains the open-source **Materialm** admin template (WrapPixel, Vue/Nuxt/Vuetify),
**hand-ported to React + MUI** in [`src/modules/materialm/`](src/modules/materialm/README.md): dashboard, alerts,
buttons, cards, tables, icons, sample page, shadow, typography, login and register under `/materialm/*`.
The original Vue source is kept unmodified in [`vendor/materialm-nuxtjs-free/`](vendor/materialm-nuxtjs-free/ATTRIBUTION.md)
for reference, and full-page screenshots of the original are in `reference/materialm/`.

**Licence note:** WrapPixel's product page states "MIT License", but the GitHub repository ships **no LICENSE file**.
Treat it as MIT-advertised, keep the attribution, credit WrapPixel, and confirm with the vendor before publishing or selling anything derived from it.

## Source-pulled animated icons

The guide-listed **26 Hugeicons Animated** icons have been pulled from the public shadcn registry and preserved as individual source files in five category folders: [`src/modules/hugeicons-animated/`](src/modules/hugeicons-animated/README.md). The project does not re-create their SVGs. To repeat the exact install, use [`scripts/install-hugeicons-animated.sh`](scripts/install-hugeicons-animated.sh); source and MIT attribution are recorded in [`vendor/hugeicons-animated/ATTRIBUTION.md`](vendor/hugeicons-animated/ATTRIBUTION.md).

## Other source-pulled components and projects

The mindmapcn registry component is preserved in its own module at [`src/modules/mindmapcn/`](src/modules/mindmapcn/README.md). It is upstream's single-file package, not rewritten or split. Its MIT attribution, registry snapshot and compatibility note are in [`vendor/mindmapcn/`](vendor/mindmapcn/ATTRIBUTION.md).

The full TailwindAdmin React free dashboard source is preserved separately under [`vendor/tailwind-admin/`](vendor/tailwind-admin/ATTRIBUTION.md); it remains a standalone Vite project.

The single-file Liquid Glass WebGL2 component is retained from its shadcn registry in [`src/modules/liquid-glass/`](src/modules/liquid-glass/README.md), with its registry snapshot and MIT notice.

The Svelte-only `@sveltecraft/annotate@0.0.2` package is preserved separately from the React app at [`vendor/sveltecraft-annotate/`](vendor/sveltecraft-annotate/ATTRIBUTION.md), including upstream source and npm release files.

The free Snapcn registry is preserved as 63 separate Remotion component files plus its 3 shared UI entries in [`vendor/snapcn/`](vendor/snapcn/CATALOG.md), with a category catalog and MIT attribution.

The Solid Glass stylesheet, 12 agent components, workspace block, and separate Base Nova source references are organized under [`vendor/solid-glass/`](vendor/solid-glass/CATALOG.md), with their MIT license notices.

The **shadcn-animated** npm source is preserved as 14 separate registry components plus two support primitives, the upstream registry and shared utility, under [`vendor/shadcn-animated/`](vendor/shadcn-animated/CATALOG.md). Its individual files remain unchanged and MIT attribution is recorded. Tailwind/shadcn dependencies are not installed into the host MUI app; see the [module guide](src/modules/shadcn-animated/README.md).

The official **Cloudflare Kumo** v2.19.1 source package and published npm archive are preserved separately under [`vendor/cloudflare-kumo/`](vendor/cloudflare-kumo/CATALOG.md). Its 49 granular component entrypoints, generated Base UI re-exports, and three CLI blocks are kept as distinct source categories. The [use-case guide](vendor/cloudflare-kumo/USE_CASES.md) gives ecommerce and portfolio scenarios for every entrypoint; the group remains isolated from the host MUI app.

The official MIT-licensed **SmoothUI** package and exact registry responses are preserved separately under [`vendor/smoothui/`](vendor/smoothui/CATALOG.md): the pinned upstream package source, 44 current components, 28 requested block variants, a deprecated AI-input alias, and their registry dependency closure. The catalog records renamed entries and unavailable Matrix Card; [use cases](vendor/smoothui/USE_CASES.md) describe where each current component and block fits. SmoothUI remains source-only and is not wired into the host MUI app.

The 12 **CommerCN** ecommerce blocks—carts, checkout, order summary, product detail/cards, promo banners, and a review—are preserved as separate registry items in [`vendor/commercn/`](vendor/commercn/CATALOG.md), with [per-block use cases](vendor/commercn/USE_CASES.md) and [dependency notes](vendor/commercn/DEPENDENCIES.md). The upstream README states MIT, but no full `LICENSE` file is present; this caveat and the three registry-versus-repository banner differences are recorded in its [attribution notes](vendor/commercn/ATTRIBUTION.md). The source remains isolated from the host MUI app.

The two **Lina Adaptive ScrollArea** variants—Radix and Base UI—are preserved separately from their live registry manifests under [`vendor/lina/`](vendor/lina/CATALOG.md). Both are MIT-licensed source references with exact CRLF registry payloads, [ecommerce and portfolio use cases](vendor/lina/USE_CASES.md), [dependency notes](vendor/lina/DEPENDENCIES.md), and [attribution/provenance](vendor/lina/ATTRIBUTION.md). They remain isolated from the host MUI app.

The complete **Cooked-folio** developer-portfolio project is preserved as an exact 94-file upstream snapshot in [`vendor/cooked-folio/`](vendor/cooked-folio/CATALOG.md). It is an independent MIT-licensed Next.js/Tailwind app, not a component port or part of the host MUI build; see its [attribution](vendor/cooked-folio/ATTRIBUTION.md), [dependencies and environment requirements](vendor/cooked-folio/DEPENDENCIES.md), and [use cases](vendor/cooked-folio/USE_CASES.md).

The complete **shadcn-components-blocks** project snapshot is preserved separately under [`vendor/shadcn-components-blocks/`](vendor/shadcn-components-blocks/CATALOG.md): 46 supplied categories and 105 example pages, plus one upstream-only Toggle example. It is not integrated into the host MUI app. The supplied registry host was unavailable during review, and no upstream license was found, so this is a private source reference—not verified open source or cleared for redistribution. See its [use cases](vendor/shadcn-components-blocks/USE_CASES.md), [dependencies](vendor/shadcn-components-blocks/DEPENDENCIES.md), and [attribution notes](vendor/shadcn-components-blocks/ATTRIBUTION.md).

The complete **Crenspire Glass UI** source project is preserved under [`vendor/glass-ui/`](vendor/glass-ui/CATALOG.md), including 49 separate liquid-glass components, the shared engine, and 51 registry JSON files that were checked byte-for-byte against the live registry. It remains isolated from the host MUI app. The upstream README claims MIT, but the pinned repo contains no LICENSE file or package license field; see the [attribution note](vendor/glass-ui/ATTRIBUTION.md) before use beyond private reference. [Per-component use cases](vendor/glass-ui/USE_CASES.md), [dependencies](vendor/glass-ui/DEPENDENCIES.md), and [registry verification](vendor/glass-ui/REGISTRY_VERIFICATION.md) are documented.

The full **captions.events** real-time captioning app is preserved separately under [`vendor/captions-events/`](vendor/captions-events/CATALOG.md), including its Next.js UI, Supabase migrations, OAuth configuration guide, and blank environment template. It is not integrated into the host MUI app. Its repository is public, but no license file or package license field was found, so redistribution rights are unverified. The Supabase migrations allow public reads of event and caption rows; review the [data-access and setup notes](vendor/captions-events/DEPENDENCIES.md), [use cases](vendor/captions-events/USE_CASES.md), and [attribution](vendor/captions-events/ATTRIBUTION.md) before using real event data.

The complete **Astro Starter** template is preserved as a separate 40-file project at [`vendor/astro-starter/`](vendor/astro-starter/CATALOG.md). Its MIT license, SEO layout, icon assets, GitHub quality/build workflows, and Husky hooks are retained unchanged; its [catalog](vendor/astro-starter/CATALOG.md), [portfolio/blog/marketing/documentation use cases](vendor/astro-starter/USE_CASES.md), [dependency and Node/pnpm requirements](vendor/astro-starter/DEPENDENCIES.md), and [attribution](vendor/astro-starter/ATTRIBUTION.md) are documented. Do not install it inside the vendor folder because its prepare script can configure Git hooks; clone it into a separate working directory.

## Quick start

```bash
git clone https://github.com/ssrauf/spike-admin-ui-system.git
cd spike-admin-ui-system
npm install
npm run dev          # http://localhost:5173
```

Requires Node 20 or newer. Everything (fonts, icons, flags) is bundled, so it also works offline.

| Command | Does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check and build into `dist/` |
| `npm run typecheck` / `npm run lint` | TypeScript / ESLint |
| `npm run docs` | Regenerate the icon catalog, image specifications, route, screenshot and component indexes, and the palette sheet |

## Documentation

| Document | For |
|---|---|
| [AGENT_GUIDE.md](AGENT_GUIDE.md) | **Start here if you are an AI agent** (or want the rules and recipes in one page) |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, folder map, data flow, commands |
| [docs/THEME_TOKENS.md](docs/THEME_TOKENS.md) | Every colour (light and dark), preset, type size, radius, shadow and layout constant |
| [docs/CUSTOMIZER.md](docs/CUSTOMIZER.md) | The Settings drawer: options, state, persistence, adding presets and options |
| [docs/LAYOUT_SHELL.md](docs/LAYOUT_SHELL.md) | Sidebar, header, dropdowns, horizontal nav, measured geometry |
| [docs/COMPONENTS.md](docs/COMPONENTS.md) | Shared building blocks, their props, and recurring UI patterns |
| [docs/CONVENTIONS.md](docs/CONVENTIONS.md) | The contract every module follows (structure, comments, colours, images, icons) |
| [docs/ROUTES.md](docs/ROUTES.md) | All routes with page files, sidebar paths and screenshots *(generated)* |
| [docs/SCREENSHOT_INDEX.md](docs/SCREENSHOT_INDEX.md) | All 158 screenshots and where each is rebuilt *(generated)* |
| [docs/COMPONENT_INDEX.md](docs/COMPONENT_INDEX.md) | Every component file and its purpose *(generated)* |
| [docs/IMAGE_SPECIFICATIONS.md](docs/IMAGE_SPECIFICATIONS.md) | Image checklist for designers *(generated; also `.csv` and `.json`)* |
| [icons/README.md](icons/README.md) | Finding, swapping and replacing icons |
| `src/modules/<module>/README.md` | Screenshot-by-screenshot analysis and component map of each module |

## Folder structure

```
├── AGENT_GUIDE.md            rules and recipes for agents
├── docs/                     design-system documentation
├── icons/                    icon catalog, name lists, SVG previews
├── reference/screenshots/    the 158 reference screenshots
├── public/images/            sample and brand images (see IMAGE_SPECIFICATIONS)
├── scripts/                  doc generators and dev/verification tools
├── vendor/                   pinned third-party source and registry snapshots with catalogs and attribution
└── src/
    ├── config/theme.config.ts   defaults of every setting, layout constants, brand
    ├── theme/                   tokens (palette, presets, typography) and the MUI theme factory
    ├── context/                 customizer state
    ├── layouts/                 sidebar, header, dropdowns, horizontal nav, Settings drawer
    ├── components/              shared building blocks and form elements
    ├── icons/                   icon barrel, Solar subset, custom icons, logo
    ├── assets/                  image specification types and registry
    ├── routes/                  router
    └── modules/                 18 feature modules (pages, components, data, images, README)
```

## Make it yours

| Change | Where |
|---|---|
| Default theme, layout, radius, font | Open Settings, choose, click **Copy JSON**, paste into `DEFAULT_CUSTOMIZER` in `src/config/theme.config.ts` |
| Brand colours | `src/theme/tokens/presets.ts` (add a preset) or the Custom Color picker |
| Status colours, greys, backgrounds | `src/theme/tokens/palette.ts` |
| Product name and signed-in user | `BRAND` in `src/config/theme.config.ts` |
| Logo | `src/icons/custom/SpikeLogoMark.tsx` |
| Sidebar menu | `src/layouts/full/vertical/sidebar/MenuItems.ts` |
| An icon | Change its name (see [icons/README.md](icons/README.md)) |
| An image | Follow its entry in [docs/IMAGE_SPECIFICATIONS.md](docs/IMAGE_SPECIFICATIONS.md) |

## Notice

This is a personal study and reference rebuild of the publicly viewable Spike Admin template demo
(spike-nextjs-pro-main.vercel.app), written from scratch from screenshots. It is not affiliated with the
template's authors. Sample images in `public/images/` are crops of the reference screenshots or simple generated
SVGs; replace them with your own brand art before any public use.
