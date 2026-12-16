/* ============================================================
   dev_menu_lang_check.js v1.2 (जाँच-यंत्र, 21-Nov-2026, खेप M-1; v1.1 10-Dec-2026: सब पैनल-भाषाएँ, links.js से; v1.2 16-Dec-2026: Refund/Privacy/Terms का हिंदी पन्ना hreflang-जाँच से बाहर)
   Founder का आदेश (21-Nov-2026): पैनल की चारों भाषाओं (हिंदी, English, कन्नड़, बांग्ला) में मेन्यू का हर आइटम उसी
   भाषा के पन्ने पर खुले। यह यंत्र 4 × 10 की तालिका बनाता है: हर भाषा में हर मेन्यू-आइटम कहाँ खुलता है।
     ✅ = उसी भाषा का पन्ना · 🔄 = पन्ना पैनल की भाषा में अपने-आप बदलता है (रजिस्ट्रेशन गाइड)
     🟡 = अभी English पन्ना (उस भाषा का पन्ना बाक़ी) · 🔴 = अभी हिंदी पन्ना (बाक़ी, और "हिंदी के बाद हिंदी नहीं" नियम टूटता है)
     ❌ = पन्ना ही नहीं (FAIL)
   पते वैसे ही निकाले जाते हैं जैसे assets/acs-universal.js v2.9 निकालता है (links.js: href, href_en, href_lang)।
   साथ में: यंत्र से बने हर पन्ने का hreflang-गुच्छा उसके सब साथी पन्नों में हूबहू (FAIL अगर नहीं)।
   चलाएँ: node generator/dev_menu_lang_check.js          (बाक़ी काम सिर्फ़ गिनता है)
          node generator/dev_menu_lang_check.js --strict (कोई भी 🟡/🔴 बचा हो, तो FAIL)
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const M = require("./lib_menu_lang.js");
const ROOT = M.ROOT, STRICT = process.argv.indexOf("--strict") > -1;
const L = M.readLinks();
/* (v1.1, 10-Dec-2026, पैनल-ऑडिट, Founder: "मेनू के सभी आइटम का जांच कर बताओ की सभी 14 भाषा आपस में सिंक है या नहीं"):
   भाषाएँ हाथ से नहीं लिखी: हिंदी, English और links.js के labels की हर भाषा (अभी 12) = 14। हर भाषा में मेन्यू के सब नाम भी (labels की हर कुंजी)। */
const LG = ["hi", "en"].concat(Object.keys(L.labels || {}));
const LKEYS = L.menu.map(m => m.key);
let fail = 0, pend = 0;
const bad = m => { console.log("  ❌ " + m); fail++; };
for (const lg of Object.keys(L.labels || {})) { const lb = L.labels[lg], miss = LKEYS.filter(k => !lb[k] || !String(lb[k]).trim()); if (miss.length) bad(lg + ": मेन्यू के नाम नहीं: " + miss.join(", ")); }

function urlFor(m, lang) {
  if (lang === "hi") return m.href;
  if (lang === "en") return m.href_en || m.href;
  if (m.key === "home") return "/" + lang + "/";
  return (m.href_lang && m.href_lang[lang]) || m.href_en || m.href;
}
console.log("मेन्यू × भाषा (" + LG.join(", ") + ")");
for (const m of L.menu) {
  const row = [];
  for (const lg of LG) {
    const u = urlFor(m, lg), f = M.fileOf(u), full = path.join(ROOT, f);
    if (!fs.existsSync(full)) { row.push("❌ " + u); bad(m.key + "/" + lg + ": फ़ाइल नहीं: " + f); continue; }
    const s = fs.readFileSync(full, "utf8"), hl = (s.match(/<html[^>]*\slang="([^"]+)"/) || [])[1] || "?";
    if (hl === lg) row.push("✅");
    else if (m.key === "register" && /panel_i18n\.js/.test(s)) row.push("🔄");
    else if (hl === "en") { row.push("🟡 " + u); pend++; }
    else { row.push("🔴 " + u); pend++; }
  }
  console.log("  " + (m.icon + " " + m.key).padEnd(14) + " | " + row.join(" | "));
}
/* यंत्र से बने पन्नों का hreflang-गुच्छा: हर साथी पन्ने में वही पंक्तियाँ */
for (const k of Object.keys(M.PAGES)) {
  const lines = M.hreflangLines(L, k);
  for (const c of M.cluster(L, k)) {
    if (c[0] === "hi" && M.PAGES[k].hiCluster === false) continue;   /* (v1.2) Refund/Privacy/Terms: हिंदी पन्ना अछूता, hreflang सिर्फ़ English पन्ने पर */
    const f = M.fileOf(c[1]), full = path.join(ROOT, f);
    if (!fs.existsSync(full)) { bad(k + ": गुच्छे का पन्ना नहीं: " + f); continue; }
    const s = fs.readFileSync(full, "utf8");
    for (const l of lines) if (s.indexOf(l) < 0) bad(k + ": " + f + " में hreflang नहीं: " + l);
    const n = (s.match(/<link rel="alternate" hreflang=/g) || []).length;
    if (n !== lines.length) bad(k + ": " + f + " में hreflang " + n + " (चाहिए " + lines.length + ")");
  }
}
console.log("बाक़ी (🟡/🔴): " + pend);
if (fail || (STRICT && pend)) { console.log("⛔ dev_menu_lang_check: FAIL " + (fail || pend)); process.exit(1); }
console.log("🏁 dev_menu_lang_check v1.2 : पास (" + LG.length + " भाषाएँ; बाक़ी काम " + pend + ")");
