# Lina ScrollArea use cases

The official Lina site describes a responsive scroll area with adaptive edge masks, touch-aware rendering, and desktop scrollbar interactions. Its examples include vertical and horizontal scrolling and a searchable timezone select. The placements below are practical recommendations for the preserved source, not additional features or demos supplied by this repository. Review [the catalog](CATALOG.md) and [dependency notes](DEPENDENCIES.md) before selecting a variant.

## Radix Adaptive Scroll Area — ecommerce filter panel

Use the Radix variant for a bounded product-category filter panel containing long lists of sizes, brands, colors, or availability options. The edge fades can hint that more filters continue beyond the visible viewport, while the Radix primitive provides the desktop scrollbar branch and the source switches to ordinary native overflow when touch is the primary input. It also fits an ecommerce product-result sidebar or a long product detail panel.

**Prerequisite:** The consumer should already use Radix/shadcn primitives or be prepared to supply the declared Radix dependency, Tailwind classes/theme tokens, and the `cn` helper. This component only supplies scroll UI; it does not implement filter state, product queries, or inventory logic.

Sources: [Radix registry item](https://lina.sameer.sh/r/lina-radix.json) · [Lina project docs](https://lina.sameer.sh/) · [Radix Scroll Area](https://www.radix-ui.com/primitives/docs/components/scroll-area)

## Base UI Adaptive Scroll Area — portfolio gallery or project timeline

Use the Base UI variant for a portfolio case-study page with a long project narrative, a vertically scrollable project list, or a horizontally overflowing thumbnail strip. The edge masks can signal additional content in a constrained gallery or timeline. It is the natural choice when the consuming app already uses Base UI rather than Radix primitives.

**Prerequisite:** The consumer needs `@base-ui-components/react`, Tailwind/shadcn styling tokens, and the local `cn` helper. The preserved source declares a `type` prop for scrollbar visibility; it does not provide portfolio content, gallery data, or persistence.

Sources: [Base UI registry item](https://lina.sameer.sh/r/lina-base.json) · [Lina project docs](https://lina.sameer.sh/) · [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
