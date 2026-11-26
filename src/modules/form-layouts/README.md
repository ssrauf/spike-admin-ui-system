# Module: form-layouts — Form layout, horizontal, vertical, custom, wizard, validation, Tiptap editor

## Pages
| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/forms/form-layout` | `pages/FormLayoutPage.tsx` | 064, 065, 066, 067, 068 | full |
| `/forms/form-vertical` | `pages/FormVerticalPage.tsx` | 069 | full |
| `/forms/form-wizard` | `pages/FormWizardPage.tsx` | 070 | full |
| `/forms/form-validation` | `pages/FormValidationPage.tsx` | 071 | full |
| `/forms/form-tiptap` | `pages/TiptapEditorPage.tsx` | 072 | full |

## Screenshot analysis
### 064 — Form Layout, top of long page
- Layout: the existing full shell is visible; page content is a centered column approximately 940px wide beginning around x=416. A rounded white title/breadcrumb card reads “Form Layouts”, followed by a 20px gap.
- Elements: “Ordinary Form” demo card; Email field, helper text “We'll never share your email with anyone else.”, Password field, “Check Me Out!” checkbox and blue Submit button. The next “Input Variants” card begins at the fold with Success Input visible and the top of Error Input.
- Interactions: fields accept text, checkbox toggles, buttons are ordinary form actions.
- Images: no page-specific image; shell avatar and sidebar logo are shell-owned.

### 065 — Form Layout, first scroll state
- Layout: same route after scrolling; header remains fixed by the shell. The Input Variants card occupies the upper content area and Default Form begins below it.
- Elements: Input Variants includes “Success value”, empty “Error Input”, and “Input with Error text” with “incorrect entry.” helper copy. Default Form starts with “George deo”, Email, Password and the “Textarea” label at the bottom edge.
- Interactions: success/error fields remain editable; the code glyph in each reference card is represented by the local card header action.
- Images: none.

### 066 — Form Layout, Default Form middle
- Layout: Default Form fills the centered card. [measured] fields span the card content width, with a 24px card inset and approximately 14px vertical rhythm.
- Elements: Default Text “George deo”, Email, Password, Textarea, Read Only “Hello World”; three “Check this custom checkbox” rows paired with three “Toggle this custom radio” rows; Select starts at the bottom edge.
- Interactions: checkbox/radio-style controls toggle, Select opens its options, fields are editable except the read-only field.
- Images: none.

### 067 — Form Layout, readonly and disabled states
- Layout: lower portion of Default Form shows Cancel/Submit actions, then Readonly Form and the beginning of Disabled Form.
- Elements: Readonly Form has Name “Wrappixel”, Email “info@wrappixel.com”, helper copy, a masked password, and Submit. Disabled Form begins with Name and Email controls rendered disabled.
- Interactions: disabled controls and disabled Submit are not interactive; readonly controls can be focused but not edited.
- Images: none.

### 068 — Form Layout, icon form states
- Layout: after the disabled card, two equal-width cards sit side by side with a 20px gap.
- Elements: “Form with Left Icon” and “Form with Right Icon”, each with Username, Email, Password, Confirm Password, “Remember Me!”, Submit and Cancel. The first uses leading user/mail/lock icons; the second uses trailing icons.
- Interactions: fields and checkbox work; Submit/Cancel buttons are present.
- Images: none.

### 069 — Vertical Form
- Layout: title card “Vertical Form”, then two equal cards in a 2-column grid: “Basic Layout” and “Basic with Icons”. A “Multi Column with Form Separator” card begins below the fold.
- Elements: Name “John Deo”, Company “ACME Inc.”, Email “john.deo” with “@example.com” suffix, Phone No “412 2150 451”, Message “Hi, Do you have a moment to talk Joe?”, and Send buttons. The icon card repeats the fields with user, building, mail, phone and message icons.
- Interactions: all fields are editable and Send buttons are available.
- Images: none.

### 070 — Form Wizard
- Layout: title card reads “Form Wizard” with the right-side text “this is Form Wizard page”. Main card has a 3-step horizontal stepper and a full-width account form.
- Elements: steps “Account”, “Profile”/“Optional”, “Finish”; Name, Email, Password; disabled Back and dark Next buttons in the initial state.
- Interactions: Next advances through Account → Profile → Finish, Back returns to prior steps, and Finish appears on the final step.
- Images: none.

### 071 — Form Validation
- Layout: title/breadcrumb card, then two equal validation cards. “On Leave” and “Select” cards begin at the fold.
- Elements: both cards show Spike Admin rocket mark and brand title. Sign-up card has Name, Email, Password, Confirm Password, checked “Remember this Device”, “Forgot Password ?” and Sign Up. Sign-in card has Email Address, Password, the same remember row, and Sign In.
- Interactions: fields and remember checkbox work; password link is a normal link; lower warning card has a close interaction.
- Images: the rocket is the reusable `SpikeLogoMark` SVG icon, not a page image slot.

### 072 — Tiptap Editor
- Layout: title card “Tiptap Editor”, then one editor card with a 24px inset editor frame.
- Elements: toolbar with Paragraph, bold, italic, strike, list/quote/code/divider, undo/redo and clear controls; white writing area with “Type here...” placeholder/content.
- Interactions: StarterKit-backed editor supports typing and bold/italic/strike toolbar toggles.
- Images: none.

## Components
| Component | File | Used on | Customise |
|---|---|---|---|
| FormPrimitives / `FormCard` | `components/FormPrimitives.tsx` | Form Layout, Vertical, Validation | card header, 56px header, 24px body padding |
| FormPrimitives / `Field` | `components/FormPrimitives.tsx` | all form demos | labels, values, adornments, helper/error/disabled/read-only states |
| FormPrimitives / `Actions` | `components/FormPrimitives.tsx` | Form Layout | button labels and Cancel visibility |
| FormPrimitives / `CheckLine` | `components/FormPrimitives.tsx` | Form Layout | checkbox captions and checked state |
| FormPrimitives / `FormIcon` | `components/FormPrimitives.tsx` | Form Layout, Vertical | Tabler icon kind and position |
| `FormLayoutPage` | `pages/FormLayoutPage.tsx` | 064–068 | long-page demo order and fixture values |
| `FormVerticalPage` | `pages/FormVerticalPage.tsx` | 069 | vertical and multi-column demos |
| `FormWizardPage` | `pages/FormWizardPage.tsx` | 070 | step content and transitions |
| `FormValidationPage` | `pages/FormValidationPage.tsx` | 071 | validation cards and lower examples |
| `TiptapEditorPage` | `pages/TiptapEditorPage.tsx` | 072 | editor content and toolbar commands |

## Customisation notes
All colors are palette tokens or MUI semantic colors so the pages follow light/dark mode and active theme presets. The layout uses logical MUI spacing and responsive `xs`/`md` breakpoints so RTL does not require a second implementation. The only page-specific visual mark is `SpikeLogoMark`, which is a shared theme-aware SVG icon. No `ImageSpec` entries are needed for these references; `image_slots` is therefore 0. Mock labels and repeated fixture values live in `data/forms.ts`.

## Fix-pass notes
- 064–068 use the standard 44px outlined fields, with the measured helper-text and card-body rhythm.
- 069 keeps compact 36px fields; 070–071 use standard-height fields with the larger reference rhythm.
- 072 gives the Tiptap writing surface its measured 164px height and 24px card inset.
