# Materialm Nuxt.js Free — attribution and licence note

This folder is an **unmodified copy** of the open-source Vue / Nuxt / Vuetify template
**Materialm Nuxt.js Free Admin Template** by **WrapPixel**, kept here only as a *reference*
(to read the original markup, data and styles). It is **not** imported by the React app and is
excluded from TypeScript (`tsconfig.app.json` only includes `src/`).

| Item | Value |
| --- | --- |
| Source repository | https://github.com/wrappixel/Materialm-nuxtjs-free |
| Vendor product page | https://wrappixel.com/templates/materialm-free-vuetify-nuxtjs-admin-template/ |
| Author / vendor | WrapPixel (https://wrappixel.com) |
| Version copied | 1.0.0 (April 2025) |
| Pro version (not included) | https://wrappixel.com/templates/materialm-vuetify-nuxt-js-admin-template/ |

## Licence status — please read

* The vendor product page states that the free template is **"MIT License"**, free and open source.
* The **GitHub repository itself contains no `LICENSE` file** and no licence field in its metadata.
* Therefore: it is *advertised* as MIT, but the licence text is not shipped with the code. For a
  private reference repository this is low risk; before you **publish or sell** anything derived
  from it, keep this attribution, credit WrapPixel, and (to be safe) ask WrapPixel to confirm the
  licence in writing or add a `LICENSE` file upstream.
* The "Pro" pages, "Pro" menu items, the WrapPixel logo and the promo bar are WrapPixel marketing /
  trademarks; the promo bar is hidden by default in the React port (`SHOW_PROMO_TOPBAR` in
  `src/modules/materialm/config.ts`).

## How the React port relates to this folder

The components in `src/modules/materialm/` are **hand-rewritten in React + MUI** (nothing is
auto-converted). Each was built by reading the Vue source here, then matching screenshots and
computed styles of the running original (`reference/materialm/*.png`).

## Run the original (for comparison)

```bash
git clone https://github.com/wrappixel/Materialm-nuxtjs-free.git   # or use this folder
cd Materialm-nuxtjs-free
npm install          # or: yarn install
npm run dev          # open http://localhost:3000/
```

Tip: if `npm run dev` fails with a `@nuxt/schema` error, install `@nuxt/schema@3.16.2`
(`npm i --no-save @nuxt/schema@3.16.2`), delete `.nuxt`, and run `npx nuxt prepare`.
