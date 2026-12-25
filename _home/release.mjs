// Publishes _home/dist to the repo root: index.html, home-assets/ (hashed) and home-media/.
import { cpSync, rmSync } from "node:fs";
const root = (p) => new URL(`../${p}`, import.meta.url), dist = (p) => new URL(`dist/${p}`, import.meta.url);
for (const d of ["home-assets", "home-media"]) { rmSync(root(d), { recursive: true, force: true }); cpSync(dist(d), root(d), { recursive: true }); }
cpSync(dist("index.html"), root("index.html"));
console.log("Wrote index.html, home-assets/, home-media/ to the repo root.");
