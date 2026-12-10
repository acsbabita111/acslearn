#!/usr/bin/env node
/* ============================================================
   generator/build_apt_srv.js : v1.0 (10-Dec-2026, पैनल-ऑडिट v1.1)
   Founder का आदेश (10-Dec-2026): "जितने भी त्रुटि पकड़ा चुका है, उसको खतम करने का फूल प्रूफ पैकेज तैयार करो"।
   होल: करियर टेस्ट के ग़ैर-हिंदी पन्नों पर server का त्रुटि-संदेश और "नियम-पत्र" का परदा हिंदी में दिखता था।
   (करियर टेस्ट के पन्ने पर पैनल का भाषा-इंजन नहीं होता, इसलिए server का हिंदी संदेश जैसा आता था वैसा दिखता था।)
   इलाज: हर भाषा की एक छोटी फ़ाइल assets/i18n/apt_srv_<भाषा>.js, जिसमें सिर्फ़ ये दो चीज़ें हैं:
     1. server के सब संदेश (generator/data/panel_i18n/server_msgs.json की सूची) का उस भाषा में अनुवाद।
        अनुवाद वहीं से आता है जहाँ से पैनल लेता है: generator/data/panel_i18n/<भाषा>.json का "server" खंड।
     2. नियम-पत्र वाले परदे (assets/rules-gate.js की GATE_HI) के वाक्य, उसी json के "ui" खंड से।
     3. एक आम वाक्य ("__generic"), जो तब दिखता है जब server का संदेश सूची में न मिले (वह भी "ui" खंड से)।
   इसलिए अनुवाद का घर एक ही रहता है (पैनल की json); यह फ़ाइल उसी से बनती है, हाथ से कभी नहीं बदलती।
   फ़ाइल पन्ना खुलते ही नहीं आती: assets/apt-pay.js इसे तभी लाता है जब server से त्रुटि आए या नियम-पत्र का परदा दिखाना हो।
   चलाना (repo की जड़ से):
     node generator/build_apt_srv.js            : सब भाषाओं की फ़ाइलें लिखता है
     node generator/build_apt_srv.js --check    : सिर्फ़ जाँचता है कि repo की फ़ाइलें इसी यंत्र के नतीजे से हूबहू मिलती हैं
   कोई अनुवाद छूटा हो, {0} जैसे खाने बेमेल हों, या अनुवाद में हिंदी का निशान बचा हो, तो यंत्र रुक जाता है (exit 1)।
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const APTL = require("./lib_apt_langs.js");
const CHECK = process.argv.indexOf("--check") > -1;
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const json = f => JSON.parse(rd(f));
const PH = s => (String(s).match(/\{\d+\}/g) || []).sort().join(",");
let bad = [];

/* server के संदेशों की सूची */
const SRV = json("generator/data/panel_i18n/server_msgs.json").msgs.map(x => x.hi);
/* नियम-पत्र परदे के वाक्य: rules-gate.js की GATE_HI से (वही एक घर) */
const RG = rd("assets/rules-gate.js");
const gm = /var GATE_HI = \{([\s\S]*?)\n\};/.exec(RG);
if (!gm) { console.log("⛔ assets/rules-gate.js में GATE_HI नहीं मिली"); process.exit(1); }
const GATE = []; gm[1].replace(/(\w+): "([^"]*)"/g, (_, k, v) => { GATE.push(v); return ""; });
if (GATE.length < 10) { console.log("⛔ GATE_HI के वाक्य कम मिले: " + GATE.length); process.exit(1); }

const GENERIC = "अभी हमारी तरफ़ से दिक़्क़त है। थोड़ी देर बाद दोबारा कोशिश करें।";
const LANGS = APTL.LIVE.filter(l => l !== "hi");
const DEV = /[ऀ-ॣ०-ॿ]/;
const outs = {};
for (const L of LANGS) {
  const M = json("generator/data/panel_i18n/" + L + ".json");
  const S = M.server || {}, U = Object.assign({}, M.geo || {}, M.data || {}, M.docs || {}, M.ui || {});
  const D = {}, T = [];
  for (const hi of SRV) {
    const t = S[hi];
    if (typeof t !== "string" || !t.trim()) { bad.push(L + ": server-संदेश का अनुवाद नहीं: " + hi); continue; }
    if (PH(hi) !== PH(t)) { bad.push(L + ": {n} बेमेल: " + hi + " → " + t); continue; }
    if (/\{\d+\}/.test(hi)) T.push([hi, t]); else D[hi] = t;
  }
  /* server का कोई ऐसा संदेश आए जो सूची में नहीं (या Firebase का अपना "internal"): तब यह आम वाक्य, उसी भाषा में */
  const G = U[GENERIC];
  if (typeof G !== "string" || !G.trim()) bad.push(L + ": आम त्रुटि-वाक्य का अनुवाद नहीं: " + GENERIC); else D["__generic"] = G;
  for (const hi of GATE) {
    const t = U[hi];
    if (typeof t !== "string" || !t.trim()) { bad.push(L + ": नियम-पत्र परदे का अनुवाद नहीं: " + hi); continue; }
    D[hi] = t;
  }
  /* अनुवाद में हिंदी न बचे (देवनागरी लिपि वाली भाषा में: हिंदी का निशान) */
  const mark = APTL.HINDI_MARKS && APTL.HINDI_MARKS[L] ? (s => !!APTL.hindiMark(L, s)) : (s => DEV.test(s));
  for (const [h, t] of Object.entries(D)) if (mark(t)) bad.push(L + ": अनुवाद में हिंदी बचा: " + h + " → " + t);
  for (const [h, t] of T) if (mark(t.replace(/\{\d+\}/g, ""))) bad.push(L + ": अनुवाद में हिंदी बचा: " + h + " → " + t);
  T.sort((a, b) => b[0].length - a[0].length);   /* लंबा साँचा पहले (छोटा साँचा लंबे को न निगले) */
  const body = { v: "1.0", lang: L, D: D, T: T };
  outs[L] = "/* apt_srv_" + L + ".js · करियर टेस्ट के पन्ने के लिए server-संदेश और नियम-पत्र परदे के वाक्य (" + L + ")।\n" +
    "   generator/build_apt_srv.js से बना, हाथ से न बदलें। स्रोत: generator/data/panel_i18n/" + L + ".json (server, ui) और assets/rules-gate.js (GATE_HI)।\n" +
    "   संदेश " + Object.keys(D).length + " + साँचे " + T.length + " */\n" +
    "window.ACS_APT_SRV=window.ACS_APT_SRV||{};\nwindow.ACS_APT_SRV[" + JSON.stringify(L) + "]=" + JSON.stringify(body) + ";\n";
}
if (bad.length) { bad.slice(0, 40).forEach(x => console.log("❌ " + x)); console.log("⛔ build_apt_srv: " + bad.length + " ग़लतियाँ"); process.exit(1); }
let diff = 0;
for (const L of LANGS) {
  const f = path.join(ROOT, "assets/i18n/apt_srv_" + L + ".js");
  const have = fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null;
  if (CHECK) { if (have !== outs[L]) { diff++; console.log("❌ " + path.relative(ROOT, f) + " इस यंत्र के नतीजे से अलग (या नहीं है)"); } }
  else if (have !== outs[L]) { fs.writeFileSync(f, outs[L]); console.log("✍️  " + path.relative(ROOT, f) + " (" + Buffer.byteLength(outs[L]) + " bytes)"); }
}
if (CHECK && diff) { console.log("⛔ build_apt_srv --check: " + diff + " फ़ाइलें अलग"); process.exit(1); }
console.log("🏁 build_apt_srv v1.0 : " + LANGS.length + " भाषाएँ (" + LANGS.join(" ") + "); server-संदेश " + SRV.length + ", परदे के वाक्य " + GATE.length + (CHECK ? " · --check पास" : ""));
