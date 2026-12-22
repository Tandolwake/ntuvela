// Cloudflare Pages runs `npm ci` when it finds package.json, but this project's
// Pages settings have no build command (the old site was plain HTML and needed
// none). So the build runs here, straight after the install, and only on
// Cloudflare. If `npm run build` is ever set as the build command in the
// dashboard, delete this file and the `postinstall` script in package.json.
import { spawnSync } from "node:child_process";

if (process.env.CF_PAGES === "1") {
  const { status } = spawnSync("npm", ["run", "build"], { stdio: "inherit" });
  process.exit(status ?? 1);
}
