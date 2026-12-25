import copy, { COUNTS } from "./copy.js";

const root = document.documentElement;
let scene, lang;

function setLang(next) {
  lang = next;
  root.lang = lang;
  const t = copy[lang];
  for (const el of document.querySelectorAll("[data-t]")) el.textContent = t[el.dataset.t];
  for (const el of document.querySelectorAll("[data-aria]")) el.setAttribute("aria-label", t[el.dataset.aria]);
  for (const el of document.querySelectorAll("[data-img]")) {
    const src = `/home-media/${lang}/${el.dataset.img}.webp`;
    if (el.getAttribute("src") !== src) {
      if (el.srcset) el.srcset = el.srcset.replace(/home-media\/\w+\//g, `home-media/${lang}/`);
      el.src = src;
    }
    el.alt = t[el.dataset.alt];
  }
  for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", b.dataset.lang === lang);
  for (const el of document.querySelectorAll("[data-badge]")) el.src = `/home-media/${lang}/${el.dataset.badge}`;
  // the App Store address needs a country: without one Apple falls back to the US store, where the app is not listed
  document.getElementById("app-store").href = `https://apps.apple.com/${lang === "de" ? "de" : "ba"}/app/all-mighty-sync/id6776313753`;
  showDiscipline();
  // js/script.js (contact form) and the other pages read this key
  try { localStorage.setItem("amsync-lang", lang); } catch {}
  scene?.setLang(lang);
}
for (const b of document.querySelectorAll("[data-lang]")) b.addEventListener("click", () => setLang(b.dataset.lang));

// --- disciplines: plain links without JavaScript, a picker with it (the link moves into the details)
let disc = "dance";
const discInfo = document.getElementById("disc-info");
for (const li of document.querySelectorAll("#disc li")) {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.t = `d.${li.dataset.d}`;
  b.addEventListener("click", () => { disc = li.dataset.d; showDiscipline(); scene?.setDiscipline(disc); });
  li.replaceChildren(b);
}
function showDiscipline() {
  const t = copy[lang], counts = COUNTS[disc];
  for (const li of document.querySelectorAll("#disc li")) li.firstChild.setAttribute("aria-pressed", li.dataset.d === disc);
  const page = document.querySelector(`#disc [data-d="${disc}"]`).dataset.p;
  const p = (text, cls) => { const e = document.createElement("p"); e.textContent = text; if (cls) e.className = cls; return e; };
  const out = counts ? [p(t["dis.cat"](...counts), "count"), p(t[`c.${disc}`])] : [p(t["dis.other"])];
  if (disc === "dance") out.push(p(t["dis.dance"], "only3d"));
  if (page && counts) {
    const a = document.createElement("a"), w = p("");
    a.href = page; a.textContent = t["dis.page"];
    w.append(a); out.push(w);
  }
  discInfo.replaceChildren(...out);
}

// --- brand colour
const swatches = document.getElementById("swatches");
function pick(color, button) {
  for (const x of swatches.querySelectorAll("button")) x.setAttribute("aria-pressed", x === button);
  scene?.setAccent(color);
}
for (const c of ["#E88E24", "#2D2D8C", "#C8323C", "#1F8A5B", "#1E6FB8", "#7A3E9D"]) {
  const b = document.createElement("button");
  b.type = "button";
  b.style.backgroundColor = c;
  b.setAttribute("aria-label", c);
  b.setAttribute("aria-pressed", c === "#E88E24");
  b.addEventListener("click", () => pick(c, b));
  swatches.append(b);
}
{
  const label = document.createElement("label"), input = document.createElement("input"), text = document.createElement("span");
  input.type = "color";
  input.value = "#0F8B8D";
  text.dataset.t = "brand.own";
  input.addEventListener("input", () => pick(input.value, null));
  label.append(input, text);
  swatches.append(label);
}

// --- 3D, after first paint, only where it will run well
const { go3d, lang: firstLang } = window.AMS_HOME; // decided in early.js
setLang(firstLang);

if (go3d) {
  const start = async () => {
    try {
      const { createScene } = await import("./scene.js");
      scene = await createScene(document.getElementById("scene"), [...document.querySelectorAll(".beat")], document.getElementById("plain"), lang);
      scene.setLang(lang);
      scene.setDiscipline(disc);
      root.classList.add("ready");
    } catch (e) {
      console.error(e);
      root.classList.remove("is3d");
    }
  };
  const idle = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200));
  document.readyState === "complete" ? idle() : addEventListener("load", idle);
}
