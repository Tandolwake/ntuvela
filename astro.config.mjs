// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { SITE_URL } from "./src/consts.ts";
import securityHeaders from "./integrations/security-headers.mjs";

/** Brand fonts are variable files, so one file covers every weight. */
const brandFont = (name, file, weight) => ({
  name,
  cssVariable: `--font-${file.split("-")[0]}`,
  provider: fontProviders.local(),
  options: {
    variants: [
      {
        weight,
        style: "normal",
        src: [`./src/assets/fonts/${file}.woff2`],
      },
      {
        weight,
        style: "italic",
        src: [`./src/assets/fonts/${file}-italic.woff2`],
      },
    ],
  },
});

export default defineConfig({
  site: SITE_URL,
  // Pages stay at /our-story and /our-story.html, as on the first site.
  build: { format: "file" },
  trailingSlash: "ignore",
  integrations: [securityHeaders()],
  fonts: [
    brandFont("Playfair Display", "playfair-display", "400 700"),
    brandFont("Montserrat", "montserrat", "400 600"),
  ],
  vite: {
    // Scripts are always files, so the security policy can stay strict.
    build: { cssTarget: "safari15.4", assetsInlineLimit: 0 },
  },
});
