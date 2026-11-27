# Liquid Glass

The upstream registry supplies one React component source file. It is preserved at [`components/ui/liquid-glass.tsx`](components/ui/liquid-glass.tsx) without rewriting or splitting; the registry manifest and MIT attribution are in [`vendor/liquid-glass/`](../../../vendor/liquid-glass/ATTRIBUTION.md).

It exports `LiquidGlass` and `LiquidGlassProps`. The source uses React hooks and the browser WebGL2 API, with no extra npm dependencies. It respects reduced-motion preferences and falls back to static typography if WebGL2 is unavailable.

This app has no Tailwind CSS layer. The component is isolated and not wired into the MUI interface; class-based sizing/position utilities need Tailwind in the consuming host, or equivalent host styles, for the wrapper and canvas layout. Give its parent a defined size as described in the upstream README.
