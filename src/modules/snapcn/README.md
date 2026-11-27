# Snapcn Free Remotion Components

This group preserves the official free Snapcn registry as separate files: 63 free scene components and 3 shared UI registry entries. The source files are stored under [`vendor/snapcn/installed/`](../../../vendor/snapcn/installed/); each component stays in its own TSX file at the registry target path. The individual registry manifests and the two free/shared index manifests are also retained.

Browse the [categorized component catalog](../../../vendor/snapcn/CATALOG.md) and the deduplicated [dependency list](../../../vendor/snapcn/DEPENDENCIES.md). Snapcn’s `snap-cn-ui` core and the `caret` and `input` helpers are kept in their own upstream target paths under `installed/`.

These are Remotion scenes, not page widgets for the host MUI application. The existing app does not include Remotion, so the components are isolated under `vendor/` and no dependencies or routes were added. Use them in a separate Remotion project with the `@/` alias in both TypeScript and `remotion.config.ts`, plus a compatible `components.json`. Individual items can be installed using the upstream shadcn command, for example `npx shadcn@latest add @snapcn/text-reveal`.

Upstream docs: [installation](https://snapcn.dev/docs/getting-started/installation) and [component catalog](https://snapcn.dev/docs/components). See [`vendor/snapcn/ATTRIBUTION.md`](../../../vendor/snapcn/ATTRIBUTION.md) for source revision and license.
