/* ============================================================
   generator/lib_suchi.js v2.2 (29-Nov-2026) : पूरी साइट की एक नंबर-कतार (U-नंबर) का पढ़ना, बनाना, जाँचना
   Founder का अंतिम नियम (29-Nov-2026 शाम): "पहले अपना सीरियल फिक्स करो … एक ही सेवा या वस्तु को दुबारा नंबर ना मिल जाए।"
     1. 24 सेक्टर अटल। हर उद्यम, सेवा और वस्तु इन्हीं में।
     2. नंबर की एक ही कतार: U0001 से U0952 पक्के; नया नाम = अगला नंबर (U0953 से आगे)। वस्तु और सेवा एक ही कतार में;
        हर नंबर पर प्रकार (V वस्तु, S सेवा, D दोनों) लिखा है, जिससे अलग-अलग सूची दिखती है।
     3. नई सूची का नाम पुरानी किसी चीज़ का ही दूसरा नाम हो = वही पुराना नंबर (दूसरा नाम दर्ज होता है, उसे अपना नंबर नहीं मिलता)।
     4. सरकारी और दूसरे देशों के नंबर (HSN, SAC, NIC, MSME …) कार्ड पर सिर्फ़ दिखते हैं और खोज में आते हैं; ACS के नंबर पर कोई असर नहीं।
     5. पुराना नंबर कभी नहीं बदलता, कभी नहीं हटता, कभी दोबारा नहीं दिया जाता।
     (v1.0 के उत्पाद-नंबर U0492-001 और P-नंबर रद्द: दो तरह के नंबर = एक ही चीज़ को दो नंबर का ख़तरा।)
     6. v2.1 (Founder, 29-Nov-2026 रात): दो नंबर पर हूबहू एक ही चीज़ हो, तो दूसरा नंबर «जुड़वाँ» बनता है। नंबर कतार में रहता है
        (sthiti "जुड़वाँ", judwa = असली नंबर); कार्ड-सूची से हटता है; उसका नाम असली नंबर का दूसरा नाम बनकर खोज में रहता है;
        उसका पुराना पन्ना असली नंबर के पन्ने पर ले जाता है। सेक्टर और नाम का पूरा सुधार: generator/suchi_factory.js
        (फ़ैसले: generator/data/suchi/sudhar_sector_v1.json)।
   data के घर (एक चीज़ = एक जगह):
     नंबर-कतार (एकमात्र)     generator/data/udyam_serial_ledger.json  (नया नंबर पहले यहाँ, "पन्ना बाक़ी"; पन्ना बनने पर assets/udyam_data.js में)
     छपे कार्ड               assets/udyam_data.js
     सेक्टर के नाम            assets/mg_names.js
     प्रकार (V/S/D)           generator/data/suchi/prakar_card.json
     दूसरे नाम               generator/data/suchi/upnaam.json
     सरकारी/देशों के नंबर     generator/data/suchi/kod.json   (सिर्फ़ pushti:true वाले कार्ड पर दिखते हैं)
     मिलान-रिकॉर्ड            generator/data/suchi/milan_*.json   (किस सूची का कौन नाम किस नंबर पर गया)
   बनता है: assets/suchi_data.js (रजिस्ट्रेशन के "सेवा या वस्तु" वाले चार डिब्बे और server इसी को पढ़ते हैं)।
   नया नंबर, दूसरा नाम, छापना: सिर्फ़ generator/sector_darj.js से (nambar, upnaam, card, prakashit)।
   कौन चलाता है: generator/build_suchi.js (बनाना) · generator/dev_suchi_check.js (जाँच)
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const F_LEDGER = "generator/data/udyam_serial_ledger.json";
const F_PRAKAR = "generator/data/suchi/prakar_card.json";
const F_UPNAAM = "generator/data/suchi/upnaam.json";
const F_KOD = "generator/data/suchi/kod.json";
const D_SUCHI = "generator/data/suchi";
const F_OUT = "assets/suchi_data.js";
const PRAKAR = ["V", "S", "D"];
const PAKKA = 952;
const JUDWA = "जुड़वाँ";                 /* 29-Nov-2026 (Founder): हूबहू एक ही चीज़ का दूसरा नंबर। नंबर रहता है, सूची में चीज़ एक बार; खाते में judwa = असली नंबर */                       /* 29-Nov-2026 तक के पक्के नंबर; इनके पुराने दोहरे नाम दर्ज-क़र्ज़ हैं, नए नंबर पर दोहराव कभी नहीं */
const KOD_TYPES = { hsn: "HSN", sac: "SAC", nic: "NIC", msme: "MSME" };
const PENDING = "पन्ना बाक़ी";
const RE_U = /^U\d{4,6}$/;
const DEV = /[ऀ-ॿ]/;

const pad4 = (n) => String(n).padStart(4, "0");
const ucode = (n) => "U" + pad4(n);
const uNum = (c) => (RE_U.test(c) ? +c.slice(1) : 0);
/* नाम "हिंदी [English]" या "हिंदी [English]: टिप्पणी" या "हिंदी (English)"।
   English हिस्से में हिंदी टिप्पणी हो (जैसे "Painting: मधुबनी, वारली"), तो ":" से पहले का हिस्सा ही English नाम। */
function parseName(s) {
  s = String(s || "").trim();
  let h = null, e = null, m = /^(.*?)\s*\[([^\]]+)\]/.exec(s);
  if (m) { h = m[1]; e = m[2]; }
  else { m = /^(.*?)\s*\(([A-Za-z][^()]*)\)\s*$/.exec(s); if (m) { h = m[1]; e = m[2]; } }
  if (h === null) return null;
  if (DEV.test(e)) { const k = e.indexOf(":"); e = k > -1 ? e.slice(0, k) : e; }
  return { h: h.replace(/\s+/g, " ").trim(), e: e.replace(/\s+/g, " ").trim() };
}
/* ढाँचे के नाम में चौकोर कोष्ठक नहीं (नियम: सिर्फ़ गोल कोष्ठक) */
const roundBr = (s) => String(s || "").replace(/\[/g, "(").replace(/\]/g, ")");
/* पहचान की कुंजी: नुक़्ता, चंद्रबिंदु, खाली जगह, चिह्न और अक्षर-आकार का फ़र्क़ फ़र्क़ नहीं ("प्याज़" = "प्याज", "Palm-Oil" = "palm oil")
   v2.2 (29-Nov-2026, स्वतंत्र ऑडिट F3): बाक़ी लिपियाँ भी (बांग्ला, कन्नड़, तमिल, उर्दू …): उनके अक्षर, मात्रा और अंक कुंजी में रहते हैं।
   पहले वे हट जाते थे और कुंजी ख़ाली बनती थी, इसलिए दो भाषाओं में लिखे एक ही नाम की पहचान नहीं हो पाती थी।
   देवनागरी और Latin की कुंजी पहले जैसी ही (पुराने 1158 नंबरों की कुंजी नहीं बदलती; जाँच: dev_suchi_check.js क6):
   Latin में सिर्फ़ a-z, देवनागरी का पूरा खंड (ऀ-ॿ, दंड समेत), बाक़ी लिपियों के अक्षर, मात्रा और अंक। */
const DEV_BLOCK = /[ऀ-ॿ]/, LATIN = /\p{Script=Latin}/u, LMN = /[\p{L}\p{M}\p{N}]/u;
const idKey = (s) => Array.from(String(s || "").normalize("NFC").toLowerCase().replace(/़/g, "").replace(/ँ/g, "ं")
  .replace(/[‌‍]/g, "")).filter((c) => /[a-z0-9]/.test(c) || DEV_BLOCK.test(c) || (LMN.test(c) && !LATIN.test(c) && !/[\u0000-\u007f]/.test(c))).join("");

function load(ROOT) {
  const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
  const js = (f) => JSON.parse(rd(f));
  const CARDS = new Function(rd("assets/udyam_data.js") + ";return ALL_SECTORS;")();
  const w = {}; new Function("window", rd("assets/mg_names.js"))(w);
  const dir = path.join(ROOT, D_SUCHI), MILAN = {};
  for (const f of fs.readdirSync(dir).filter((x) => /^milan_.+\.json$/.test(x)).sort()) MILAN[f] = js(D_SUCHI + "/" + f);
  return { ROOT, CARDS, MG: w.MG_NAMES, LEDGER: js(F_LEDGER), PRAKAR: js(F_PRAKAR), UPNAAM: js(F_UPNAAM), KOD: js(F_KOD), MILAN,
    extra: fs.readdirSync(dir).filter((x) => !/^milan_.+\.json$/.test(x) && !/^sudhar_.+\.json$/.test(x) && ["prakar_card.json", "upnaam.json", "kod.json"].indexOf(x) < 0) };
}
const serials = (LG) => Object.keys(LG).map(Number).sort((a, b) => a - b);

/* नाम-सूचकांक: हर कुंजी (हिंदी और English, अलग-अलग) किस नंबर की है। दूसरे नाम भी इसमें। */
function nameIndex(D) {
  const I = {};
  const put = (v, serial, kind) => { const k = idKey(v); if (!k) return; (I[k] = I[k] || []).push({ serial, kind }); };
  for (const n of serials(D.LEDGER)) { const L = D.LEDGER[n], p = parseName(L.n), tw = L.sthiti === JUDWA;
    if (p) { put(p.h, tw ? L.judwa : n, tw ? "जुड़वाँ" : "नाम"); put(p.e, tw ? L.judwa : n, tw ? "जुड़वाँ" : "नाम"); } }
  for (const a of (D.UPNAAM.upnaam || [])) { put(a.h, a.serial, "दूसरा नाम"); put(a.e, a.serial, "दूसरा नाम"); }
  return I;
}
/* यह नाम (हिंदी या English) पहले से किसी नंबर का है? → {serial, kind} या null */
function findName(D, h, e) {
  const I = nameIndex(D);
  for (const v of [h, e]) { const hit = I[idKey(v)]; if (hit && hit.length) return hit[0]; }
  return null;
}

/* रजिस्ट्रेशन और server के लिए छोटा रूप */
function derive(D) {
  const LG = D.LEDGER, pk = D.PRAKAR.card || {};
  const c = serials(LG).filter((n) => LG[n].sthiti !== JUDWA).map((n) => {
    const L = LG[n], nm = parseName(L.n) || { h: "?", e: "?" };
    const slug = L.sthiti ? "" : String(L.u || "").replace(/^\/udyam\//, "").replace(/\.html$/, "");
    return [ucode(n), roundBr(nm.h), nm.e, L.mg, pk[String(n)] || "?", slug];
  });
  const a = (D.UPNAAM.upnaam || []).map((x) => [roundBr(x.h), x.e, ucode(x.serial)]);
  /* जुड़वाँ का नाम असली नंबर का दूसरा नाम बनकर खोज में रहता है (असली नाम से हूबहू मिले, तो दोहराया नहीं जाता) */
  const own = {}; for (const n of serials(LG)) if (LG[n].sthiti !== JUDWA) { const p = parseName(LG[n].n); if (p) { own[idKey(p.h)] = 1; own[idKey(p.e)] = 1; } }
  for (const r of a) { own[idKey(r[0])] = 1; own[idKey(r[1])] = 1; }
  let tw = 0;
  for (const n of serials(LG)) { const L = LG[n]; if (L.sthiti !== JUDWA) continue; tw++;
    const p = parseName(L.n); if (!p || own[idKey(p.h)] || own[idKey(p.e)]) continue;   /* कोई भी आधा नाम पहले से हो, तो दोहराया नहीं */
    a.push([roundBr(p.h), p.e, ucode(L.judwa)]); own[idKey(p.h)] = 1; own[idKey(p.e)] = 1; }
  const k = {}; const K = D.KOD.kod || {};
  for (const n of Object.keys(K).map(Number).sort((x, y) => x - y)) {
    const list = [];
    for (const t of Object.keys(KOD_TYPES)) { const v = K[n][t]; if (v && v.pushti === true) list.push([KOD_TYPES[t], String(v.v)]); }
    if (list.length) k[ucode(n)] = list;
  }
  const baki = c.filter((r) => !r[5]).length;
  /* सेक्टर के नाम यहाँ नहीं (एकमात्र घर assets/mg_names.js; डिब्बे उसे साथ में लादते हैं) */
  return { version: "2.0", date: D.UPNAAM.date, ginti: { kul: c.length, chhape: c.length - baki, baki: baki, upnaam: a.length, judwa: tw, kod: Object.keys(k).length }, c, a, k };
}
function outText(D) {
  const X = derive(D), L = [];
  L.push("/* assets/suchi_data.js : generator/build_suchi.js से बना (हाथ से न बदलें)।");
  L.push("   पूरी साइट की एक नंबर-कतार का छोटा रूप: रजिस्ट्रेशन के चार डिब्बे (सेवा या वस्तु) और server इसी को पढ़ते हैं।");
  L.push("   c = नंबर [U-नंबर, हिंदी, English, सेक्टर, प्रकार, पन्ना (ख़ाली = पन्ना अभी बाक़ी)] · प्रकार: V वस्तु, S सेवा, D दोनों (AI-मसौदा, टीम-जाँच बाक़ी)");
  L.push("   a = दूसरे नाम [हिंदी, English, U-नंबर] (दूसरे नाम का अपना नंबर नहीं) · k = पक्के सरकारी नंबर [प्रकार, नंबर] (सिर्फ़ दिखाने और खोजने के लिए)");
  L.push("   सेक्टर का नाम: assets/mg_names.js (यहाँ सिर्फ़ सेक्टर का कूट) · स्रोत: generator/data/udyam_serial_ledger.json · generator/data/suchi/ */");
  L.push("window.ACS_SUCHI = {");
  L.push(" version:" + JSON.stringify(X.version) + ", date:" + JSON.stringify(X.date) + ", ginti:" + JSON.stringify(X.ginti) + ",");
  L.push(" c:[");
  L.push(X.c.map((r) => "  " + JSON.stringify(r)).join(",\n"));
  L.push(" ],");
  L.push(" a:[");
  L.push(X.a.map((r) => "  " + JSON.stringify(r)).join(",\n"));
  L.push(" ],");
  L.push(" k:" + JSON.stringify(X.k));
  L.push("};");
  return L.join("\n") + "\n";
}

/* जाँच: हर ग़लती एक पंक्ति (ख़ाली सूची = सब ठीक)। BASE = पिछले संस्करण का खाता (git HEAD), {ledger, upnaam} */
function audit(D, BASE) {
  const err = [], E = (m) => err.push(m), LG = D.LEDGER, all = serials(LG), byN = {};
  for (const c of D.CARDS) byN[c.n] = c;
  /* 1. एक कतार: 1 से N लगातार; हर नंबर पर पन्ना-पता, नाम, सेक्टर */
  all.forEach((n, i) => { if (n !== i + 1) E("नंबर-कतार में छूट या उलट-फेर: " + n + " (होना चाहिए " + (i + 1) + ")"); });
  if (all.length < PAKKA) E("नंबर-कतार " + PAKKA + " से छोटी: पक्के नंबर हटे");
  const slugs = {};
  for (const n of all) {
    const L = LG[n];
    if (!L || typeof L.u !== "string" || !/^\/udyam\/[a-z0-9\-]+\.html$/.test(L.u)) E("नंबर " + n + ": पन्ने का पता ग़लत");
    else { if (slugs[L.u]) E("एक पन्ना-पता दो नंबरों पर: " + L.u + " (" + slugs[L.u] + ", " + n + ")"); slugs[L.u] = n; }
    if (!(Number.isInteger(L.mg) && L.mg >= 1 && L.mg <= 24)) E("नंबर " + n + ": सेक्टर 1 से 24 नहीं");
    const nm = parseName(L.n);
    if (!nm || !nm.h || !nm.e) E("नंबर " + n + ": नाम हिंदी और English में नहीं बँटा: " + L.n);
    else if (DEV.test(nm.e)) E("नंबर " + n + ": English नाम में देवनागरी");
    if (L.sthiti === JUDWA) {
      const T = LG[L.judwa];
      if (!Number.isInteger(L.judwa) || !T || L.judwa === n) E("नंबर " + n + ": जुड़वाँ है, पर असली नंबर (judwa) कतार में नहीं");
      else if (T.sthiti === JUDWA) E("नंबर " + n + ": जुड़वाँ का असली नंबर " + L.judwa + " ख़ुद जुड़वाँ है (ज़ंजीर नहीं चलती)");
      else if (T.mg !== L.mg) E("नंबर " + n + ": जुड़वाँ का सेक्टर असली नंबर " + L.judwa + " के सेक्टर से अलग");
      if (byN[n]) E("नंबर " + n + ": जुड़वाँ है, पर कार्ड अब भी सूची में छपा है");
    } else if (L.sthiti !== undefined) {
      if (L.sthiti !== PENDING) E("नंबर " + n + ": स्थिति अनजानी (" + L.sthiti + ")");
      if (byN[n]) E("नंबर " + n + ": «" + PENDING + "» लिखा है, पर कार्ड छप चुका है");
      if (n <= PAKKA) E("नंबर " + n + ": पक्के नंबर पर «" + PENDING + "» नहीं हो सकता");
    } else if (!byN[n]) E("नंबर " + n + ": छपा माना गया, पर assets/udyam_data.js में कार्ड नहीं");
  }
  for (const c of D.CARDS) if (!LG[c.n]) E("कार्ड " + c.n + " नंबर-कतार में नहीं");
  /* 2. एक चीज़ = एक नंबर: नए नंबर (952 के बाद) का कोई नाम, किसी दूसरे नंबर या दूसरे नाम से नहीं टकराता */
  const I = nameIndex(D);
  for (const k of Object.keys(I)) {
    const s = Array.from(new Set(I[k].map((x) => x.serial)));
    if (s.length > 1 && s.some((n) => n > PAKKA)) E("एक नाम दो नंबरों पर: " + s.map(ucode).join(", ") + " (कुंजी «" + k + "»)");
    const alias = I[k].filter((x) => x.kind === "दूसरा नाम");
    if (alias.length && I[k].some((x) => x.kind === "नाम")) E("दूसरा नाम किसी नंबर के अपने नाम जैसा ही: " + alias.map((x) => ucode(x.serial)).join(", ") + " (कुंजी «" + k + "»)");
    if (alias.length > 1) E("एक दूसरा नाम दो बार दर्ज: कुंजी «" + k + "»");
  }
  /* 3. हर नंबर का प्रकार ठीक एक */
  const pk = D.PRAKAR.card || {};
  for (const n of all) if (PRAKAR.indexOf(pk[String(n)]) < 0) E("नंबर " + n + " का प्रकार (V/S/D) नहीं");
  for (const k of Object.keys(pk)) if (!LG[k]) E("प्रकार-सूची में ऐसा नंबर जो कतार में नहीं: " + k);
  for (const m of D.PRAKAR.milan || []) if (pk[String(m.n)] !== m.rakha) E("प्रकार के मिलान-नोट का प्रकार सूची से अलग: नंबर " + m.n);
  /* 4. दूसरे नाम: जिस नंबर का है वह कतार में; हिंदी और English दोनों */
  for (const a of D.UPNAAM.upnaam || []) {
    if (!Number.isInteger(a.serial) || !LG[a.serial]) E("दूसरा नाम ऐसे नंबर का जो कतार में नहीं: " + a.h);
    if (!a.h || !a.e || DEV.test(a.e)) E("दूसरा नाम अधूरा (हिंदी और English दोनों चाहिए): " + (a.h || a.e));
    if (!a.srot) E("दूसरे नाम का स्रोत नहीं: " + a.h);
  }
  /* 5. सरकारी/देशों के नंबर: सिर्फ़ जानकारी; कतार के नंबर पर ही, प्रकार और पुष्टि-निशान के साथ */
  const K = D.KOD.kod || {};
  for (const n of Object.keys(K)) {
    if (!LG[n]) E("सरकारी नंबर ऐसे ACS-नंबर पर जो कतार में नहीं: " + n);
    for (const t of Object.keys(K[n])) {
      const v = K[n][t];
      if (!KOD_TYPES[t]) E("नंबर " + n + ": सरकारी नंबर का प्रकार अनजाना: " + t);
      else if (!v || !/^[0-9A-Za-z.\-]{2,12}$/.test(String(v.v)) || typeof v.pushti !== "boolean" || !v.srot) E("नंबर " + n + ": " + KOD_TYPES[t] + " का रूप ग़लत (v, pushti, srot)");
    }
  }
  /* 6. मिलान-रिकॉर्ड: हर नाम का फ़ैसला कतार से मेल; गिनती data से */
  for (const f of Object.keys(D.MILAN)) {
    const M = D.MILAN[f], g = {};
    for (const x of M.milan || []) {
      g[x.faisla] = (g[x.faisla] || 0) + 1;
      const L = LG[x.serial];
      if (!L) { E(f + ": " + x.srot + " का नंबर कतार में नहीं"); continue; }
      if (x.faisla === "naya") { if (!L.srot || L.srot.split(" ").pop() !== x.srot) E(f + ": " + x.srot + " नया माना गया, पर नंबर " + x.serial + " का स्रोत वह नहीं"); }
      else if (x.faisla === "samaan") { if (!(D.UPNAAM.upnaam || []).some((a) => a.serial === x.serial && String(a.srot).split(" ").pop() === x.srot)) E(f + ": " + x.srot + " दूसरा नाम माना गया, पर दूसरे नामों में दर्ज नहीं"); }
      else E(f + ": " + x.srot + " का फ़ैसला अनजाना: " + x.faisla);
    }
    if (JSON.stringify(g, Object.keys(g).sort()) !== JSON.stringify(M.ginti || {}, Object.keys(M.ginti || {}).sort())) E(f + ": गिनती (ginti) data से मेल नहीं");
  }
  if (D.extra.length) E("generator/data/suchi/ में अनजानी फ़ाइल (पुराना ढाँचा?): " + D.extra.join(", "));
  /* 7. पिछले संस्करण से: नंबर सिर्फ़ जुड़ते हैं; पन्ना-पता नहीं बदलता; छपा नंबर वापस «पन्ना बाक़ी» नहीं होता; दूसरा नाम चुपके से नहीं हटता */
  if (BASE && BASE.ledger) {
    for (const k of Object.keys(BASE.ledger)) {
      const o = BASE.ledger[k], L = LG[k];
      if (!L) { E("पिछले संस्करण का नंबर हटा: " + k); continue; }
      if (L.u !== o.u) E("पिछले संस्करण के नंबर " + k + " का पन्ना-पता बदला: " + o.u + " → " + L.u);
      if (!o.sthiti && L.sthiti && L.sthiti !== JUDWA) E("नंबर " + k + " छप चुका था, अब फिर «" + PENDING + "»");
      if (o.sthiti === JUDWA && L.sthiti !== JUDWA) E("नंबर " + k + " जुड़वाँ था, अब फिर अलग (जुड़वाँ वापस नहीं खुलता; अलग चीज़ हो तो नया नंबर)");
    }
  }
  if (BASE && BASE.upnaam) {
    for (const a of BASE.upnaam.upnaam || []) {
      if ((D.UPNAAM.upnaam || []).some((x) => x.h === a.h && x.serial === a.serial)) continue;
      const moved = serials(LG).some((n) => n > PAKKA && (parseName(LG[n].n) || {}).h === a.h);
      if (!moved) E("पिछले संस्करण का दूसरा नाम हटा, और उसे नया नंबर भी नहीं मिला: " + a.h);
    }
  }
  /* 8. नियम-पाठ: लंबी डैश, चौकोर कोष्ठक, «छेद», «खोल» नहीं (पढ़ने वाला हर पाठ) */
  const texts = [].concat(D.PRAKAR.niyam || [], D.UPNAAM.niyam || [], D.KOD.niyam || [],
    (D.UPNAAM.upnaam || []).map((a) => a.h), (D.UPNAAM.upnaam || []).map((a) => a.e),
    all.filter((n) => n > PAKKA).map((n) => (parseName(LG[n].n) || {}).h || ""),
    Object.keys(D.MILAN).map((f) => (D.MILAN[f].niyam || []).join(" ")));
  for (const t of texts) {
    if (/[—–]/.test(t)) E("पाठ में लंबी डैश: " + t.slice(0, 60));
    if (/[\[\]]/.test(t)) E("पाठ में चौकोर कोष्ठक: " + t.slice(0, 60));
    if (/छेद|खोल/.test(t)) E("पाठ में मना शब्द (छेद/खोल): " + t.slice(0, 60));
  }
  return err;
}
/* पुराने दोहरे नाम (952 के भीतर; दर्ज-क़र्ज़, नंबर कभी नहीं बदलते) */
function oldDups(D) {
  const I = nameIndex(D), out = [];
  for (const k of Object.keys(I)) { const s = Array.from(new Set(I[k].map((x) => x.serial))); if (s.length > 1 && s.every((n) => n <= PAKKA)) out.push(s); }
  return out;
}
module.exports = { load, derive, outText, audit, oldDups, nameIndex, findName, parseName, roundBr, idKey, ucode, uNum, pad4, serials,
  F_LEDGER, F_PRAKAR, F_UPNAAM, F_KOD, F_OUT, D_SUCHI, PAKKA, PENDING, JUDWA, PRAKAR, KOD_TYPES, RE_U };
