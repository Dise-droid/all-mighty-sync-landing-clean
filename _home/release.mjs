// Publishes _home/dist to the repo root: index.html, <page>/index.html, home-assets/ (hashed) and home-media/.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { LIVE } from "./codes-config.mjs";
// The game must never go live without the production database behind it: ask it about a code that cannot exist.
if (!readFileSync(new URL("dist/index.html", import.meta.url), "utf8").includes(LIVE.url)) throw new Error("This build uses the test project for codes. Run npm run release without CODES=test.");
const answer = await fetch(`${LIVE.url}/rest/v1/rpc/use_website_code`, { method: "POST", headers: { apikey: LIVE.key, "Content-Type": "application/json" }, body: JSON.stringify({ p_code: "HOOPS-00000", p_token: crypto.randomUUID() }) }).then((r) => r.text());
if (answer !== '"unknown"') throw new Error(`Nothing published. The production database is not ready for codes: ${answer}`);
const root = (p) => new URL(`../${p}`, import.meta.url), dist = (p) => new URL(`dist/${p}`, import.meta.url);
// Overwrite in place and drop only stale files: deleting whole folders makes iCloud leave "name 2" copies.
for (const d of ["home-assets", "home-media"]) {
  cpSync(dist(d), root(d), { recursive: true });
  for (const f of readdirSync(root(d), { recursive: true })) if (!existsSync(dist(`${d}/${f}`))) rmSync(root(`${d}/${f}`), { recursive: true, force: true });
}
for (const f of readdirSync(dist(""), { withFileTypes: true })) if (f.isFile()) cpSync(dist(f.name), root(f.name)); // index.html, 404.html, llms.txt, *.md, schema files
cpSync(dist(".well-known"), root(".well-known"), { recursive: true });
let pages = 0;
for (const d of readdirSync(dist(""), { withFileTypes: true })) if (d.isDirectory() && existsSync(dist(`${d.name}/index.html`))) { mkdirSync(root(d.name), { recursive: true }); for (const f of ["index.html", "llms.txt"]) cpSync(dist(`${d.name}/${f}`), root(`${d.name}/${f}`)); pages++; }
console.log(`Wrote index.html, 404.html, the files for AI assistants, ${pages} other pages, home-assets/ and home-media/ to the repo root.`);
