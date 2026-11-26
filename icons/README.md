# Icons

This folder is the **icon reference** for the Spike Admin UI system. Use it to find the exact
name of any icon on any screen, copy it, swap it for another icon, or replace it with your own
artwork.

| File | What it is | Edit by hand? |
|---|---|---|
| [`ICON_CATALOG.md`](./ICON_CATALOG.md) | Every icon used in `src/`: preview, copyable name, area (sidebar, header, module…) and the files that use it | No (generated) |
| [`icon-names.txt`](./icon-names.txt) | Plain list of every used name, one per line, for quick copy/paste | No (generated) |
| [`icon-names.json`](./icon-names.json) | Same list as JSON, with files per icon, for scripts and agents | No (generated) |
| [`svg/solar/`](./svg/solar) · [`svg/tabler/`](./svg/tabler) | Standalone 24 × 24 SVG of every used icon (preview colour `#5A6A85`), handy for Figma or for briefing a designer | No (generated) |
| [`library/solar-all.txt`](./library/solar-all.txt) | **All** Solar icon names (about 10,000), so you can choose new ones offline | No (generated) |
| [`library/tabler-all.txt`](./library/tabler-all.txt) | **All** Tabler icons (about 6,500): React component name, id and category | No (generated) |
| `solar-usage.json` | Raw name to files map written by the Solar subset builder | No (generated) |

Regenerate everything after you add, remove or rename icons:

```bash
npm run docs:icons     # this folder
npm run icons:solar    # the offline Solar bundle (src/icons/solar/solar-subset.json)
npm run docs           # both, plus docs/IMAGE_SPECIFICATIONS.md
```

---

## 1. The two icon families

The reference UI (Spike Admin) uses two families, and this system keeps exactly the same split.

| Family | Used for | Style | Typical size | How to use |
|---|---|---|---|---|
| **Solar** (via Iconify) | Sidebar menu, header buttons, customizer, most card and stat icons | Mostly `*-line-duotone` (outline plus a 50 % opacity fill), sometimes `*-bold-duotone` or `*-linear` | Sidebar 24, header 22–24, cards 20–24 | `<SolarIcon icon="solar:bell-bing-line-duotone" size={24} />` |
| **Tabler** (React components) | Small glyphs: chevrons, close (×), dots menus, arrows, check marks, table actions | Outline, `stroke={1.5}` | 14–20 | `import { IconChevronDown } from '@/icons'` then `<IconChevronDown size={18} stroke={1.5} />` |

Always import icons from **`@/icons`** (`src/icons/index.ts`), never directly from a library. That
single barrel is what makes global replacement possible (section 4).

Colours follow `currentColor`. Set `color` on the icon or a parent (`sx={{ color: 'primary.main' }}`)
and it follows the active theme preset and dark mode automatically.

## 2. Find the icon on a screen

1. Open [`ICON_CATALOG.md`](./ICON_CATALOG.md) and search (Ctrl/Cmd + F) for the area,
   for example `sidebar`, `header`, `customizer` or a module id such as `dashboards`.
2. The **Files** column tells you which source file renders it. Sidebar icons are all in
   `src/layouts/full/vertical/sidebar/MenuItems.ts`.
3. Copy the **Name** column value exactly (including the `solar:` prefix for Solar icons).

## 3. Swap to a different library icon

**Solar:** change the string. Pick any name from [`library/solar-all.txt`](./library/solar-all.txt) or
browse visually at <https://icon-sets.iconify.design/solar/>.

```tsx
// before
<SolarIcon icon="solar:bell-bing-line-duotone" size={24} />
// after
<SolarIcon icon="solar:bell-line-duotone" size={24} />
```

The name **must be a plain string literal** (not built with template strings or variables),
because the offline subset builder finds icons by scanning for `"solar:…"` literals. The Vite
plugin rebuilds the subset automatically while `npm run dev` is running; otherwise run
`npm run icons:solar`.

**Tabler:** change the import. Pick a component name from
[`library/tabler-all.txt`](./library/tabler-all.txt) or <https://tabler.io/icons>
(`arrow-up-right` becomes `IconArrowUpRight`, and the filled style becomes `IconArrowUpRightFilled`).

## 4. Replace an icon everywhere with your own artwork

### Tabler icons (one edit, whole app)

1. Copy `src/icons/custom/ExampleIcon.tsx` to `src/icons/custom/IconHome.tsx` (use the exact
   Tabler component name you want to override).
2. Paste your SVG paths on a **24 × 24** grid. Keep `stroke={color}` / `fill` set to `currentColor`
   so theming keeps working.
3. In `src/icons/index.ts` add, **below** `export * from '@tabler/icons-react'`:

   ```ts
   export { default as IconHome } from './custom/IconHome';
   ```

   An explicit named export takes precedence over the star export, so every `<IconHome />` in the
   app now renders your artwork. No screen needs to change.

### Solar icons

Solar icons are referenced by name, so to use custom artwork either:

- **Option A (recommended):** create a React component in `src/icons/custom/` as above, export it
  from `@/icons`, and replace the `<SolarIcon icon="…"/>` usage (or the `icon:` field in
  `MenuItems.ts`) with your component.
- **Option B:** register your own Iconify collection, for example `brand:home`, with
  `addCollection()` in `src/icons/solar/SolarIcon.tsx`, and widen the `icon` prop type to accept it.

### Artwork specification for custom icons

| Property | Value |
|---|---|
| Canvas | 24 × 24 px, `viewBox="0 0 24 24"`, artwork within a 2 px safe margin (20 × 20 live area) |
| Stroke | 1.5 px, round caps and joins (matches Solar *line* and Tabler at `stroke={1.5}`) |
| Duotone fill | Secondary shapes filled with `currentColor` at `opacity="0.5"` (matches Solar *line-duotone*) |
| Colour | `currentColor` only, never hard-coded hex, so presets and dark mode apply |
| Format | Optimised SVG (run through SVGO), no embedded raster, no `<style>` blocks |
| Naming | Tabler-style PascalCase component (`IconBrandRocket`), or kebab-case file for Iconify (`brand-rocket`) |

## 5. The logo mark

The Spike rocket logo is a hand-drawn component, `src/icons/custom/SpikeLogoMark.tsx` (exported as
`SpikeLogoMark`). It uses the active primary colour, so it re-tints with each colour preset. To use
your own brand mark, replace the SVG in that file (keep the props). The sidebar and auth pages pick
it up automatically. The image specification for a raster logo is in
[`../docs/IMAGE_SPECIFICATIONS.md`](../docs/IMAGE_SPECIFICATIONS.md).
