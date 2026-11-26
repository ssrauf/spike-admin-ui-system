# Settings Customizer

The round **gear button** at the bottom-right of every page (bottom-left in RTL) opens the **Settings** drawer.
It reproduces the reference customizer (screenshots `144`, `145`, `146`) option for option, then adds a
"Design-system extras" group: more colours, a custom colour picker, font family, font size, language and an
image-spec overlay. Every change applies instantly with smooth 0.25 s transitions and is remembered across reloads.

| Piece | File |
|---|---|
| Gear button and drawer | `src/layouts/full/shared/customizer/Customizer.tsx` |
| Building blocks (`Section`, `OptionRow`, `OptionCard`, `ColorSwatch`) | `src/layouts/full/shared/customizer/CustomizerParts.tsx` |
| State, setters, persistence | `src/context/CustomizerContext.tsx` |
| Defaults and types | `src/config/theme.config.ts` (`DEFAULT_CUSTOMIZER`, `CustomizerState`) |
| Theme built from the state | `src/theme/createAppTheme.ts` |

## 1. Gear button (screenshot 144)

| Property | Value |
|---|---|
| Shape | 56 × 56 px circle, `primary.main` fill, white Tabler `IconSettings` (22 px, stroke 1.6) |
| Position | `position: fixed`, 25 px from the right, 15 px from the bottom, `zIndex: speedDial` |
| Shadow | `0 6px 16px` primary at 35 % opacity |
| Tooltip | "Settings", dark pill, placement top |
| Motion | The gear rotates 90° on hover (0.6 s ease) |

## 2. Drawer layout (screenshot 145)

| Property | Value |
|---|---|
| Width | 320 px (`LAYOUT.customizerWidth`), anchored right (left in RTL) |
| Header | 65 px tall, 16 px side padding, "Settings" 20 px / 600 and a close (×) button, then a divider |
| Body | Scrollable (`Scrollbar`), sections with 24 px padding top, 17 px bottom, title 16 px / 600 with 17 px gap |
| Option cards | Two per row, 62 px tall, white card with the soft `customizerOption` shadow, Solar icon plus 14 px label; the active card shows a primary icon and primary label |
| Colour swatches | Three per row, 25 px colour dot inside a card; the active swatch shows a white check mark |

## 3. Every option

| # | Section | Choices | State key | Default | What it changes |
|---|---|---|---|---|---|
| 1 | Theme Option | Light · Dark | `mode` | `light` | Palette mode: backgrounds, text, greys, shadows (see THEME_TOKENS.md) |
| 2 | Theme Direction | LTR · RTL | `direction` | `ltr` | Text direction. RTL mirrors the whole layout through `stylis-plugin-rtl`; the sidebar and gear move to the other side |
| 3 | Theme Colors | 6 original swatches | `activeTheme` | `BLUE_THEME` | Primary and secondary preset (reference colours) |
| 3b | More Colors *(extra)* | Indigo, Rose, Emerald, Amber, Slate, Crimson | `activeTheme` | — | Extra brand presets with a real accent secondary |
| 3c | Custom Color *(extra)* | Primary and secondary colour pickers, "Use custom colours" button | `customPrimary`, `customSecondary`, `activeTheme = 'CUSTOM_THEME'` | `#0085DB`, `#707A82` | Any brand colour; light and dark tints are derived automatically |
| 4 | Layout Type | Vertical · Horizontal | `layout` | `vertical` | Sidebar layout, or a top navigation bar under the header |
| 5 | Container Option | Boxed · Full | `isBoxed` | `true` | Boxed = 1200 px max-width container; Full = fluid width |
| 6 | Sidebar Type *(vertical only)* | Full · Collapse | `sidebarType` | `full` | 270 px sidebar, or the 87 px mini sidebar (expands on hover) |
| 7 | Card With | Border · Shadow | `cardStyle` | `shadow` | Cards use the soft shadow, or a 1 px divider border with no shadow |
| 8 | Theme Border Radius | Slider 4–24 px | `borderRadius` | `18` | Global radius of cards, buttons, chips and dialogs (inputs use half) |
| 9 | Font Family *(extra)* | Plus Jakarta Sans · Inter / System UI · System default | `fontFamily` | `plus-jakarta` | Font stack of the whole UI |
| 10 | Font Size *(extra)* | Slider 87.5–112.5 % | `fontScale` | `1` | Root font size, so the whole type scale and rem spacing grow or shrink |
| 11 | Language *(extra)* | English · 中文 · Français · العربية | `language` | `en` | i18next language (also available from the header flag menu). Arabic does not switch direction automatically; pick RTL in Theme Direction |
| 12 | Image Specs *(extra)* | Switch | `showImageSpecs` | `true` | Shows the slot id and export size on every empty image placeholder (hover a placeholder for the full specification) |
| 13 | Actions | Reset · Copy JSON | — | — | Reset restores `DEFAULT_CUSTOMIZER`. Copy JSON copies the current settings so you can paste them into `DEFAULT_CUSTOMIZER` to make them the new defaults |

The header also has shortcuts that write to the same state: the moon/sun button (`toggleMode`), the hamburger
(`toggleSidebar` on desktop, `toggleMobileSidebar` below 1200 px) and the flag menu (`language`).

## 4. Persistence

| What | Where |
|---|---|
| Customizer state | `localStorage['spike-ui-system:customizer:v1']`, saved with a short debounce on every change |
| Not persisted | `isMobileSidebarOpen`, `isSidebarHover` (transient UI state) |
| Welcome toast shown | `sessionStorage['spike-ui-system:welcome-shown']` (the "Welcome To Spike" toast appears once per browser session) |

To reset every user to new defaults, bump the version in `STORAGE_KEY` (for example `:v2`).

## 5. Using the state in your own components

```tsx
import { useCustomizer } from '@/context/CustomizerContext';

const MyToolbar = () => {
  const { state, set, patch, toggleMode, toggleSidebar, reset } = useCustomizer();
  return (
    <>
      <Button onClick={toggleMode}>{state.mode === 'dark' ? 'Light' : 'Dark'} mode</Button>
      <Button onClick={() => set('activeTheme', 'PURPLE_THEME')}>Purple</Button>
      <Button onClick={() => patch({ layout: 'horizontal', isBoxed: false })}>Wide horizontal</Button>
    </>
  );
};
```

Prefer theme keys (`'primary.main'`, `'background.paper'`) over reading `state` in components. They update
automatically when the customizer changes.

## 6. Recipes

**Change the default look for everyone.** Open Settings, choose the options, click **Copy JSON**, then paste the
values into `DEFAULT_CUSTOMIZER` in `src/config/theme.config.ts`.

**Add a colour preset.** Add an object to `THEME_PRESETS` in `src/theme/tokens/presets.ts` and its id to
`ThemePresetId`. With `original: true` it appears under Theme Colors, otherwise under More Colors.

**Add a new option.**

1. Add the field and its type to `CustomizerState` and a default to `DEFAULT_CUSTOMIZER`.
2. Read it in `createAppTheme.ts` (for theme-level effects) or in the component that needs it.
3. Add a `Section` with an `OptionRow` of `OptionCard`s (or a `Slider`, `Select` or `Switch`) to `Customizer.tsx`:

   ```tsx
   <Section title="Density">
     <OptionRow>
       <OptionCard label="Comfortable" icon="solar:maximize-square-line-duotone" active={state.density === 'comfortable'} onClick={() => set('density', 'comfortable')} />
       <OptionCard label="Compact" icon="solar:minimize-square-line-duotone" active={state.density === 'compact'} onClick={() => set('density', 'compact')} />
     </OptionRow>
   </Section>
   ```

**Hide the extras.** Delete sections 3b, 3c and 9–12 from `Customizer.tsx` to get a pixel-exact copy of the
reference drawer.
