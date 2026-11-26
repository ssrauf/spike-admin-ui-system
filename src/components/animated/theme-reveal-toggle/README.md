# Theme Reveal Toggle — the animated light / dark mode switch

| | |
|---|---|
| **Component name** | `ThemeRevealToggle` |
| **Purpose** | Switch the whole app between **light mode** and **dark mode** |
| **Effect** | Sun ⇄ moon icon morph **plus** an organic, blob-shaped page "reveal" wipe that starts from a different screen position every time |
| **Import** | `import { ThemeRevealToggle } from '@/components/animated';` |
| **Needs** | Inside `<CustomizerProvider>` (it reads and writes `state.mode`) |
| **Live demo** | Route `/extras/theme-reveal-toggle` (page: `src/modules/extras/pages/ThemeRevealTogglePage.tsx`) |
| **Source of the effect** | "Theme toggle" by **000h / Cojeev**, MIT licence, <https://cojeev.com/ui/docs/theme-toggle/> |
| **New npm dependencies** | `motion`, `@radix-ui/react-slot`, `class-variance-authority`, `clsx`, `tailwind-merge` (no Tailwind setup is needed; its CSS is plain CSS shipped inside the file) |

## What the user sees

1. **The button** is a small ghost pill with a 22 px icon and a label ("Light" / "Dark"). It is a real
   switch (`role="switch"`, `aria-checked`), keyboard accessible, with the title "Switch to dark theme".
2. **Icon animation (≈ 0.2–0.4 s).** Light → dark: the sun's circle morphs into a crescent moon, the 8
   rays retract one after another (15 ms apart) and the glyph tilts −12°. Dark → light plays in reverse.
3. **Page reveal (≈ 1.2–1.4 s).** The new theme is revealed through a soft 12-lobed blob that grows from
   a start point until it covers the whole viewport. The edge wobbles slightly (random phase), easing is
   `cubic-bezier(.42, 0, .18, 1)`. The start point is picked from nine zones (4 corners, 4 edge middles,
   centre) with ±3.5 % jitter and is never the same zone twice in a row. The toggle itself stays visible
   and keeps its own colours while the blob passes over it.
4. **Instant fallback.** Browsers without the View Transitions API, users with the OS "reduce motion"
   setting, hidden tabs, and a resize or scroll in the middle of a reveal all switch the theme at once.

## How it is wired (files in this folder)

| File | Role |
|---|---|
| `ThemeRevealToggle.tsx` | **Our wrapper.** Renders the toggle and keeps `<html data-mode>` and the customizer `state.mode` in sync both ways. Exports `ThemeRevealToggle` and `useThemeRevealSync`. Edit this file for app-specific behaviour. |
| `vendor/cojeev-theme-toggle.tsx` | **The original single-file component** (button, icon morph, `applyTheme()` reveal, CSS). Third-party, MIT, kept as delivered. Only the settings listed below should be changed in here. |
| `README.md` | This document. |

`src/components/animated/index.ts` re-exports the component so pages import from `@/components/animated`.

### Flow of one click

```
click ─► ThemeToggle.onModeChange(next, {origin})
      ─► applyTheme(next, false, undefined, {origin})            (vendor)
           ├─ document.startViewTransition(() => html.dataset.mode = next)
           └─ animates clip-path on the root view (blob grows)
      ─► MutationObserver on <html data-mode>                    (wrapper)
      ─► flushSync(() => customizer.set('mode', next))           MUI theme repaints before the "after" snapshot
```
Changing the mode some other way (header moon/sun button, Settings drawer, saved setting at start-up)
only runs the reverse direction: customizer `mode` → `data-mode` + `dark` class, with no animation.

## Customising

| I want to… | Change |
|---|---|
| Make the reveal faster or slower | `applyTheme` in the vendor file: `duration = 1.2 + Math.random() * .18` (seconds) |
| Change the easing | same function: `ease: [.42, 0, .18, 1]` |
| Make the blob rounder or wobblier | `themeRevealPath`: the `.12` and `.065` factors control the lobes (set both to 0 for a perfect circle) |
| Always start from the toggle button / a fixed point | pass `origin` yourself: `applyTheme('dark', false, undefined, { origin: { x: 960, y: 40 } })` (replace the `onModeChange` in the wrapper) |
| Change where the reveal may start | `variedThemeOrigin`: the `zones` list of `[x, y]` fractions |
| Hide the text label | `<ThemeRevealToggle showLabel={false} />` |
| Custom label | `<ThemeRevealToggle label="Appearance" />` |
| Icon-only on phones | `<ThemeRevealToggle responsive />` |
| Change button colours / size | the `.v-theme-toggle` rules inside `COJEEV_CSS` at the bottom of the vendor file |
| Disable all the library's motion for everyone | `localStorage.setItem('v-motion', JSON.stringify({ mode: 'off' }))` before load |
| Replace the header's plain moon/sun button with this one | in `src/layouts/full/vertical/header/Header.tsx` swap the exported `ThemeToggle` for `<ThemeRevealToggle showLabel={false} />` (not done by default: the header is matched to the reference screenshots) |

## Requirements and limits

* The reveal needs the View Transitions API (Chrome/Edge 111+, Safari 18+, Firefox 144+); elsewhere it falls back to an instant switch.
* The toggle must be mounted for `data-mode` and the customizer to stay in sync; it can be mounted anywhere (e.g. in a page or the header).
* The vendor file is large (≈ 3,300 lines, mostly its shared motion engine and CSS). It is lazy-loaded with the page that uses it.
