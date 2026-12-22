/* ════════════════════════════════════════════════════════════
   generator/dev_apt_dash_check.js v1.1 · 23-Dec-2026 (website zip V3.3: D7, D8, D9 = ChatGPT तीसरा ऑडिट, UDV4-02 और 03; v1.0 website zip V3.2; ChatGPT पुनः ऑडिट 23-Dec, UDV3-01, 02, 06)
   असली assets/dashboard.js के वही टुकड़े (aptLastRead ... aptBack, और "सलाह" तथा "मेरे कोर्स" के दोनों पैनल) एक नक़ली पन्ने पर चलाकर देखता है:
     D1  नया नतीजा उसी खिड़की में दिखता है (पुराना sid, फिर नया sid); साथ-साथ की दो पूछ = एक ही पूछ; इंटरनेट टूटे, फिर जुड़े;
         पहले कोई नतीजा नहीं, फिर पहला; खाता बदले तो पहले वाले का जवाब किसी को नहीं दिखता; पन्ने पर लौटने से ताज़ा, 20 सेकंड की रोक
     D2  नया नतीजा अधूरा या टूटा हो: पुराना स्थानीय नतीजा उसकी जगह नहीं; "दोबारा कोशिश करें"; 0 उद्यम = नतीजा, स्थानीय नहीं;
         स्थानीय नतीजा सिर्फ़ "इस फ़ोन में रखा" और तारीख़ के साथ
     D6  दूसरे फ़ोन पर (फ़ोन में कुछ नहीं) भी वही "कोर्स पढ़ें", website की सूची से; ग़लत पता कभी कड़ी नहीं; सूची न उतरे तो अंदाज़ा नहीं
   चलाना: node generator/dev_apt_dash_check.js
   ════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, ".."), rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let pass = 0, fail = 0; function ok(c, m, i) { if (c) pass++; else { fail++; console.log("❌ " + m + (i !== undefined ? "\n     " + String(i).slice(0, 320) : "")); } }
const D = rd("assets/dashboard.js");
function cut(a, b) { const i = D.indexOf(a), j = i < 0 ? -1 : D.indexOf(b, i); if (i < 0 || j < 0) { console.log("❌ dashboard.js में नहीं मिला: " + (i < 0 ? a : b)); process.exit(1); } return D.slice(i, j); }
const PARTS = [cut("function aptMine(){", "\n"), cut("const MG_EN = ", "/* (v6.76.0"), cut("function udySecLine(m){", "\n"), cut("function aptFeeNote(){", "let APT_LAST_REQ"), cut("let APT_LAST_REQ=null", "function mgEn(t)"),
  "const LAZY={};", cut("  let CRS_REP_GEN=0;", "  /* 🏫 मेरे केंद्र के कोर्स"), 'let CRS_LOADED=true; LAZY["pnl-courses"]=function(){ if(CRS_LOADED){ crsReportFill(); return; } };', cut("  var APT_GEN=0;", "  /* (15-Dec-2026, Founder-फ़ैसला) उद्यम यात्रा")];
ok(/LAZY\["pnl-courses"\] = function\(\)\{\n    if\(CRS_LOADED\)\{ crsReportFill\(\); return; \} CRS_LOADED=true;/.test(D), "\"मेरे कोर्स\" पैनल फिर खुलने पर रिपोर्ट के कोर्स ताज़ा");
ok(!/APT_LAST_P\b/.test(D) && !/APT_LAST_UID/.test(D), "जवाब पूरे समय के लिए नहीं रखा जाता (APT_LAST_P नहीं)");
function world() {
  const W = { uid: "ram", calls: 0, gate: null, ls: {}, now: Date.UTC(2026, 11, 23, 6), ev: {}, scripts: { "/assets/udyam_data.js": 1, "/assets/suchi_index.js": 1 }, loads: 0 };
  const mk = (id) => ({ id: id, innerHTML: "", closest: (s) => (s === ".panel.on" && W.open === id ? {} : null) });
  W.el = { aptGateBox: mk("aptGateBox"), crsReport: mk("crsReport") };
  class DT extends Date { constructor(...a) { if (a.length) super(...a); else super(W.now); } static now() { return W.now; } }
  const on = (n, f) => { (W.ev[n] = W.ev[n] || []).push(f); };
  const c = { console, setTimeout, Promise, JSON, Math, Number, String, Object, Array, RegExp, encodeURIComponent, Date: DT, location: { pathname: "/dashboard/student/" }, db: {}, auth: { get currentUser() { return W.uid ? { uid: W.uid } : null; } }, functions: {},
    localStorage: { getItem: (k) => (k in W.ls ? W.ls[k] : null), setItem: (k, v) => { W.ls[k] = String(v); } },
    vu: (u) => (u ? u.uid : ""), $: (id) => W.el[id] || null, TT: (h) => String(h), esc: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), HREF2: (a) => 'href="' + a + '"', parenEn: () => "", DE: (s) => s,
    payOpenNow: () => W.now >= 1800901800000, collection: () => ({}), query: () => ({}), where: () => ({}), getDocs: async () => ({ forEach() {} }),
    httpsCallable: (f, n) => async () => { if (n !== "aptGate") return { data: {} }; W.calls++; const g = W.gate; return { data: await g(W.uid) }; },
    loadScriptOnce: async (src, ready) => { W.loads++; if (!W.scripts[src]) return false; if (!ready()) vm.runInContext(rd(src.slice(1)), c); return !!ready(); },
    document: { visibilityState: "visible", addEventListener: on } };
  c.window = c; c.window.addEventListener = on; vm.createContext(c);
  vm.runInContext(PARTS.join("\n") + "\nthis.__x={LAZY,aptLastServer,aptRowsFor,aptBack,udyCourses,udyCoursePath,crsReportFill};", c, { filename: "dashboard-part.js" });
  W.x = c.__x; W.c = c;
  W.panel = async () => { W.open = "aptGateBox"; await W.x.LAZY["pnl-aptitude"](); return W.el.aptGateBox.innerHTML; };
  W.crs = async () => { await W.x.crsReportFill(); return W.el.crsReport.innerHTML; };
  W.local = (uid, sid, udy, o) => { W.ls["acs_apt_sess_v1:" + uid] = JSON.stringify({ uid: uid, prev: Object.assign({ at: Date.UTC(2026, 11, 1), sid: sid, udy: udy }, o || {}) }); };
  return W;
}
const KNOWN = (() => { const c = {}; vm.createContext(c); vm.runInContext(rd("assets/udyam_data.js") + "\nthis.S=ALL_SECTORS;", c); const h = {}; c.S.forEach((u) => { h[u.n] = 1; }); return (n) => !!h[n]; })();
const code = (n) => "U" + String(n).padStart(4, "0");
const rep = (ns) => ({ rv: 2, lang: "hi", mv: "t", rows: ns.map((n) => ({ n: n, code: code(n), name: "नाम" + n, m: 3, e: "🏭", sec: "विनिर्माण" })), none: !ns.length });
const last = (sid, ns, o) => ({ ok: true, loggedIn: true, last: Object.assign({ sid: sid, rv: 2, rep: rep(ns), top: [{ k: 1, score: 90 }], endAtMs: Date.UTC(2026, 11, 22) }, o || {}) });
const loc = (n, c) => ({ n: n, nm: "स्थानीय" + n, c: c || "", s: 3, m: 1 });
(async function () {
  for (const which of ["panel", "crs"]) {
    const nm = which === "panel" ? "सलाह: " : "मेरे कोर्स: ";
    /* D1 */
    let W = world(); W.gate = async () => last("old", [21]);
    let h = await W[which](); ok(/नाम21/.test(h) && /U0021/.test(h), nm + "D1 पहला नतीजा", h);
    W.gate = async () => last("new", [310, 116]); h = await W[which]();
    ok(/नाम310/.test(h) && !/नाम21</.test(h) && W.calls === 2, nm + "D1 उसी खिड़की में नया नतीजा, पुराना नहीं (ऑडिट: second=old, calls=1)", W.calls + " " + h);
    W.gate = async () => { throw new Error("net"); }; h = await W[which](); ok(/server से जवाब नहीं मिला/.test(h) && /data-aptretry/.test(h) && !/नाम310/.test(h), nm + "D1 इंटरनेट टूटा: साफ़ संदेश और \"दोबारा कोशिश करें\"", h);
    W.gate = async () => last("new", [310]); h = await W[which](); ok(/नाम310/.test(h), nm + "D1 इंटरनेट लौटा: नतीजा फिर", h);
    W = world(); W.gate = async () => ({ last: null }); h = await W[which](); ok(!/नाम/.test(h) && /रिपोर्ट/.test(h) && !/data-aptretry/.test(h), nm + "D1 कोई नतीजा नहीं", h);
    W.gate = async () => last("one", [5]); h = await W[which](); ok(/नाम5</.test(h), nm + "D1 फिर पहला नतीजा", h);
    /* खाता बदला, जवाब बाद में आया */
    W = world(); let go; W.gate = (u) => (u === "ram" ? new Promise((r) => { go = () => r(last("ramsid", [21])); }) : Promise.resolve(last("shyam", [116])));
    const p1 = W[which](); await new Promise((r) => setTimeout(r, 5)); W.uid = "shyam"; await W[which](); go(); await p1;
    h = which === "panel" ? W.el.aptGateBox.innerHTML : W.el.crsReport.innerHTML; ok(/नाम116/.test(h) && !/नाम21</.test(h), nm + "D1 खाता बदला: पहले वाले का देर से आया जवाब नहीं दिखता", h);
    /* पुराना जवाब बाद में आए (उसी खाते का) */
    W = world(); let first; W.gate = () => new Promise((r) => { first = () => r(last("s1", [21])); });
    const a = W[which](), b = W[which](); await new Promise((r) => setTimeout(r, 5)); first(); await a; await b; ok(W.calls === 1, nm + "D1 साथ-साथ की दो पूछ = एक ही पूछ", W.calls);
    /* D2 */
    const BAD = { "rep नहीं": { rep: undefined }, "rep null": { rep: null }, "rv 3": { rv: 3 }, "rep का rv 1": { rep: Object.assign(rep([5]), { rv: 1 }) }, "rows पाठ": { rep: { rv: 2, rows: "x" } }, "6 पंक्तियाँ": { rep: rep([1, 2, 3, 4, 5, 6]) }, "एक उद्यम दो बार": { rep: rep([5, 5]) }, "कोड ग़लत": { rep: (() => { const r = rep([5]); r.rows[0].code = "U0006"; return r; })() }, "नाम ख़ाली": { rep: (() => { const r = rep([5]); r.rows[0].name = ""; return r; })() } };
    for (const k of Object.keys(BAD)) {
      W = world(); W.local("ram", "A", [loc(21, "/courses/hi/welding/")]); W.gate = async () => last("B", [5], BAD[k]); h = await W[which]();
      ok(/सूची अभी नहीं मिली/.test(h) && /data-aptretry/.test(h) && !/स्थानीय21|नाम5|\/courses\//.test(h), nm + "D2 नया नतीजा टूटा (" + k + "): न पुराना स्थानीय, न कोर्स; \"दोबारा कोशिश करें\"", h);
      W.gate = async () => last("B", [116]); h = await W[which](); ok(/नाम116/.test(h) && !/स्थानीय21/.test(h), nm + "D2 (" + k + ") ठीक जवाब आते ही सिर्फ़ नया", h);
    }
    W = world(); W.local("ram", "A", [loc(21)]); W.gate = async () => last("B", []); h = await W[which](); ok(/साफ़ रुचि नहीं दिखी/.test(h) && !/स्थानीय21/.test(h), nm + "D2 0 उद्यम भी नतीजा है: स्थानीय नहीं दिखता", h);
    W = world(); W.local("ram", "A", [loc(21)]); W.gate = async () => { throw new Error("x"); }; h = await W[which](); ok(/स्थानीय21/.test(h) && /इस फ़ोन में रखा/.test(h) && /1\/12\/2026/.test(h), nm + "D2 बिना इंटरनेट: स्थानीय नतीजा, \"इस फ़ोन में रखा\" और तारीख़ के साथ", h);
    W = world(); W.local("ram", "A", [loc(21)]); W.gate = async () => last("A", [], { rv: undefined, rep: undefined }); h = await W[which](); ok(/स्थानीय21/.test(h) && /इस फ़ोन में रखा/.test(h), nm + "D2 पुराने समय की वही परीक्षा: इसी फ़ोन की सूची, लिखकर", h);
    W = world(); W.local("ram", "A", [loc(21)]); W.gate = async () => last("B", [], { rv: undefined, rep: undefined }); h = await W[which](); ok(!/स्थानीय21/.test(h) && /करियर टेस्ट के पन्ने पर देखिए/.test(h), nm + "D2 पुराने समय की दूसरी परीक्षा: इस फ़ोन की सूची नहीं", h);
    W = world(); W.local("shyam", "A", [loc(21)]); W.gate = async () => { throw new Error("x"); }; h = await W[which](); ok(!/स्थानीय21/.test(h), nm + "D2 दूसरे खाते का रखा नतीजा नहीं", h);
    W = world(); W.local("ram", "A", [loc(21)], { bad: 1 }); W.gate = async () => { throw new Error("x"); }; h = await W[which](); ok(!/स्थानीय21/.test(h), nm + "D2 अधूरा रखा नतीजा (bad) नहीं", h);
    /* D6 */
    W = world(); W.gate = async () => last("S", [116, 310, 21, 463, 140]); const h1 = await W[which](); const hr = (x) => (x.match(/href="\/courses\/[^"]*"/g) || []).join();
    ok(hr(h1) === 'href="/courses/hi/welding/",href="/courses/hi/four-wheeler-driver/",href="/courses/hi/digital/dca/",href="/courses/hi/two-wheeler/"', nm + "D6 दूसरे फ़ोन पर भी वही कोर्स-कड़ियाँ", hr(h1));
    W = world(); W.local("ram", "S", [116, 310, 21, 463, 140].map((n) => loc(n, "/courses/hi/xyz/"))); W.gate = async () => last("S", [116, 310, 21, 463, 140]); const h2 = await W[which]();
    ok(hr(h2) === hr(h1) && h2 === h1, nm + "D6 दोनों फ़ोन पर हूबहू वही (फ़ोन की पुरानी कड़ी नहीं चलती)", hr(h2));
    W = world(); W.scripts["/assets/suchi_index.js"] = 0; W.gate = async () => last("S", [116]); h = await W[which](); ok(/नाम116/.test(h) && !/\/courses\//.test(h) && !/पाठ जल्द जुड़ेंगे/.test(h), nm + "D6 सूची न उतरे: नतीजा दिखता है, कड़ी का अंदाज़ा नहीं", h);
    W.scripts["/assets/suchi_index.js"] = 1; h = await W[which](); ok(/\/courses\/hi\/welding\//.test(h), nm + "D6 अगली बार सूची उतरी: कड़ी आ गई", h);
    /* D7 (v1.1, UDV4-02) कोर्स की कड़ी सिर्फ़ website की सूची से */
    const nav=(x)=>(x.match(/href="[^"]*"/g)||[]).filter((q)=>/courses/.test(q)).join();
    for (const miss of [["/assets/suchi_index.js"], ["/assets/udyam_data.js"], ["/assets/suchi_index.js", "/assets/udyam_data.js"]]) {
      W = world(); miss.forEach((m) => { W.scripts[m] = 0; }); W.local("ram", "S", [loc(116, "/courses/hi/four-wheeler-driver/")]); W.gate = async () => last("S", [116]); h = await W[which]();
      ok(/नाम116/.test(h) && nav(h) === "" && /कोर्स की जानकारी अभी नहीं मिली/.test(h) && /data-aptretry/.test(h) && !/पाठ जल्द जुड़ेंगे/.test(h), nm + "D7 सूची नहीं उतरी (" + miss.length + "), फ़ोन में उसी परीक्षा की ग़लत कड़ी: कोई कड़ी नहीं, साफ़ संदेश", h);
      miss.forEach((m) => { W.scripts[m] = 1; }); h = await W[which](); ok(nav(h) === 'href="/courses/hi/welding/"' && !/अभी नहीं मिली/.test(h), nm + "D7 सूची लौटी: सही कोर्स, संदेश गया", h);
      W = world(); miss.forEach((m) => { W.scripts[m] = 0; }); W.gate = async () => last("S", [116]); h = await W[which](); ok(nav(h) === "" && /कोर्स की जानकारी अभी नहीं मिली/.test(h), nm + "D7 दूसरा फ़ोन, सूची नहीं: कड़ी नहीं", h);
      W = world(); miss.forEach((m) => { W.scripts[m] = 0; }); W.local("ram", "S", [loc(116, "/courses/hi/four-wheeler-driver/")]); W.gate = async () => { throw new Error("x"); }; h = await W[which](); ok(/स्थानीय116/.test(h) && nav(h) === "", nm + "D7 इंटरनेट नहीं, सूची नहीं: फ़ोन का नतीजा, पर कड़ी नहीं", h);
    }
    W = world(); W.local("ram", "S", [loc(116, "/courses/hi/four-wheeler-driver/")]); W.gate = async () => { throw new Error("x"); }; h = await W[which](); ok(nav(h) === 'href="/courses/hi/welding/"', nm + "D7 सिर्फ़ फ़ोन का नतीजा, ग़लत रखी कड़ी: सूची की सही कड़ी", nav(h));
    W = world(); W.gate = async () => last("S", [21, 116]); h = await W[which](); ok(nav(h) === 'href="/courses/hi/welding/"' && /U0021/.test(h) && !/अभी नहीं मिली/.test(h), nm + "D7 जाना हुआ उद्यम, जिसका कोर्स नहीं: कोड दिखता है, कड़ी नहीं", h);
    /* D8 (v1.1, UDV4-03) फ़ोन में रखे नतीजे का कोड: सिर्फ़ मास्टर-सूची का सही नंबर */
    const one = async (u, sc) => { W = world(); if (sc) W.scripts["/assets/udyam_data.js"] = 0; W.local("ram", "A", [Object.assign({ nm: "स्थानीय", s: 3, m: 1 }, u)]); W.gate = async () => { throw new Error("x"); }; return W[which](); };
    const codes = (x) => (x.match(/U\d{4,}/g) || []).join();
    for (const t of [[{ n: 116 }, "U0116", "सही नंबर"], [{ n: 1215 }, "U1215", "सही नंबर"], [{ n: 116, cd: "U1215" }, "U0116", "रखा कोड ग़लत: नंबर का सही कोड"], [{ n: 1199, cd: "U1215" }, KNOWN(1199) ? "U1199" : "", "ऑडिट: n 1199, कोड U1215"], [{ n: 999999 }, "", "अनजान नंबर"], [{ n: 999999, cd: "U999999" }, "", "अनजान नंबर, रखा कोड"], [{ n: 116.5, cd: "U0116" }, "", "अधूरा नंबर"], [{ cd: "U0116" }, "", "नंबर नहीं"], [{ n: null, cd: "U0116" }, "", "नंबर null"], [{ n: "116", cd: "U0116" }, "", "नंबर पाठ में"], [{ n: 0 }, "", "0"], [{ n: -5 }, "", "घटा 5"]]) {
      h = await one(t[0]); ok(/स्थानीय/.test(h) && codes(h) === t[1] && (t[1] ? !/apt-nocode/.test(h) : /ACS कोड अभी उपलब्ध नहीं है/.test(h) && !/href="\/courses/.test(h)), nm + "D8 " + t[2] + " (" + JSON.stringify(t[0]) + ")", codes(h) + " " + h);
    }
    h = await one({ n: 116, cd: "U0116", c: "/courses/hi/welding/" }, 1); ok(codes(h) === "" && /ACS कोड अभी उपलब्ध नहीं है/.test(h) && !/href="\/courses/.test(h), nm + "D8 मास्टर-सूची नहीं उतरी: न कोड, न कड़ी, साफ़ पंक्ति", h);
    /* D9 (v1.1) rv ठीक 2; rv न हो पर रूप हो = टूटा; server का "नहीं है" = null */
    for (const t of [[{ rv: "2" }, "rv पाठ \"2\""], [{ rv: null }, "rv null, रूप है"], [{ rv: undefined }, "rv नहीं, रूप है"], [{ rep: Object.assign(rep([5]), { rv: "2" }) }, "रूप का rv पाठ"], [{ rep: (() => { const r = rep([5]); r.rows[0].n = "5"; return r; })() }, "उद्यम का नंबर पाठ"]]) {
      W = world(); W.local("ram", "B", [loc(21)]); W.gate = async () => last("B", [5], t[0]); h = await W[which](); ok(/सूची अभी नहीं मिली/.test(h) && !/स्थानीय21|नाम5/.test(h), nm + "D9 " + t[1] + ": टूटा माना, पुराना रास्ता नहीं", h);
    }
    W = world(); W.local("ram", "B", [loc(21)]); W.gate = async () => last("B", [], { rv: null, rep: null }); h = await W[which](); ok(/स्थानीय21/.test(h), nm + "D9 rv null और रूप null (server का \"नहीं है\") = पुरानी परीक्षा", h);
  }
  const W = world(), P = W.x.udyCoursePath;
  ok(P("/courses/hi/welding/") && P("/courses/hi/bhasha/zulu/a.html") && !P("https://x.in/courses/a/") && !P("//x.in/courses/") && !P("javascript:alert(1)") && !P("/courses/../x") && !P("/courses//x/") && !P("/udyam/x.html") && !P(null) && !P('/courses/"x'), "D6 कड़ी सिर्फ़ इसी site के /courses/ की");
  /* पन्ने पर लौटना */
  W.gate = async () => last("a", [21]); await W.panel(); const c0 = W.calls; W.gate = async () => last("b", [310]);
  W.ev.focus.forEach((f) => f()); await new Promise((r) => setTimeout(r, 20)); ok(W.calls === c0, "D1 20 सेकंड के भीतर दोबारा नहीं पूछता");
  W.now += 25000; W.ev.visibilitychange.forEach((f) => f()); W.ev.focus.forEach((f) => f()); await new Promise((r) => setTimeout(r, 30));
  ok(W.calls === c0 + 1 && /नाम310/.test(W.el.aptGateBox.innerHTML), "D1 टेस्ट के पन्ने से लौटने पर नया नतीजा, एक ही पूछ से", W.calls - c0);
  W.now += 25000; W.open = ""; W.ev.pageshow.forEach((f) => f()); await new Promise((r) => setTimeout(r, 20)); ok(W.calls === c0 + 1, "D1 दूसरा पैनल खुला हो तो नहीं पूछता");
  console.log((fail ? "⛔ dev_apt_dash_check v1.1: " : "🏁 dev_apt_dash_check v1.1: ") + "पास " + pass + " · FAIL " + fail);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("❌ रोबोट रुक गया: " + (e && e.stack || e)); process.exit(1); });
