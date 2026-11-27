# Solid Glass for shadcn/ui

This source group preserves the official registry’s theme stylesheet, 12 Solid Glass-authored agent UI components, and the Agent Workspace block. Each registry item remains separate under [`vendor/solid-glass/installed/`](../../../vendor/solid-glass/installed/), and all 14 hosted item manifests are preserved under `vendor/solid-glass/registry/items/`.

The upstream repository also contains 63 Base Nova shadcn UI reference files. These are kept separately under [`vendor/solid-glass/base-nova/`](../../../vendor/solid-glass/base-nova/), excluding the 12 registry-owned Solid Glass components so those sources are not duplicated. Their MIT/source notices are preserved in [`NOTICE.md`](../../../vendor/solid-glass/NOTICE.md).

Browse the [source catalog](../../../vendor/solid-glass/CATALOG.md) and the [dependency notes](../../../vendor/solid-glass/DEPENDENCIES.md). Upstream specifies React 19, Tailwind CSS 4, and shadcn/ui Base UI (`base-nova`). This repository is a React/MUI application without Tailwind, so Solid Glass is isolated and not wired into the app. The registry’s external dependencies on standard shadcn components such as Button, Dropdown Menu, Popover, and Kbd remain explicit in its manifests; the reference files are available in the separate Base Nova folder.

The group uses the supplied installation form, such as `npx shadcn@latest add deeplethe/solid-glass/status-glyph`. Upstream docs: [installation](https://deeplethe.github.io/solid-glass/docs/installation) and [agent workspace](https://deeplethe.github.io/solid-glass/blocks). See [`vendor/solid-glass/ATTRIBUTION.md`](../../../vendor/solid-glass/ATTRIBUTION.md) for revision and MIT attribution.
