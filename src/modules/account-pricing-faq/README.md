# Module: account-pricing-faq — Pricing, Account Settings, FAQ

## Pages

| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/theme-pages/pricing` | `pages/PricingPage.tsx` | 017 | full |
| `/theme-pages/account-settings` | `pages/AccountSettingsPage.tsx` | 018, 019, 020, 021, 046, 047 | full |
| `/theme-pages/faq` | `pages/FaqPage.tsx` | 022 | full |

## Screenshot analysis

### 017 — Pricing page
- **Layout:** Full admin shell. The page content begins with the shared white breadcrumb card, then a centred two-line heading, monthly/yearly switch, and a three-column pricing grid. At the reference viewport the tier cards are equal width, approximately 300px high-to-low content width, with 30px internal padding and roughly 20px gaps.
- **Elements:** Heading text is `Flexible Plans Tailored to Fit Your Community's Unique Needs!`; billing labels are `Monthly` and `Yearly`. Cards are `SILVER`, `BRONZE`, and `GOLD`. Silver shows `Free`; Bronze shows `$ 10.99 /mo` and a `POPULAR` chip; Gold shows `$ 22.99 /mo`. Feature text is copied verbatim: `3 Members`, `5 Members`, `Unlimited Members`, `Single Device`, `Multiple Device`, `50GB Storage`, `80GB Storage`, `150GB Storage`, `Monthly Backups`, and `Permissions & workflows`. Included rows use primary check marks; unavailable rows use muted x marks. Bottom actions are `Choose Silver`, `Choose Bronze`, and `Choose Gold`.
- **Interactions:** The billing switch toggles monthly/yearly state. Tier buttons are present and can be wired to checkout later.
- **Images:** `account-pricing-faq.pricing.silver-medal`, `.bronze-medal`, and `.gold-medal`, each rendered at 72×80px.
- **Sidebar:** `Pricing` is the highlighted page item.

### 018 — Account settings, Account tab
- **Layout:** Full admin shell with `Account Setting` breadcrumb. The settings card has a measured 56px tab strip and a two-column top area followed by a full-width Personal Details area. Top cards use approximately 30px inner padding.
- **Elements:** Tabs read `Account`, `Notifications`, `Bills`, and `Security`. The first tab contains `Change Profile`, `Change your profile picture from here`, the profile portrait, `Upload`, `Reset`, and `Allowed JPG, GIF or PNG. Max size of 800K`. The password card contains `Change Password`, its subtitle, and Current/New/Confirm Password fields. The lower form contains `Personal Details`, `To change your personal detail, edit and save from here`, and the exact visible values from the capture: `Mathew Anderson`, `Maxima Studio`, `India`, `India (INR)`, `info@modernize.com`, `+91 12345 65478`, and `814 Howard Street, 120065, India`.
- **Interactions:** Account is selected initially. All fields are editable; location and currency are selects; Save and Cancel actions are available.
- **Images:** `account-pricing-faq.account.profile-avatar` at 98×98px.
- **Sidebar:** `Account Setting` is highlighted.

### 019 — Account settings, Notifications tab
- **Layout:** Same route and shell, with Notifications selected in blue and an inner centred preferences card approximately 660px wide. A second Date & Time card begins below the viewport fold.
- **Elements:** Heading/subtitle are `Notification Preferences` and `Select the notificaitons you would like to receive via email. Please note that you cannot opt out of receiving service messages, such as payment, security or legal notifications.` The field is `Email Address*` with `Required for notifications.` The five rows are `Our newsletter`, `Order Confirmation`, `Order Status Changed`, `Order Delivered`, and `Email Notification`, each with its copied description and a switch. Initial switch states match the reference: off, on, on, off, on.
- **Interactions:** Tab selection changes the panel; the email field and each switch are interactive.
- **Images:** No module-specific image; shell images remain shared.
- **Sidebar:** `Account Setting` is highlighted.

### 020 — Account settings, Bills tab
- **Layout:** Same route and shell, with Bills selected. A centred Billing Information card is followed by Current Plan and the beginning of Payment Method.
- **Elements:** Billing fields read `Business Name*`, `Business Sector*`, `Business Address*`, `Country*`, `First Name*`, and `Last Name*`; visible values are `Visitor Analytics`, `Arts, Media & Entertainment`, and `Romania`. The plan copy is `Current Plan: Executive`, `Thanks for being a premium member and supporting our development.`, and `750.000 Monthly Visits`. Buttons are `Change Plan` and `Reset Plan`; the lower section starts with `Payment Method` and `On 26 December, 2023`.
- **Interactions:** All billing fields are editable; tab and plan buttons are interactive controls.
- **Images:** No module-specific image.
- **Sidebar:** `Account Setting` is highlighted.

### 021 — Account settings, Security tab
- **Layout:** Same route and shell, with Security selected. The body is a wide Two-factor Authentication card and narrower Devices card, followed by Save/Cancel controls.
- **Elements:** Two-factor copy is `Two-factor Authentication` and the visible lorem ipsum subtitle. Controls include `Enable`, `Authentication App`, `Another e-mail`, `SMS Recovery`, and `Setup` buttons. Devices card contains laptop icon, `Devices`, its subtitle, `Sign out from all devices`, `iPhone 14`, `London UK, Oct 23 at 1:15 AM`, `Macbook Air`, `Gujarat India, Oct 24 at 3:15 AM`, and `Need Help ?`. Footer actions are `Save` and `Cancel`.
- **Interactions:** Tabs and all buttons are clickable; the panel is responsive and remains usable in RTL.
- **Images:** No module-specific image.
- **Sidebar:** `Account Setting` is highlighted.

### 022 — FAQ
- **Layout:** Full admin shell with FAQ breadcrumb. A centred heading/subtitle sits above a single approximately 615px accordion column. The first accordion answer is expanded; three closed rows follow. A pale cyan support CTA begins below the list.
- **Elements:** Heading is `Frequently asked questions`; subtitle is `Get to know more about ready-to-use admin dashboard templates`. Questions are `What is an Admin Dashboard?`, `What should an admin dashboard template include?`, `Why should I buy admin templates from Wrappixel?`, and `Do Wrappixel offers a money back guarantee?`. The first answer is copied verbatim from the capture. CTA copy is `Still have questions`, `Can't find the answer you're looking for? Please chat to our friendly team.`, and `Chat with us`.
- **Interactions:** Any accordion row can be opened; only one is open at a time. Chat button is ready for a future support action.
- **Images:** `account-pricing-faq.faq.support-avatar-one`, `-two`, and `-three`, each rendered at 34×34px with a 4px overlap.
- **Sidebar:** `FAQ` is highlighted in the success tint.

### 046 — Account settings alternate shell capture
- **Layout:** Same `/theme-pages/account-settings` Account-tab state as 018, but captured with the alternate sidebar content/header state. The page component intentionally shares the same route and panel.
- **Elements:** Change Profile, Change Password, profile image, password fields, Personal Details, and the first visible row match 018.
- **Interactions:** Same as 018.
- **Images:** `account-pricing-faq.account.profile-avatar`.

### 047 — Account settings scrolled capture
- **Layout:** Same route and Account tab after vertical scroll. The header remains fixed while the viewport shows the lower portion of the top cards, all Personal Details fields, and footer actions.
- **Elements:** Visible values include the exact personal details listed for 018, plus the full-width Address field and `Save`/`Cancel` buttons.
- **Interactions:** Text fields and footer actions remain usable after scroll.
- **Images:** Only the clipped lower edge of `account-pricing-faq.account.profile-avatar` may remain visible at the top of the capture.

## Components

| Component | File | Used on | Customise |
|---|---|---|---|
| `SettingsTabs` | `components/SettingsParts.tsx` | Account settings | Tab labels, icons, 56px tab height |
| `SettingsCard` | `components/SettingsParts.tsx` | Account settings | Border and nested-card treatment |
| `PanelHeading` | `components/SettingsParts.tsx` | All settings panels | Shared heading/subtitle spacing |
| `FieldLabel`, `TwoColumn`, `PanelDivider` | `components/SettingsParts.tsx` | Account/Bills/Security | Field rhythm and responsive columns |
| `PricingPage` | `pages/PricingPage.tsx` | Pricing | Heading, tier geometry, billing toggle |
| `AccountSettingsPage` | `pages/AccountSettingsPage.tsx` | Account route and four tab states | Panel composition and form controls |
| `FaqPage` | `pages/FaqPage.tsx` | FAQ | Accordion width, open-state behavior, CTA |

## Customisation notes

Pricing values and feature flags live in `data/pricing.ts`; FAQ copy and answers live in `data/faq.ts`; account form, notification, and security copy lives in `data/account.ts`. Image roles and replacement paths are declared once in `images.ts`. All visual colours use MUI palette tokens so the pages inherit theme presets, dark mode, and RTL direction automatically. The account tabs are client-side state on the single route because the reference address bar is identical for screenshots 018–021 and 046–047.

## Fix-pass notes

- 017 uses reference-cropped medal artwork and retains the measured three-column card geometry.
- 018, 046, and 047 use h5 panel headings, 14px labels/helper text, 44px default fields, and the measured 30px card padding/rhythm; 047 is captured with automatic window scroll.
- 019 uses the h4 Notification Preferences heading, h6 row titles, body1 descriptions, the updated shared `CustomSwitch`, and the Notifications tab click state.
- 020 uses the Bills tab click state and default-height billing fields; 021 uses the Security tab click state.
- 022 separates the 615px accordion from the wider support CTA and uses reference-cropped support avatars.
