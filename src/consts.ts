/** Site name. Used as `og:site_name` and wherever the full name is written. */
export const SITE_NAME = "NtuVela Travel and Tours";
/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Premium personalised travel in South Africa: journeys designed around each traveller, from bushveld safaris and desert skies to heritage, food and wine, wellness and educational travel.";
/** Canonical origin. Resolves canonical URLs, social images, and the sitemap. */
export const SITE_URL = "https://ntuvela.com";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "en-ZA";
/** While `true`, every page asks search engines to stay away. Set to `false` at launch. */
export const IN_REVIEW = false;
/** Origin used in link previews. In review the site lives on staging, and a preview needs an address that already holds the page and its picture. */
export const SHARE_URL = IN_REVIEW ? "https://ntuvela.pages.dev" : SITE_URL;
/** Link preview picture for every page, 1200 by 630. Give a new picture a new name: apps remember the old one. */
export const SHARE_IMAGE = "/img/share-table-mountain.jpg";
export const SHARE_IMAGE_ALT = "Table Mountain above the harbour in Cape Town";
/** Routes kept out of search and the sitemap after launch. Surrounding slashes are ignored. */
export const NOINDEX_ROUTES: string[] = [
  "/404",
  "/journeys",
  "/educational-travel",
  "/booking-terms",
];
/** Google Analytics 4 measurement ID, e.g. `G-XXXXXXX`. Empty means nothing loads. It only ever loads after a visitor accepts. */
export const GA_ID = "G-5EFQ1ST2WK";
/** Public reCAPTCHA v3 site key. The secret key lives in Cloudflare. Without this the server refuses every enquiry. */
export const RECAPTCHA_SITE_KEY = "6LcvZU4uAAAAAE9JNhcTwjgj2OMaZleHpHLpOBG6";
/** Bump whenever the legal pages change. */
export const LEGAL_UPDATED = "2026-12-24";
