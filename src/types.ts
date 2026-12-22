import type { Crumb } from "@/utils/seo.ts";

/** Page metadata for `BaseHead` and layouts. */
export interface SeoProps {
  /** The whole page title, as it appears in the browser tab. */
  title: string;
  /** Page and social description. Defaults to `SITE_DESCRIPTION`. */
  description?: string;
  /** Photo shared with the link on social media. */
  shareImage?: ImageMetadata;
  /** Override the site's review setting for this page's robots tag. */
  noindex?: boolean;
  /** Path to this page, from Home down. The last one is the page itself. */
  crumbs?: Crumb[];
  /** What this page is, for search engines, such as `{ "@type": "AboutPage" }`. */
  schema?: Record<string, unknown>;
}
