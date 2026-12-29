import copy, { COUNTS } from "./copy.js";
import alts from "./alts.js";
import { pickScreen } from "./picks.js";
import { initLang, start3d } from "./lang.js";
import { createBoard } from "./prize.js";
import "./tools.js";

for (const l in alts) Object.assign(copy[l], alts[l]);

let scene, lang, board;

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
  const img = document.querySelector("#disciplines img"), name = pickScreen(disc); // the still picture, for visitors without 3D
  if (img.dataset.img !== name) {
    img.dataset.img = name; img.dataset.alt = disc === "dance" ? "dis.alt" : `alt.${name}`;
    img.src = `/home-media/${lang}/${name}.webp`; img.alt = t[img.dataset.alt];
  }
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

initLang(copy, window.AMS_HOME.lang, (l) => { lang = l; showDiscipline(); scene?.setLang(l); board?.refresh(); });
start3d(() => lang, (s) => {
  scene = s; scene.setDiscipline(disc);
  board = createBoard(document.querySelector(".stage"), (k) => copy[lang][k]);
  scene.onGame(board.show);
});
