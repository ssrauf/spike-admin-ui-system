# mindmapcn — exact registry pull

This module preserves the component file supplied by the official mindmapcn shadcn registry. It was installed with the guide's command and then restored byte-for-byte from the registry manifest so the source is unchanged.

## Source layout

- `components/ui/mindmap.tsx` — the original registry file, as one component package with the exports `MindMap`, `MindMapControls`, and `useMindMap` (plus `MindMapRef` and `MindMapMarkdownParser` types). The upstream registry publishes these together in one file, so this module preserves that packaging rather than splitting or rewriting it.
- `components/ui/index.ts` — a small export barrel only; the implementation remains in `mindmap.tsx`.
- `vendor/mindmapcn/mindmap.registry.json` — the registry manifest as served during import.
- `vendor/mindmapcn/LICENSE` and `ATTRIBUTION.md` — upstream licence and source credit.

Import from this folder:

```tsx
import { MindMap, MindMapControls, useMindMap } from '@/modules/mindmapcn/components/ui';
```

## Pull command and dependencies

The supplied install method is:

```bash
npx shadcn@latest add https://mindmapcn.vercel.app/mindmaps/mindmap.json
```

It installs `mind-elixir`, `lucide-react`, and `@zumer/snapdom`. This repo pins `mind-elixir` to the upstream project's compatible `^5.15.0` range; the CLI's unpinned install resolved v6, whose typings do not match this registry snapshot. No implementation code was changed to work around that mismatch.

## Host-framework note

The original is designed for Tailwind CSS and shadcn/ui, while this repo's app uses MUI and does not enable Tailwind. The exact component source type-checks here, but its Tailwind utility classes will need Tailwind in a consuming app for the original controls styling. It is kept isolated and is not wired into the MUI pages or given a hand-built visual substitute.

## Provenance

The deployment endpoint in the provided install guide is the source of truth for this import: `https://mindmapcn.vercel.app/mindmaps/mindmap.json`. The public project is `https://github.com/SSShooter/mindmapcn`, MIT licensed. The current GitHub `master` source differs from the deployed registry snapshot; the registry snapshot was retained to honor the exact installation guide supplied by the user.
