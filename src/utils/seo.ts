import {
  IN_REVIEW,
  NOINDEX_ROUTES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "../consts.ts";
import { EMAIL, TAGLINE } from "../data/site.ts";

const normalize = (path: string) => `/${path.replace(/^\/+|\/+$/g, "")}`;

const excluded = new Set(NOINDEX_ROUTES.map(normalize));

/** Checks whether a route should be hidden from search. Used by BaseHead. */
export function isNoindexRoute(pathname: string): boolean {
  return IN_REVIEW || excluded.has(normalize(pathname));
}

/** Checks whether a route is left out of the sitemap, in review or not. */
export function isUnlistedRoute(pathname: string): boolean {
  return excluded.has(normalize(pathname));
}

/** Turns a page's URL into its public address: no `.html`, no trailing slash. */
export function cleanPath(pathname: string): string {
  return normalize(pathname.replace(/(index)?\.html$/, ""));
}

const orgId = `${SITE_URL}/#org`;
const siteId = `${SITE_URL}/#website`;

const organization = {
  "@type": "TravelAgency",
  "@id": orgId,
  name: SITE_NAME,
  alternateName: "NtuVela",
  url: `${SITE_URL}/`,
  email: EMAIL,
  slogan: TAGLINE,
  description: SITE_DESCRIPTION,
  areaServed: { "@type": "Country", name: "South Africa" },
  knowsLanguage: ["en"],
  founder: [
    { "@type": "Person", name: "Andiswa Mrasi", alternateName: "Andy" },
    { "@type": "Person", name: "Libalele Mqoboli" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: EMAIL,
    availableLanguage: ["English"],
  },
};

const website = {
  "@type": "WebSite",
  "@id": siteId,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: "en-ZA",
  publisher: { "@id": orgId },
};

export interface Crumb {
  label: string;
  href?: string;
}

/** Builds the block search engines read: who NtuVela is, where the page sits, and what the page is. */
export function pageSchema(
  path: string,
  crumbs: Crumb[],
  page?: Record<string, unknown>,
) {
  const trail = crumbs.length > 0 && {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: `${SITE_URL}${crumb.href ?? path}`,
    })),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [organization, website, trail, page].filter(Boolean),
  };
}

/** Points a page's schema at NtuVela. */
export const ORG_REF = { "@id": orgId };
/** Points a page's schema at the website. */
export const SITE_REF = { "@id": siteId };

/** Drops tags and the team's draft notes, for text given to search engines. */
export function plainText(html: string): string {
  return html
    .replace(/\s*<span class="review-note">.*?<\/span>/g, "")
    .replace(/<[^>]+>/g, "");
}
