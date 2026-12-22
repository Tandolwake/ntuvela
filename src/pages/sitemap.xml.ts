import type { APIRoute } from "astro";
import { COLLECTION } from "@/data/collection.ts";
import { isUnlistedRoute } from "@/utils/seo.ts";

const files = Object.keys(import.meta.glob("./*.astro"));

export const GET: APIRoute = ({ site }) => {
  const routes = files
    .filter((file) => !file.includes("["))
    .map((file) => file.replace(/^\.|(index)?\.astro$/g, ""))
    .concat(COLLECTION.map(({ line }) => `/collection-${line}`))
    .filter((route) => !isUnlistedRoute(route))
    .sort();
  const urls = routes
    .map((route) => `  <url><loc>${new URL(route, site).href}</loc></url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
