// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { SITE_URL } from "./src/consts.ts";
import securityHeaders from "./integrations/security-headers.mjs";

export default defineConfig({
  site: SITE_URL,
  // Pages stay at /our-story and /our-story.html, as on the first site.
  build: { format: "file" },
  trailingSlash: "ignore",
  integrations: [securityHeaders()],
  // Variable files, so one file covers every weight.
  fonts: [
    {
      name: "Playfair Display",
      cssVariable: "--font-playfair",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: "400 700",
            style: "normal",
            src: ["./src/assets/fonts/playfair-display.woff2"],
          },
          {
            weight: "400 700",
            style: "italic",
            src: ["./src/assets/fonts/playfair-display-italic.woff2"],
          },
        ],
      },
    },
    {
      name: "Montserrat",
      cssVariable: "--font-montserrat",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: "400 600",
            style: "normal",
            src: ["./src/assets/fonts/montserrat.woff2"],
          },
          {
            weight: "400 600",
            style: "italic",
            src: ["./src/assets/fonts/montserrat-italic.woff2"],
          },
        ],
      },
    },
  ],
  vite: {
    // Scripts are always files, so the security policy can stay strict.
    build: { cssTarget: "safari15.4", assetsInlineLimit: 0 },
  },
});
