/* generator/dev_seva_suchi_check.js — v1.1 (02-Dec-2026 रात) · सेवा-सूची का जाँच-रोबोट
   assets/seva_suchi.js को उसके स्रोतों से मिलाता है। कोई भी गड़बड़ = ⛔ और exit 1।
   जाँचें:
     1. ठीक 382 पंक्तियाँ; id और ई-श्रम क्रमांक दोहराए नहीं; NCO कोड का रूप 0000.0000 (या स्रोत जैसा 4 अंक)।
     2. सेक्टर 1 से 24; सेवा-ढंग 7 में से; कुर्सी r1 से r6; निशान और कोर्स अपनी सूची से।
     3. हर कार्ड-सीरियल या तो assets/udyam_data.js में है, या 56 नए कार्डों में।
     4. नए कार्ड: सीरियल 1159 से लगातार; कोई भी website की सूची से नहीं टकराता।
        (कोई नया कार्ड website पर चढ़ गया हो, तो रोबोट रुककर कहेगा: naye_card खंड से हटाओ।)
     5. "नया कार्ड" वाली पंक्ति का पहला कार्ड नए कार्डों में; Founder-फ़ैसले वाली पंक्ति का पहला कार्ड 0।
     6. बाज़ार से बाहर वाली हर पंक्ति पर कारण; सरकारी पद और तंबाकू कभी बाज़ार में नहीं।
     7. हर पंक्ति पर कम से कम 1 इकाई, और हर इकाई अपनी सूची में; हर इकाई का UN-कोड या बदलने का अंक।
     8. बेचने की न्यूनतम उम्र हर पंक्ति पर 18।
     9. मना शब्द नहीं: लंबी रेखा, "छेद", "खोल", किसी राज्य या शहर का नाम (पता-निष्पक्ष नियम)।
    10. स्रोत की भीतरी टिप्पणियाँ (note, src) सार्वजनिक फ़ाइल में नहीं।
    11. हर नया कार्ड किसी पंक्ति में इस्तेमाल हुआ, या उस पर "बिना पंक्ति" का निशान।
    12. स्रोत का सबूत: Founder की दी PDF का SHA-256 निशान, पन्ने, 382 पंक्तियाँ; सरकारी मिलान का सच्चा हाल।
    13. नए कार्ड मास्टर-सूची के किसी कार्ड का दूसरा नाम नहीं (हिंदी या अंग्रेज़ी नाम हूबहू नहीं मिलता);
        हर दर्ज "पड़ोसी" कार्ड मास्टर में है, और उसका नाम नए कार्ड से अलग है।
    14. नए कार्डों की सीरियल मास्टर के सबसे बड़े सीरियल से आगे (एक नंबर दो बार नहीं)।
   चलाना (repo-रूट से): node generator/dev_seva_suchi_check.js */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const S = require(path.join(ROOT, "assets/seva_suchi.js"));
const ALL = new Function(fs.readFileSync(path.join(ROOT, "assets/udyam_data.js"), "utf8") + ";return ALL_SECTORS;")();
const CARD = {}; ALL.forEach(a => { CARD[a.n] = a; });
const err = [];
const E = m => err.push(m);

/* 1 */
if (S.rows.length !== 382) E("पंक्तियाँ " + S.rows.length + " (382 चाहिए)");
const ids = new Set(), snos = new Set();
S.rows.forEach(r => {
  if (ids.has(r.id)) E("id दोहराया: " + r.id); ids.add(r.id);
  if (snos.has(r.sno)) E("ई-श्रम क्रमांक दोहराया: " + r.sno); snos.add(r.sno);
  /* ई-श्रम सूची में ज़्यादातर पूरा 8 अंक का कोड है; 1 पंक्ति (ट्यूटर) में सिर्फ़ 4 अंक का समूह-कोड है, जैसा स्रोत में है */
  if (!/^\d{4}(\.\d{4})?$/.test(r.nco)) E(r.id + ": NCO कोड का रूप ग़लत: " + r.nco);
});
/* 2 */
S.rows.forEach(r => {
  if (!(r.sector >= 1 && r.sector <= 24)) E(r.id + ": सेक्टर " + r.sector);
  if (!S.modes[r.mode]) E(r.id + ": सेवा-ढंग " + r.mode);
  if (!S.rungs[r.rung]) E(r.id + ": कुर्सी " + r.rung);
  if (!S.kinds[r.kind]) E(r.id + ": प्रकार " + r.kind);
  r.flags.forEach(f => { if (!S.flags[f]) E(r.id + ": अनजान निशान " + f); });
  r.courses.forEach(c => { if (!S.courses[c]) E(r.id + ": अनजान कोर्स " + c); });
});
if (Object.keys(S.modes).length !== 7) E("सेवा-ढंग 7 नहीं");
/* 3, 4 */
const NAYE = {}; S.naye_card.forEach(c => { NAYE[c.serial] = c; });
const ser = S.naye_card.map(c => c.serial).sort((a, b) => a - b);
ser.forEach((s, i) => { if (s !== 1159 + i) E("नए कार्डों की सीरियल-कतार टूटी: " + s); });
S.naye_card.forEach(c => {
  if (CARD[c.serial]) E("नया कार्ड " + c.serial + " (" + c.key + ") अब website की सूची में है: seva_suchi_src.json के naye_card खंड से हटाओ, नाम udyam_data.js से आएगा");
  if (!(c.sector >= 1 && c.sector <= 24)) E("नया कार्ड " + c.key + ": सेक्टर " + c.sector);
});
S.rows.forEach(r => r.cards.forEach(c => { if (c !== 0 && !CARD[c] && !NAYE[c]) E(r.id + ": कार्ड " + c + " कहीं नहीं मिला"); }));
/* 5 */
S.rows.forEach(r => {
  if (r.kind === "Z" && !NAYE[r.cards[0]]) E(r.id + ": नया-कार्ड पंक्ति का पहला कार्ड नए कार्डों में नहीं");
  if (r.kind === "F" && r.cards[0] !== 0) E(r.id + ": Founder-फ़ैसले वाली पंक्ति का पहला कार्ड 0 होना चाहिए");
  if ((r.kind === "S" || r.kind === "R") && r.cards[0] === 0) E(r.id + ": सीधी या कुर्सी वाली पंक्ति का पहला कार्ड 0 है");
});
/* 6 */
S.rows.forEach(r => {
  if (!r.bazar && !r.bazar_nahin) E(r.id + ": बाज़ार से बाहर है, पर कारण नहीं");
  if (r.bazar && r.bazar_nahin) E(r.id + ": बाज़ार में है, फिर भी 'बाहर' का कारण लिखा");
  if (r.kind === "P" && r.bazar) E(r.id + ": सरकारी पद बाज़ार में नहीं हो सकता");
  if (r.flags.indexOf("TA") >= 0 && r.bazar) E(r.id + ": तंबाकू बाज़ार में नहीं हो सकता");
  if (r.flag_chhoot) Object.keys(r.flag_chhoot).forEach(f => { if (r.flags.indexOf(f) < 0) E(r.id + ": छूट उस निशान पर जो पंक्ति में है ही नहीं: " + f); });
});
/* 7 */
Object.entries(S.units).forEach(([k, u]) => { if (!u.un && !u.to_MTK) E("इकाई " + k + ": न UN-कोड, न बदलने का अंक"); });
S.rows.forEach(r => {
  if (!r.units.length) E(r.id + ": कोई इकाई नहीं");
  r.units.forEach(u => { if (!S.units[u]) E(r.id + ": अनजान इकाई " + u); });
});
/* 8 */
S.rows.forEach(r => { if (r.min_age !== 18) E(r.id + ": बेचने की न्यूनतम उम्र 18 नहीं"); });
/* 9 */
const BAD = [["—", "लंबी रेखा"], ["छेद", "'छेद'"], ["खोल", "'खोल'"], ["बिहार", "राज्य का नाम"], ["पटना", "शहर का नाम"], ["खगड़िया", "ज़िले का नाम"]];
const txt = JSON.stringify(S);
BAD.forEach(([w, why]) => { if (txt.indexOf(w) >= 0) E("मना शब्द मिला: " + why); });
/* 10 */
S.rows.forEach(r => { ["note", "src", "nayaSrc"].forEach(k => { if (k in r) E(r.id + ": भीतरी खाना '" + k + "' सार्वजनिक फ़ाइल में"); }); });
/* 11 */
const used = new Set(S.rows.filter(r => r.naya).map(r => r.naya));
S.naye_card.forEach(c => { if (!used.has(c.key) && !c.bina_pankti) E("नया कार्ड " + c.key + " किसी पंक्ति में नहीं, और 'बिना पंक्ति' का निशान भी नहीं"); if (used.has(c.key) && c.bina_pankti) E("नया कार्ड " + c.key + " पर 'बिना पंक्ति' का निशान, पर पंक्ति है"); });

/* 12 */
const SP = S.srot_praman || {};
if (!/^[0-9a-f]{64}$/.test(SP.sha256 || "")) E("स्रोत-PDF का SHA-256 निशान नहीं");
if (SP.panktiyaan !== 382 || !(SP.panne > 0) || !SP.file || !SP.banaya) E("स्रोत का ब्योरा अधूरा");
if (!/लंबित|पूरा/.test(SP.sarkari_milan || "")) E("सरकारी सूची से मिलान का हाल नहीं लिखा");
if (!S.milan_jaanch || S.milan_jaanch.master !== "assets/udyam_data.js") E("मास्टर-मिलान का ब्योरा नहीं");
/* 13 */
const norm = s => String(s || "").replace(/\[[^\]]*\]/g, " ").replace(/\([^)]*\)/g, " ").replace(/[\s,.;:\-\/]+/g, " ").trim().toLowerCase();
const enOf = s => { const m = String(s || "").match(/\[([^\]]*)\]/); return m ? m[1].trim().toLowerCase() : ""; };
const MHI = {}, MEN = {}; ALL.forEach(a => { MHI[norm(a.name)] = a.n; const en = enOf(a.name); if (en) MEN[en] = a.n; });
S.naye_card.forEach(c => {
  const h = norm(c.hi), en = String(c.en || "").trim().toLowerCase();
  if (MHI[h]) E("नया कार्ड " + c.key + " का हिंदी नाम मास्टर के कार्ड " + MHI[h] + " जैसा ही है");
  if (MEN[en]) E("नया कार्ड " + c.key + " का अंग्रेज़ी नाम मास्टर के कार्ड " + MEN[en] + " जैसा ही है");
  (c.padosi || []).forEach(n => { if (!CARD[n]) E("नया कार्ड " + c.key + ": पड़ोसी " + n + " मास्टर में नहीं"); else if (norm(CARD[n].name) === h) E("नया कार्ड " + c.key + ": पड़ोसी " + n + " का नाम वही है"); });
});
/* 14 */
const maxMaster = Math.max.apply(null, ALL.map(a => a.n));
S.naye_card.forEach(c => { if (!(c.serial > maxMaster)) E("नया कार्ड " + c.key + " की सीरियल " + c.serial + " मास्टर के सबसे बड़े " + maxMaster + " से आगे नहीं"); });

const sale = S.rows.filter(r => r.bazar).length;
const modeCount = {}; S.rows.forEach(r => { modeCount[r.mode] = (modeCount[r.mode] || 0) + 1; });
console.log("सेवा-सूची " + S.v + ": " + S.rows.length + " काम · बाज़ार में " + sale + " · बाहर " + (S.rows.length - sale) + " · नए कार्ड " + S.naye_card.length);
console.log("सेवा-ढंग: " + Object.entries(modeCount).map(([k, n]) => k + "=" + n).join(" "));
if (err.length) { err.forEach(e => console.log("  ⛔ " + e)); console.log("⛔ " + err.length + " गड़बड़"); process.exit(1); }
console.log("🏁 सेवा-सूची की सब 14 जाँचें पास (नए कार्डों के पड़ोसी दर्ज: " + S.naye_card.filter(c => c.padosi).length + ")");
