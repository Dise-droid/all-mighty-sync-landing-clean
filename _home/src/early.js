// Runs before first paint (plain script, copied to /home-media/early.js): picks the language and 3D or not,
// so the layout never moves and images load once, in the right language.
(function () {
  var root = document.documentElement, LANGS = ["en", "bs", "de"];

  // Same rules as js/i18n.js on the other pages: manual choice, time zone, browser language.
  function detect() {
    try { var s = localStorage.getItem("amsync-lang"); if (LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    if (/Sarajevo|Belgrade|Zagreb|Podgorica|Skopje|Ljubljana/.test(tz)) return "bs";
    if (/Berlin|Vienna|Zurich|Vaduz/.test(tz)) return "de";
    var list = navigator.languages || [];
    for (var i = 0; i < list.length; i++) {
      if (/^(bs|hr|sr)/i.test(list[i])) return "bs";
      if (/^de/i.test(list[i])) return "de";
      if (/^en/i.test(list[i])) return "en";
    }
    return "en";
  }
  function can3d() {
    if (/[?&]static\b/.test(location.search)) return false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    var c = navigator.connection;
    if ((c && c.saveData) || (navigator.deviceMemory && navigator.deviceMemory <= 2)) return false;
    try { return !!document.createElement("canvas").getContext("webgl2"); } catch (e) { return false; }
  }
  var lang = detect();
  window.AMS_HOME = { lang: lang, go3d: can3d() };
  root.lang = lang;
  if (window.AMS_HOME.go3d) root.classList.add("is3d");
  if (lang === "en") return;

  // point images at the right language while the page is still being read
  function swap(img) {
    if (img.srcset) img.srcset = img.srcset.replace(/home-media\/en\//g, "home-media/" + lang + "/");
    img.src = img.getAttribute("src").replace("home-media/en/", "home-media/" + lang + "/");
  }
  var seen = new MutationObserver(function (list) {
    list.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeName === "IMG" && n.hasAttribute("data-img")) swap(n); }); });
  });
  seen.observe(root, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", function () { seen.disconnect(); });
})();
