// The scoreboard of the hidden basketball game (hoops.js), and the code it gives away.
// The app's database makes each code and marks it as used when the contact form is sent (codes-config.mjs), so it works once.
const KEY = "amsync-free-month"; // { code, token, used }: token lets the same visitor press Send again after a network error
let mine = null, asking = null;
function saved() {
  if (!mine) try { mine = JSON.parse(localStorage.getItem(KEY)); } catch {}
  return mine;
}
function save(m) { mine = m; try { localStorage.setItem(KEY, JSON.stringify(m)); } catch {} }
async function ask(name, body) {
  const r = await fetch(`${__CODES__.url}/rest/v1/rpc/${name}`, { method: "POST", headers: { apikey: __CODES__.key, "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(12000) });
  if (!r.ok) throw new Error(`${name}: ${r.status}`);
  return r.json();
}
// The code of this browser, or a new one. null: no more codes today.
function getCode() {
  if (saved()) return Promise.resolve(mine);
  return (asking ||= ask("issue_website_code", {}).then((code) => { if (code) save({ code, token: crypto.randomUUID(), used: false }); return mine; }).finally(() => { asking = null; }));
}
// js/script.js (contact form) calls these: use() before sending ("ok", "used" or "unknown"), sent() afterwards.
window.AMS_CODE = {
  use: (code) => ask("use_website_code", { p_code: code, p_token: saved().token }),
  sent: () => { save({ ...mine, used: true }); showCode(); },
};
// The contact form shows its code field only to someone who has won one and not sent it yet. Used on every page.
export function showCode() {
  const label = document.getElementById("code-field"), m = saved();
  if (!label || !m) return;
  label.hidden = m.used;
  const input = label.querySelector("input"); input.defaultValue = input.value = m.used ? "" : m.code;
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
  function prize(s) {
    const title = el("p", "hoops-title", text("hoop.won")), fill = (...x) => { if (last === s && !box.hidden) say.replaceChildren(title, ...x); };
    fill(el("p", "", text("hoop.wait")));
    getCode().then((m) => {
      if (!m) return fill(el("p", "", text("hoop.none")));
      if (m.used) return fill(el("p", "", text("hoop.had")));
      const go = el("a", "btn", text("hoop.use")); go.href = "#contact-section";
      showCode();
      fill(el("p", "", text("hoop.code")), el("p", "hoops-code notranslate", m.code), go);
    }).catch((e) => {
      console.error(e);
      const again = el("button", "btn", text("hoop.again")); again.type = "button"; again.addEventListener("click", () => prize(s));
      fill(el("p", "", text("hoop.fail")), again);
    });
  }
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
      prize(s);
    } else if (s.kind === "play") { if (s.points && say.firstChild) say.replaceChildren(); } // "6 points in 20 seconds" stays until the next basket
    else say.replaceChildren(el("p", "", text(s.kind === "start" ? "hoop.start" : "hoop.lost")));
    if (s.kind === "lost") timer = setTimeout(() => show({ kind: "hide" }), 6000);
  }
  return { show, refresh: () => last && !box.hidden && show(last) };
}
