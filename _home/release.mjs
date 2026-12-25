// Publishes _home/dist to the repo root: index.html, <page>/index.html, home-assets/ (hashed) and home-media/.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
const root = (p) => new URL(`../${p}`, import.meta.url), dist = (p) => new URL(`dist/${p}`, import.meta.url);
// Overwrite in place and drop only stale files: deleting whole folders makes iCloud leave "name 2" copies.
for (const d of ["home-assets", "home-media"]) {
  cpSync(dist(d), root(d), { recursive: true });
  for (const f of readdirSync(root(d), { recursive: true })) if (!existsSync(dist(`${d}/${f}`))) rmSync(root(`${d}/${f}`), { recursive: true, force: true });
}
cpSync(dist("index.html"), root("index.html"));
let pages = 0;
for (const d of readdirSync(dist(""), { withFileTypes: true })) if (d.isDirectory() && existsSync(dist(`${d.name}/index.html`))) { mkdirSync(root(d.name), { recursive: true }); cpSync(dist(`${d.name}/index.html`), root(`${d.name}/index.html`)); pages++; }
console.log(`Wrote index.html, ${pages} other pages, home-assets/ and home-media/ to the repo root.`);
