// Every page except the homepage. Its texts and scenes are in the page itself (make-pages.mjs).
import "./all.css";
import { initLang, start3d } from "./lang.js";
import "./tools.js";
const { copy, beats } = JSON.parse(document.getElementById("page-data").textContent);
let scene, lang;
initLang(copy, window.AMS_HOME.lang, (l) => { lang = l; scene?.setLang(l); });
if (beats.length) start3d(() => lang, (s) => { scene = s; }, beats);
