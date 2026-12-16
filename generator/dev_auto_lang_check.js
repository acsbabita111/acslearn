/* ============================================================
   dev_auto_lang_check.js v1.2 (16-Dec-2026: /refund.html का English पन्ना है, इसलिए /en/refund.html; "न अपनी, न English" अब /exam-app.html से) · v1.1 (10-Dec-2026, पैनल-ऑडिट v1.2: ChatGPT-ऑडिट के दो दोष, English-पन्ना और ?…/#… साथ) · v1.0 (पैनल-ऑडिट v1.1) : अपने-आप भाषा (assets/acs-universal.js v3.1) का जाँच-यंत्र
   असली फ़ाइल का v3.0 हिस्सा (और उसके साथी: ACS_LANG_HOMES, acsPathLang, acsLangHome, acsLangTargets) नक़ली ब्राउज़र में चलता है:
   मोबाइल की भाषा, समय-क्षेत्र, बाहर/भीतर से आना, चुनी भाषा, bot, जगह-सवाल (हाँ/English/मना/✕) : हर बार कहाँ गया, यह देखा जाता है।
   "उस भाषा का पन्ना है या नहीं" का जवाब repo की असली फ़ाइलों से। साथ में 25 शहरों की जगह → राज्य की भाषा (assets/geo/in_state_lang.js)।
   चलाएँ: node generator/dev_auto_lang_check.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const U = fs.readFileSync(path.join(ROOT, "assets/acs-universal.js"), "utf8");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("  ⛔ " + m); } };
const grab = (re, what) => { const m = U.match(re); if (!m) { console.log("⛔ acs-universal.js में नहीं: " + what); process.exit(1); } return m[0]; };
const HOMES = grab(/var ACS_LANG_HOMES = \{[^}]*\};/, "ACS_LANG_HOMES");
const FN = ["acsPathLang", "acsLangHome", "acsLangTargets"].map(n => grab(new RegExp("function " + n + "\\([\\s\\S]*?\\n\\}", ""), n)).join("\n");
const i0 = U.indexOf("/* ── v3.0 (10-Dec-2026, पैनल-ऑडिट v1.1): अपने-आप भाषा ──");
if (i0 < 0) { console.log("⛔ v3.0 हिस्सा नहीं मिला"); process.exit(1); }
const MOD = U.slice(i0);
const LINKS = fs.readFileSync(path.join(ROOT, "assets/links.js"), "utf8");
const exists = (u) => { let p = u.split(/[?#]/)[0].replace(/^\//, ""); if (p === "" || p.endsWith("/")) p += "index.html"; return fs.existsSync(path.join(ROOT, p)); };

function run(o) {
  const st = { to: null, banner: null, ls: Object.assign({}, o.ls || {}), ss: Object.assign({}, o.ss || {}), geo: 0, scripts: [] };
  const body = { children: [], appendChild(e) { this.children.push(e); st.banner = e; }, removeChild(e) { this.children = this.children.filter(x => x !== e); if (st.banner === e) st.banner = null; } };
  function el(tag) { const e = { tag, attrs: {}, style: {}, _q: {}, parentNode: null, setAttribute(k, v) { this.attrs[k] = v; }, textContent: "",
    set innerHTML(h) { this._h = h; ["acs-jg-t", "acs-jg-yes", "acs-jg-en", "acs-jg-x"].forEach(c => { this._q["." + c] = { textContent: "", onclick: null }; }); }, get innerHTML() { return this._h; },
    querySelector(s) { return this._q[s] || null; } }; return e; }
  const head = { appendChild(e) { if (e.tag === "script") { st.scripts.push(e.src); if (/in_state_lang\.js$/.test(e.src)) { vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/geo/in_state_lang.js"), "utf8"), ctx); setTimeout(() => e.onload && e.onload(), 0); } } } };
  const doc = { readyState: "complete", referrer: o.ref || "", body, head, createElement: el, querySelector(s) { return o.noindex && /robots/.test(s) ? {} : null; }, addEventListener() {}, documentElement: { lang: "x" } };
  body.appendChild = function (e) { this.children.push(e); e.parentNode = body; st.banner = e; };
  const nav = { userAgent: o.ua || "Mozilla/5.0 (Linux; Android 10) Chrome/120 Mobile", languages: o.langs || ["en-US"], language: (o.langs || ["en-US"])[0], webdriver: false,
    geolocation: o.noGeo ? undefined : { getCurrentPosition(okf, errf) { st.geo++; if (o.geo === "deny") errf({ code: 1 }); else okf({ coords: { latitude: o.geo[0], longitude: o.geo[1] } }); } } };
  const ctx = {
    window: null, document: doc, navigator: nav, URL, console,
    location: { pathname: o.path || "/", search: o.search || "", hash: o.hash || "", origin: "https://acslearn.com", replace(u) { st.to = u; } },
    localStorage: { getItem: k => (k in st.ls ? st.ls[k] : null), setItem: (k, v) => { st.ls[k] = String(v); } },
    sessionStorage: { getItem: k => (k in st.ss ? st.ss[k] : null), setItem: (k, v) => { st.ss[k] = String(v); } },
    Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: o.tz || "Asia/Kolkata" }) }) },
    fetch: (u) => Promise.resolve({ ok: exists(u) }), setTimeout, Promise
  };
  ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(LINKS + "\n" + HOMES + "\n" + FN + "\n" + MOD, ctx);
  return { st, ctx };
}
const tick = () => new Promise(r => setTimeout(r, 30));
const click = (st, cls) => st.banner && st.banner._q["." + cls] && st.banner._q["." + cls].onclick && st.banner._q["." + cls].onclick();

(async () => {
  let r;
  /* 1) bot */
  r = run({ ua: "Mozilla/5.0 (compatible; Googlebot/2.1)", langs: ["kn"] }); await tick(); ok(!r.st.to && !r.st.banner, "bot: कुछ नहीं होना चाहिए");
  /* 2) मोबाइल कन्नड़, होम */
  r = run({ langs: ["kn-IN", "en"] }); await tick(); ok(r.st.to === "/kn/", "kn मोबाइल → /kn/ (मिला " + r.st.to + ")");
  /* 3) मोबाइल हिंदी, English होम पर बाहर से */
  r = run({ langs: ["hi-IN"], path: "/en/" }); await tick(); ok(r.st.to === "/", "hi मोबाइल /en/ → / (मिला " + r.st.to + ")");
  /* 4) मोबाइल हिंदी, हिंदी होम: कुछ नहीं */
  r = run({ langs: ["hi-IN", "en"] }); await tick(); ok(!r.st.to && !r.st.banner, "hi मोबाइल / : वहीं रहे");
  /* 5) English मोबाइल, भारत: सवाल; हाँ + बेंगलुरु → कन्नड़ */
  r = run({ langs: ["en-IN"], geo: [12.97, 77.59] }); await tick(); ok(!!r.st.banner && !r.st.to, "English+भारत: जगह-सवाल दिखे, अभी कहीं न जाए");
  click(r.st, "acs-jg-yes"); await tick(); await tick(); ok(r.st.to === "/kn/" && r.st.ls.acs_lang_pick === "kn", "हाँ + बेंगलुरु → /kn/, चुनी भाषा kn (मिला " + r.st.to + ", " + r.st.ls.acs_lang_pick + ")");
  /* 6) हाँ + पटना → हिंदी, हिंदी होम पर ही */
  r = run({ langs: ["en-IN"], geo: [25.59, 85.14] }); await tick(); click(r.st, "acs-jg-yes"); await tick(); await tick();
  ok(!r.st.to && r.st.ls.acs_lang_pick === "hi" && !r.st.banner, "हाँ + पटना → हिंदी, वहीं (मिला " + r.st.to + ", " + r.st.ls.acs_lang_pick + ")");
  /* 7) हाँ + गोवा → English (कोंकणी साइट पर नहीं) */
  r = run({ langs: ["en-IN"], geo: [15.49, 73.83] }); await tick(); click(r.st, "acs-jg-yes"); await tick(); await tick(); ok(r.st.to === "/en/", "हाँ + गोवा → /en/ (मिला " + r.st.to + ")");
  /* 8) मना → English */
  r = run({ langs: ["en-IN"], geo: "deny" }); await tick(); click(r.st, "acs-jg-yes"); await tick(); ok(r.st.to === "/en/" && r.st.ls.acs_lang_pick === "en", "जगह मना → /en/");
  /* 9) "English" बटन */
  r = run({ langs: ["en-IN"], geo: [12.97, 77.59] }); await tick(); click(r.st, "acs-jg-en"); await tick(); ok(r.st.to === "/en/" && r.st.ls.acs_lang_pick === "en", "English बटन → /en/");
  /* 10) ✕ : इस बार कुछ नहीं, कुछ याद नहीं */
  r = run({ langs: ["en-IN"], geo: [12.97, 77.59] }); await tick(); click(r.st, "acs-jg-x"); await tick(); ok(!r.st.to && !r.st.ls.acs_lang_pick && !r.st.banner, "✕ : वहीं, कुछ याद नहीं");
  /* 11) भारत के बाहर, मोबाइल इतालवी → English */
  r = run({ langs: ["it-IT"], tz: "Europe/Rome" }); await tick(); ok(r.st.to === "/en/" && !r.st.banner, "इटली → /en/ (मिला " + r.st.to + ")");
  /* 12) भारत के बाहर, मोबाइल फ़्रेंच → /fr/ */
  r = run({ langs: ["fr-FR"], tz: "Europe/Paris" }); await tick(); ok(r.st.to === "/fr/", "फ़्रांस → /fr/ (मिला " + r.st.to + ")");
  /* 13) चुनी भाषा याद: ta, बाहर से /courses/hi/ पर (तमिल कोर्स-पन्ना नहीं) → उसी विषय का English पन्ना, पसंद ta ही रहे (v3.1, ChatGPT-ऑडिट दोष-1) */
  r = run({ langs: ["en-IN"], ls: { acs_lang_pick: "ta" }, path: "/courses/hi/" }); await tick(); await tick(); await tick();
  ok(r.st.to === "/courses/en/" && !r.st.banner && r.st.ls.acs_lang_pick === "ta", "चुनी ta, /courses/hi/ (तमिल पन्ना नहीं) → /courses/en/, पसंद ta (मिला " + r.st.to + ", " + r.st.ls.acs_lang_pick + ")");
  r = run({ langs: ["hi"], ls: { acs_lang_pick: "en" }, path: "/courses/hi/" }); await tick(); await tick(); ok(r.st.to === "/courses/en/", "चुनी en, /courses/hi/ → /courses/en/ (मिला " + r.st.to + ")");
  /* 14) चुनी en, /udyam/ → links.js का English पता /en/industries/ */
  r = run({ langs: ["hi"], ls: { acs_lang_pick: "en" }, path: "/udyam/" }); await tick(); await tick(); ok(r.st.to === "/en/industries/", "चुनी en, /udyam/ → /en/industries/ (मिला " + r.st.to + ")");
  /* 15) चुनी kn, /hi/mission.html (कन्नड़ मिशन नहीं) → English मिशन (v3.1) */
  r = run({ langs: ["hi"], ls: { acs_lang_pick: "kn" }, path: "/hi/mission.html" }); await tick(); await tick(); await tick();
  ok(r.st.to === "/en/mission.html" && r.st.ls.acs_lang_pick === "kn", "चुनी kn, मिशन (कन्नड़ नहीं) → /en/mission.html (मिला " + r.st.to + ")");
  /* 16) चुनी kn, /career.html → /kn/career.html */
  r = run({ langs: ["hi"], ls: { acs_lang_pick: "kn" }, path: "/career.html" }); await tick(); await tick(); ok(r.st.to === "/kn/career.html", "चुनी kn, /career.html → /kn/career.html (मिला " + r.st.to + ")");
  /* 17) साइट के भीतर से आया: कुछ नहीं */
  r = run({ langs: ["kn"], ref: "https://acslearn.com/en/" }); await tick(); ok(!r.st.to && !r.st.banner, "भीतर से आया: वहीं");
  /* 18) एक सत्र में एक बार */
  r = run({ langs: ["kn"], ss: { acs_lang_auto_once: "1" } }); await tick(); ok(!r.st.to, "सत्र में दूसरी बार: कुछ नहीं");
  /* 19) पैनल/लिंक में ?lang= : कुछ नहीं; noindex पन्ना : कुछ नहीं; dashboard : कुछ नहीं */
  r = run({ langs: ["kn"], search: "?lang=en" }); await tick(); ok(!r.st.to, "?lang= : कुछ नहीं");
  r = run({ langs: ["kn"], noindex: true }); await tick(); ok(!r.st.to, "noindex : कुछ नहीं");
  r = run({ langs: ["kn"], path: "/dashboard/" }); await tick(); ok(!r.st.to, "dashboard : कुछ नहीं");
  /* 20) English मोबाइल + भारत, पर ब्राउज़र में जगह की सुविधा नहीं → English */
  r = run({ langs: ["en-IN"], noGeo: true }); await tick(); ok(r.st.to === "/en/", "जगह-सुविधा नहीं → /en/");
  /* 21) English मोबाइल, English पन्ने पर बाहर से, भारत: सवाल English में */
  r = run({ langs: ["en-IN"], path: "/en/" , geo: [22.57, 88.36] }); await tick(); ok(r.st.banner && !/[ऀ-ॿ]/.test(r.st.banner._h), "English पन्ने पर सवाल में देवनागरी नहीं");
  click(r.st, "acs-jg-yes"); await tick(); await tick(); ok(r.st.to === "/bn/", "हाँ + कोलकाता → /bn/ (मिला " + r.st.to + ")");

  /* v3.1 (ChatGPT-ऑडिट दोष-1, English-पन्ना): और हालात */
  r = run({ langs: ["bn-IN"], path: "/hi/mission.html" }); await tick(); await tick(); await tick(); ok(r.st.to === "/en/mission.html", "bn मोबाइल, मिशन (बांग्ला नहीं) → /en/mission.html (मिला " + r.st.to + ")");
  r = run({ langs: ["hi"], ls: { acs_lang_pick: "ta" }, path: "/en/mission.html" }); await tick(); await tick(); await tick(); ok(!r.st.to, "चुनी ta, पन्ना पहले से English (तमिल नहीं) : वहीं (मिला " + r.st.to + ")");
  /* v1.2 (16-Dec-2026): /refund.html का English पन्ना बन गया (/en/refund.html), इसलिए अब वहीं जाना ही सही (v3.1 का नियम);
     "न अपनी भाषा, न English" वाली हालत की जाँच अब /exam-app.html से (उसका कोई English पन्ना नहीं) */
  r = run({ langs: ["hi"], ls: { acs_lang_pick: "kn" }, path: "/refund.html" }); await tick(); await tick(); await tick(); ok(r.st.to === "/en/refund.html", "चुनी kn, /refund.html (कन्नड़ नहीं, English है) → /en/refund.html (मिला " + r.st.to + ")");
  r = run({ langs: ["hi"], ls: { acs_lang_pick: "kn" }, path: "/exam-app.html" }); await tick(); await tick(); await tick(); ok(!r.st.to, "चुनी kn, /exam-app.html (न कन्नड़, न English) : वहीं (मिला " + r.st.to + ")");
  r = run({ langs: ["en"], ls: { acs_lang_pick: "hi" }, path: "/courses/en/" }); await tick(); await tick(); await tick(); ok(r.st.to === "/courses/hi/", "चुनी hi, /courses/en/ → /courses/hi/ (English-पन्ना नहीं) (मिला " + r.st.to + ")");
  /* v3.1 (ChatGPT-ऑडिट दोष-2): पते के ?… और #… साथ जाएँ */
  r = run({ langs: ["kn-IN"], search: "?utm_source=campaign&ref=ABC" }); await tick(); await tick(); ok(r.st.to === "/kn/?utm_source=campaign&ref=ABC", "kn मोबाइल /?utm_source=campaign&ref=ABC → /kn/?utm_source=campaign&ref=ABC (मिला " + r.st.to + ")");
  r = run({ langs: ["kn-IN"], search: "?ref=ABC", hash: "#shuru" }); await tick(); await tick(); ok(r.st.to === "/kn/?ref=ABC#shuru", "kn मोबाइल /?ref=ABC#shuru → /kn/?ref=ABC#shuru (मिला " + r.st.to + ")");
  r = run({ langs: ["hi"], ls: { acs_lang_pick: "ta" }, path: "/courses/hi/", search: "?utm_source=wa", hash: "#bhasha" }); await tick(); await tick(); await tick();
  ok(r.st.to === "/courses/en/?utm_source=wa#bhasha", "चुनी ta, /courses/hi/?utm_source=wa#bhasha → /courses/en/?utm_source=wa#bhasha (मिला " + r.st.to + ")");
  r = run({ langs: ["hi"], ls: { acs_lang_pick: "en" }, path: "/udyam/", search: "?q=1" }); await tick(); await tick(); ok(r.st.to === "/en/industries/?q=1", "चुनी en, /udyam/?q=1 → /en/industries/?q=1 (मिला " + r.st.to + ")");
  r = run({ langs: ["en-IN"], geo: [12.97, 77.59], search: "?ref=ABC" }); await tick(); click(r.st, "acs-jg-yes"); await tick(); await tick(); ok(r.st.to === "/kn/?ref=ABC", "हाँ + बेंगलुरु, ?ref=ABC → /kn/?ref=ABC (मिला " + r.st.to + ")");
  r = run({ langs: ["fr-FR"], tz: "Europe/Paris", search: "?utm_source=x" }); await tick(); await tick(); ok(r.st.to === "/fr/?utm_source=x", "फ़्रांस ?utm_source=x → /fr/?utm_source=x (मिला " + r.st.to + ")");
  r = run({ langs: ["fr-FR"], tz: "Europe/Paris", search: "?lang=hi" }); await tick(); ok(!r.st.to, "?lang= वाला पता : फिर भी कुछ नहीं");

  /* शहर → भाषा (मुफ़्त नक़्शे की सीमा कुछ जगह 4-5 km खिसकी है, जैसे किशनगंज शहर बंगाल में गिरता है: ऐसे में 🌐 सूची से भाषा बदलें; दर्ज सीमा) */
  const r0 = run({ langs: ["hi"] }); vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/geo/in_state_lang.js"), "utf8"), r0.ctx);
  const C = [["पटना", 25.59, 85.14, "hi"], ["खगड़िया", 25.50, 86.47, "hi"], ["दिल्ली", 28.61, 77.21, "hi"], ["लखनऊ", 26.85, 80.95, "hi"], ["जयपुर", 26.91, 75.79, "hi"],
    ["बेंगलुरु", 12.97, 77.59, "kn"], ["मंगलुरु", 12.91, 74.86, "kn"], ["कोलकाता", 22.57, 88.36, "bn"], ["सिलीगुड़ी", 26.73, 88.40, "bn"], ["पूर्णिया", 25.78, 87.47, "hi"],
    ["चेन्नई", 13.08, 80.27, "ta"], ["पुदुच्चेरी", 11.94, 79.81, "ta"], ["मुंबई", 19.08, 72.88, "mr"], ["नागपुर", 21.15, 79.09, "mr"], ["हैदराबाद", 17.39, 78.49, "te"],
    ["अहमदाबाद", 23.02, 72.57, "gu"], ["भुवनेश्वर", 20.30, 85.82, "or"], ["गुवाहाटी", 26.14, 91.74, "as"], ["अमृतसर", 31.63, 74.87, "pa"], ["गंगटोक", 27.33, 88.61, "ne"],
    ["तिरुवनंतपुरम", 8.52, 76.94, "ml"], ["कोच्चि", 9.93, 76.27, "ml"], ["श्रीनगर", 34.08, 74.80, "ur"], ["शिलॉन्ग", 25.58, 91.89, "en"], ["पणजी", 15.49, 73.83, "en"]];
  const badC = C.filter(c => { const s = r0.ctx.acsStateOf(c[1], c[2]); return !s || s.l !== c[3]; }).map(c => c[0] + "→" + ((r0.ctx.acsStateOf(c[1], c[2]) || {}).l || "?") + " (चाहिए " + c[3] + ")");
  ok(badC.length === 0, "शहर → भाषा: " + badC.join(", "));
  ok(r0.ctx.acsStateOf(27.72, 85.32) === null && r0.ctx.acsStateOf(23.81, 90.41) === null && r0.ctx.acsStateOf(51.5, -0.12) === null, "भारत के बाहर (काठमांडू, ढाका, लंदन) : कोई राज्य नहीं");
  console.log((fail ? "⛔" : "🏁") + " dev_auto_lang_check v1.2 : पास " + pass + " · FAIL " + fail);
  process.exit(fail ? 1 : 0);
})();
