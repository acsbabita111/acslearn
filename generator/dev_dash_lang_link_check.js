/* ════════════════════════════════════════════════════════════
   dev_dash_lang_link_check.js v1.0 · 20-Dec-2026
   Founder 20-Dec-2026 18:13 का सवाल ("जिस भाषा का मुख्य डैशबोर्ड नहीं, उसे English पर?") और 21:37 "हाँ" (होल 1 और 2 भरो)।

   नियम: डैशबोर्ड की हर कड़ी जो हिंदी पन्ने पर जाती है, उस पर data-href-en (उसी पन्ने का English पता) ज़रूरी है।
   पैनल-इंजन (assets/panel_i18n.js, swapNav) हिंदी के सिवा हर भाषा में वह पता लगाता है; उस भाषा का अपना पन्ना
   बना हो (पैक का "P" खाना) तो वहाँ। हिंदी में पता वही रहता है।

   छूट सिर्फ़ नीचे की सूची (ALLOW) में, हर एक के कारण के साथ। छूट वाले पन्ने का English रूप बन जाए तो यह जाँच
   रुकेगी: तब छूट हटाकर data-href-en लगाना है।

   जाँचें:
     L1  हर घर (31) + dashboard.js + मास्टर टेम्पलेट: हिंदी पन्ने वाली कड़ी पर data-href-en (छूट-सूची छोड़कर)
     L2  हर data-href-en का पता repo में है और वह English पन्ना है (lang="en")
     L3  छूट वाले पन्ने अब भी बिना English रूप के हैं (English बना हो तो छूट हटाओ)
     L4  ऊपर का ACS-निशान (logo) हर घर में data-href-en="/en/" के साथ
   चलाना: node generator/dev_dash_lang_link_check.js   (repo की जड़ से)
   ════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
let pass = 0, fail = 0;
function ok(c, m){ if(c){ pass++; } else { fail++; console.log("❌ " + m); } }

/* छूट: पता → कारण */
const ALLOW = {
  "/registration-guide.html": "पैनल-इंजन वाला पन्ना: याद रखी भाषा से ख़ुद English या उस भाषा में खुलता है",
  "/join.html": "पैनल-इंजन वाला पन्ना: याद रखी भाषा से ख़ुद English या उस भाषा में खुलता है",
  "/career-kit.html": "English रूप अभी नहीं बना (ऑडिट 20-Dec होल-3, अलग काम)",
  "/courses/hi/bhasha/english/": "हिंदी से अंग्रेज़ी सीखने का कोर्स; इसका English रूप नहीं होता",
};
/* छूट वाले पन्ने का English रूप कहाँ होगा (L3 के लिए) */
const ALLOW_EN_GUESS = {
  "/career-kit.html": ["/en/career-kit.html"],
  "/courses/hi/bhasha/english/": ["/courses/en/bhasha/english/"],
};

function fileOf(p){
  const q = p.split("#")[0].split("?")[0];
  const f = path.join(ROOT, q.endsWith("/") ? q + "index.html" : q);
  return fs.existsSync(f) && fs.statSync(f).isFile() ? f : null;
}
function langOf(p){
  const f = fileOf(p); if(!f) return "MISSING";
  const m = /<html[^>]*\blang="([^"]+)"/.exec(fs.readFileSync(f, "utf8").slice(0, 4000));
  return m ? m[1] : "?";
}
function anchors(text){
  const out = [], re = /<a\b[^>]*>/g; let m;
  while((m = re.exec(text))){
    const tag = m[0].replace(/\\"/g, '"');
    const h = /\bhref="([^"]*)"/.exec(tag); if(!h) continue;
    const e = /\bdata-href-en="([^"]*)"/.exec(tag);
    out.push({ href: h[1], en: e ? e[1] : null, tag: tag });
  }
  return out;
}
function internal(h){
  if(!h || h[0] !== "/" || h.indexOf("'") >= 0 || h.indexOf("+") >= 0) return false;   /* जोड़कर बने पते छोड़ो */
  const q = h.split("?")[0].split("#")[0];
  if(/^\/(dashboard|en|assets)(\/|$)/.test(q)) return false;
  return true;
}

/* स्रोत: सब घर + साझा JS + मास्टर टेम्पलेट */
const SRC = [];
(function walk(dir){
  for(const n of fs.readdirSync(dir)){
    const f = path.join(dir, n);
    if(fs.statSync(f).isDirectory()){ if(!n.startsWith("_")) walk(f); }
    else if(n === "index.html" && dir !== path.join(ROOT, "dashboard")) SRC.push(f);
  }
})(path.join(ROOT, "dashboard"));
const HOUSES = SRC.length;
SRC.push(path.join(ROOT, "assets", "dashboard.js"), path.join(ROOT, "dashboard", "_DASHBOARD_TEMPLATE.html"));

let links = 0, hindi = 0, withEn = 0, allowed = 0;
for(const f of SRC){
  const rel = path.relative(ROOT, f);
  for(const a of anchors(fs.readFileSync(f, "utf8"))){
    if(a.en){
      const L = langOf(a.en);
      ok(L === "en", "L2 " + rel + " : data-href-en=\"" + a.en + "\" English पन्ना नहीं (" + L + ")");
    }
    if(!internal(a.href)) continue;
    links++;
    const q = a.href.split("?")[0].split("#")[0];
    if(langOf(q) !== "hi") continue;
    hindi++;
    if(a.en){ withEn++; continue; }
    if(Object.prototype.hasOwnProperty.call(ALLOW, q)) allowed++;
    ok(Object.prototype.hasOwnProperty.call(ALLOW, q), "L1 " + rel + " : हिंदी पन्ने की कड़ी " + a.href + " पर data-href-en नहीं");
  }
}
for(const k in ALLOW_EN_GUESS){
  for(const g of ALLOW_EN_GUESS[k]) ok(!fileOf(g), "L3 छूट " + k + " : English रूप " + g + " बन गया है — छूट हटाकर data-href-en लगाओ");
}
let brand = 0;
for(const f of SRC.slice(0, HOUSES)){
  const s = fs.readFileSync(f, "utf8");
  const b = (s.match(/<a class="brand" href="\/"[^>]*>/g) || []);
  ok(b.length >= 1 && b.every(t => /data-href-en="\/en\/"/.test(t)), "L4 " + path.relative(ROOT, f) + " : ACS-निशान पर data-href-en=\"/en/\" नहीं");
  if(b.length) brand++;
}
ok(HOUSES >= 31, "घर " + HOUSES + " (31 चाहिए)");
console.log("घर " + HOUSES + " · भीतरी कड़ियाँ " + links + " · हिंदी पन्ने वाली " + hindi + " (English पता " + withEn + ", छूट " + allowed + ", बिना पते " + (hindi - withEn - allowed) + ") · logo " + brand);
console.log((fail ? "❌ " : "🏁 ") + "dev_dash_lang_link_check: " + pass + " पास, " + fail + " fail");
process.exit(fail ? 1 : 0);
