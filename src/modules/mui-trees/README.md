# Module: mui-trees — MUI SimpleTreeView pages

## Pages

| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/mui-trees/simpletree/simpletree-items` | `pages/SimpleTreeItemsPage.tsx` | 105 | full |
| `/mui-trees/simpletree/simpletree-selection` | `pages/SimpleTreeSelectionPage.tsx` | 106 | full |
| `/mui-trees/simpletree/simpletree-expansion` | `pages/SimpleTreeExpansionPage.tsx` | 107, 108 | full |
| `/mui-trees/simpletree/simpletree-customization` | `pages/SimpleTreeCustomizationPage.tsx` | 109 | full |
| `/mui-trees/simpletree/simpletree-focus` | `pages/SimpleTreeFocusPage.tsx` | 110 | full |

## Screenshot analysis

### 105 — Items / basic and item-click trees

- Layout: Full Spike Admin shell with the TreeView sidebar group expanded and `Items` highlighted. The page content uses the standard `SimpleTreeView` breadcrumb card, followed by two stacked white demo cards. At the reference viewport the main content begins around x=416; the first card is approximately 936px wide and 378px tall, with a 20px gap before the second card.
- Elements: The breadcrumb title is `SimpleTreeView`, with `Home • SimpleTreeView` on the right. The first card title is `Basic Treeview`; its tree shows `Data Grid` expanded and the children `@mui/x-data-grid`, `@mui/x-data-grid-pro`, and `@mui/x-data-grid-premium`, followed by collapsed `Date and Time Pickers`, `Charts`, and `Tree View`. `Date and Time Pickers` is the selected light-primary row. The second card title is `Itemclicks Treeview`; it shows `Last clicked item: grid`, then the same tree with `Data Grid` selected and expanded. Tree rows are approximately 24px high with 13px labels, compact chevron icons, and a 16px code glyph in each card header.
- Interactions: Clicking an item in the second tree updates the selected row and the `Last clicked item` text. Parent rows expand and collapse through their chevron/content interaction.
- Images: No page-owned image slots; shell avatar and flag assets are owned by the admin shell.

### 106 — Selection / multiselect and checkbox selection

- Layout: Full admin shell with `Selection` highlighted under TreeView. The breadcrumb is followed by `MultiSelect Treeview` and `CheckboxSelection` cards, each approximately 379px tall with a 20px vertical gap. The second card continues below the viewport, matching the reference crop.
- Elements: The first card displays the four-level tree with `Data Grid` expanded and its row selected in a pale primary tint. The second card repeats the tree with `Data Grid` expanded and native MUI tree checkboxes before each row; the visible roots are `Data Grid`, `Date and Time Pickers`, `Charts`, and `Tree View`, with the three Data Grid children visible.
- Interactions: The first tree supports multi-selection. The second tree supports checkbox selection and updates its controlled selected-id array; parent and child rows can be toggled independently through the MUI X tree model.
- Images: No page-owned image slots.

### 107 — Expansion / collapse-all and set-item-expansion controls

- Layout: Full admin shell with `Expansion` highlighted under TreeView. The first card is approximately 418px tall because its control sits above the tree; the second card begins 20px below and continues below the viewport.
- Elements: The first card title is `Expansion Treeview`; a pale-primary `Collapse all` button sits above a tree with `Data Grid` expanded and the same three package children. The second title is `SetItemExpansion`; two pale-primary buttons read `Expand Data Grid` and `Collapse Data Grid`, followed by a collapsed `Data Grid` row, `Date and Time Pickers`, `Charts`, and `Tree View`.
- Interactions: `Collapse all` clears the controlled expanded-item array. The two set-item buttons expand or collapse only the `Data Grid` branch, while normal tree expansion remains available.
- Images: No page-owned image slots.

### 108 — Expansion / scrolled state after expanding Data Grid

- Layout: Same `/mui-trees/simpletree/simpletree-expansion` route as screenshot 107, captured after vertical scrolling so the lower `SetItemExpansion` card is centered and the upper card is partially clipped. The shell header and the expanded TreeView sidebar remain visible.
- Elements: The visible lower card contains `Expand Data Grid` and `Collapse Data Grid`; `Data Grid` is expanded and shows `@mui/x-data-grid`, `@mui/x-data-grid-pro`, and `@mui/x-data-grid-premium`, then collapsed `Date and Time Pickers`, `Charts`, and `Tree View`. The card title and right-side code glyph remain visible.
- Interactions: Clicking `Expand Data Grid` reproduces the expanded state shown in this capture; clicking `Collapse Data Grid` returns the collapsed state seen in 107. The route is intentionally shared by both screenshots.
- Images: No page-owned image slots.

### 109 — Customization / custom icons and custom tree item

- Layout: Full admin shell with `Customization` highlighted under TreeView. The page is captured slightly scrolled: the top of the chart navigation is clipped, but the TreeView group and the `SimpleTreeView` breadcrumb remain visible. Two stacked cards begin at approximately y=228 and y=625 in the full capture.
- Elements: `CustomIcons Treeview` uses a dark square minus icon for expanded `Data Grid`, dark square plus icons for collapsed roots, and small outlined x-like end icons for the three package leaves. `Tree View` has the pale selected-row tint. `CustomTreeItem` shows `Amelia Hart` with a blue A circle, `Bailey Monroe` with a blue B circle and expanded children `Freddie Reed` (F) and `Georgia Johnson` (G).
- Interactions: Custom expansion slots retain normal parent-row expand/collapse behavior. The people tree keeps Bailey expanded by default and can be collapsed or opened through its custom row content.
- Images: No page-owned image slots; the circular initials are CSS/MUI content, not images.

### 110 — Focus / focus-item trigger

- Layout: Full admin shell with `Focus` highlighted under TreeView. The breadcrumb is followed by one approximately 419px-tall `FocusItem Treeview` card; the rest of the viewport is page background.
- Elements: A pale-primary `Focus pickers item` button appears above four collapsed rows: `Data Grid`, `Date and Time Pickers`, `Charts`, and `Tree View`. The initial selected row is `Data Grid`, tinted with the primary-light fill. The header includes the standard code glyph.
- Interactions: Clicking the button selects the `Date and Time Pickers` row; clicking any tree item updates the selected row. Parent rows still expand and collapse through the regular SimpleTreeView keyboard and pointer interactions.
- Images: No page-owned image slots.

## Components

| Component | File | Used on | Customise |
|---|---|---|---|
| `TreePrimitives` | `components/TreePrimitives.tsx` | All five pages | Change `TREE_ROW_HEIGHT`, `treeSx`, shared cards, soft buttons, labels, or the recursive `TreeNodes` renderer. |
| `SimpleTreePageLayout` | `components/SimpleTreePageLayout.tsx` | All five pages | Adjust the shared `PageContainer`, breadcrumb title, and card spacing. |
| `SimpleTreeItemsPage` | `pages/SimpleTreeItemsPage.tsx` | 105 | Tune basic selected item or click-tracking state. |
| `SimpleTreeSelectionPage` | `pages/SimpleTreeSelectionPage.tsx` | 106 | Tune controlled multi-select and checkbox state. |
| `SimpleTreeExpansionPage` | `pages/SimpleTreeExpansionPage.tsx` | 107, 108 | Tune expansion defaults and button actions. |
| `SimpleTreeCustomizationPage` | `pages/SimpleTreeCustomizationPage.tsx` | 109 | Tune custom icon slots and person initials. |
| `SimpleTreeFocusPage` | `pages/SimpleTreeFocusPage.tsx` | 110 | Tune focus trigger and selected item state. |
| `treeData` | `data/treeData.ts` | All pages | Change labels or add tree branches while retaining typed data. |

## Customisation notes

All route content uses MUI palette tokens (`primary.light`, `primary.main`, `text.primary`, `text.disabled`, `divider`, `background.paper`, and `action.hover`) so the cards, selected rows, custom glyphs, and initials adapt to the active theme, dark mode, and RTL direction. The only fixed dimensions are named or documented measured layout values: 24px tree rows, approximately 378–419px demo cards, and 20px card spacing. No page-owned image is visible in screenshots 105–110, so `images.ts` intentionally exports an empty registry; shell avatar and language flag slots remain owned by the core shell.
