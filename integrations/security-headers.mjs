// Writes dist/_headers for Cloudflare Pages. The security policy allows inline
// scripts by fingerprint only, so the fingerprints are taken from the finished
// pages on every build and can't go stale.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const INLINE = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g;

const headers = (
  hashes,
) => `# Written by integrations/security-headers.mjs on every build.
/*
  Content-Security-Policy: default-src 'self'; script-src 'self' ${hashes.join(" ")} https://www.googletagmanager.com https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.google-analytics.com https://www.googletagmanager.com; font-src 'self' data:; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.google.com/recaptcha/; frame-src https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin

# Staging and preview addresses are never indexed
https://:project.pages.dev/*
  X-Robots-Tag: noindex, nofollow
https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex, nofollow

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
/assets/*
  Cache-Control: public, max-age=86400
/img/*
  Cache-Control: public, max-age=604800
`;

export default function securityHeaders() {
  return {
    name: "security-headers",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const pages = (await readdir(root, { recursive: true })).filter(
          (file) => file.endsWith(".html"),
        );
        const hashes = new Set();
        for (const page of pages) {
          const html = await readFile(`${root}/${page}`, "utf8");
          for (const [, attributes, code] of html.matchAll(INLINE)) {
            if (attributes.includes("application/ld+json")) continue;
            const hash = createHash("sha256").update(code).digest("base64");
            hashes.add(`'sha256-${hash}'`);
          }
        }
        await writeFile(`${root}/_headers`, headers([...hashes].sort()));
        logger.info(
          `_headers written, ${hashes.size} inline script(s) allowed`,
        );
      },
    },
  };
}
