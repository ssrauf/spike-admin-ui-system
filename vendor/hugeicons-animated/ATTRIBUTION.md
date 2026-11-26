# Hugeicons Animated attribution

The individual React icon components in `src/modules/hugeicons-animated/` are source-pulled from **Hugeicons Animated**, by Enes Gules.

- Upstream repository: https://github.com/enesgules/hugeicons-animated
- Official shadcn install docs: https://hugeicons-animated.com/docs/installation
- Licence: MIT; the original licence text is copied to [`LICENSE`](./LICENSE).
- Upstream revision at import time: `cd1eeed1b51eac9aa65f58ef6663e49fc2310ca9`.
- The icons' SVG drawings derive from the free Hugeicons set, which the upstream project identifies as MIT-licensed.

The components were pulled through the shadcn registry, then restored from the corresponding upstream `icons/*.tsx` source files to preserve SVG geometry byte-for-byte. Each individual file remains separately editable under `src/modules/hugeicons-animated/<category>/`. `src/lib/use-icon-animation.ts` is the registry's shared animation helper.
