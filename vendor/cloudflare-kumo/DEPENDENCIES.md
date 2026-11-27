# Cloudflare Kumo dependency and compatibility notes

These declarations are preserved from the exact `@cloudflare/kumo@2.19.1` npm manifest at [`npm-package/package/package.json`](./npm-package/package/package.json). This repository archives the release; it does not add Kumo dependencies to the root app.

## Package dependencies

Kumo's direct dependencies are `@base-ui/react@^1.9.0`, `@shikijs/langs@^4.0.0`, `@shikijs/themes@^4.0.0`, `cn@0.4.0`, `d3-geo@^3.1.1`, `motion@^12.34.1`, `react-day-picker@^9.13.2`, `shiki@^4.0.0`, and `use-sync-external-store@^1.6.0`.

The package peer dependencies are `@phosphor-icons/react@^2.1.10`, `echarts@^6.0.0`, `react@^18.0.0 || ^19.0.0`, `react-dom@^18.0.0 || ^19.0.0`, and `zod@^4.0.0`. Check the individual component/module requirements before installing optional or peer integrations.

## Styling and setup

The upstream installation guide recommends Tailwind CSS v4. It requires adding Kumo's distribution files to Tailwind scanning with `@source`, importing `@cloudflare/kumo/styles/tailwind` before `@import "tailwindcss"`, and isolating the application root to keep portaled popups above app content. For projects not using Tailwind, Kumo documents `@cloudflare/kumo/styles/standalone`, a compiled stylesheet distribution. Follow the exact current upstream [installation guide](https://kumo-ui.com/installation/) when integrating.

The host app in this repository uses React 19 and MUI without Tailwind. Kumo's versioned components and CSS can conflict with host styling and layout assumptions, so the source remains isolated under `vendor/cloudflare-kumo/`; no package dependency, global stylesheet, route, or runtime import was added to the host app.

## Separate source categories

The 49 `./components/*` npm export paths are distinct Kumo component entrypoints. Some entrypoints export multiple named components. The source tree's `src/primitives/` contains generated Base UI re-export modules and a barrel; the official installation docs list 37 Base UI primitive components, while the package currently includes 40 granular primitive export paths. These are different counting units. The stubs forward to `@base-ui/react` and are not Kumo-authored implementations.

The three directories under `source/src/blocks/` contain higher-level CLI-copy compositions. Kumo's official docs distinguish blocks from versioned components: block code is copied into the adopter's app and is owned/customized there. Preserve these blocks as their own category; do not count them as npm components or Base UI primitives.
