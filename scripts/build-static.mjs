// Builds the plain static site into ./static-site (ready for Netlify).
// Output is exactly HTML + CSS + JS + images/ — no bundling, no React.
import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "static-site");

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

for (const file of ["index.html", "team.html", "membership.html", "contact.html", "styles.css", "main.js"]) {
  await cp(resolve(root, "site", file), resolve(out, file));
}
await cp(resolve(root, "public/images"), resolve(out, "images"), { recursive: true });
await cp(resolve(root, "public/robots.txt"), resolve(out, "robots.txt"));
await cp(resolve(root, "public/favicon.ico"), resolve(out, "favicon.ico"));

console.log("Static site written to static-site/");
