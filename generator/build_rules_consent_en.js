/* generator/build_rules_consent_en.js v1.7 (परत-4; 24-Dec-2026, चीनी और स्पेनिश पैनल)
   v1.7 (24-Dec-2026, स्पेनिश): रोमन लिपि वाली दूसरी भाषाएँ भी (English शब्द की पहचान शब्द-तालिका से, lib_lang_terms.js का latn)।
   v1.6: चीनी (Hans) में अंत का चिह्न पूरी चौड़ाई का (：？！) भी मान्य। बाक़ी भाषाओं के पत्र अक्षर-अक्षर पहले जैसे।
   --- v1.5 (09-Dec-2026, मराठी पैनल) ---
   v1.5: देवनागरी लिपि वाली भाषा (मराठी; lib_panel_langs.info().script === "Deva") भी। ऐसी भाषा में "देवनागरी बची?" की जाँच का अर्थ
     "हिंदी बची?" है: (क) अनुवाद में हिंदी के निशान नहीं (lib_apt_langs.hindiMark: हिंदी के शब्द, नुक़्ता, पूर्ण-विराम "।");
     (ख) बने पत्र से हर डाला गया अनुवाद हटाने पर एक भी देवनागरी अक्षर न बचे (यानी हिंदी मूल का कोई टुकड़ा अनुवाद के बिना न रह जाए)।
     अनुवाद डालते ही वह टुकड़ा छिपा दिया जाता है, ताकि आगे की खोज उसे दोबारा "हिंदी" समझकर न पकड़े। बाक़ी भाषाओं के पत्र अक्षर-अक्षर पहले जैसे।
   --- v1.4 (08-Dec-2026, उर्दू पैनल) ---
   v1.4: दाएँ से बाएँ लिखी जाने वाली भाषा (उर्दू; lib_panel_langs.isRtl): <html dir="rtl">, body की दिशा rtl, नस्तालीक़ की पंक्ति-ऊँचाई 2.1;
     "<b>Version: …</b>" <bdi dir="ltr"> में (हूबहू वही पाठ रहता है, rules-gate.js उसे खोजता है)। अनुवाद में तीर उलटे हों (→ = ←, गिनती उलटकर मिलती है)
     और "?" की जगह "؟" भी चलता है। बाक़ी भाषाओं के पत्र अक्षर-अक्षर पहले जैसे।
   --- v1.3 (17-Nov-2026, बांग्ला ब-2) ---
   v1.3: "।" और "॥" उन लिपियों का अपना पूर्ण-विराम भी हैं जिन्हें lib_panel_langs.js का dandaOwn बताता है (बांग्ला, असमिया, ओड़िया, गुरुमुखी)।
     ऐसी भाषा के अनुवाद और बने पत्र में "देवनागरी बची?" की जाँच सिर्फ़ देवनागरी अक्षर, मात्रा और अंक देखती है (PL.devRe)। हिंदी मूल की पहचान पहले जैसी।
     English के पत्र अक्षर-अक्षर पहले जैसे।
     जिस भाषा का शब्द-नियम है (कन्नड़, बांग्ला), उसके पत्र में दो बचे हुए English टुकड़े अब उसी भाषा में (असली browser की जाँच ने पकड़े):
     (क) नाम के खाने का नमूना "e.g. RAJESH KUMAR": "e.g." की जगह तालिका के meta.eg का शब्द (नाम रोमन में ही, क्योंकि खाना रोमन नाम माँगता है);
     (ख) सूची का जो विकल्प हिंदी मूल में "Roman Name (देवनागरी)" है, उसका रोमन नाम पन्ने के code में भी लिखा है और चुनने पर नियम में दिखता है
         (Content Creator का पत्र): वहाँ अब उसी भाषा के विकल्प का नाम। साथ में जाँच: placeholder, title, alt में छूट-सूची के बाहर English शब्द नहीं।
   --- v1.2 (16-Nov-2026, कन्नड़ क-3) ---
   v1.2: जिस भाषा का शब्द-नियम है (generator/data/panel_i18n/<कोड>_terms.json), उसके पत्र के पाठ में छूट-सूची के बाहर English शब्द नहीं
     (न मिटे तो पत्र नहीं बनता); सूची के रोमन विकल्प उस भाषा की लिपि में। English के पत्र अक्षर-अक्षर पहले जैसे।
   --- v1.1 (16-Nov-2026, कन्नड़ क-2क) ---
   v1.1: वही मशीन अब हर पैनल-भाषा के लिए। भाषा-कोड पहला तर्क है (न हो तो en; English का नतीजा अक्षर-अक्षर वही):
     node generator/build_rules_consent_en.js kn            kn/rules-consent-<भूमिका>.html बनाओ
     node generator/build_rules_consent_en.js kn --check    सिर्फ़ जाँचो
   दूसरी भाषा की तालिका: generator/data/rules_consent_<कोड>.json = { "meta": {...}, "units": [ {k, hi, <कोड>} ] }।
   meta: note_a + note_link + note_b (अनुवाद की सूचना; बीच में हिंदी मूल की कड़ी)। भाषा lib_panel_langs.js के ORDER में और भाषा-रजिस्टर में हो।
   दूसरी भाषा के और पहरे: अनुवाद में देवनागरी नहीं, पराई लिपि नहीं, अपनी लिपि का अक्षर ज़रूर, brand रोमन में, attribute में " < > नहीं।
   --- v1.0 (15-Nov-2026, पैनल-5) ---
   26 भूमिकाओं के नियम-पत्र (rules-consent-<भूमिका>.html, हिंदी = क़ानूनी मूल, हाथ-रखरखाव)
   + generator/data/rules_consent_en.json (हिंदी इकाई → English) से
   en/rules-consent-<भूमिका>.html बनाता है। learner का English पन्ना इस generator के दायरे में नहीं
   (वह en/rules-consent-learner.html पहले से अलग रास्ते से बनता है)।

   चलाना (repo की जड़ से):
     node generator/build_rules_consent_en.js           बनाओ
     node generator/build_rules_consent_en.js --check   सिर्फ़ जाँचो: disk की फ़ाइलें ताज़ा हैं या नहीं (बासी = exit 1)

   नियम (fail-closed):
   1) हिंदी फ़ाइल की हर देवनागरी इकाई का English तालिका में होना ज़रूरी है; एक भी न मिले = कुछ नहीं लिखा जाता।
   2) बने पन्ने में एक भी देवनागरी अक्षर नहीं।
   3) संस्करण की संख्या, नियमों की गिनती, हर नियम का क्रमांक और checkbox हिंदी मूल जैसे ही।
      हर इकाई में संख्याएँ (रक़म, दिन, प्रतिशत) और चिह्न (<b>, →, ₹, %, ·) हिंदी जितने ही।
   4) हिंदी फ़ाइलें कभी नहीं बदली जातीं। */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, "..");
const CHECK = process.argv.includes("--check");
const LANG = process.argv.slice(2).find(a => /^[a-z]{2,3}$/.test(a)) || "en";
const EN = LANG === "en";
/* दूसरी भाषा: क्रम की सूची और लिपि (fail-closed) + रजिस्टर से font */
const PL = EN ? null : require("./lib_panel_langs.js"), APT = EN ? null : require("./lib_apt_langs.js");
const LI = EN ? null : PL.info(LANG);
if (!EN && !LI) { console.log("⛔ भाषा-कोड " + LANG + ": यह मशीन अभी सिर्फ़ उन भाषाओं के लिए है जो lib_panel_langs.js के ORDER में हैं।"); process.exit(1); }
const REG = EN ? null : require("./lib_lang_registry.js").load()[LANG];
if (!EN && (!REG || !REG.font || !/^[A-Za-z0-9+]+$/.test(REG.gfam || ""))) { console.log("⛔ भाषा-कोड " + LANG + ": भाषा-रजिस्टर में font नहीं मिला।"); process.exit(1); }
const DEV = /[ऀ-ॿ]/;
const RTL = !EN && PL.isRtl(LANG);   /* (v1.4, उर्दू) दाएँ से बाएँ लिखी जाने वाली भाषा */
/* DEVT: अनुवाद की ओर की जाँच (तालिका का अनुवाद, meta की सूचना, बना पत्र)। DEV: हिंदी मूल की इकाई पहचानने के लिए (कभी नहीं बदलता)। */
const DVL = !EN && LI.script === "Deva";   /* (v1.5, मराठी) देवनागरी लिपि वाली भाषा: "देवनागरी बची?" = "हिंदी बची?" */
const DEVT = EN ? DEV : DVL ? { test: s => !!APT.hindiMark(LANG, String(s).replace(/<[^>]+>/g, " ")) } : PL.devRe(LANG);
const sha = s => crypto.createHash("sha256").update(s.replace(/\r\n/g, "\n"), "utf8").digest("hex");
const norm = s => s.replace(/\s+/g, " ").trim();

const TABLE = {};
const RAW = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "rules_consent_" + LANG + ".json"), "utf8"));
const META = EN ? null : RAW.meta;
if (!EN) {
  for (const f of ["note_a", "note_link", "note_b"]) if (typeof (META || {})[f] !== "string") { console.log("⛔ तालिका के meta में " + f + " नहीं"); process.exit(1); }
  /* सूचना के तीनों टुकड़े भरे हों: कड़ी का पाठ ख़ाली हो, तो हिंदी मूल की कड़ी दिखेगी ही नहीं (Founder का आदेश 16-Nov-2026: हर भाषा में हिंदी नियम-पत्र की कड़ी) */
  for (const f of ["note_a", "note_link", "note_b"]) { const t = META[f];
    if (!t.trim()) { console.log("⛔ तालिका के meta में " + f + " ख़ाली है"); process.exit(1); }
    if (DEVT.test(t) || /[\u2014\u2013\uFFFD<>"]/.test(t)) { console.log("⛔ तालिका के meta." + f + " में देवनागरी, लंबी रेखा, टूटा अक्षर या < > \" है"); process.exit(1); } }
  for (const f of ["note_a", "note_link"]) { let own = false; for (let i = 0; i < META[f].length; i++) if (APT.scriptOf(META[f].codePointAt(i), LI.script) === LI.script) { own = true; break; }
    if (!own) { console.log("⛔ तालिका के meta." + f + " में अपनी लिपि (" + LI.script + ") का अक्षर नहीं"); process.exit(1); } }
  /* English तालिका ही हिंदी इकाइयों की पक्की सूची है: दूसरी भाषा की तालिका में ठीक वही इकाइयाँ हों */
  const E = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "rules_consent_en.json"), "utf8")).map(r => r.k + "\u0001" + r.hi).sort().join("\u0002");
  if (RAW.units.map(r => r.k + "\u0001" + r.hi).sort().join("\u0002") !== E) { console.log("⛔ " + LANG + " की तालिका की इकाइयाँ English तालिका से अलग हैं (कम, ज़्यादा या बदली हुई)।"); process.exit(1); }
}
/* दूसरी भाषा के अनुवाद का पहरा (अर्थ नहीं; वे भूलें जो मशीन पकड़ सकती है) */
function langBad(r, t) {
  if (DEVT.test(t)) return "देवनागरी";
  if (t !== t.trim() || /[\n\t]/.test(t)) return "किनारे की ख़ाली जगह या पंक्ति-टूट";
  if (t.indexOf("�") > -1) return "टूटा अक्षर";
  let own = false;
  for (let i = 0; i < t.length; i++) { const cp = t.codePointAt(i); if (cp > 0xFFFF) i++; const sc = APT.scriptOf(cp, LI.script); if (!sc) continue; if (sc === LI.script) { own = true; continue; } if (sc !== "Latn") return "पराई लिपि (" + sc + "): " + String.fromCodePoint(cp); }
  if (!own) return "अपनी लिपि (" + LI.script + ") का एक भी अक्षर नहीं";
  for (const b of PL.BRAND) if (r.hi.indexOf(b[0]) > -1 && t.indexOf(b[1]) < 0) return "brand का नाम रोमन में नहीं (\"" + b[1] + "\" चाहिए)";
  if (/Applied Computer School/.test(r.hi) && !/Applied Computer School/.test(t)) return "brand का नाम \"Applied Computer School\" रोमन में नहीं";
  if (r.k === "attr" && /["<>]/.test(t)) return "attribute के पाठ में \" < >";
  const he = r.hi.trim().slice(-1), te = t.slice(-1);
  if (/[:?!]/.test(he) && he !== te && !(RTL && PL.RTL_PUNCT[he] === te) && !((LI.script === "Hans" || LI.script === "Jpan") && PL.hansHalf(te) === he) && !(LI.script === "Khmr" && he === ":" && te === "\u17D6") && !(LI.script === "Mymr" && ((he === "?" && te === "\u104B") || (he === ":" && te === "-")))) return "अंत का चिह्न \"" + he + "\" नहीं";   /* (v1.4) उर्दू में "?" = "؟" */
  return "";
}
for (const r0 of (EN ? RAW : RAW.units)) {
  const r = EN ? r0 : { k: r0.k, hi: r0.hi, en: r0[LANG] };
  if (typeof r.en !== "string" || !r.en) { console.log("⛔ तालिका: अनुवाद ख़ाली: " + r.hi.slice(0, 60)); process.exit(1); }
  const k = r.k + "\u0001" + r.hi;
  if (TABLE[k] !== undefined) { console.log("⛔ तालिका में दोहरी इकाई: " + r.hi.slice(0, 60)); process.exit(1); }
  if (DEVT.test(r.en)) { console.log("⛔ तालिका के " + (EN ? "English" : "अनुवाद") + " में देवनागरी: " + r.en.slice(0, 60)); process.exit(1); }
  if (!EN) { const lb = langBad(r, r.en); if (lb) { console.log("⛔ तालिका (" + LANG + "): " + lb + ": " + r.en.slice(0, 80)); process.exit(1); } }
  /* अर्थ का मशीन-पहरा: हर इकाई में संख्याएँ (रक़म, दिन, प्रतिशत, नियम-क्रमांक) और चिह्न हिंदी जितने ही */
  const nums = x => (x.replace(/<[^>]+>/g, " ").match(/\d+(?:[.,]\d+)*/g) || []).map(y => y.replace(/,/g, "")).sort().join(" ");
  const cnt = (x, re) => (x.match(re) || []).length;
  const hn = LI && (LI.script === "Hans" || LI.script === "Jpan") ? PL.hansNum(r.hi, r.en) : LI && LI.script === "Kore" ? [r.hi, r.en.replace(/(^|[^\d])(?:1[0-2]|[1-9])월/g, "$1월")] : [r.hi, r.en];   /* (27-Dec-2026) कोरियाई: महीने का नाम अंक में, "4월 1일" */   /* (v1.6) चीनी: "1 अप्रैल" = "4 月 1 日" */
  if (nums(hn[0]) !== nums(hn[1])) { console.log("⛔ तालिका: संख्याएँ हिंदी से अलग: " + r.en.slice(0, 70) + " | hi: " + nums(r.hi) + " | en: " + nums(r.en)); process.exit(1); }
  const rt = RTL ? PL.flipArrows(r.en) : r.en;   /* (v1.4) दाएँ से बाएँ वाली भाषा में तीर उलटे (→ = ←): गिनती उलटकर मिलाई जाती है */
  for (const re of [/<b>/g, /<\/b>/g, /→/g, /₹/g, /%/g, /<span/g, /<br/g, /·/g, /🟢/g, /🟡/g])
    if (cnt(r.hi, re) !== cnt(rt, re)) { console.log("⛔ तालिका: चिह्न " + re.source + " की गिनती हिंदी से अलग: " + r.en.slice(0, 70)); process.exit(1); }
  if (/—|–/.test(r.en)) { console.log("⛔ तालिका के English में लंबा डैश: " + r.en.slice(0, 60)); process.exit(1); }
  TABLE[k] = r.en;
}
const used = new Set();
const FILES = fs.readdirSync(ROOT).filter(f => /^rules-consent-.*\.html$/.test(f) && f !== "rules-consent-learner.html").sort();
const verNum = h => { const m = /<b>Version: ([0-9.]+)/.exec(h); return m ? m[1] : null; };
const ruleNos = h => (h.match(/<div class="rule[^"]*"><input type="checkbox"><span class="no">\d+\.<\/span>/g) || []).map(x => /(\d+)\.<\/span>$/.exec(x)[1]).join(",");

const LT = require("./lib_lang_terms.js"), TERMS = (!EN && LT.has(LANG)) ? LT.load(LANG) : null;
if (TERMS) {   /* (v1.3) meta.eg: "e.g." का इस भाषा का शब्द (नाम के खाने के नमूने के लिए) */
  const t = META.eg; let own = false;
  if (typeof t === "string") for (let i = 0; i < t.length; i++) if (APT.scriptOf(t.codePointAt(i), LI.script) === LI.script) { own = true; break; }
  if (typeof t !== "string" || !own || t !== t.trim() || DEVT.test(t) || /[\u2014\u2013\uFFFD<>"]/.test(t)) { console.log("⛔ तालिका के meta.eg में इस भाषा का शब्द चाहिए (\"e.g.\" की जगह; अपनी लिपि में, बिना देवनागरी, लंबी रेखा, < > \")"); process.exit(1); }
}
function build(file) {
  const hi = fs.readFileSync(path.join(ROOT, file), "utf8").replace(/\r\n/g, "\n");
  const miss = [], PUT = [];
  const keep = [];
  const hold = s => { keep.push(s); return "\u0000" + (keep.length - 1) + "\u0000"; };
  const tr = (kind, raw) => {               /* आगे-पीछे की ख़ाली जगह जस की तस; बीच का पाठ तालिका से */
    const core = norm(raw); if (!DEV.test(core)) return raw;
    const k = kind + "\u0001" + core, en = TABLE[k];
    if (en === undefined) { miss.push(kind + ": " + core.slice(0, 90)); return raw; }
    used.add(k);
    const out = /^\s*/.exec(raw)[0] + en + /\s*$/.exec(raw)[0];
    if (!DVL) return out;
    PUT.push(en);   /* (v1.5) देवनागरी भाषा: डाला गया अनुवाद छिपा दो, ताकि आगे की खोज उसे हिंदी न समझे */
    return kind === "js" ? out : hold(out);
  };
  let h = hi.replace(/<!--[\s\S]*?-->/g, m => DEV.test(m) ? "" : m);      /* हिंदी टिप्पणियाँ English पन्ने में नहीं */
  h = h.replace(/<style>[\s\S]*?<\/style>/g, hold);
  h = h.replace(/<script>[\s\S]*?<\/script>/g, m => hold(m.replace(/"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'/g, (a, d, s) => {
    const q = a[0], body = d !== undefined ? d : s;
    if (!DEV.test(body)) return a;
    const en = tr("js", body); if (en === body) return a;
    const js = en.replace(/\\/g, "\\\\").split(q).join("\\" + q); if (DVL) PUT.push(js);
    return q + js + q;
  })));
  const BLOCK = [/<(title|h1|h3|label|option|button)\b([^>]*)>([\s\S]*?)<\/\1>/g, /<(div) (class="(?:part|sub|ver|note|count|org)"[^>]*)>([\s\S]*?)<\/div>/g,
    /<(p) (class="foot"[^>]*)>([\s\S]*?)<\/p>/g, /<(a)\b([^>]*)>([\s\S]*?)<\/a>/g];
  for (const re of BLOCK) h = h.replace(re, (m, tag, attrs, inner) => DEV.test(inner) ? "<" + tag + (attrs && attrs[0] !== " " ? " " : "") + attrs + ">" + tr("html", inner) + "</" + tag + ">" : m);
  h = h.replace(/\b(placeholder|content|title|alt|value)="([^"]*)"/g, (m, a, v) => DEV.test(v) ? a + '="' + tr("attr", v) + '"' : m);
  h = h.replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
  if (miss.length) return { file, miss };
  /* पन्ने की पहचान: भाषा, canonical, hreflang, होम की कड़ी, अनुवाद की सूचना, स्रोत की छाप */
  const one = (a, b) => { if (h.split(a).length !== 2) throw new Error(file + ": ठीक एक बार नहीं मिला: " + a); h = h.replace(a, b); };
  one('<html lang="hi">', '<html lang="' + LANG + '"' + (RTL ? ' dir="rtl"' : '') + '>');
  one('<link rel="canonical" href="https://acslearn.com/' + file + '"/>',
    '<link rel="canonical" href="https://acslearn.com/' + LANG + '/' + file + '"/><link rel="alternate" hreflang="hi" href="https://acslearn.com/' + file + '"/><link rel="alternate" hreflang="en" href="https://acslearn.com/en/' + file + '"/>' + (EN ? '' : '<link rel="alternate" hreflang="' + LANG + '" href="https://acslearn.com/' + LANG + '/' + file + '"/>') + '<link rel="alternate" hreflang="x-default" href="https://acslearn.com/' + file + '"/>');
  h = h.split('<a href="/" style=').join('<a href="/' + LANG + '/" style=');
  if (!EN) {   /* अपनी लिपि का font (रजिस्टर से); देवनागरी का font इस पन्ने को नहीं चाहिए */
    one("family=Noto+Sans+Devanagari:", "family=" + REG.gfam + ":");
    one("font-family:'Noto Sans Devanagari','Inter',sans-serif", "font-family:'" + REG.font + "','Inter',sans-serif");
    if (RTL) {   /* (v1.4) दाएँ से बाएँ: पन्ने की दिशा, नस्तालीक़ की ऊँची पंक्तियाँ; "<b>Version: …</b>" बाएँ से दाएँ ही रहे (rules-gate.js उसे हूबहू खोजता है) */
      one("body{font-family:'" + REG.font + "','Inter',sans-serif;font-size:19px;line-height:1.8;", "body{direction:rtl;font-family:'" + REG.font + "','Inter',sans-serif;font-size:19px;line-height:" + (/Nastaliq/.test(REG.font) ? "2.1" : "1.9") + ";letter-spacing:0;");
      h = h.replace(/<b>Version: [^<]*<\/b>/g, m => '<bdi dir="ltr">' + m + '</bdi>');
    }
  }
  const esc = x => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const note = EN ? '\n\n  <div class="trnote" style="background:#EEF4FB;border:1.5px solid #1565C0;border-radius:10px;padding:10px 13px;font-size:16px;margin-bottom:12px;color:#0B1F3A">🌐 This is an English translation provided for convenience. In case of any difference in meaning, the <a href="/' + file + '" style="color:#1565C0;font-weight:700">Hindi original</a> is the legally authoritative text.</div>'
    : '\n\n  <div class="trnote" style="background:#EEF4FB;border:1.5px solid #1565C0;border-radius:10px;padding:10px 13px;font-size:16px;margin-bottom:12px;color:#0B1F3A">' + esc(META.note_a) + '<a href="/' + file + '" style="color:#1565C0;font-weight:700">' + esc(META.note_link) + '</a>' + esc(META.note_b) + '</div>';
  const vm = /<div class="ver">[\s\S]*?<\/div>/.exec(h); if (!vm) throw new Error(file + ": संस्करण की पट्टी नहीं मिली");
  h = h.replace(vm[0], vm[0] + note);
  one("<head>", "<head>\n<!-- generated: generator/build_rules_consent_en.js " + (EN ? "v1.0" : "v1.1") + " | " + (EN ? "" : "lang: " + LANG + " | ") + "source: /" + file + " | source-sha256: " + sha(hi) + " | do not edit by hand -->");
  /* जाँचें */
  const bad = [];
  if (DVL) {   /* (v1.5) डाले गए हर अनुवाद को हटाओ: बचा कोई भी देवनागरी अक्षर = हिंदी मूल का टुकड़ा जो अनुवाद के बिना रह गया */
    let c = h.split(note).join(" ");
    for (const t of PUT.concat([esc(META.note_a), esc(META.note_link), esc(META.note_b)]).sort((a, b) => b.length - a.length)) c = c.split(t).join(" ");
    const lm = /[^\n]{0,40}[ऀ-ॿ][^\n]{0,40}/.exec(c); if (lm) bad.push("हिंदी बची: " + lm[0]);
    for (const t of PUT) { const hm = APT.hindiMark(LANG, t.replace(/<[^>]+>/g, " ")); if (hm) { bad.push("अनुवाद में हिंदी का निशान: " + hm); break; } }
  } else if (DEVT.test(h)) bad.push("देवनागरी बची: " + (h.match(new RegExp("[^\\n]{0,40}" + DEVT.source + "[^\\n]{0,40}")) || [""])[0]);
  if (!verNum(hi) || verNum(hi) !== verNum(h)) bad.push("संस्करण नहीं मिला/अलग: " + verNum(hi) + " बनाम " + verNum(h));
  if (!ruleNos(hi) || ruleNos(hi) !== ruleNos(h)) bad.push("नियमों के क्रमांक अलग");
  for (const [nm, re] of [["checkbox", /type="checkbox"/g], ["id=", /\bid="[^"]+"/g], ["<div", /<div\b/g], ["<b>", /<b>/g], ["option value", /<option value="[^"]*"/g]])
    if ((hi.replace(/<!--[\s\S]*?-->/g, "").match(re) || []).join("|") !== (h.replace(note, "").match(re) || []).join("|")) bad.push(nm + " की गिनती/क्रम अलग");
  if (bad.length) return { file, bad };
  /* (v1.2, क-3) जिस भाषा का शब्द-नियम है: सूची के वे विकल्प जो हिंदी मूल में भी सिर्फ़ रोमन में लिखे हैं ("Data Entry Operator"), उस भाषा की लिपि में;
     पन्ने के code में ठीक वही नाम (जो चुनने पर दिखता है) भी साथ बदलता है। फिर पूरे पाठ की जाँच: छूट-सूची के बाहर English शब्द नहीं। */
  if (TERMS) {
    const swap = {};
    h = h.replace(/(<option\b[^>]*>)([^<]*)(<\/option>)/g, function (m0, a1, t, z1) {
      if (!/[A-Za-z]{2}/.test(t) || /[^\x00-\x7F]/.test(t)) return m0;
      const r = LT.tidy(LT.apply(t, TERMS, null).text, TERMS);
      if (r === t || LT.scan(r, TERMS, null).length) return m0;
      swap[t.trim()] = r.trim(); return a1 + r + z1; });
    Object.keys(swap).forEach(function (k) { h = h.split('"' + k + '"').join('"' + swap[k] + '"'); });
    /* (v1.3 ख) हिंदी मूल का विकल्प "Roman Name (देवनागरी)": वही रोमन नाम पन्ने के code में भी है (चुनने पर नियम में दिखता है) → इस भाषा के विकल्प का नाम (कोष्ठक के बिना) */
    const OPT = /<option value="([^"]*)"[^>]*>([^<]*)<\/option>/g, oHi = Array.from(hi.replace(/<!--[\s\S]*?-->/g, "").matchAll(OPT)), oNew = Array.from(h.matchAll(OPT));
    if (oHi.length !== oNew.length) return { file, bad: ["सूची के विकल्पों की गिनती हिंदी मूल से अलग"] };
    for (let i = 0; i < oHi.length; i++) {
      const m = /^([\x20-\x7E]*[A-Za-z][\x20-\x7E]*?) \([^()]*[ऀ-ॿ][^()]*\)$/.exec(oHi[i][2].trim()); if (!m) continue;
      const head = m[1], own = oNew[i][2].trim().replace(/\s*\([^()]*\)$/, "").replace(/&amp;/g, "&");
      if (oNew[i][1] !== oHi[i][1] || !own || /[\\"]/.test(own)) return { file, bad: ["सूची का विकल्प हिंदी मूल से मेल नहीं खाता: " + head] };
      h = h.split('"' + head + '"').join('"' + own + '"');
      if (LT.scan(own, TERMS, null).length) return { file, bad: ["सूची के विकल्प के नाम में English शब्द: " + own] };
    }
    /* (v1.3 क) नाम के खाने का नमूना: "e.g." की जगह इस भाषा का शब्द; फिर सब छिपे पाठ (placeholder, title, alt) की जाँच */
    h = h.replace(/placeholder="e\.g\. ([\x20-\x7E]*)"/g, function (m0, rest) { return 'placeholder="' + META.eg + " " + rest + '"'; });
    const aLeft = [];
    h.slice(h.indexOf("<body")).replace(/\b(placeholder|title|alt)="([^"]*)"/g, function (m0, a, v) {
      if (v.indexOf(META.eg + " ") === 0 && /^[A-Z][A-Z ]*$/.test(v.slice(META.eg.length + 1))) return m0;   /* नमूने का नाम बड़े रोमन अक्षरों में: खाना यही माँगता है */
      if (LT.scan(v, TERMS, null).length) aLeft.push(a + '="' + v.slice(0, 40) + '"'); return m0; });
    if (aLeft.length) return { file, bad: ["छिपे पाठ में English शब्द: " + Array.from(new Set(aLeft)).slice(0, 5).join(", ")] };
    const vis = h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<!--[\s\S]*?-->/g, " ").replace(/<head[\s\S]*?<\/head>/, " ");
    const left = LT.scan(vis, TERMS, null);
    if (left.length) return { file, bad: ["English शब्द अपनी लिपि में नहीं: " + Array.from(new Set(left)).slice(0, 8).join(", ")] };
  }
  return { file, out: h };
}

let fail = 0; const outs = [];
for (const f of FILES) {
  const r = build(f);
  if (r.miss) { fail++; console.log("⛔ " + f + ": " + r.miss.length + " इकाइयों का " + (EN ? "English" : "अनुवाद") + " नहीं:"); r.miss.slice(0, 5).forEach(x => console.log("     " + x)); }
  else if (r.bad) { fail++; console.log("⛔ " + f + ": " + r.bad.join(" | ")); }
  else outs.push(r);
}
const unused = Object.keys(TABLE).filter(k => !used.has(k));
if (unused.length) { fail++; console.log("⛔ तालिका में " + unused.length + " बेकार इकाइयाँ (हिंदी मूल बदल गया?): " + unused[0].split("\u0001")[1].slice(0, 70)); }
if (FILES.length !== 26) { fail++; console.log("⛔ नियम-पत्र 26 होने चाहिए, मिले " + FILES.length); }
if (fail) { console.log("⛔ build_rules_consent_en" + (EN ? "" : " (" + LANG + ")") + ": " + fail + " गड़बड़ी; कुछ नहीं लिखा गया।"); process.exit(1); }
if (!EN && !CHECK && !fs.existsSync(path.join(ROOT, LANG))) { console.log("⛔ folder /" + LANG + "/ नहीं है (भाषा का घर पहले बने)।"); process.exit(1); }
let stale = 0;
for (const r of outs) {
  const p = path.join(ROOT, LANG, r.file), cur = fs.existsSync(p) ? fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n") : null;
  if (cur === r.out) continue;
  stale++;
  if (CHECK) console.log("⛔ बासी या ग़ायब: " + LANG + "/" + r.file); else fs.writeFileSync(p, r.out);
}
if (CHECK && stale) { console.log("⛔ " + stale + " " + (EN ? "English" : LANG) + " नियम-पत्र बासी हैं। चलाएँ: node generator/build_rules_consent_en.js" + (EN ? "" : " " + LANG)); process.exit(1); }
console.log("🏁 build_rules_consent_en v1.7: " + outs.length + " " + (EN ? "English" : LANG) + " नियम-पत्र " + (CHECK ? "ताज़ा हैं" : "(" + stale + " लिखे)") + " · तालिका " + Object.keys(TABLE).length + " इकाइयाँ · " + (DVL ? "हिंदी बची 0" : "देवनागरी 0"));
