/**
 * Materialm module — switches and constants.
 * ----------------------------------------------------------------------------
 * Edit here to change behaviour without touching components.
 */

/**
 * Show the dark "WrapPixel" promo bar above the app (Templates / Help / Hire Us / Live Preview / Get Pro /
 * All Access Pass). It is the vendor's advertisement, part of the original screenshots, and is OFF by
 * default in this reference build. Set to true to reproduce the original pixel-for-pixel (72px taller).
 */
export const SHOW_PROMO_TOPBAR = false;

/** Vendor links used by the header "Check Pro Template" button, sidebar upgrade box and promo bar. */
export const VENDOR_LINKS = {
  pro: 'https://wrappixel.com/templates/materialm-vuetify-nuxt-js-admin-template/?ref=376#demos',
  site: 'https://wrappixel.com/',
  allAccess: 'http://wrappixel.com/all-access-pass/?ref=376',
  templates: 'https://wrappixel.com/templates/category/nuxt-templates/',
  help: 'https://support.wrappixel.com/',
  hire: 'https://wrappixel.com/hire-us/',
} as const;

/** URL prefix of every route in this module. */
export const MM_BASE = '/materialm';

/** Public image folder (see images.ts for the per-image specs). */
export const MM_IMG = '/images/materialm';
