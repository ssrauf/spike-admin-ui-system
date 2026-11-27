# shadcn-animated

This module documents a source-pulled group of the upstream **shadcn-animated** React components. The 14 installable components remain separate and unmodified under [`vendor/shadcn-animated/packages/ui/src/components/`](../../../vendor/shadcn-animated/packages/ui/src/components/). Two package support primitives (`dialog.tsx` and `hover-card.tsx`), the shared utility, and the exact install registry are kept as separate files in the same upstream-style tree.

Browse the [categorized source catalog](../../../vendor/shadcn-animated/CATALOG.md), [dependency notes](../../../vendor/shadcn-animated/DEPENDENCIES.md), and [MIT attribution](../../../vendor/shadcn-animated/ATTRIBUTION.md).

## Components

Upstream registry items: Accordion, Button, Checkbox, Collapsible, FAB Menu, Hover Image, Icon Toggle, Image Card, Navigation Button, Radio Group, Select, Sheet, Switch, and Tabs. Each keeps its own original TSX file; the local catalog groups them by UI role without changing upstream packaging.

## Using the upstream installer

The project documents installing the CLI package and adding individual items with commands such as `npx shadcn-animated add button checkbox tabs`. The exact published `shadcn-animated@1.10.0` manifest and README are preserved in `vendor/shadcn-animated/npm-package/`. Check the upstream installation guide and the selected component's declared dependencies before use.

These sources assume a Tailwind CSS and shadcn/ui setup, with dependencies such as Base UI React, `clsx`, `tailwind-merge`, and sometimes Motion or Lucide React. The current app is a React/MUI app without Tailwind or Base UI, so this group is intentionally archived and is not imported into the app, compiled as an application module, or installed as a root dependency.
