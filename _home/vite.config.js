import { defineConfig } from "vite";
import copy from "./src/copy.js";
import { CODES } from "./codes-config.mjs";

// Writes the English text into the HTML, so the page reads fully without JavaScript.
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const text = (k) => { if (typeof copy.en[k] !== "string") throw new Error(`copy.js has no "${k}"`); return esc(copy.en[k]); };
const fillEnglish = {
  name: "fill-english",
  transformIndexHtml: { order: "pre", handler: (html) => html
    .replace("CODES_URL", CODES.url)
    .replace(/(<[^>]*\bdata-t="([^"]+)"[^>]*>)(?=<\/)/g, (_, tag, k) => tag + text(k))
    .replace(/data-alt="([^"]+)"([^>]*) alt=""/g, (_, k, rest) => `data-alt="${k}"${rest} alt="${text(k)}"`)
    .replace(/data-aria="([^"]+)"/g, (m, k) => `${m} aria-label="${text(k)}"`) },
};
export default defineConfig({
  base: "/", plugins: [fillEnglish], define: { __CODES__: JSON.stringify(CODES) },
  build: { rollupOptions: { input: ["index.html", "page.html"] }, target: "es2022", modulePreload: { polyfill: false }, assetsInlineLimit: 0, assetsDir: "home-assets", chunkSizeWarningLimit: 900 },
});
