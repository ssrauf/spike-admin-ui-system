# CommerCN dependencies and compatibility

The 12 preserved registry manifests declare empty `registryDependencies` and npm `dependencies` arrays. That does not make them dependency-free: each TSX file imports existing shadcn-style project primitives and/or utilities directly. The source and original import paths are preserved exactly.

## Source imports

| Imported module | Used by | Requirement |
|---|---|---|
| `@/components/ui/button` | Carts, order, product detail/cards, promo banners | A compatible shadcn Button component at this path. |
| `@/components/ui/card` | Carts, order, product cards, review | A compatible shadcn Card component and the named subcomponents used by each file. |
| `@/components/ui/field` | Checkout | The shadcn Field primitives. |
| `@/components/ui/input` | Checkout | A shadcn Input component. |
| `@/components/ui/label` | Checkout | A shadcn Label component. |
| `@/components/ui/radio-group` | Checkout | A shadcn RadioGroup component. |
| `@/components/ui/select` | Checkout | A shadcn Select component. |
| `@/components/ui/badge` | Order | A shadcn Badge component. |
| `@/lib/utils` | Cart 01, order, product cards, product detail, promo banners | The project’s `cn` class-name helper. |
| `lucide-react` | Most blocks | Icons imported by the exact source file. |
| `react` | Client-state blocks | React and the APIs used by the source (such as `useState`). |

All items use Tailwind utility classes. The supplied guide says to start from an existing React app with shadcn/ui configured. These source files are not self-contained in a bare MUI app; this repository’s Vite host does not include Tailwind or the referenced shadcn primitives. The files remain isolated under `vendor/commercn/` and no dependencies or host-app code were changed.

## Installation source

The user-provided instructions use the individual JSON routes, for example:

```bash
npx shadcn@latest add "https://commercn.com/r/checkout-01.json"
```

The exact requested routes are listed in [`CATALOG.md`](CATALOG.md) and retained locally. The current CommerCN home page also advertises the newer package-style command `npx shadcn-ui@latest add @commercn/cart`; this vendor group does not substitute that newer alias for the user-requested per-block JSON manifests.

## UI-only boundary

These blocks provide UI and limited local React state, not a complete commerce implementation. Cart persistence, product/catalog APIs, validation, promotions, order state, inventory, checkout submission, payment processing, and backend services must be supplied by the consuming application. Per-block limitations and practical placements are documented in [`USE_CASES.md`](USE_CASES.md).
