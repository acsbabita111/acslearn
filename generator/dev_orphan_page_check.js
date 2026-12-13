#!/usr/bin/env node
/* ============================================================
   dev_orphan_page_check.js v1.0 (13-Dec-2026, लावारिस-पन्ना सुधार) : जाँच-यंत्र
   काम: साइट का कोई असली पन्ना "लावारिस" न रहे। लावारिस = पन्ना साइट पर है, पर मुखपृष्ठ से कड़ी-दर-कड़ी चलकर
   वहाँ नहीं पहुँचा जा सकता; इसलिए न पढ़ने वाला वहाँ पहुँच पाता है, न Google उसे ठीक से समझता है।
   कुछ पन्ने सिर्फ़ आपस में जुड़े हों (जैसे किसी भाषा के छह पन्ने एक-दूसरे से), पर बाहर से कोई कड़ी न आए,
   तो वे भी लावारिस हैं: यंत्र मुखपृष्ठ से पहुँच गिनता है, सिर्फ़ "किसी ने कड़ी दी" नहीं।
   कड़ी कहाँ से गिनी जाती है:
     (1) हर असली पन्ने के <a href="…"> (पूरा पता, /से शुरू पता, या उसी folder का पता);
     (2) पन्ने के भीतर लिखे "/…" जैसे पते (जैसे पन्ने की अपनी script में);
     (3) साइट की JS फ़ाइलों (assets/ और रूट की .js) में लिखे "/…" पते: मेनू, कोर्स-सूची (courses_data.js) आदि।
         ये फ़ाइलें हर पन्ने पर चलती हैं, इसलिए इनके पते सीधे पहुँच-योग्य माने जाते हैं।
     (4) ऊपर का 🌐 भाषा-बटन: assets/acs-universal.js की ACS_LANG_HOMES तालिका का हर भाषा-घर।
   <link …> tag (canonical, hreflang) कड़ी नहीं गिने जाते: वे पढ़ने वाले को कहीं नहीं ले जाते।
   redirect-पर्ची (meta-refresh वाला पन्ना) न जाँची जाती है, न कड़ी का स्रोत बनती है।
   जिन पन्नों का लावारिस रहना जान-बूझकर है (या जिनका फ़ैसला बाक़ी है), वे generator/data/lawaris_chhoot.js में
   कारण के साथ दर्ज हैं। यह यंत्र कभी कोई पन्ना नहीं मिटाता।
   नतीजा: (क) नया लावारिस पन्ना (सूची में नहीं) = FAIL; (ख) सूची का पन्ना अब जुड़ गया या मिट गया = FAIL
   (सूची से हटाइए, ताकि सूची हमेशा सच कहे)।
   चलाना: node generator/dev_orphan_page_check.js [--list]   (--list = सब लावारिस पन्ने छापे)
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const SKIP_DIRS = new Set(["generator", ".git", "node_modules", ".github"]);
const CHHOOT = require("./data/lawaris_chhoot.js");
const LIST = process.argv.includes("--list");

function walk(dir, rel, out) {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    if (d.name.startsWith(".") && d.name !== ".well-known") continue;
    const r = rel ? rel + "/" + d.name : d.name, f = path.join(dir, d.name);
    if (d.isDirectory()) { if (!rel && SKIP_DIRS.has(d.name)) continue; walk(f, r, out); }
    else out.push(r);
  }
  return out;
}
const ALL = walk(ROOT, "", []);
const HTML = ALL.filter(f => f.endsWith(".html"));
const HAS = new Set(ALL);
const isSlip = s => /http-equiv=["']refresh["']/i.test(s.slice(0, 20000));

/* पता → repo की फ़ाइल (न मिले तो null) */
function resolve(href, fromRel) {
  let h = href.trim();
  if (!h || /^(mailto:|tel:|javascript:|data:|#|whatsapp:|sms:)/i.test(h)) return null;
  h = h.replace(/^https?:\/\/(www\.)?acslearn\.com/i, "");
  if (/^[a-z][a-z0-9+.-]*:/i.test(h) || h.startsWith("//")) return null;
  h = h.split("#")[0].split("?")[0];
  if (!h) return null;
  let p;
  if (h.startsWith("/")) p = h.slice(1);
  else p = path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), h));
  try { p = decodeURIComponent(p); } catch (e) { }
  if (p === "" || p.endsWith("/")) p += "index.html";
  if (HAS.has(p)) return p;
  if (HAS.has(p + "/index.html")) return p + "/index.html";
  if (HAS.has(p + ".html")) return p + ".html";
  return null;
}

const RE_A = /<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["']/gi;
const RE_STR = /["'`](\/[A-Za-z0-9_\-\/.%]*)(?:[?#][^"'`\s]*)?["'`]/g;   /* "/udyam/wiki.html?sector=" जैसे पते भी */
const EDGES = new Map(); /* पन्ना → उसकी कड़ियों के लक्ष्य */
const SLIPS = new Set();
let pages = 0;
for (const f of HTML) {
  const s = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (isSlip(s)) { SLIPS.add(f); continue; }
  pages++;
  const body = s.replace(/<link\b[^>]*>/gi, " "), out = new Set();
  let m;
  RE_A.lastIndex = 0; while ((m = RE_A.exec(body))) { const t = resolve(m[1], f); if (t && t !== f) out.add(t); }
  RE_STR.lastIndex = 0; while ((m = RE_STR.exec(body))) { const t = resolve(m[1], f); if (t && t !== f) out.add(t); }
  EDGES.set(f, out);
}
/* शुरुआत: साइट का मुखपृष्ठ + JS फ़ाइलों में लिखे पते */
const start = new Set(["index.html"]);
const JS = ALL.filter(f => f.endsWith(".js") && (f.startsWith("assets/") || !f.includes("/")));
for (const f of JS) {
  const s = fs.readFileSync(path.join(ROOT, f), "utf8");
  let m; RE_STR.lastIndex = 0; while ((m = RE_STR.exec(s))) { const t = resolve(m[1], f); if (t) start.add(t); }
}
/* ऊपर का 🌐 भाषा-बटन हर भाषा-घर (/<कोड>/) पर ले जाता है; उसके पते JS में जोड़कर बनते हैं, इसलिए
   उसकी तालिका (assets/acs-universal.js की ACS_LANG_HOMES) से हर भाषा-घर सीधे पहुँच-योग्य माना जाता है */
{ const u = fs.readFileSync(path.join(ROOT, "assets/acs-universal.js"), "utf8"), m = /var ACS_LANG_HOMES = \{([^}]*)\}/.exec(u);
  if (!m) { console.log("❌ assets/acs-universal.js में ACS_LANG_HOMES तालिका नहीं मिली"); process.exit(1); }
  m[1].split(",").map(x => x.split(":")[0].trim()).filter(Boolean).forEach(c => { const t = resolve("/" + c + "/", "index.html"); if (t) start.add(t); }); }
/* मुखपृष्ठ से कड़ी-दर-कड़ी चलकर कहाँ-कहाँ पहुँचते हैं (पर्ची पर पहुँचे तो उसके लक्ष्य पर भी) */
const reached = new Set(), queue = [...start];
while (queue.length) {
  const f = queue.pop(); if (reached.has(f)) continue; reached.add(f);
  if (SLIPS.has(f)) { const m = /http-equiv=["']refresh["'][^>]*url=([^"'>\s]+)/i.exec(fs.readFileSync(path.join(ROOT, f), "utf8")); const t = m && resolve(m[1], f); if (t) queue.push(t); continue; }
  for (const t of (EDGES.get(f) || [])) if (!reached.has(t)) queue.push(t);
}
const orphans = HTML.filter(f => !SLIPS.has(f) && !reached.has(f));
const reg = {}; for (const g of CHHOOT.groups) for (const p of g.pages) { if (reg[p]) throw new Error("छूट-सूची में दो बार: " + p); reg[p] = g.why; }
const fresh = orphans.filter(f => !reg[f]);
const orphanSet = new Set(orphans);
const stale = Object.keys(reg).filter(p => !orphanSet.has(p));

console.log("dev_orphan_page_check v1.0 · असली पन्ने " + pages + " · मुखपृष्ठ से पहुँच " + [...reached].filter(f => f.endsWith(".html") && !SLIPS.has(f)).length + " · लावारिस " + orphans.length + " (छूट-सूची में " + (orphans.length - fresh.length) + ")");
if (LIST) orphans.forEach(f => console.log("   " + (reg[f] ? "[छूट] " : "[नया] ") + f));
let fail = 0;
if (fresh.length) { fail++; console.log("❌ " + fresh.length + " नए लावारिस पन्ने (कड़ी जोड़ें, या कारण के साथ generator/data/lawaris_chhoot.js में लिखें):"); fresh.slice(0, 40).forEach(f => console.log("   " + f)); }
if (stale.length) { fail++; console.log("❌ " + stale.length + " पन्ने छूट-सूची में हैं, पर अब लावारिस नहीं (या मिट गए): सूची से हटाएँ:"); stale.slice(0, 40).forEach(f => console.log("   " + f)); }
if (fail) process.exit(1);
console.log("🏁 dev_orphan_page_check: कोई नया लावारिस पन्ना नहीं; छूट-सूची सच है");
