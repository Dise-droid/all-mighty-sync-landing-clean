// Local check of what AI assistants get: llms.txt, the catalog, the 404 page and the WebMCP tools. node check-agents.mjs <outdir>
import puppeteer from "puppeteer-core"; import { readFileSync } from "node:fs"; import { createHash } from "node:crypto"; import { execFileSync } from "node:child_process";
const B = "http://localhost:4174", out = process.argv[2], bad = [], ok = (x, what) => { if (!x) bad.push(what); };
const llms = await (await fetch(`${B}/llms.txt`)).text(), ard = await (await fetch(`${B}/.well-known/ard.json`)).json();
ok(llms.startsWith("# ") && llms.length < 30000, "llms.txt format"); ok(llms.includes(readFileSync("pages/guide.md", "utf8").trim()), "llms.txt has the guide"); ok(ard.entries.every((e) => e.url === "https://allmightysync.com/llms.txt" && !("data" in e)), "catalog points to llms.txt");
const [skill] = (await (await fetch(`${B}/.well-known/agent-skills/index.json`)).json()).skills, packed = Buffer.from(await (await fetch(B + skill.url)).arrayBuffer());
ok(skill.digest === `sha256:${createHash("sha256").update(packed).digest("hex")}`, "skill digest"); ok(execFileSync("tar", ["-tzf", "-"], { input: packed }).toString() === "SKILL.md\n", "skill package");
const md = execFileSync("tar", ["-xzOf", "-", "SKILL.md"], { input: packed }).toString(); ok(md.startsWith(`---\nname: ${skill.name}\n`) && md.includes(skill.description) && md.includes(readFileSync("pages/guide.md", "utf8").trim()), "SKILL.md");
const slugs = [...new Set([...llms.matchAll(/allmightysync\.com\/([a-z-]+)\/[):]/g)].map((m) => m[1]))]; ok(slugs.length === 25, `pages in llms.txt: ${slugs.length}`);
for (const s of ["index", ...slugs]) {
  const r = await fetch(`${B}/${s}.md`), md = await r.text(), html = await (await fetch(s === "index" ? B : `${B}/${s}/`)).text();
  ok(r.ok && md.startsWith("# ") && md.match(/^# /gm).length === 1 && !/<[a-z/]|undefined|&\w+;|\[\]|hoops/i.test(md) && md.length > 700, `${s}.md`); ok(html.includes(`type="text/markdown" href="https://allmightysync.com/${s}.md"`), `${s} names its text version`);
}
const feed = (await (await fetch(`${B}/schema.jsonl`)).text()).trim().split("\n").map((l) => JSON.parse(l)); ok(feed.every((x) => x["@context"] && x["@type"] && (x["@id"] || x.url)) && feed.filter((x) => x["@type"] === "WebPage").length === 25, "schema.jsonl");
ok((await (await fetch(`${B}/robots.txt`)).text()).includes("schemamap: https://allmightysync.com/schemamap.xml") && (await (await fetch(`${B}/schemamap.xml`)).text()).includes("https://allmightysync.com/schema.jsonl"), "schemamap");
const links = [...new Set(llms.match(/https:\/\/allmightysync\.com[^\s),]*/g))];
for (const l of links) ok((await fetch(l.replace("https://allmightysync.com", B))).ok, `link ${l}`);
ok(!/undefined|hoops/i.test(llms), "llms.txt text");
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--enable-features=WebMCP,WebMCPTesting", "--enable-blink-features=WebMCP"] });
const p = await b.newPage(); let sent = 0; p.on("pageerror", (e) => bad.push(e.message)); p.on("console", (e) => e.text().includes("WebMCP") && bad.push(e.text()));
p.on("request", (r) => { if (r.url().includes("web3forms")) sent++; });
const tools = () => p.evaluate(async () => (await document.modelContext.getTools()).map((t) => t.name).sort().join());
const call = (name, input = {}) => p.evaluate(async (name, input) => { const c = document.modelContext, t = (await c.getTools()).find((t) => t.name === name), r = await c.executeTool(t, input); return typeof r === "string" ? JSON.parse(r) : r; }, name, input);
for (const [path, want] of [["/", "fill_contact_form,list_pages,open_page,read_answers"], ["/dance-studio-management-software/", "fill_contact_form,list_pages,open_page,read_answers"], ["/about/", "fill_contact_form,list_pages,open_page"], ["/privacy-policy/", "list_pages,open_page"]]) {
  await p.goto(`${B}${path}?static`, { waitUntil: "load" }); const got = await tools(); ok(got === want, `tools on ${path}: ${got}`);
}
await p.goto(`${B}/?static`, { waitUntil: "load" });
const list = await call("list_pages"); ok(list.pages.length === 25 && list.pages.every((x) => x.name && x.url), `list_pages ${list.pages.length}`);
const faq = await call("read_answers"); ok(faq.answers.length > 5 && faq.answers.every((x) => x.question && x.answer), "read_answers");
await call("fill_contact_form", { first_name: "Test", last_name: "Person", email: "test@example.com", message: "Hello" }); await new Promise((r) => setTimeout(r, 1200));
ok((await p.$$eval("#contactForm [name]", (l) => l.map((e) => e.value).join())) === "Test,Person,test@example.com,Hello,", "form filled"); ok(sent === 0, "form must not be sent");
ok(!(await call("open_page", { url: "https://example.com/" })).opened, "foreign address refused");
const nav = p.waitForNavigation(); await call("open_page", { url: list.pages[2].url }); await nav; ok(p.url() === list.pages[2].url, "open_page");
for (const [w, h] of [[1440, 900], [390, 844]]) for (const l of ["en", "bs", "de"]) {
  await p.setViewport({ width: w, height: h }); const r = await p.goto(`${B}/some/old-link`, { waitUntil: "load" }); ok(r.status() === 404, "404 status");
  await p.click(`[data-lang=${l}]`); await p.evaluate(() => { const c = document.getElementById("consent-reject"); if (c.offsetParent) c.click(); }); await new Promise((r) => setTimeout(r, 500));
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll("[data-t]")].every((e) => e.textContent.trim())), `404 ${w} ${l} overflow or empty`);
  if (out) await p.screenshot({ path: `${out}/404-${w}-${l}.png` });
}
console.log(links.length, "links,", bad.length, "problems"); bad.forEach((x) => console.log(x)); process.exit();
