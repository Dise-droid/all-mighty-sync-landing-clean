// The scoreboard of the hidden basketball game (hoops.js), and the code it gives away.
// The site has no server, so every winner's code is made in their own browser: HOOPS- and five characters.
const KEY = "amsync-code", CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const read = () => { try { const c = localStorage.getItem(KEY); return /^HOOPS-[A-Z2-9]{5}$/.test(c) ? c : null; } catch { return null; } };
let mine = null;
function code() {
  mine ||= read() || "HOOPS-" + [...crypto.getRandomValues(new Uint32Array(5))].map((n) => CHARS[n % CHARS.length]).join("");
  try { localStorage.setItem(KEY, mine); } catch {}
  return mine;
}
// The contact form shows its code field only to someone who has won one. Used on every page.
export function showCode() {
  const label = document.getElementById("code-field"), c = mine || read();
  if (!label || !c) return;
  label.hidden = false;
  label.querySelector("input").defaultValue = c; // stays filled in after the form is sent and cleared
}

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
// text(key): the current language
export function createBoard(stage, text) {
  const box = el("div", "hoops"), board = el("p", "hoops-score"), say = el("div", "hoops-say");
  const pts = el("strong"), secs = el("strong"), cap1 = el("span"), cap2 = el("span");
  const a = el("span", "cell"), b = el("span", "cell"); a.append(pts, cap1); b.append(secs, cap2); board.append(a, b);
  board.setAttribute("aria-hidden", "true"); say.setAttribute("role", "status");
  box.append(board, say); box.hidden = true; stage.append(box);
  let last = null, timer;
  function show(s) {
    last = s; clearTimeout(timer);
    box.hidden = s.kind === "hide";
    if (box.hidden) { say.replaceChildren(); return; }
    board.hidden = s.kind === "won";
    board.classList.toggle("hurry", s.kind === "play" && s.left <= 5);
    box.classList.toggle("won", s.kind === "won");
    pts.textContent = `${s.points}/${s.win}`; secs.textContent = s.left;
    cap1.textContent = text("hoop.points"); cap2.textContent = text("hoop.seconds");
    if (s.kind === "won") {
      const go = el("a", "btn", text("hoop.use")); go.href = "#contact-section";
      say.replaceChildren(el("p", "hoops-title", text("hoop.won")), el("p", "", text("hoop.code")), el("p", "hoops-code notranslate", code()), go);
      showCode();
    } else if (s.kind === "play") { if (s.points && say.firstChild) say.replaceChildren(); } // "6 points in 20 seconds" stays until the next basket
    else say.replaceChildren(el("p", "", text(s.kind === "start" ? "hoop.start" : "hoop.lost")));
    if (s.kind === "lost") timer = setTimeout(() => show({ kind: "hide" }), 6000);
  }
  return { show, refresh: () => last && !box.hidden && show(last) };
}
