# Module: extras — components added beyond the Spike screenshots

These pages and components are **not** replicas of reference screenshots. They are reusable building blocks
added by this repository. Each one is named, documented in its own folder and demoed on a page here.

## Pages
| Route | Page file | Component |
|---|---|---|
| `/extras/theme-reveal-toggle` | `pages/ThemeRevealTogglePage.tsx` | **ThemeRevealToggle**: animated light / dark mode switch |

There is no sidebar menu entry (the sidebar is matched to the screenshots); open the URL directly.

## Components
| Name | Where | What it is |
|---|---|---|
| `ThemeRevealToggle` | `src/components/animated/theme-reveal-toggle/` | Light/dark mode switch: sun⇄moon icon morph plus an organic blob-shaped page reveal that starts from a different screen position each time. Full description and customising table: `README.md` in that folder. |

## Adding another extra component
1. Put the component in `src/components/<group>/<kebab-name>/` with its own `README.md` that gives it a **name**,
   states its **purpose** and **effect**, and lists how to customise it.
2. Export it from the group's `index.ts` (for animated ones: `src/components/animated/index.ts`).
3. Add a demo page in `pages/` and one route in `routes.tsx`.
4. Add a row to the table above and to `docs/COMPONENTS.md` → "Extra components".
5. Run `npm run docs`, type-check, commit and push.
