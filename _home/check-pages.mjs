// Local check of all pages: links, anchors, translations, text that does not fit, version without JavaScript and without 3D.
import puppeteer from "puppeteer-core"; import { readdirSync, existsSync } from "node:fs";
const B = "http://localhost:4174", slugs = readdirSync("dist").filter((d) => existsSync(`dist/${d}/index.html`));
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu"] });
const p = await b.newPage(), links = new Map(), bad = []; p.on("pageerror", (e) => bad.push(["js", p.url(), e.message])); p.on("response", (r) => r.status() >= 400 && bad.push([r.status(), r.url()]));
for (const s of slugs) {
  await p.goto(`${B}/${s}/?static`, { waitUntil: "load" });
  const info = await p.evaluate(() => ({ links: [...document.querySelectorAll("a[href]")].map((a) => a.href), h1: document.querySelectorAll("h1").length, noalt: [...document.images].filter((i) => !i.hasAttribute("alt")).length, data: JSON.parse(document.getElementById("page-data").textContent).copy, ld: JSON.parse(document.querySelector('[type="application/ld+json"]').textContent)["@graph"].length, title: document.title.length, desc: document.querySelector('[name=description]').content.length, ids: [...document.querySelectorAll('a[href^="#"]')].filter((a) => !document.getElementById(a.hash.slice(1))).length }));
  if (info.h1 !== 1 || info.noalt || info.ids) bad.push([s, "h1/alt/anchor", info.h1, info.noalt, info.ids]);
  if (info.desc > 200) bad.push([s, "description length", info.desc]);
  for (const k in info.data.en) for (const l of ["bs", "de"]) if (info.data[l][k] === info.data.en[k] && info.data.en[k].length > 14) bad.push([s, l, "same as English:", k, info.data.en[k].slice(0, 40)]);
  info.links.forEach((l) => l.startsWith(B) && links.set(l.split("?")[0], s));
  for (const l of ["en", "bs", "de"]) for (const [W, H] of [[1440, 900], [1024, 700], [390, 844], [320, 640]]) {
    await p.setViewport({ width: W, height: H }); await p.evaluate((l) => { document.querySelector(`[data-lang=${l}]`).click(); document.documentElement.classList.add("is3d"); }, l);
    const r = await p.evaluate(() => { const sm = innerWidth <= 820; const c = document.createElement("canvas").getContext("2d"), cut = [...document.querySelectorAll("h1,h2,h3,.label")].flatMap((e) => { const cs = getComputedStyle(e), w = e.clientWidth; if (!w) return []; c.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; c.letterSpacing = cs.letterSpacing; return e.textContent.split(/[\s\u00ad-]+/).filter((x) => c.measureText(x).width > w + 1); });
      return { cut, over: document.documentElement.scrollWidth - innerWidth, tall: [...document.querySelectorAll(".beat .text")].map((t) => t.offsetHeight - (sm ? innerHeight * 0.39 + (t.closest(".hero") ? 60 : 0) : innerHeight - 150)).filter((d) => d > 0).map(Math.round) }; });
    if (r.over > 0 || (W > 320 && r.tall.length)) bad.push([s, l, W, "overflow", r.over, "too tall by", r.tall.join()]);
    if (r.cut.length) bad.push([s, l, W, "word cut:", r.cut.join()]);
    await p.evaluate(() => document.documentElement.classList.remove("is3d"));
  }
}
for (const [l, s] of links) { const [u, h] = l.split("#"), r = await fetch(u); if (!r.ok) bad.push(["link", l, "on", s]); else if (h && !(await r.text()).includes(`id="${h}"`)) bad.push(["anchor", l, "on", s]); }
console.log(slugs.length, "pages,", links.size, "links,", bad.length, "problems"); bad.forEach((x) => console.log(x.join(" ")));
process.exit();
