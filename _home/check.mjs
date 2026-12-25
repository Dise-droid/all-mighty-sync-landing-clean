// Local check: links, no-JS, no-3D, scroll smoothness, language overflow. node check.mjs <outdir>
import puppeteer from "puppeteer-core";
const out = process.argv[2], U = "http://localhost:4174/", wait = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = { executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true };
let b = await puppeteer.launch({ ...chrome, args: ["--use-angle=metal", "--enable-gpu"] });
let p = await b.newPage();
await p.setJavaScriptEnabled(false); await p.goto(U);
const hrefs = await p.$$eval("a[href]", (l) => [...new Set(l.map((a) => a.getAttribute("href")))]);
const bad = [];
for (const h of hrefs) { if (h.startsWith("/")) { const r = await fetch(new URL(h, U)); if (!r.ok) bad.push(h); } else if (h.startsWith("#") && !(await p.$(h))) bad.push(h); }
console.log("links", hrefs.length, "broken", bad, "| empty text without JS:", await p.$$eval("[data-t]", (l) => l.filter((e) => !e.textContent.trim()).map((e) => e.dataset.t)));
await p.close();
p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
p.on("console", (e) => ["error", "warn"].includes(e.type()) && console.log(e.type(), e.text()));
await p.goto(U); await wait(4000);
const c = await p.createCDPSession();
for (const rate of [1, 4]) { await c.send("Emulation.setCPUThrottlingRate", { rate }); console.log("frame ms, cpu x" + rate, await p.evaluate(async () => { const d = [], H = document.body.scrollHeight - innerHeight; let l = performance.now(); for (let i = 0; i < 700; i++) { scrollTo(0, (H * i) / 700); await new Promise(requestAnimationFrame); const n = performance.now(); d.push(n - l); l = n; } d.sort((a, b) => a - b); return { median: d[350].toFixed(1), p95: d[665].toFixed(1), max: d[699].toFixed(1) }; })); }
await p.close();
for (const [w, h] of [[1024, 700], [390, 844]]) for (const l of ["bs", "de"]) {
  p = await b.newPage(); await p.setViewport({ width: w, height: h }); await p.goto(U); await p.click(`[data-lang=${l}]`); await wait(300);
  console.log(l, w, "overflow", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), "text taller than its space:", await p.$$eval(".beat:not(.disciplines) .text", (t, w) => t.filter((e) => e.offsetHeight > innerHeight * (w > 820 ? 0.84 : 0.4)).map((e) => e.parentElement.id), w));
  await p.close();
}
await b.close();
b = await puppeteer.launch({ ...chrome, args: ["--disable-gpu", "--disable-3d-apis"] });
p = await b.newPage(); await p.setViewport({ width: 1280, height: 800 }); await p.goto(U);
console.log("no WebGL, class:", JSON.stringify(await p.evaluate(() => document.documentElement.className)));
for (const [i, s] of ["schedule", "disciplines"].entries()) { await p.evaluate((s) => document.getElementById(s).scrollIntoView(), s); await wait(900); await p.screenshot({ path: `${out}/static${i}.png` }); }
await b.close();
