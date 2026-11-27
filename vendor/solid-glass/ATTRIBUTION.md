# Solid Glass attribution

- **Upstream:** [deeplethe/solid-glass](https://github.com/deeplethe/solid-glass)
- **Upstream revision:** `6e8903e494a15491ceda38fafea5056c95a74d44` (`main`, retrieved 2026-11-27)
- **Registry index:** the exact upstream `registry.json` is preserved at `registry/registry.json`. All 14 installed item manifests were retrieved from the GitHub Pages registry at `https://deeplethe.github.io/solid-glass/r/<name>.json` and saved under `registry/items/`.
- **Registry scope:** the one theme stylesheet, 12 authored UI components, and one Agent Workspace block. Their source files are extracted at their upstream target paths under `installed/`.
- **Base Nova source reference:** 63 individual non-registry UI primitive files were copied unchanged from upstream `src/components/ui/` into `base-nova/`; the 12 registry-owned custom components were excluded from this reference copy.
- **License:** MIT; the upstream `LICENSE` and `NOTICE.md` are preserved. `NOTICE.md` attributes the Base UI/shadcn-origin files separately.

The Solid Glass registry manifests preserve `dependencies`, `registryDependencies`, `path`, and component source contents as published. No code was rewritten.
