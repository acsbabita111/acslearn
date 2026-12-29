/* dev_mirror_runtime_check.js v2.0 (29-Dec-2026): सब पन्नों की एक-सी पट्टी, ☰ मेन्यू, नीचे की दो लाइन और "ACS से जुड़िए" का परदा।
   acs-universal.js को सचमुच चलाता है (छोटा बनावटी पन्ना, बिना किसी बाहरी package के), हिंदी, English और links.js की हर भाषा में।
   चलाना: repo-रूट से  node generator/dev_mirror_runtime_check.js */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, "..");
const L = require(path.join(ROOT, "assets/links.js"));
const ALL = fs.readFileSync(path.join(ROOT, "assets/acs-universal.js"), "utf8");
const cut = ALL.indexOf("/* ============================================================\n   udyam-intro"), SRC = cut > 0 ? ALL.slice(0, cut) : ALL;
let n = 0; function A(c, m) { if (!c) { console.log("❌ " + m); process.exit(1); } n++; }
class N {
  constructor(t) { this.tag = t; this.kids = []; this.at = {}; this.style = {}; this._t = ""; this.className = ""; this.parentNode = null; this.scrollWidth = 0; this.clientWidth = 0;
    const s = this; this.classList = { add(c) { if (!this.contains(c)) s.className += " " + c; }, remove(c) { s.className = s.className.split(" ").filter(x => x && x !== c).join(" "); }, contains: c => s.className.split(" ").includes(c), toggle(c, v) { (v === undefined ? !this.contains(c) : v) ? this.add(c) : this.remove(c); } }; }
  get firstChild() { return this.kids[0] || null; } get children() { return this.kids; }
  setAttribute(k, v) { this.at[k] = String(v); } getAttribute(k) { return k in this.at ? this.at[k] : null; }
  appendChild(c) { return this.insertBefore(c, null); }
  insertBefore(c, r) { if (c.parentNode) c.parentNode.removeChild(c); const i = r ? this.kids.indexOf(r) : this.kids.length; if (i < 0) throw new Error("insertBefore"); this.kids.splice(i, 0, c); c.parentNode = this; return c; }
  removeChild(c) { this.kids.splice(this.kids.indexOf(c), 1); c.parentNode = null; return c; }
  get textContent() { return this._t + this.kids.map(k => k.textContent).join(""); } set textContent(v) { this.kids = []; this._t = ""; const x = new N("#t"); x._t = String(v); this.appendChild(x); }
  set innerHTML(v) { this.kids = []; this._t = ""; this._h = v; const x = new N("span"); x._t = String(v).replace(/<[^>]*>/g, ""); this.appendChild(x); } get innerHTML() { return this._h || this.textContent; }
  addEventListener() { }
  all(f, o = []) { this.kids.forEach(k => { if (f(k)) o.push(k); k.all(f, o); }); return o; }
  querySelector(q) { return this.all(match(q))[0] || null; } querySelectorAll(q) { return this.all(match(q)); }
}
function match(q) { const last = q.trim().split(/\s+/).pop(), m = /^([a-z0-9]*)(?:#([\w-]+))?((?:\.[\w-]+)*)$/i.exec(last); if (!m) return () => false;
  const c = m[3].split(".").filter(Boolean); return k => (!m[1] || k.tag === m[1]) && (!m[2] || k.id === m[2]) && c.every(x => k.classList.contains(x)); }
function mk(t, c, id, txt, kids) { const e = new N(t); e.className = c || ""; if (id) e.id = id; if (txt) e.textContent = txt; (kids || []).forEach(k => e.appendChild(k)); return e; }
function boot(p, orig) {
  const body = mk("body", "", "", "", [
    mk("header", "acs-nav", "", "", [mk("div", "acs-nav-in", "", "", [mk("a", "acs-brand", "", "", [mk("span", "name", "acsName", "Applied Computer School®")]), mk("div", "acs-navbtns", "", "", [mk("button", "acs-navbtn"), mk("button", "acs-navbtn")])])]),
    mk("div", "acs-freebar", "", "", [mk("b", "", "acsTagline", "पुराना नारा"), mk("small", "", "acsOrigLang", orig || "मूल भाषा: हिंदी")]),
    mk("footer", "acs-footer", "", "", [mk("div", "wrap", "", "", [mk("h5", "", "acsFootName", "x"), mk("p", "", "acsAddr", "पुराना पता"), mk("nav", "acs-fmenu", "acsFooterMenu")])]),
    mk("nav", "acs-drawer", "acsDrawer", "", [mk("div", "", "acsMenuList", "", [mk("a", "", "", "पुरानी सूची")]), mk("a", "login", "acsLogin", "🔑 Login / Dashboard")])]);
  const d = { body, documentElement: { style: { setProperty() { } } }, head: mk("head"), readyState: "complete", addEventListener() { }, createElement: t => new N(t), createTextNode: t => { const x = new N("#t"); x._t = t; return x; },
    getElementById: id => body.all(k => k.id === id)[0] || null, querySelector: q => body.querySelector(q), querySelectorAll: q => /\[/.test(q) ? [] : body.querySelectorAll(q) };
  const w = { document: d, location: { pathname: p, hash: "", search: "", protocol: "https:" }, console, ACS_LINKS: L, ACS_CONFIG: { org: { name_hi: "अप्लाइड कंप्यूटर स्कूल", name_en: "Applied Computer School", tagline_hi: "हिं-नारा", tagline_en: "EN-TAG" } }, addEventListener() { }, setTimeout() { } };
  w.window = w; vm.runInNewContext(SRC, w); return { d, body, w };
}
const KEY = L.menu.map(m => m.key), href = (m, l) => (m.href_lang && m.href_lang[l]) || (l === "hi" ? m.href : m.href_en || m.href);
["hi", "en"].concat(Object.keys(L.patti)).forEach(l => {
  const W = L.patti[l], O = (L.labels || {})[l], hi = l === "hi", x = boot((hi ? "" : "/" + l) + "/career.html"), b = x.body, T = l + ": ";
  if (W) A(W.length === 7 && W.slice(0, 6).every(s => typeof s === "string" && s && !/[<>]/.test(s)) && Array.isArray(W[6]) && W[6].length === 5 && W[6].every(s => s && !/[<>]/.test(s)), T + "patti के सातों खाने");
  const k = b.querySelector(".acs-lnk").kids;
  A(k.length === 6 && k.every(a => a.textContent && a.href), T + "पट्टी में छह काम");
  A(hi || k.every(a => !/^\/(hi\/|career|bhasha|hunar|courses\/hi|contact\/hi)/.test(a.href)), T + "पट्टी की कोई कड़ी हिंदी पन्ने पर नहीं");
  A(k[0].className === "on" && k.filter(a => a.className === "on").length === 1, T + "चालू काम पर निशान");
  const bt = b.querySelector(".acs-navbtns").kids; A(bt.length === 4 && bt[1].href.indexOf("/dashboard/") === 0 && bt[2].href === "/registration-guide.html", T + "दाएँ के चार बटन");
  const m = x.d.getElementById("acsMenuList").kids; A(m.length === 10, T + "मेन्यू के 10 काम, पुरानी सूची हटी: " + m.length);
  KEY.forEach((q, i) => { const want = (O && O[q]) || (hi ? L.menu[i].label : L.menu[i].label_en); A(m[i].textContent === L.menu[i].icon + want, T + "मेन्यू का नाम " + q); A(m[i].href === (q === "home" ? (hi ? "/" : "/" + l + "/") : href(L.menu[i], l)), T + "मेन्यू का पता " + q); });
  A(!/डैशबोर्ड|डेशबोर्ड|Dashboard/i.test(b.textContent), T + "\"डैशबोर्ड\" शब्द कहीं नहीं (Founder 20:19)");
  const f = b.querySelector("footer.acs-footer").querySelector(".wrap").kids; A(f.length === 2 && f[0].kids.length === 4, T + "नीचे ठीक दो लाइन, चार कड़ियाँ");
  A(["refund", "privacy", "terms"].every((q, i) => f[0].kids[i + 1].href === (hi ? "" : "/en") + "/" + q + ".html" && (!hi || f[0].kids[i + 1].at["data-href-en"] === "/en/" + q + ".html")), T + "नीति के पते");
  A(f[1].textContent.indexOf(W ? W[5] : hi ? "मूल भाषा: हिंदी" : "Original language: Hindi") > 0, T + "मूल भाषा का निशान");
  const j = b.querySelector(".acs-judo"); A(j && j.querySelector(".jb").kids.length === 4 && j.querySelector(".jb").kids.every((a, i) => a.href.indexOf("/join.html?role=" + ["student", "teacher", "ustad", "workshop"][i]) === 0), T + "ACS से जुड़िए: चार बटन");
});
["/", "/te/", "/hi/mission.html", "/udyam/", "/en/industries/", "/courses/hi/", "/courses/en/", "/registration-guide.html", "/verify/", "/en/verify/", "/hi/network.html", "/vani/", "/vani/en/", "/contact/hi/"].forEach(p => A(boot(p).body.querySelector(".acs-judo"), "मेन्यू-पन्ने पर जुड़िए का परदा: " + p));
["/courses/hi/bhasha/tamil/", "/udyam/steel-structures-welding.html", "/refund.html", "/hunar.html"].forEach(p => A(!boot(p).body.querySelector(".acs-judo"), "बाक़ी पन्ने पर नहीं: " + p));
A(boot("/zhao/").body.querySelector(".acs-brand").getAttribute("href") === "/", "अनजान पता = हिंदी");
console.log("🏁 dev_mirror_runtime_check v2.0: " + n + " जाँचें पास, " + (Object.keys(L.patti).length + 2) + " भाषाएँ");
