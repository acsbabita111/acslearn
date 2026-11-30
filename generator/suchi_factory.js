#!/usr/bin/env node
/* ============================================================
   generator/suchi_factory.js v1.1 (29-Nov-2026) : सूची-फ़ैक्टरी (सेक्टर और नाम का पूरा सुधार, एक आदेश में)
   Founder का आदेश (29-Nov-2026 रात): "पहले सभी उद्यम के हिन्दी नाम और अंग्रेजी नाम को फिक्स करना होगा ...
     सीरियल भी नहीं बदलेगा। सिर्फ सेक्टर बदलेगा। ... जब सभी नाम 100% सही सेक्टर में लग जाएँ, तब ही ... रोबोट लगाओ।"
   फ़ैसलों का एकमात्र घर: generator/data/suchi/sudhar_sector_v1.json
     sector       = नंबर → नया सेक्टर (serial वही)
     naam_sudhar  = नंबर → नया नाम "हिंदी [English]"
     judwa        = नंबर → असली नंबर (हूबहू एक ही चीज़: नंबर रहता है, कार्ड-सूची से हटता है, पुराना पन्ना असली पर ले जाता है)
     bhasha       = बदले अर्थ वाले नामों का बांग्ला, कन्नड़, मराठी रूप (अभिरुचि-पैक और पैनल-पैक)
     dayra        = 24 सेक्टर का दायरा (किस सेक्टर में क्या आता है)
   यह एक ही बार में, एक साथ बदलता है (कोई चीज़ आधी नहीं छूटती):
     नंबर-कतार (generator/data/udyam_serial_ledger.json) · कार्ड (assets/udyam_data.js) · परिचय-data (udyam_intro_mgNN.js:
     प्रविष्टि सही सेक्टर की फ़ाइल में, mg और शीर्षक) · जुड़वाँ के पुराने पन्ने की पर्ची (generator/data/moved_pages.js) ·
     अभिरुचि के भाषा-पैक (generator/data/aptitude/<bn|kn|mr>/udyam.txt: नाम, सेक्टर-क्रम) · पैनल के भाषा-पैक (panel_i18n names)।
   कोर्स: जिस कार्ड पर कोर्स का कोड लगा है, उसका सेक्टर या जुड़वाँ बदले तो यंत्र रुकता है (वह sector_darj.js से, Founder के फ़ैसले पर)।
   चलाना:
     node generator/suchi_factory.js            जाँच (कुछ नहीं लिखता): फ़ैसले ठीक हैं? सब लग चुके? (बाक़ी हो तो रुकता है)
     node generator/suchi_factory.js --lagao    सब एक साथ लगाना; फिर: node generator/portal_sync.js --sw "सेक्टर-सुधार" --sw-always
   दोबारा चलाना सुरक्षित: जो लग चुका, वह नहीं छूता।
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ARGS = process.argv.slice(2), ROOT = ARGS.indexOf("--root") > -1 ? path.resolve(ARGS[ARGS.indexOf("--root") + 1]) : path.join(__dirname, "..");
const SU = require("./lib_suchi.js");
const F_Z = "generator/data/suchi/sudhar_sector_v1.json";
const F_CARDS = "assets/udyam_data.js", F_MOVED = "generator/data/moved_pages.js";
const APT_LANGS = ["bn", "kn", "mr"], PANEL_LANGS = ["bn", "kn"];
const LAGAO = process.argv.includes("--lagao");
const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const wr = (f, s) => { if (LAGAO) fs.writeFileSync(path.join(ROOT, f), s); };
const DEV = /[ऀ-ॿ]/;
const err = [], note = [], E = (m) => err.push(m);
function stop(m) { console.log("⛔ " + m); process.exit(1); }

/* JSON-जैसे पाठ में खुले कोष्ठक का जोड़ीदार (string के भीतर के कोष्ठक नहीं गिनता) */
function matchEnd(s, start) {
  const open = s[start], close = open === "{" ? "}" : "]"; let d = 0, inStr = false;
  for (let i = start; i < s.length; i++) { const ch = s[i];
    if (inStr) { if (ch === "\\") i++; else if (ch === '"') inStr = false; continue; }
    if (ch === '"') inStr = true; else if (ch === open) d++; else if (ch === close) { d--; if (d === 0) return i; } }
  return -1;
}
/* पैनल-पैक की कुंजी: English नाम (पुराने नाम में देवनागरी हो तो ":" से पहले का हिस्सा; build_network.js जैसा ही) */
const panelKey = (en) => DEV.test(en) ? en.split(/\s+—\s+|:\s+/)[0].trim() : en;
/* नाम का नियम (हर नंबर, हर बार) */
const CLAIM = /[%$#!✅₹]|विश्व का|विश्व की|सबसे बड़|\bNo\.?\s?1\b|\bworld'?s\b/i;
function nameRule(n, full) {
  const p = SU.parseName(full), bad = [];
  if (!p || !p.h || !p.e) return ["नाम «हिंदी [English]» रूप में नहीं"];
  if (!DEV.test(p.h)) bad.push("हिंदी नाम में देवनागरी नहीं");
  if (DEV.test(p.e)) bad.push("English नाम में देवनागरी");
  if (/:/.test(p.h) || /:/.test(p.e)) bad.push("नाम में \":\" (टिप्पणी या दावा नाम में नहीं)");
  if (CLAIM.test(p.h) || CLAIM.test(p.e)) bad.push("नाम में दावा (%, $, #, !, ✅, «विश्व का सबसे» जैसा)");
  if (/[\[\]]/.test(p.h) || /[\[\]]/.test(p.e)) bad.push("नाम के भीतर चौकोर कोष्ठक");
  if (/[—–]/.test(full)) bad.push("नाम में लंबी डैश");
  if (!SU.idKey(p.h) || !SU.idKey(p.e)) bad.push("नाम की पहचान-कुंजी ख़ाली");
  return bad;
}

/* ---------- 1. पढ़ना ---------- */
const Z = JSON.parse(rd(F_Z));
const LG = JSON.parse(rd(SU.F_LEDGER));
const cardsTxt = rd(F_CARDS);
const CARDS = new Function(cardsTxt + ";return ALL_SECTORS;")();
const byN = {}; CARDS.forEach((c) => { byN[c.n] = c; });
const LIBS = require("./lib_sector.js"), D0 = LIBS.load(ROOT);
const MV = Z.sector || {}, NM = Z.naam_sudhar || {}, JW = Z.judwa || {}, BH = Z.bhasha || {};
const TITLE_HI = new Set((Z.shirshak_hindi_badlo || []).map(String));
const SHARED = require("./data/udyam_intro_shared.js");

/* ---------- 2. फ़ैसलों की जाँच ---------- */
if (!Z.dayra || Object.keys(Z.dayra).length !== 24) E("दायरा 24 सेक्टर का नहीं");
for (let g = 1; g <= 24; g++) { const d = (Z.dayra || {})[g]; if (!d || !d.n || !d.andar) E("सेक्टर " + g + " का दायरा अधूरा"); else if (D0.MG[g].n !== d.n) E("सेक्टर " + g + " का नाम दायरे में अलग: " + d.n); }
for (const k of Object.keys(MV)) { const g = MV[k];
  if (!LG[k]) E("सेक्टर-फ़ैसला ऐसे नंबर पर जो कतार में नहीं: " + k);
  if (!(Number.isInteger(g) && g >= 1 && g <= 24)) E("नंबर " + k + ": नया सेक्टर 1 से 24 नहीं");
  if (JW[k]) E("नंबर " + k + ": जुड़वाँ भी और सेक्टर-फ़ैसला भी (जुड़वाँ का सेक्टर असली नंबर से आता है)"); }
for (const k of Object.keys(NM)) { if (!LG[k]) E("नाम-फ़ैसला ऐसे नंबर पर जो कतार में नहीं: " + k); nameRule(k, NM[k]).forEach((b) => E("नंबर " + k + " का नया नाम: " + b)); }
for (const k of Object.keys(JW)) { const t = String(JW[k]);
  if (!LG[k] || !LG[t]) E("जुड़वाँ " + k + " → " + t + ": दोनों में से कोई कतार में नहीं");
  if (JW[t]) E("जुड़वाँ " + k + " का असली नंबर " + t + " ख़ुद जुड़वाँ (ज़ंजीर नहीं)");
  if (k === t) E("नंबर " + k + " अपना ही जुड़वाँ नहीं हो सकता");
  if (LG[k] && LG[k].sthiti === SU.PENDING) E("जुड़वाँ " + k + ": «पन्ना बाक़ी» नंबर जुड़वाँ नहीं बनता (वह दूसरा नाम बनता है: sector_darj.js upnaam)");
  const crs = D0.COURSES.filter((c) => String(c.udyam) === k); if (crs.length) E("जुड़वाँ " + k + " पर कोर्स का कोड लगा है: " + crs.map((c) => c.id).join(", "));
  if ((SU.load(ROOT).UPNAAM.upnaam || []).some((a) => String(a.serial) === k)) E("जुड़वाँ " + k + " पर दूसरा नाम दर्ज है (पहले उसे असली नंबर पर ले जाएँ)"); }
for (const k of Object.keys(MV)) { const crs = D0.COURSES.filter((c) => String(c.udyam) === k && c.mg !== MV[k]); if (crs.length) E("नंबर " + k + " पर कोर्स " + crs.map((c) => c.id).join(", ") + " का कोड लगा है; सेक्टर बदलना हो तो sector_darj.js sector --saath"); }
for (const k of Object.keys(D0.NET || {})) { const u = String(D0.NET[k].udyam); if (MV[u] || JW[u]) E("नेटवर्क-सेक्टर " + k + " का कार्ड " + u + " बदल रहा है; पहले taxonomy.js"); }
for (const l of APT_LANGS) for (const k of Object.keys(BH[l] || {})) if (!NM[k]) E("भाषा " + l + ": नंबर " + k + " का अनुवाद है, पर उसका नाम बदल ही नहीं रहा");
if (err.length) { err.forEach((x) => console.log("⛔ " + x)); process.exit(1); }

/* ---------- 3. अंतिम रूप (स्मृति में) ---------- */
const NEW = {};   /* नया खाता */
for (const k of Object.keys(LG)) NEW[k] = Object.assign({}, LG[k]);
for (const k of Object.keys(NM)) NEW[k].n = NM[k];
for (const k of Object.keys(MV)) NEW[k].mg = MV[k];
for (const k of Object.keys(JW)) { const t = String(JW[k]); NEW[k].sthiti = SU.JUDWA; NEW[k].judwa = Number(t); NEW[k].mg = NEW[t].mg; }
const live = (k) => NEW[k].sthiti !== SU.JUDWA;
/* अंतिम सूची की जाँच: हर नाम नियम से; कोई नाम दो नंबर पर नहीं; दायरा-पहरा */
const seen = {};
for (const k of Object.keys(NEW)) { if (!live(k)) continue;
  nameRule(k, NEW[k].n).forEach((b) => E("नंबर " + k + " «" + NEW[k].n + "»: " + b));
  const p = SU.parseName(NEW[k].n); if (!p) continue;
  for (const key of [SU.idKey(p.h), SU.idKey(p.e)]) { if (seen[key] && seen[key] !== k) E("एक नाम दो नंबरों पर: " + seen[key] + " और " + k + " («" + key + "»)"); seen[key] = k; } }
for (const a of (SU.load(ROOT).UPNAAM.upnaam || [])) for (const key of [SU.idKey(a.h), SU.idKey(a.e)]) if (seen[key] && seen[key] !== String(a.serial)) E("दूसरा नाम «" + a.h + "» नंबर " + seen[key] + " के अपने नाम जैसा");
/* दायरा-पहरा: विदेश-व्यापार (Export/Import) वाला नाम वैश्विक (14) में; बाक़ी सब नाम-पहरे अगले दौर */
const EXP_OK = /Education Export|Export Quality|Export Processing Zone/;
for (const k of Object.keys(NEW)) { if (!live(k)) continue; const p = SU.parseName(NEW[k].n); if (!p) continue;
  if (/\b(Export|Import)\b/.test(p.e) && !EXP_OK.test(p.e) && NEW[k].mg !== 14) E("दायरा: नंबर " + k + " «" + p.e + "» देश से बाहर का व्यापार है, सेक्टर 14 (वैश्विक) में होना चाहिए; अभी " + NEW[k].mg); }
if (err.length) { err.slice(0, 60).forEach((x) => console.log("⛔ " + x)); console.log("कुल " + err.length); process.exit(1); }

const changed = [];   /* जो फ़ाइलें बदलेंगी */
function put(f, oldS, newS) { if (oldS !== newS) { changed.push(f); wr(f, newS); } }

/* ---------- 4. नंबर-कतार ---------- */
const ks = Object.keys(NEW).map(Number).sort((a, b) => a - b);
const ledgerTxt = "{\n" + ks.map((n) => '"' + n + '": ' + JSON.stringify(NEW[n])).join(",\n") + "\n}\n";
put(SU.F_LEDGER, rd(SU.F_LEDGER), ledgerTxt);

/* ---------- 5. कार्ड (assets/udyam_data.js): नाम, सेक्टर; जुड़वाँ की पंक्ति हटती है ---------- */
(function () {
  const key = "const ALL_SECTORS = ", a = cardsTxt.indexOf(key) + key.length;
  if (cardsTxt.split(key).length !== 2 || cardsTxt[a] !== "[") stop("assets/udyam_data.js में ALL_SECTORS ठीक एक बार नहीं");
  const b = matchEnd(cardsTxt, a), rows = []; let i = a + 1, sep = null;
  while (i < b) { const o = cardsTxt.indexOf("{", i); if (o < 0 || o > b) break; const e = matchEnd(cardsTxt, o);
    if (rows.length) { const gap = cardsTxt.slice(i, o); if (sep === null) sep = gap; else if (gap !== sep) stop("कार्डों के बीच की दूरी एक-सी नहीं"); }
    rows.push(cardsTxt.slice(o, e + 1)); i = e + 1; }
  if (cardsTxt.slice(a + 1, b) !== rows.join(sep)) stop("कार्ड-सूची का ढाँचा पढ़ने में गड़बड़");
  const out = [];
  for (const r of rows) { const o = JSON.parse(r), k = String(o.n), L = NEW[k]; if (!L) stop("कार्ड " + k + " कतार में नहीं");
    if (!live(k)) continue;
    let t = r; if (o.name !== L.n) { const nk = '"name": ' + JSON.stringify(o.name); if (t.split(nk).length !== 2) stop("कार्ड " + k + " का नाम-खाना"); t = t.replace(nk, '"name": ' + JSON.stringify(L.n)); }
    if (o.mg !== L.mg) { if ((t.match(/"mg": \d+/g) || []).length !== 1) stop("कार्ड " + k + " का mg-खाना"); t = t.replace(/"mg": \d+/, '"mg": ' + L.mg); }
    if (JSON.parse(t).name !== L.n || JSON.parse(t).mg !== L.mg) stop("कार्ड " + k + " लिखने में गड़बड़");
    out.push(t); }
  put(F_CARDS, cardsTxt, cardsTxt.slice(0, a + 1) + out.join(sep) + cardsTxt.slice(b));
})();

/* ---------- 6. परिचय-data: प्रविष्टि सही सेक्टर की फ़ाइल में; mg और शीर्षक; जुड़वाँ की प्रविष्टि हटती है ---------- */
const introF = (g) => "generator/data/udyam_intro_mg" + ("0" + g).slice(-2) + ".js";
const INTRO = {}; for (let g = 1; g <= 24; g++) INTRO[g] = rd(introF(g));
const INTRO0 = Object.assign({}, INTRO), twinPages = [];
function findEntry(s, k) { const key = '\n  "' + k + '": {'; const c = s.split(key).length - 1; if (c > 1) stop("परिचय में नंबर " + k + " दो बार"); if (!c) return null;
  const a = s.indexOf(key) + 1, o = a + ('  "' + k + '": ').length, e = matchEnd(s, o); return { a, o, e }; }
function cutEntry(s, k) { const f = findEntry(s, k); if (!f) return null; let x = f.a, y = f.e + 1;
  const after = s.slice(y), m = after.match(/^,\n/);
  if (m) y += 2;                                  /* "…},\n  " : अपनी पंक्ति और बाद की कॉमा */
  else { const before = s.slice(0, x), j = before.lastIndexOf(",\n"); if (j < 0 || before.slice(j + 2).trim()) stop("परिचय में नंबर " + k + " की कॉमा नहीं मिली"); x = j; y = f.e + 1; }
  return { s: s.slice(0, x) + s.slice(y), block: s.slice(f.o, f.e + 1) }; }
function insertEntry(s, k, objTxt, g) {
  const keys = []; const re = /\n  "(\d+)": \{/g; let m; while ((m = re.exec(s))) keys.push(Number(m[1]));
  const next = keys.filter((x) => x > Number(k)).sort((a, b) => a - b)[0], line = '  "' + k + '": ' + objTxt;
  if (next !== undefined) { const f = findEntry(s, next);
    /* अगली प्रविष्टि से ठीक पहले कोई टिप्पणी हो (जैसे mg07 में 952 वाली), तो नई प्रविष्टि टिप्पणी से भी पहले: पिछली प्रविष्टि के अंत के ठीक बाद */
    const p1 = s.lastIndexOf("},\n", f.a), p2 = s.lastIndexOf("{\n", f.a), pos = p1 > p2 ? p1 + 3 : p2 + 2;
    if (s.slice(pos, f.a).trim() && !/^\s*\/\*[\s\S]*\*\/\s*$/.test(s.slice(pos, f.a))) stop("परिचय-फ़ाइल " + g + ": नंबर " + next + " से पहले अनजाना पाठ");
    return s.slice(0, pos) + line + ",\n" + s.slice(pos); }
  const last = keys.sort((a, b) => b - a)[0]; if (last === undefined) stop("परिचय-फ़ाइल " + g + " ख़ाली");
  const f = findEntry(s, last); return s.slice(0, f.e + 1) + ",\n" + line + s.slice(f.e + 1); }
function indent(o) { return JSON.stringify(o, null, 2).split("\n").join("\n  "); }
const titleBad = (t) => /:|[%$#!✅₹]|विश्व का|विश्व की|सबसे बड़/.test(t || "") || /\([^()]*[\u0900-\u097F][^()]*\)\s*$/.test(t || "");
function retitle(k, o) { const p = SU.parseName(NEW[k].n), old = SU.parseName(LG[k].n);
  if (!NM[k] || NM[k] === LG[k].n) return;
  if (!TITLE_HI.has(k) && !titleBad(o.title_hi) && !titleBad(o.title_note)) return;   /* पन्ने का शीर्षक ठीक है, तो वही रहे (कम-से-कम बदलाव) */
  const flat = (t) => t.replace(/\s*\(([^()]*)\)/g, ", $1");   /* शीर्षक में कोष्ठक के भीतर कोष्ठक नहीं: "Maple Syrup (Canada Model)" → "Maple Syrup, Canada Model" */
  o.title_note = flat(p.h) + " (" + flat(p.e) + ")";
  const m = /^(.*?)\s*\(([^()]*)\)\s*$/.exec(o.title_hi || "");
  const hi = TITLE_HI.has(k) || !m ? flat(p.h) + " व्यवसाय" : m[1].trim();
  o.title_hi = hi + " (" + flat(p.e) + ")"; void old; }
const fileOf = {}; for (let g = 1; g <= 24; g++) { const re = /\n  "(\d+)": \{/g; let m; while ((m = re.exec(INTRO[g]))) fileOf[m[1]] = g; }
for (const k of Object.keys(NEW)) {
  const g0 = fileOf[k]; if (!g0) continue;                      /* परिचय-data नहीं (जैसे 951 मशरूम: अपना generator) */
  if (!live(k)) { const c = cutEntry(INTRO[g0], k); INTRO[g0] = c.s; twinPages.push(k); continue; }
  const g1 = NEW[k].mg, f = findEntry(INTRO[g0], k), o = JSON.parse(INTRO[g0].slice(f.o, f.e + 1));
  const before = JSON.stringify(o); o.mg = g1; retitle(k, o);
  /* पन्ने का अपना पाठ वही रहे: सेक्टर बदलने पर साझा सूची (बाज़ार, बड़े नाम) पुराने सेक्टर वाली ही प्रविष्टि में लिख दी जाती है।
     पुराने सेक्टर की साझा सूची न हो, तो mg_saajha:false (नए सेक्टर की भी नहीं जुड़ती)। नए सेक्टर की अपनी सूची: अगला content-दौर। */
  /* v1.1 (स्वतंत्र ऑडिट F4, 29-Nov-2026): नए सेक्टर की अपनी साझा झलक (बाज़ार, बड़े नाम) हो, तो वही लगती है।
     न हो, तो पुराने सेक्टर की झलक प्रविष्टि में रहती है, और saajha_srot = पुराना सेक्टर: पन्ना साफ़ बताता है कि झलक किस सेक्टर की है।
     नई झलक लगने से पन्ना शब्द-सीमा (3800-4800) या चित्र-सीमा से बाहर जाए, तो परिचय-यंत्र रुकता है: तब पुरानी झलक + saajha_srot। */
  if (g0 !== g1) { const M0 = SHARED.MG_INTRO[g0] || {}, M1 = SHARED.MG_INTRO[g1] || {}; let none = true;
    if (M1.bazar || M1.leaders) { none = false;   /* पहले किसी सेक्टर से आई झलक (saajha_srot) या पुराने सेक्टर की हूबहू नक़ल हटे: नए सेक्टर की अपनी लगे */
      for (const sk of ["bazar", "leaders"]) if (o.parts[sk] && (o.saajha_srot || JSON.stringify(o.parts[sk]) === JSON.stringify(M0[sk]))) delete o.parts[sk];
      delete o.saajha_srot; delete o.mg_saajha; }
    else { for (const sk of ["bazar", "leaders"]) { if (o.parts[sk]) { none = false; continue; } if (M0[sk]) { o.parts[sk] = M0[sk]; none = false; o.saajha_srot = g0; } } }
    if (none) o.mg_saajha = false; }
  if (JSON.stringify(o) === before && g0 === g1) continue;
  if (g0 === g1) { INTRO[g0] = INTRO[g0].slice(0, f.o) + indent(o) + INTRO[g0].slice(f.e + 1); continue; }
  const c = cutEntry(INTRO[g0], k); INTRO[g0] = c.s; INTRO[g1] = insertEntry(INTRO[g1], k, indent(o), g1);
}
for (let g = 1; g <= 24; g++) {
  if (INTRO[g] !== INTRO0[g]) INTRO[g] = INTRO[g].replace(/के \d+ उद्यम-परिचय हैं\n\s*\(n=\d+ से n=\d+ तक, इसी MG के भीतर — अन्य MG की संख्याएँ बीच में नहीं\)।/,
    "के उद्यम-परिचय हैं; हर प्रविष्टि का mg इसी सेक्टर का।\n   (29-Nov-2026 के सेक्टर-सुधार से नंबर लगातार नहीं; गिनती मशीन से देखें: generator/suchi_factory.js)।");
  put(introF(g), INTRO0[g], INTRO[g]);
  let obj; try { obj = new Function("module", INTRO[g].replace(/if \(typeof module[^\n]*\n?/, "") + ";return UDYAM_INTRO_MG" + ("0" + g).slice(-2) + ";")({}); } catch (e) { stop("परिचय-फ़ाइल " + g + " बदलने के बाद चलती नहीं: " + e.message); }
  for (const k of Object.keys(obj)) if (obj[k].mg !== g || !live(k) || NEW[k].mg !== g) E("परिचय-फ़ाइल " + g + ": नंबर " + k + " का सेक्टर मेल नहीं");
}

/* ---------- 7. जुड़वाँ का पुराना पन्ना → असली नंबर का पन्ना (पर्ची build_moved_stubs.js बनाता है) ---------- */
(function () {
  let s = rd(F_MOVED); const s0 = s, add = [];
  for (const k of Object.keys(JW)) { const from = NEW[k].u, to = NEW[String(JW[k])].u;
    if (s.indexOf('from: "' + from + '"') > -1) continue; add.push('    { from: "' + from + '", to: "' + to + '" }'); }
  if (add.length) { const key = "  exact: [", a = s.indexOf(key); if (a < 0 || s.split(key).length !== 2) stop("moved_pages.js में exact-सूची नहीं मिली");
    const o = a + key.length - 1, e = matchEnd(s, o), body = s.slice(o + 1, e).replace(/\s+$/, "");
    s = s.slice(0, o + 1) + body + ",\n    /* जुड़वाँ (29-Nov-2026, Founder: हूबहू एक ही चीज़ के दो नंबर; generator/suchi_factory.js): पुराना पन्ना असली नंबर के पन्ने पर */\n" + add.join(",\n") + "\n  " + s.slice(e); }
  put(F_MOVED, s0, s);
  for (const k of twinPages) { const f = NEW[k].u.slice(1), p = path.join(ROOT, f);
    if (fs.existsSync(p)) { const t = fs.readFileSync(p, "utf8");
      if (/redirect-पर्ची/.test(t)) continue;
      if (!/build_udyam_intro_pages\.js/.test(t)) stop("जुड़वाँ " + k + " का पन्ना यंत्र का बनाया नहीं: " + f + " (हाथ से नहीं हटाते)");
      changed.push(f + " (हटा: पर्ची बनेगी)"); if (LAGAO) fs.unlinkSync(p); } }
})();

/* ---------- 8. अभिरुचि के भाषा-पैक: नाम (बदले अर्थ वाले), जुड़वाँ हटे, नए सेक्टर के क्रम से ---------- */
const PACK_HEAD = {
  bn: ["কৃষি ও খাদ্য প্রক্রিয়াকরণ", "খনি ও খনিজ", "উৎপাদন শিল্প", "নির্মাণ ও নির্মাণ-উপকরণ", "বস্ত্র, চামড়া ও গয়না", "স্বাস্থ্য ও জীববিজ্ঞান", "প্রযুক্তি", "পরিবহণ",
    "ব্যবসা ও সম্পত্তি", "সেবা: পর্যটন, খাবার, গণমাধ্যম, বিনোদন", "শিক্ষা ও গবেষণা", "হস্তশিল্প ও লোকশিল্প", "রাসায়নিক", "বিদেশের সঙ্গে কাজ: আমদানি, রপ্তানি, প্রবাস",
    "ভবিষ্যতের প্রযুক্তি", "আইন ও হিসাব", "সরকারি ও সামাজিক পরিষেবা", "তথ্য (ডেটা)", "রোবট ও স্বয়ংক্রিয়তা", "জলবায়ু: সবুজ শক্তি, জল ও বর্জ্য",
    "ধর্মীয় ও আধ্যাত্মিক পরিষেবা", "খেলা", "ডিজিটাল অর্থ, ব্যাংক ও বিমা", "নিরাপত্তা"],
  kn: ["ಕೃಷಿ ಮತ್ತು ಆಹಾರ ಸಂಸ್ಕರಣೆ", "ಗಣಿಗಾರಿಕೆ ಮತ್ತು ಖನಿಜ", "ತಯಾರಿಕಾ ಉದ್ಯಮ", "ನಿರ್ಮಾಣ ಮತ್ತು ಕಟ್ಟಡ ಸಾಮಗ್ರಿ", "ಜವಳಿ, ಚರ್ಮ ಮತ್ತು ಆಭರಣ", "ಆರೋಗ್ಯ ಮತ್ತು ಜೀವವಿಜ್ಞಾನ", "ತಂತ್ರಜ್ಞಾನ",
    "ಸಾರಿಗೆ ಮತ್ತು ಲಾಜಿಸ್ಟಿಕ್ಸ್", "ವ್ಯಾಪಾರ ಮತ್ತು ಆಸ್ತಿ", "ಸೇವೆ, ಪ್ರವಾಸ, ಮಾಧ್ಯಮ ಮತ್ತು ಮನರಂಜನೆ", "ಶಿಕ್ಷಣ ಮತ್ತು ಸಂಶೋಧನೆ", "ಕರಕುಶಲ ಮತ್ತು ಜಾನಪದ ಕಲೆ", "ರಸಾಯನ",
    "ವಿದೇಶದೊಂದಿಗೆ ಕೆಲಸ: ಆಮದು, ರಫ್ತು, ವಲಸೆ", "ಭವಿಷ್ಯದ ಉದ್ಯಮಗಳು", "ಕಾನೂನು ಮತ್ತು ಲೆಕ್ಕಪತ್ರ", "ಸರ್ಕಾರ ಮತ್ತು ಸಾಮಾಜಿಕ ಸೇವೆ", "ದತ್ತಾಂಶ", "ರೋಬೋಟಿಕ್ಸ್ ಮತ್ತು ಸ್ವಯಂಚಾಲನೆ",
    "ಹವಾಮಾನ: ಹಸಿರು ಶಕ್ತಿ, ನೀರು ಮತ್ತು ತ್ಯಾಜ್ಯ", "ಧಾರ್ಮಿಕ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಸೇವೆ", "ಕ್ರೀಡೆ", "ಡಿಜಿಟಲ್ ಹಣಕಾಸು, ಬ್ಯಾಂಕ್ ಮತ್ತು ವಿಮೆ", "ಭದ್ರತೆ"],
  mr: ["शेती आणि अन्न प्रक्रिया", "खाणकाम आणि खनिजे", "उत्पादन उद्योग", "बांधकाम आणि बांधकाम साहित्य", "वस्त्रोद्योग, चामडे आणि दागिने", "आरोग्य आणि जीवशास्त्र", "तंत्रज्ञान",
    "वाहतूक आणि लॉजिस्टिक्स", "व्यापार आणि मालमत्ता", "सेवा, पर्यटन, माध्यमे आणि मनोरंजन", "शिक्षण आणि संशोधन", "हस्तकला आणि लोककला", "रसायने",
    "परदेशाशी काम: आयात, निर्यात, स्थलांतर", "भविष्यातील व्यवसाय", "कायदा आणि लेखा", "सरकार आणि सामाजिक सेवा", "डेटा", "रोबोटिक्स आणि स्वयंचलन",
    "हवामान: हरित ऊर्जा, पाणी आणि कचरा", "धार्मिक आणि आध्यात्मिक सेवा", "क्रीडा", "डिजिटल वित्त, बँक आणि विमा", "सुरक्षा"] };
for (const l of APT_LANGS) {
  const f = "generator/data/aptitude/" + l + "/udyam.txt", s = rd(f), lines = s.replace(/^﻿/, "").split(/\r?\n/);
  const head = lines.filter((x) => x.charAt(0) === "#" && x.indexOf("── ") < 0), names = {}, word = (lines.find((x) => /^# ── /.test(x)) || "").replace(/^# ── (\S+) .*$/, "$1");
  lines.forEach((x) => { if (!x.trim() || x.charAt(0) === "#") return; const i = x.indexOf("|"); names[x.slice(0, i).trim()] = x.slice(i + 1).trim(); });
  for (const k of Object.keys(BH[l] || {})) names[k] = BH[l][k];
  const keep = Object.keys(names).filter((k) => NEW[k] && live(k) && !NEW[k].sthiti);
  const out = head.map((x) => x.replace(/\b9\d\d\b/, String(keep.length)));
  for (let g = 1; g <= 24; g++) { out.push("# ── " + word + " " + g + ": " + PACK_HEAD[l][g - 1] + " ──");
    keep.filter((k) => NEW[k].mg === g).sort((a, b) => a - b).forEach((k) => out.push(k + "|" + names[k])); }
  const miss = ks.filter((n) => !NEW[n].sthiti && !names[String(n)]); if (miss.length) E("भाषा-पैक " + l + ": इन कार्डों का नाम नहीं: " + miss.slice(0, 8).join(","));
  put(f, s, out.join("\n") + "\n");
}

/* ---------- 9. पैनल के भाषा-पैक (names: English नाम → उस भाषा का नाम) ---------- */
/* पुराना नाम: git HEAD के खाते से (फ़ैक्टरी पहले लग चुकी हो, तब भी पुराना English नाम मिले); न मिले तो आज का खाता */
let HEADLG = {}; try { HEADLG = JSON.parse(require("child_process").execSync("git show HEAD:" + SU.F_LEDGER, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 << 20 })); } catch (e) { HEADLG = {}; }
const oldName = (k) => (HEADLG[k] && HEADLG[k].n) || LG[k].n;
for (const l of PANEL_LANGS) {
  const f = "generator/data/panel_i18n/" + l + ".json", s = rd(f), J = JSON.parse(s), NA = J.names; let ch = 0;
  for (const k of Object.keys(NM)) {                 /* जुड़वाँ भी: उसका नाम खोज में दूसरा नाम बनकर रहता है */
    const oldE = SU.parseName(oldName(k)).e, oldK = panelKey(oldE), newK = panelKey(SU.parseName(NEW[k].n).e);
    const v = (BH[l] || {})[k] || (oldK !== newK ? NA[newK] || NA[oldE] || NA[oldK] : null);
    if (oldK === newK && !(BH[l] || {})[k]) continue;
    if (!v) { E("पैनल-पैक " + l + ": नंबर " + k + " के नए नाम «" + newK + "» का अनुवाद नहीं"); continue; }
    if (NA[newK] !== v) { NA[newK] = v; ch++; } }
  if (ch) { const SN = {}; Object.keys(NA).sort().forEach((x) => { SN[x] = NA[x]; }); J.names = SN; }
  put(f, s, ch ? JSON.stringify(J, null, 1) + "\n" : s);
}
if (err.length) { err.slice(0, 40).forEach((x) => console.log("⛔ " + x)); process.exit(1); }

/* ---------- 10. रिपोर्ट ---------- */
const g = { sector: 0, naam: 0, judwa: Object.keys(JW).length };
for (const k of Object.keys(MV)) if (LG[k].mg !== MV[k]) g.sector++;
for (const k of Object.keys(NM)) if (LG[k].n !== NM[k]) g.naam++;
const perMg = {}; ks.forEach((n) => { if (live(String(n)) && !NEW[n].sthiti) perMg[NEW[n].mg] = (perMg[NEW[n].mg] || 0) + 1; });
console.log("सूची-फ़ैक्टरी v1.1 · फ़ैसले: " + F_Z);
console.log("   सेक्टर-फ़ैसले " + Object.keys(MV).length + " · नाम-फ़ैसले " + Object.keys(NM).length + " · जुड़वाँ " + g.judwa);
console.log("   छपे कार्ड (सुधार के बाद): " + Object.values(perMg).reduce((a, b) => a + b, 0) + " · हर सेक्टर: " + Object.keys(perMg).sort((a, b) => a - b).map((x) => x + ":" + perMg[x]).join(" "));
if (!changed.length) { console.log("✅ सब फ़ैसले पहले से लगे हैं (कोई फ़ाइल नहीं बदली)"); process.exit(0); }
console.log((LAGAO ? "✅ लगाया, बदली फ़ाइलें " : "⛔ अभी बाक़ी, बदलने वाली फ़ाइलें ") + changed.length + ":");
changed.slice(0, 80).forEach((x) => console.log("   " + x));
if (LAGAO) console.log("अब: node generator/build_moved_stubs.js && node generator/portal_sync.js --sw \"सेक्टर-सुधार\" --sw-always");
process.exit(LAGAO ? 0 : 1);
