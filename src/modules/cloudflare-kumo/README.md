# Cloudflare Kumo source group

This group preserves the official Cloudflare Kumo React library at the pinned v2.19.1 release. It is a source archive, not an integration into the host app. The host is React 19/MUI and does not include Tailwind; Kumo dependencies and global styles were not added.

Browse the [49-entrypoint component catalog](../../../vendor/cloudflare-kumo/CATALOG.md), the detailed [component use cases](../../../vendor/cloudflare-kumo/USE_CASES.md), [dependency and styling notes](../../../vendor/cloudflare-kumo/DEPENDENCIES.md), and [MIT attribution/source revision](../../../vendor/cloudflare-kumo/ATTRIBUTION.md).

## What is preserved

The upstream source package subtree is retained under `vendor/cloudflare-kumo/source/` with its original internal layout. The published npm package `@cloudflare/kumo@2.19.1` is kept separately in `vendor/cloudflare-kumo/npm-package/package/`, along with the original `.tgz` and registry metadata.

Within the source tree, Kumo-authored component implementations are under `source/src/components/` (49 npm entrypoint directories). Generated Base UI forwarding modules are under `source/src/primitives/`. The three upstream CLI-installed compositions—Delete Resource, Page Header, and Resource List—are under `source/src/blocks/`. These remain separate categories: Base UI exports are not described as Kumo implementations, and blocks are copy-and-own compositions rather than npm component entrypoints.

## Using Kumo in an application

The exact package name is `@cloudflare/kumo`. It supports granular imports such as `@cloudflare/kumo/components/button`. Its documented setup uses Tailwind v4 styles or, for non-Tailwind apps, the standalone compiled style entry. Review the upstream installation guide and the individual component's official documentation before integration, especially where a component is marked deprecated or has additional dependencies.

The [use-case guide](../../../vendor/cloudflare-kumo/USE_CASES.md) gives one practical ecommerce and portfolio scenario for every entrypoint, with a third app context where useful, and records important API or accessibility limitations. These examples are recommendations derived from the documented component behavior, not claims that they are upstream demos.
