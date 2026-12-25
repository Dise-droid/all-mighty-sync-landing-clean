// Publishes _home/dist to the repo root: index.html, home-assets/ (hashed) and home-media/.
import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
const root = (p) => new URL(`../${p}`, import.meta.url), dist = (p) => new URL(`dist/${p}`, import.meta.url);
// Overwrite in place and drop only stale files: deleting whole folders makes iCloud leave "name 2" copies.
for (const d of ["home-assets", "home-media"]) {
  cpSync(dist(d), root(d), { recursive: true });
  for (const f of readdirSync(root(d), { recursive: true })) if (!existsSync(dist(`${d}/${f}`))) rmSync(root(`${d}/${f}`), { recursive: true, force: true });
}
cpSync(dist("index.html"), root("index.html"));
console.log("Wrote index.html, home-assets/, home-media/ to the repo root.");
