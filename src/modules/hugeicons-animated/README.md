# Hugeicons Animated — source-pulled React icons

This folder contains individual animated icon components pulled from [enesgules/hugeicons-animated](https://github.com/enesgules/hugeicons-animated) through its official [shadcn registry](https://hugeicons-animated.com/docs/installation). The `.tsx` icon files are source files, not a hand-built recreation. They are kept separate by the categories in the supplied guide; no icon implementations have been merged into a single component.

The supplied guide names **26 icons in five categories**. All 26 names resolve in the public registry and are installed as individual files below. This is the supplied guide's complete list, not a mirror of every other icon in the larger upstream gallery.

## Categories and names

| Folder | Components |
| --- | --- |
| `navigation/` | `arrow-left-02`, `arrow-down-02`, `chevron-down`, `external-link`, `menu-01` |
| `notifications-feedback/` | `notification-03`, `alert-circle`, `circle-check`, `information-circle`, `sparkles` |
| `actions/` | `copy-01`, `clipboard-paste`, `delete-02`, `download-01`, `share-08` |
| `application-controls/` | `refresh`, `loading-03`, `search-01`, `settings-01`, `play`, `pause` |
| `accounts-communication/` | `user-add-01`, `login-01`, `logout-01`, `mail-01`, `message-01` |

Each category directory has its own `index.ts` for named exports, but each icon's editable implementation remains in its own `.tsx` file. Example:

```tsx
import { Notification03Icon } from '@/modules/hugeicons-animated/notifications-feedback';

<Notification03Icon size={24} aria-hidden />
```

Most icons animate on hover and accept `size`, `className`, ARIA attributes and standard outer `<div>` props. Icons that export an `*IconHandle` also support `ref.current?.startAnimation()` and `stopAnimation()`. The `loading-03` icon is an example of a state-controlled loop. Components respect reduced-motion preferences. Check each component's exported props and handle for its exact interface.

## Upstream source and licence

- Repository: https://github.com/enesgules/hugeicons-animated
- Official install guide: https://hugeicons-animated.com/docs/installation
- Registry namespace: `@hugeicons-animated` → `https://hugeicons-animated.com/r/{name}.json`
- Upstream revision recorded when installed: `cd1eeed1b51eac9aa65f58ef6663e49fc2310ca9`
- Licence: MIT; an upstream copy is kept at `vendor/hugeicons-animated/LICENSE`.
- Shared upstream animation helper: `src/lib/use-icon-animation.ts`.
- Small project compatibility helper required by the upstream components: `src/lib/utils.ts` (`cn`, using the project's existing `clsx` and `tailwind-merge` dependencies).

## Pull / update workflow

The root `components.json` maps the public registry namespace and source destinations. Run:

```bash
./scripts/install-hugeicons-animated.sh
```

The script uses the shadcn CLI for each group, then restores each icon file byte-for-byte from the corresponding upstream GitHub `icons/*.tsx` file. This second step is necessary because the CLI rewrites numeric SVG path geometry in these files. The script is scoped to the 26 icons listed above; if a later request supplies more icons, add their upstream names to the appropriate group in the script and preserve each as its own source file.

## For future component requests

When a component is supplied with a repository or registry, retrieve that source and keep its original component file. Do not recreate it from screenshots or merge it into another component. Group source files by their original category. If a private repository cannot be accessed, note that it could not be pulled and skip it rather than approximating it.
