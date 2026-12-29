/* dev_bade_naam_check.js v1.0 · 29-Dec-2026 (Founder 22:00): 1172 उद्यमों की अलग-अलग जाँच। गलत धंधे का नाम लगे तो यहीं रुक जाए।
   1 हर नाम स्रोत के लिखे शब्दों में मौजूद  2 सूची का धंधा = उद्यम का नाम = स्रोत का शीर्षक  3 एक उद्यम एक सूची
   4 सेक्टर की साझा सूची किसी पन्ने पर नहीं  5 पन्ने पर वही नाम जो data में  6 एक ही सूची दो अलग धंधों पर नहीं (हिंदी और English)
   सीमा: यह मशीन इंटरनेट पर जाकर नाम नहीं खोजती; स्रोत का पन्ना लेखक पढ़कर दर्ज करता है। */
"use strict";
const fs = require("fs"), path = require("path"), L = require("./lib_bade_naam.js"); const E = [], ck = (c, m) => { if (!c) E.push(m); };
const by = {}; L.A.forEach((x) => (by[x.n] = x)); const seen = {};
for (const g of L.SUCHI) {
  const sab = g.srot.map((s) => s.saboot).join(" | ");
  ck(g.srot.length && g.srot.every((s) => /^https:\/\/[^/]+\/.+/.test(s.u) && s.saboot && s.t), g.id + ": स्रोत का पूरा पता या लिखे शब्द नहीं");
  ck(g.srot.every((s) => g.khet.some((k) => s.t.toLowerCase().includes(k.toLowerCase()))), g.id + ": स्रोत का शीर्षक इस धंधे का नहीं");
  ck(g.naam.length >= 5 && g.naam.length <= 10, g.id + ": नाम 5 से 10 नहीं");
  ck(new Set(g.naam.map((x) => x[1])).size === g.naam.length, g.id + ": नाम दोहराया");
  g.naam.forEach((x) => ck(sab.includes(x[1]), g.id + ": स्रोत में नहीं मिला: " + x[1]));
  g.udyam.forEach((n) => { ck(by[n], g.id + ": उद्यम नहीं " + n); ck(!seen[n], n + " पर दो सूचियाँ"); seen[n] = 1;
    ck(by[n] && g.khet.some((k) => by[n].name.toLowerCase().includes(k.toLowerCase())), g.id + ": उद्यम " + n + " इस धंधे का नहीं: " + (by[n] || {}).name); });
}
const APNI = { 77: 1, 145: 1, 146: 1, 152: 1 };   /* सरकारी भर्ती वाले पन्ने: "रुझान" में उसी धंधे की सरकारी संस्थाएँ, आधिकारिक कड़ी के साथ */
const lists = {}; let own = 0, chk = 0, none = 0;
for (const x of L.A) {
  const s = fs.readFileSync(path.join(L.ROOT, x.intro), "utf8"), g = L.suchiOf(x.n);
  const ol = [...s.matchAll(/<ol class="udy-leadlist"[^>]*>([\s\S]*?)<\/ol>/g)].map((m) => m[1]).filter((t) => g || t.includes("udy-maplink"));   /* बाक़ी सूचियाँ (भर्ती की राह, कदम) कंपनी-सूची नहीं */
  const mk = s.includes("<h2>बाज़ार-आँकड़े"); ck(!mk || L.apna(x.n, "bazar"), x.n + ": सेक्टर का साझा बाज़ार-आँकड़ा लगा है");
  if (g) { chk++; ck(ol.length === 1 && s.includes(L.htmlHi(g)), x.n + ": पन्ने की सूची data से अलग"); }
  else if (APNI[x.n] || L.apna(x.n, "leaders")) { own++; ck(ol.length >= 1 || !/<h2>बड़े नाम/.test(s), x.n + ": अपनी सूची ग़ायब"); }
  else { none++; ck(!ol.length && !/<h2>बड़े नाम/.test(s), x.n + ": बिना जाँची सूची लगी है (" + x.name + ")"); }
  if (ol.length) (lists[ol.join("")] = lists[ol.join("")] || []).push(x.n);
  const en = path.join(L.ROOT, "en", x.intro); if (fs.existsSync(en)) { const t = fs.readFileSync(en, "utf8"); ck(g ? t.includes(L.htmlEn(g)) : !/well-known names in/.test(t), x.n + ": English पन्ने की सूची ग़लत"); } else E.push(x.n + ": English पन्ना नहीं");
}
const DO = "132,140,1086";
Object.values(lists).forEach((a) => { if (a.length > 1 && a.join() !== DO) { const g = L.suchiOf(a[0]); ck(g && a.every((n) => g.udyam.includes(n)), "एक सूची कई धंधों पर: " + a.join()); } });
if (E.length) { console.error("⛔ dev_bade_naam_check: " + E.length + "\n" + E.slice(0, 25).join("\n")); process.exit(1); }
console.log("🏁 dev_bade_naam_check: " + L.A.length + " उद्यम जाँचे · स्रोत वाली सूची " + chk + " · पहले की अपनी सूची " + own + " · अभी बिना सूची " + none);
