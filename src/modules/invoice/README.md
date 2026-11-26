# Module: invoice — Invoice app + Roll Base Access (RBAC)

## Pages
| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/apps/invoice/list` | `pages/InvoiceListPage.tsx` | 012, 042 | full |
| `/apps/invoice/detail/:id` | `pages/InvoiceDetailPage.tsx` | 013, 043 | full |
| `/apps/invoice/create` | `pages/InvoiceCreatePage.tsx` | 014, 044 | full |
| `/apps/invoice/edit/:id` | `pages/InvoiceEditPage.tsx` | 015 | full |
| `/theme-pages/casl` | `pages/RollbaseAccessPage.tsx` | 016, 045 | full |

## Screenshot analysis
### 012 — Invoice List, compact sidebar
- Layout: Existing full admin shell; content starts to the right of the sidebar with a rounded white `Invoice List` breadcrumb card, followed by one white list card.
- Elements: Four equal summary tiles read `Total / 7 Invoices`, `Shipped / 3 Invoices`, `Delivered / 3 Invoices`, and `Pending / 1 Invoices`; search field reads `Search`; blue `New Invoice` button; table headings are `Id`, `Bill From`, `Bill To`, `Total Cost`, `Status`, `Action`; rows 101–107 use the exact bill names and 90 totals from the capture; statuses are blue Shipped, green Delivered, and amber Pending; action icons are edit, view, delete.
- Interactions: Search filters by id, bill names, or status. New Invoice, edit, and view controls navigate to the corresponding routes. Row checkboxes and delete icons are present for future backend behavior.
- Images: No page-specific image; shell avatar and branding are owned by the full layout.

### 013 — Invoice Detail, compact sidebar
- Layout: White breadcrumb card, then a single large white detail card. Header has `# 101`, outlined date chip, centered Spike Admin mark/name, and blue `Shipped` chip.
- Elements: Two bordered address cards (`From :` and `To :`) with emails, addresses, and phone numbers; item table with `Courge`, `10`, `9`, `90`; pale primary-light totals panel showing `Sub Total: 90`, `Vat: 9`, `Grand Total: 99`; `Edit Invoice` and `Back to Invoice List` buttons.
- Interactions: Edit and back buttons navigate; logo is an image slot.
- Images: `invoice.detail.brand-logo` at 26×30 CSS px, exported at 52×60.

### 014 — Create Invoice, compact sidebar
- Layout: The create capture omits a breadcrumb card: editor card begins directly below the shell header.
- Elements: `# 108`, `Cancel`, `Create Invoice`; `Order Status` set to `Pending`; `Order Date` is `Tuesday, November 24, 2026`; blank `Bill From`, `Bill To`, `From Address`, and `Bill To Address` fields; `Items Details :`; one blank item row with `Item Name`, `Unit Price` 0, `Units` 0, `Total Cost` 0, and add/delete actions; `Add Item`; pale totals panel with all values 0.
- Interactions: Status select changes the status; all text/number fields are editable; Add Item appends a row; line totals and subtotal/VAT/grand total recalculate; remove keeps at least one row; Cancel and Create Invoice buttons are wired as visual controls.
- Images: None.

### 015 — Edit Invoice
- Layout: Header, rounded `Edit Invoice` breadcrumb card, and populated editor card. Existing values are shown in a two-column form.
- Elements: `# 101`, `Save`, `Cancel`; `Order Status` set to `Shipped`; the same date; `PineappleInc.`, `Redq Inc.`, `Ganesh glory,Godrej garden city,Ahmedabad.`, and `Godrej garden city,Ahmedabad.`; item row `Courge`, `10`, `9`, `90`; totals `90`, `9`, `99`.
- Interactions: Status, fields, item controls, and save/cancel controls are interactive.
- Images: None.

### 016 — Rollbase Access, compact sidebar
- Layout: Full shell with rounded `Rollbase Access` breadcrumb card and one permission card titled `Permission Base Access with CASL`.
- Elements: Role pills `Admin`, `Manager`, `Subscriber`; Admin is selected blue; pale primary-light capability band reads `CanEdit` and `CanDelete`; five address rows each have `Can-edit` and `Can-delete` chips.
- Interactions: Role pills switch selected state while preserving the permission list.
- Images: None.

### 042 — Invoice List, expanded sidebar
- Layout: Same route and content as 012, but the shell has a taller/expanded Apps navigation list. The page body remains the four-tile invoice list and visible rows 101–107.
- Elements: Same exact summary counts, table labels, row values, status chips, and actions as 012.
- Interactions: Same as 012.
- Images: None.

### 043 — Invoice Detail, expanded sidebar
- Layout: Same route and invoice detail content as 013 with the expanded Apps sidebar.
- Elements: Same #101 header, Spike Admin brand slot, address cards, Courge line item, totals, and navigation buttons.
- Interactions: Same as 013.
- Images: `invoice.detail.brand-logo`.

### 044 — Create Invoice, expanded sidebar
- Layout: Same no-breadcrumb create form as 014 with the expanded Apps sidebar.
- Elements: Same blank fields, pending status, one zero-value item line, add-item button, and totals panel.
- Interactions: Same as 014.
- Images: None.

### 045 — Rollbase Access, expanded sidebar
- Layout: Same CASL permission card as 016 with expanded Apps/Pages/Forms sidebar sections.
- Elements: Same title, Admin/Manager/Subscriber pills, capability band, five locations, and permission chips.
- Interactions: Same as 016.
- Images: None.

## Components
| Component | File | Used on | Customise |
|---|---|---|---|
| `InvoiceListCard`, `InvoiceSummary`, `InvoiceTable` | `components/InvoicePrimitives.tsx` | Invoice list | Update `data/invoiceData.ts`; adjust `CARD_GUTTER`/`TABLE_ROW_HEIGHT` for shell geometry. |
| `InvoiceDetailCard`, `AddressCard`, `InvoiceItemsReadOnly`, `InvoiceTotals`, `InvoiceBrand` | `components/InvoicePrimitives.tsx` | Invoice detail | Change detail copy/default item data and totals in `data/invoiceData.ts`. |
| `InvoiceEditor`, `EditorField`, `EditorItemRow` | `components/InvoicePrimitives.tsx` | Create/edit | Change default form values and local item interaction behavior. |
| `RbacAccessCard` | `components/InvoicePrimitives.tsx` | Rollbase Access | Change roles/locations in `data/invoiceData.ts`. |

## Customisation notes
All page-specific colors resolve through MUI palette tokens (`primary`, `success`, `warning`, `secondary`, `text`, and `divider`) so dark mode and customizer presets continue to work. The full shell supplies responsive width, sidebar, header, theme mode, and RTL direction. The only page image is registered in `images.ts` and rendered through `ImageSlot`; replace `public/images/invoice/spike-logo.svg` with a brand asset at the same aspect ratio if needed.

## Visual fix-pass notes
- List shots 012/042 use full-sidebar capture states, 78px summary tiles, filled status chips, and 62px body rows to match the reference rhythm.
- Detail/form blocks use the measured expanded address, item-table, and totals geometry; CASL permission rows use the reference vertical spacing.
- `reference/shot-states/invoice.json` keeps all owned shots on the full sidebar and waits for lazy-loaded page modules before capture.
