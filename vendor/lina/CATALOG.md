# Lina adaptive ScrollArea catalog

The two registry variants are kept separate because they wrap different primitive libraries. Each variant has its own raw manifest and its own copy of the hook included by that manifest. File bytes are extracted directly from `files[].content`; no source component is merged or rewritten.

## Radix UI variant

| Field | Preserved value |
|---|---|
| Registry name / title | `lina-radix` / **Radix Adaptive Scroll Area** |
| Registry type | `registry:ui` |
| Official registry URL | [lina-radix.json](https://lina.sameer.sh/r/lina-radix.json) |
| Declared primitive | `@radix-ui/react-scroll-area` |
| Exports | `ScrollArea`, `ScrollBar` |
| Raw manifest | [`radix/registry.json`](radix/registry.json) |

| Registry source path | Local exact file |
|---|---|
| `registry/radix-ui/scroll-area.tsx` | [`radix/files/registry/radix-ui/scroll-area.tsx`](radix/files/registry/radix-ui/scroll-area.tsx) |
| `hooks/use-has-primary-touch.tsx` | [`radix/files/hooks/use-has-primary-touch.tsx`](radix/files/hooks/use-has-primary-touch.tsx) |

## Base UI variant

| Field | Preserved value |
|---|---|
| Registry name / title | `lina-base` / **Base UI Adaptive Scroll Area** |
| Registry type | `registry:ui` |
| Official registry URL | [lina-base.json](https://lina.sameer.sh/r/lina-base.json) |
| Declared primitive | `@base-ui-components/react` |
| Exports | `ScrollArea`, `ScrollBar`, and the source-declared `ScrollAreaContextProps` type |
| Raw manifest | [`base/registry.json`](base/registry.json) |

| Registry source path | Local exact file |
|---|---|
| `registry/base-ui/scroll-area.tsx` | [`base/files/registry/base-ui/scroll-area.tsx`](base/files/registry/base-ui/scroll-area.tsx) |
| `hooks/use-has-primary-touch.tsx` | [`base/files/hooks/use-has-primary-touch.tsx`](base/files/hooks/use-has-primary-touch.tsx) |

Both implementations accept `maskHeight` (default `30`), `maskClassName`, and `viewportClassName`, and export the `ScrollArea`/`ScrollBar` components. There is a source-level API difference despite the upstream README's broad statement that the variants share the same API: the Radix source uses the primitive's `scrollHideDelay` prop (default `0`), while the Base UI source declares a `type` prop (`auto`, `always`, `scroll`, or `hover`, default `hover`). Preserve the chosen variant's original contract rather than assuming these props are interchangeable.

See [Dependencies](DEPENDENCIES.md) before using either source tree and [Use cases](USE_CASES.md) for suggested placements.
