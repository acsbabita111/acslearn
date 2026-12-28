#!/usr/bin/env node
/* ============================================================
   generator/dev_apt_warm_check.js : v1.0 (22-Dec-2026, V3)
   ChatGPT संयुक्त ऑडिट 22-Dec, UDV2-04 और UDV2-07: वॉर्म-अप टेस्ट के अंत का पन्ना और फीस की तारीख़ वाली सीमा।
   यह यंत्र क्या जाँचता है:
     W1  14 भाषाओं की वॉर्म-अप तालिका में चार कुंजियाँ हैं: btnFinish, note3, note3p, btnFull (ख़ाली नहीं)।
     W2  note3 (26 जनवरी 2027 से पहले की पंक्ति) में 2027 है और ₹125 की माँग नहीं लिखी; शब्द "करियर रिपोर्ट"
         (हिंदी में "प्रमाणपत्र" नहीं)। note3p (उसके बाद की पंक्ति) में 125 है।
     W3  ग़ैर-हिंदी तालिकाओं की इन चार कुंजियों में हिंदी का वाक्य नहीं बचा (मराठी, नेपाली की लिपि देवनागरी ही है;
         वहाँ हिंदी के ख़ास शब्द देखे जाते हैं)।
     W4  तीनों जगह की तारीख़ वाली सीमा एक ही है: 26 जनवरी 2027, 00:00 भारतीय समय
         (assets/aptitude-test.js, assets/apt-session.js, assets/dashboard.js)।
         25 जनवरी 2027 23:59:59 पर "मुफ़्त", 26 जनवरी 2027 00:00:00 पर "फीस"।
     W5  (jsdom हो तो) 14 भाषाओं का असली पन्ना खोलकर, वॉर्म-अप पूरा हुआ मानकर:
         सीमा से एक सेकंड पहले: फीस की पंक्ति = note3, data-era="free";
         सीमा पर: फीस की पंक्ति = note3p, data-era="paid";
         "फुल टेस्ट शुरू करें" बटन है, उसका पता #apt-full है, और पन्ने में वह हिस्सा मौजूद है।
   चलाना: [ACS_JSDOM=<jsdom का पता>] node generator/dev_apt_warm_check.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const LANGS = ["hi", "en", "as", "bn", "gu", "kn", "ml", "mr", "ne", "or", "pa", "ta", "te", "ur", "zh", "es", "ar", "fr", "pt", "ru", "id", "de", "ja", "sd", "fa", "he", "ps", "si", "ms", "tr", "az", "kk", "uz", "vi", "tl", "sw", "ha", "so", "yo", "zu", "am", "ko", "th", "km", "my", "mai", "sa", "gom", "doi", "ks", "mni", "brx", "sat"];
const KEYS = ["btnFinish", "note3", "note3p", "btnFull"];
const EDGE = Date.UTC(2027, 0, 25, 18, 30, 0);   /* 26-Jan-2027 00:00 IST */
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL " + m); } };

/* ---- तालिकाएँ ---- */
const STR = {};
(function () {
  const w = { APT_STR: {} }; const ctx = vm.createContext({ window: w });
  vm.runInContext(rd("assets/apt_strings.js"), ctx);
  LANGS.forEach((l) => { if (l !== "hi") vm.runInContext(rd("assets/apt_" + l + ".js"), ctx); });
  LANGS.forEach((l) => { const t = w.APT_STR[l]; STR[l] = t ? (t.ui && typeof t.ui === "object" && t.ui.note3 ? t.ui : t) : null; });
})();
const HI_ONLY = /(चाहिए|होती है|करें|तक मुफ़्त|न गोल्डन)/;
LANGS.forEach((l) => {
  const t = STR[l];
  ok(!!t, "W1 " + l + ": तालिका नहीं मिली");
  if (!t) return;
  KEYS.forEach((k) => ok(typeof t[k] === "string" && t[k].trim().length > 3, "W1 " + l + "." + k + " ख़ाली है"));
  ok(/2027/.test(t.note3 || ""), "W2 " + l + ".note3 में 2027 नहीं");
  ok(/(^|\D)25(\D|$)/.test(String(t.note3).replace(/₹\s?125/g, "")) && !/26/.test(t.note3), "W2 " + l + ".note3: मुफ़्त का आख़िरी दिन 25 जनवरी 2027 नहीं लिखा (UDV3-07)");
  ok(/125/.test(t.note3p || ""), "W2 " + l + ".note3p में 125 नहीं");
  ok((t.note3 || "") !== (t.note3p || ""), "W2 " + l + ": note3 और note3p एक जैसे हैं");
  if (l === "hi") {
    ok(/करियर रिपोर्ट/.test(t.note3) && /करियर रिपोर्ट/.test(t.note3p), "W2 hi: शब्द «करियर रिपोर्ट» नहीं");
    ok(!/प्रमाणपत्र|प्रमाण पत्र/.test(t.note3 + t.note3p), "W2 hi: फीस की पंक्ति में «प्रमाणपत्र» लिखा है");
    ok(/वॉर्म-अप/.test(t.btnFinish), "W2 hi: btnFinish में «वॉर्म-अप» नहीं");
    ok(/फुल टेस्ट/.test(t.btnFull), "W2 hi: btnFull में «फुल टेस्ट» नहीं");
  } else if (["mr","ne","mai","sa","gom","doi","brx"].indexOf(l) > -1) {
    KEYS.forEach((k) => ok(!HI_ONLY.test(t[k] || ""), "W3 " + l + "." + k + " में हिंदी का वाक्य बचा है"));
  } else {
    KEYS.forEach((k) => ok(!/[\u0900-\u0963\u0966-\u097F]/.test(t[k] || ""), "W3 " + l + "." + k + " में देवनागरी बची है"));
  }
  if (l === "en") ok(/Career Interest Report/.test(t.note3) && /Career Interest Report/.test(t.note3p), "W2 en: «Career Interest Report» नहीं");
});

/* ---- W4: तीनों जगह की सीमा ---- */
function gateFrom(file, re, name) {
  const src = rd(file); const m = src.match(re);
  ok(!!m, "W4 " + file + ": " + name + " नहीं मिला");
  if (!m) return null;
  return function (now, override) {
    const win = {}; if (typeof override === "number") win.ACS_PAY_START_MS = override;
    const D = function () {}; D.now = () => now; D.UTC = Date.UTC;
    return vm.runInNewContext("(function(){ " + m[0] + " ; return " + name + "; })()", { window: win, Date: D, PAY_OPEN_SRV: null });
  };
}
const G = [
  ["assets/aptitude-test.js", /function payOpenW\(\) \{[^\n]*?\}/, "payOpenW()"],
  ["assets/apt-session.js", /function aptPayOpen\(\) \{[^\n]*?return Date\.now\(\) >= f; \}/, "aptPayOpen()"],
  ["assets/dashboard.js", /const PAY_FROM_MS = [^\n]*;\n(?:[^\n]*\n){0,2}?function payOpenNow\(\)\{[^\n]*?\}/, "payOpenNow()"]
];
G.forEach((g) => {
  const f = gateFrom(g[0], g[1], g[2]);
  if (!f) return;
  ok(f(EDGE - 1000) === false, "W4 " + g[0] + ": 25-Jan-2027 23:59:59 (भारतीय समय) पर फीस लागू दिख रही है");
  ok(f(EDGE - 1) === false, "W4 " + g[0] + ": सीमा से 1 मिलीसेकंड पहले फीस लागू दिख रही है");
  ok(f(EDGE) === true, "W4 " + g[0] + ": 26-Jan-2027 00:00:00 (भारतीय समय) पर फीस लागू नहीं दिख रही");
  ok(f(EDGE + 86400000) === true, "W4 " + g[0] + ": 27-Jan-2027 को फीस लागू नहीं दिख रही");
  ok(f(Date.UTC(2026, 11, 22)) === false, "W4 " + g[0] + ": आज (22-Dec-2026) फीस लागू दिख रही है");
});
ok(new Date(EDGE).toISOString() === "2027-01-25T18:30:00.000Z", "W4 सीमा का समय ग़लत है");

/* ---- W5: असली पन्ना ---- */
let JSDOM = null, ResourceLoader = null, VirtualConsole = null;
try { if (process.env.ACS_JSDOM) { const j = require(process.env.ACS_JSDOM); JSDOM = j.JSDOM; ResourceLoader = j.ResourceLoader; VirtualConsole = j.VirtualConsole; } } catch (e) {}
function done(pages) {
  console.log((fail ? "❌ " : "🏁 ") + "dev_apt_warm_check v1.0: पास " + pass + " · FAIL " + fail + (pages ? "" : " (jsdom नहीं मिला: पन्ना खोलने वाली जाँच W5 यहाँ नहीं चली)"));
  process.exit(fail ? 1 : 0);
}
if (!JSDOM) done(false);
class Loader extends ResourceLoader {
  fetch(url) {
    const u = new URL(url);
    if (u.hostname !== "acslearn.com") return Promise.resolve(Buffer.from(""));
    if (/\/assets\/apt-pay\.js$/.test(u.pathname)) return Promise.resolve(Buffer.from(""));
    const f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return Promise.resolve(Buffer.from(""));
    return Promise.resolve(fs.readFileSync(f));
  }
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const tx = (el) => (el ? el.textContent : "").replace(/\s+/g, " ").trim();
async function openAt(lang, now) {
  const file = lang === "hi" ? "aptitude-test.html" : lang + "/aptitude-test.html";
  const vc = new VirtualConsole();
  const dom = new JSDOM(rd(file), { url: "https://acslearn.com/" + file, runScripts: "dangerously", resources: new Loader(), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.localStorage.setItem("acs_apt_v1", JSON.stringify({ pos: 0, ans: { x: 1 }, done: true, doneAt: "22-12-2026", started: 1, ids: [] }));
      w.Date.now = () => now;
      w.confirm = () => true; w.alert = () => {}; w.scrollTo = () => {};
    } });
  const w = dom.window;
  for (let i = 0; i < 100 && !(w.document.readyState === "complete" && w.document.getElementById("apt-warm-fee")); i++) await wait(50);
  return w;
}
(async function () {
  for (const l of LANGS) {
    const t = STR[l]; if (!t) continue;
    for (const c of [[EDGE - 1000, "free", "note3"], [EDGE, "paid", "note3p"]]) {
      let w = null;
      try {
        w = await openAt(l, c[0]);
        const d = w.document, fee = d.getElementById("apt-warm-fee"), go = d.getElementById("apt-go-full");
        const want = d.createElement("div"); want.innerHTML = t[c[2]];
        ok(!!fee, "W5 " + l + " (" + c[1] + "): फीस की पंक्ति नहीं मिली");
        if (fee) {
          ok(fee.getAttribute("data-era") === c[1], "W5 " + l + ": data-era " + fee.getAttribute("data-era") + ", चाहिए " + c[1]);
          ok(tx(fee) === tx(want), "W5 " + l + " (" + c[1] + "): फीस की पंक्ति " + c[2] + " से नहीं मिलती");
        }
        ok(!!go && go.getAttribute("href") === "#apt-full", "W5 " + l + ": फुल टेस्ट का बटन या उसका पता नहीं");
        if (go) { const b = d.createElement("div"); b.innerHTML = t.btnFull; ok(tx(go) === tx(b), "W5 " + l + ": फुल टेस्ट के बटन का पाठ तालिका से नहीं मिलता"); }
        ok(!!d.getElementById("apt-full"), "W5 " + l + ": पन्ने में #apt-full हिस्सा नहीं");
        ok(!!d.getElementById("apt-warm-done"), "W5 " + l + ": «पूरा हुआ» वाला डिब्बा नहीं");
      } catch (e) { ok(false, "W5 " + l + " (" + c[1] + "): पन्ना नहीं खुला: " + String(e && e.message).slice(0, 120)); }
      if (w) w.close();
    }
  }
  done(true);
})();
