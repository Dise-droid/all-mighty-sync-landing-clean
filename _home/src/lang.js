// Language switch shared by the homepage and the other pages. copy: { en, bs, de }, each a map of key -> text.
import { showCode } from "./prize.js";
const root = document.documentElement;
export function initLang(copy, first, after) {
  function set(lang) {
    root.lang = lang;
    const t = copy[lang];
    for (const el of document.querySelectorAll("[data-t]")) if (t[el.dataset.t] !== undefined) el.textContent = t[el.dataset.t];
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
    // js/script.js (contact form) reads this key
    try { localStorage.setItem("amsync-lang", lang); } catch {}
    after(lang);
  }
  for (const b of document.querySelectorAll("[data-lang]")) b.addEventListener("click", () => set(b.dataset.lang));
  set(first);
  showCode();
}

// 3D after first paint, only where it will run well (decided in early.js). beats: the page's scenes, or none for the homepage's.
export function start3d(getLang, onReady, beats) {
  if (!window.AMS_HOME.go3d) return;
  const start = async () => {
    try {
      const { createScene } = await import("./scene.js");
      const scene = await createScene(document.getElementById("scene"), [...document.querySelectorAll(".beat")], document.getElementById("plain"), getLang(), beats);
      scene.setLang(getLang());
      const button = document.getElementById("motion");
      const pause = (p) => {
        scene.setPaused(p);
        button.setAttribute("aria-pressed", p);
        try { localStorage.setItem("amsync-motion", p ? "off" : "on"); } catch {}
      };
      let off = false; try { off = localStorage.getItem("amsync-motion") === "off"; } catch {}
      pause(off);
      button.addEventListener("click", () => pause(button.getAttribute("aria-pressed") !== "true"));
      button.hidden = false;
      onReady(scene);
      root.classList.add("ready");
    } catch (e) {
      console.error(e);
      root.classList.remove("is3d");
    }
  };
  const idle = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200));
  document.readyState === "complete" ? idle() : addEventListener("load", idle);
}
