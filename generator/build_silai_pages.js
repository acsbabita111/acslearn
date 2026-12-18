/* ============================================================
   build_silai_pages.js: सिलाई कोर्स (दो भाग) के पाठ-पन्नों का generator (परत-4)
   v1.6 · 02-Dec-2026 सुबह (Founder: "दोनों नए कोर्स के मुख्य पेज पर इस हीरो इमेज को सेट कर दो"): Founder के दो चित्र
         img/tg-hero.webp (1200x675) में: भाग-1 कटिंग-सिलाई का कक्ष, भाग-2 बुटीक। img में width/height और चित्र का सच्चा वर्णन (alt)।
   v1.5 · 02-Dec-2026 सुबह (Founder: "पेज का लिंक भी नहीं बना। सर्वर पर परीक्षा भी नहीं बना"): कोर्स चालू।
         भाग-2 का कोर्स-कोड SE027 (भाग-1 SE010); "परीक्षा जल्द शुरू होगी" की जगह असली रास्ता (ACS-ID से login करके);
         release-mode (index, follow) की मुहर data/silai_release_manifest.json में। पाठ का एक भी शब्द नहीं बदला।
   v1.4 · 02-Dec-2026 रात (Founder: "पहले वाला सब पेज और अभी वाला 29, दोनों को मर्ज करो, और आगे से एक नाम से जाना
         जाएगा।"): पूरा सिलाई कोर्स एक सूची। कोर्स का क्रम = पाठ-data का क्रम (m01 से m08, भाग-1 फिर भाग-2, इकाई-दर-इकाई);
         अलग योजना-फ़ाइल और after-नियम हटे। पन्नों पर पाठों का कोई अलग गुट या निशान नहीं; विश्व-मिलान की गिनती सब पाठों से।
   v1.3 · 02-Dec-2026 रात: पाठ-सूची v2.0 के सब पाठ लिखे गए (भाग-1: 245 पाठ, भाग-2: 84 पाठ)।
   v1.2 · 02-Dec-2026 (Founder: "इस चार्ट को परिचय पेज, यानि हीरो इमेज के जस्ट नीचे सेट करना है"; "आगे की पढ़ाई के लिए
         ITI, पॉलिटेक्निक, IIT और दुनिया के टॉप 10 संस्था का नाम भी ... इस पहले परिचय पेज पर"): दोनों कोर्स-परिचय पर
         hero के ठीक नीचे विश्व-मिलान चार्ट (data: silai_vishwa_milan.js, ACS-गिनती पाठ-data से), फिर "आगे की पढ़ाई" की सीढ़ी।
   v1.1 · 01-Dec-2026 रात (Founder: "सभी कोर्स का शीर्षक सेंटर अलाइन करो"): पाठ-पन्नों और कोर्स-परिचय के सब शीर्षक
         बीच में (h1, h2, प्रश्न-पंक्ति, इकाई-नाम, उम्र-नियम का शीर्षक); सुनहरी रेखा बाईं ओर से हटकर शीर्षक के नीचे बीच में;
         कोर्स-परिचय का hero पूरा बीच में। पाठ का एक भी शब्द नहीं बदला।
   v1.0 · 01-Dec-2026 (Founder: "Silai khep ... पूरा"; पाठ-लेखन पूरा होने के बाद अगला काम:
         "पाठ-पन्नों का generator (300 पन्ने, रेखा-चित्र समेत), फिर फ़ोन पर नमूना-जाँच")
   ------------------------------------------------------------
   लोहे का नियम: कोई पाठ-पन्ना हाथ से न बने, सिर्फ़ यह script।
   स्रोत:  /_TEMPLATE.html (परत-2: root मास्टर टेम्पलेट)
         + generator/data/silai_lessons_m01.js से m08.js (परत-3: 329 पाठ, फ़ैक्टरी-रोबोट पास; MCQ नहीं)
   नतीजा: भाग-1 → /courses/hi/silai-katai-dress-making/ (245 पाठ + index.html)
          भाग-2 → /courses/hi/silai-vyavsay-boutique/  (84 पाठ + index.html)
   चलाना: repo-रूट से → node generator/build_silai_pages.js            (preview: noindex, default)
                       node generator/build_silai_pages.js --mode=release (Founder-मुहर वाली manifest ज़रूरी)

   Founder के फ़ैसले (सिलाई कोर्स, 01-Dec-2026) जो इस पन्ने पर लागू हैं:
   1. सिर्फ़-प्रैक्टिकल पाठों पर भी पूरा पन्ना; उसके 15 मिनट प्रैक्टिकल समय में गिने जाते हैं।
   4. हर पाठ के 5 प्रश्नों के उत्तर ही सीखने के परिणाम हैं (पन्ने पर 5 खंड, हर खंड = एक प्रश्न)।
   8. हर प्रश्न पर YouTube वीडियो: अभी खोज-बटन; जाँचा हुआ वीडियो बाद में वीडियो-रोबोट से।
   9. हर ज्ञान के स्रोत की कड़ी: हर उत्तर के नीचे उसके स्रोत।
   10. ऑफ़लाइन परीक्षा में उस्ताद यही 5 प्रश्न देते हैं।
   12. हर प्रैक्टिकल पाठ के अंत में उस्ताद की जाँच (0 से 4 अंक, सुरक्षा पास)।
   13. चित्र: फ़ोटो हो तो सबसे ऊपर फ़ोटो (img/tg-NNN.webp), उसके नीचे वर्गाकार रेखा-चित्र (यही generator बनाता है)।
   MCQ और उनके उत्तर सिर्फ़ server पर: इस पन्ने पर कभी नहीं (परीक्षा-बैंक की रक्षा)।

   रेखा-चित्र ("पाठ का नक़्शा", 800×800): बीच में इकाई का रेखा-निशान (सोना = मुख्य विषय),
   चारों ओर इस पाठ के 5 प्रश्नों के छोटे नाम (वीडियो-खोज के प्रश्न-नाम, data से), ऊपर इकाई में पाठ की जगह,
   नीचे थ्योरी/प्रैक्टिकल मिनट। हर शब्द data से आता है, कुछ गढ़ा नहीं जाता।

   check-robot (fail = कोई पन्ना नहीं बनता, पुराना output अछूता):
   1. हर पाठ की सामग्री ≥ 1200 शब्द            2. हर पाठ में वर्गाकार svg रेखा-चित्र
   3. दिखने वाले text में square bracket नहीं     4. कोई font-size 16px से नीचे नहीं (svg समेत)
   5. कूट-नाम (tg, TG-L) दिखने वाले text में नहीं   6. लंबी रेखा (—) दिखने वाले text में नहीं
   7. MCQ का कोई निशान पन्ने में नहीं (data-ans, qz, data-quiz, why_correct)। प्रश्न-बैंक repo में कभी नहीं आता।
   8. course-lesson.css/js कड़ी अनिवार्य (30-Jul स्थायी-नियम)
   9. post-build: पन्ना-गिनती, मरी-href, content में <script>/on*-attribute नहीं, robots-meta mode से मेल
   ============================================================ */

"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const VER = "v1.6";
const STAMP = "02-Dec-2026";

/* ---------- mode ---------- */
let MODE = "preview";
for (const a of process.argv.slice(2)){
  if (a === "--mode=preview") MODE = "preview";
  else if (a === "--mode=release") MODE = "release";
  else if (a === "--print-digest") MODE = "digest";
  else { console.error("❌ अनजान argument: " + a + " (मान्य: --mode=preview | --mode=release | --print-digest)"); process.exit(1); }
}

/* ---------- data (परत-3) ---------- */
const MODS = ["m01","m02","m03","m04","m05","m06","m07","m08"];
const DATA_FILES = MODS.map(m => path.join(__dirname, "data", "silai_lessons_" + m + ".js"));
let ALL = [];
for (const f of DATA_FILES){
  if (!fs.existsSync(f)) { console.error("❌ data-फ़ाइल नहीं मिली: " + path.relative(ROOT, f)); process.exit(1); }
  ALL = ALL.concat(require(f).SILAI_LESSONS);
}

const MODULE_NAME = {
  M01: "सुरक्षा, मशीन और कार्यस्थल",
  M02: "वस्त्र, नाप, ड्राफ्टिंग और कटिंग",
  M03: "सिलाई एवं परिधान उत्पादन",
  M04: "गुणवत्ता, अल्टरेशन और अनुपालन",
  M05: "रोजगार कौशल, आधुनिक मशीन और एआई (AI)",
  M06: "प्रतिस्पर्धा, मार्केटिंग, बिक्री और सॉफ्ट स्किल",
  M07: "वित्त, संचालन और वृद्धि",
  M08: "बैंक-फाइनेंस प्रोजेक्ट रिपोर्ट एवं अंतिम परीक्षण"
};

/* विश्व-मिलान data */
const VM_FILE = path.join(__dirname, "data", "silai_vishwa_milan.js");
if (!fs.existsSync(VM_FILE)) { console.error("❌ data-फ़ाइल नहीं मिली: " + path.relative(ROOT, VM_FILE)); process.exit(1); }
const VM = require(VM_FILE);
function die(msg){ console.error("❌ " + msg); process.exit(1); }
const ALL_IDS = new Set(ALL.map(l => l.id));
if (ALL_IDS.size !== ALL.length) die("दोहरे पाठ-id");
/* पाठ-सूची v2.0: भाग-1 में 245, भाग-2 में 84 पाठ (पहरा: कोई पाठ छूटे या दोहराए तो रुको) */
const EXPECT_PART = { 1: 245, 2: 84 };
if (ALL.length !== EXPECT_PART[1] + EXPECT_PART[2]) die("पाठ-गिनती " + ALL.length + " (" + (EXPECT_PART[1] + EXPECT_PART[2]) + " चाहिए)");

/* इकाई-क्रम = पाठ-data का क्रम (m01 से m08): हर इकाई के पाठ data में एक साथ, इकाई के भीतर n बढ़ते क्रम में */
const UNIT_INFO = {}, UNIT_SEQ = [];
let lastU = null, lastN = 0;
ALL.forEach(l => {
  if (!MODULE_NAME[l.module]) die("पाठ " + l.id + ": अनजान खंड " + l.module);
  if (l.unit !== lastU){
    if (UNIT_INFO[l.unit]) die("इकाई " + l.unit + " के पाठ data में एक साथ नहीं (बीच में दूसरी इकाई)");
    UNIT_INFO[l.unit] = { module: l.module, part: l.part, name: l.unit_name }; UNIT_SEQ.push(l.unit); lastU = l.unit; lastN = 0;
  }
  const U = UNIT_INFO[l.unit];
  if (U.module !== l.module || U.part !== l.part || U.name !== l.unit_name) die("पाठ " + l.id + ": खंड/भाग/इकाई-नाम इकाई से बेमेल");
  if (l.n <= lastN) die("पाठ " + l.id + ": इकाई " + l.unit + " के भीतर क्रम उल्टा");
  if (/[\[\]—]/.test(l.title)) die("पाठ " + l.id + ": शीर्षक में [ ] या लंबी रेखा");
  lastN = l.n;
});
ALL.sort((a, b) => (UNIT_SEQ.indexOf(a.unit) - UNIT_SEQ.indexOf(b.unit)) || (a.n - b.n));


const COURSES = {
  1: { part: 1, code: "tg", courseId: "SE010", lang: "hi", slug: "silai-katai-dress-making",
       title: "सिलाई-कटाई और ड्रेस मेकिंग का प्रमाणपत्र कोर्स",
       titleEn: "Certificate in Cutting, Tailoring & Dress Making",
       certHi: "सिलाई-कटाई और ड्रेस मेकिंग में प्रमाणपत्र",
       certEn: "Certificate in Cutting, Tailoring & Dress Making",
       short: "सिलाई-कटाई कोर्स",
       heroAlt: "सिलाई-कक्ष में कपड़े पर चॉक से कटिंग के निशान लगाती, फ़ीता लिए और मशीन पर सिलाई करती लड़कियाँ और महिलाएँ",
       pitch: "सुई-धागे की सुरक्षा से लेकर ब्लाउज, कुर्ता, सलवार-सूट की कटिंग और सिलाई तक, कक्षा-6 की सरल हिंदी में।" },
  2: { part: 2, code: "tg", courseId: "SE027", lang: "hi", slug: "silai-vyavsay-boutique",
       title: "सिलाई व्यवसाय और बुटीक प्रबंधन का प्रमाणपत्र कोर्स",
       titleEn: "Certificate in Tailoring Business & Boutique Management",
       certHi: "सिलाई व्यवसाय और बुटीक प्रबंधन में प्रमाणपत्र",
       certEn: "Certificate in Tailoring Business & Boutique Management",
       short: "सिलाई व्यवसाय कोर्स",
       heroAlt: "बुटीक में लैपटॉप पर डिज़ाइन और हिसाब देखती, रंग-पट्टी चुनती और ग्राहक का सामान पैक करती महिलाएँ",
       pitch: "आधुनिक मशीन, डिजिटल पैटर्न, बाज़ार, हिसाब-किताब और बैंक के लिए प्रोजेक्ट रिपोर्ट तक: अपना बुटीक चलाने की पूरी तैयारी।" }
};

/* इकाई → रेखा-निशान (रूप-पहचान; कोई दावा नहीं, सिर्फ़ विषय का संकेत) */
const UNIT_MOTIF = {
  U01:"shield", U02:"firstaid", U03:"people", U04:"scissors", U05:"machine", U06:"shelf",
  U07:"spool", U08:"tape", U09:"pattern", U10:"pattern", U11:"pattern", U12:"scissors",
  U13:"stitch", U14:"stitch", U15:"garment", U16:"garment", U17:"garment", U18:"garment",
  U19:"garment", U20:"garment", U21:"garment", U22:"magnifier", U23:"stitch", U24:"parcel",
  U25:"report", U26:"leaf", U27:"lock", U28:"people", U29:"coin", U30:"shop",
  U31:"machine", U32:"machine", U33:"pattern", U34:"chip", U35:"chip", U36:"chip",
  U37:"magnifier", U38:"growth", U39:"shop", U40:"growth", U41:"people", U42:"people",
  U43:"coin", U44:"coin", U45:"shelf", U46:"growth", U47:"report", U48:"report",
  U49:"shop", U50:"magnifier",
  U51:"magnifier", U52:"report", U53:"garment", U54:"pattern", U55:"garment", U56:"stitch", U57:"growth"
};

/* ---------- भाग-वार क्रम ---------- */
const PARTS = { 1: [], 2: [] };
for (const l of ALL){
  if (!PARTS[l.part]) { console.error("❌ अनजान भाग: " + l.id); process.exit(1); }
  PARTS[l.part].push(l);
}
for (const p of [1, 2]){
  PARTS[p].forEach((l, i) => { l.ord = i + 1; l.total = PARTS[p].length; });
  /* इकाई के भीतर क्रम */
  const byUnit = {};
  PARTS[p].forEach(l => { (byUnit[l.unit] = byUnit[l.unit] || []).push(l); });
  Object.keys(byUnit).forEach(u => byUnit[u].forEach((l, i) => { l.uPos = i + 1; l.uTot = byUnit[u].length; }));
}
if (PARTS[1].length !== EXPECT_PART[1] || PARTS[2].length !== EXPECT_PART[2])
  die("भाग-गिनती " + PARTS[1].length + "/" + PARTS[2].length + " (" + EXPECT_PART[1] + "/" + EXPECT_PART[2] + " चाहिए)");

/* ---------- विश्व-मिलान data: जाँच और गिनती (सब पाठ-data से) ---------- */
const SCH = {}; VM.SCHOOLS.forEach(x => { if (SCH[x.k]) die("दोहरा संस्थान " + x.k); SCH[x.k] = x; });
if (VM.SCHOOLS.length !== 10) die("विश्व-मिलान: 10 संस्थान चाहिए, हैं " + VM.SCHOOLS.length);
const ROWKEYS = new Set();
const ROWSX = VM.ROWS.map(r => {
  if (ROWKEYS.has(r.key)) die("विश्व-मिलान: दोहरी पंक्ति " + r.key);
  ROWKEYS.add(r.key);
  r.schools.forEach(k => { if (!SCH[k]) die("विश्व-मिलान " + r.key + ": अनजान संस्थान " + k); });
  if (new Set(r.schools).size !== r.schools.length) die("विश्व-मिलान " + r.key + ": दोहरा संस्थान");
  r.acs.units.forEach(u => { if (!UNIT_INFO[u]) die("विश्व-मिलान " + r.key + ": इकाई " + u + " पाठ-data में नहीं"); });
  r.acs.ids.forEach(id => { if (!ALL_IDS.has(id)) die("विश्व-मिलान " + r.key + ": पाठ " + id + " नहीं मिला"); });
  const ids = new Set(r.acs.ids);
  const now = ALL.filter(l => r.acs.units.indexOf(l.unit) >= 0 || ids.has(l.id)).length;
  if (now !== r.expect) die("विश्व-मिलान " + r.key + ": पाठ-data से गिनती " + now + ", data में expect " + r.expect + " (data बदला: चार्ट दोबारा जाँचें)");
  if (now === 0) die("विश्व-मिलान " + r.key + ": होल खुला (कोई पाठ नहीं)");
  if (r.aage && !(now >= 18 && r.schools.length <= 2)) die("विश्व-मिलान " + r.key + ": 'हम आगे' का दावा data से साबित नहीं");
  return { key: r.key, topic: r.topic, schools: r.schools, now, note: r.now_note || "", aage: !!r.aage };
});
/* बाहरी कड़ियों की सूची (पन्ने की हर बाहरी href इसी में होनी चाहिए) */
const EXT_OK = new Set([VM.RANK_SRC.url].concat(VM.SCHOOLS.map(x => x.url)));
["iti", "poly", "rashtriya"].forEach(k => { VM.LADDER[k].items.forEach(i => EXT_OK.add(i.url)); if (VM.LADDER[k].more) EXT_OK.add(VM.LADDER[k].more.url); });
EXT_OK.forEach(u => { if (!/^https?:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/[^\s"<>]*)?$/i.test(u)) die("विश्व-मिलान: कड़ी का रूप ग़लत " + u); });

/* ---------- सहायक ---------- */
function esc(t){ return String(t == null ? "" : t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function escAttr(t){ return esc(t).replace(/"/g,"&quot;"); }
/* दिखने वाला बाहरी शीर्षक: लंबी रेखा और चौकोर कोष्ठक साइट-नियम से बदले */
function cleanExt(t){ return String(t || "").replace(/\s*[—–]\s*/g, ": ").replace(/\[/g, "(").replace(/\]/g, ")").replace(/\s+/g, " ").trim(); }
function fileName(l){
  if (!/^tg-\d{3}-[a-z0-9-]+$/.test(l.slug) || l.slug.length > 60) throw new Error("slug-नियम टूटा: " + l.slug);
  return l.slug + ".html";
}
function visibleText(html){
  return html.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
             .replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}
function svgText(html){
  const out = []; const re = /<svg[\s\S]*?<\/svg>/g; let m;
  while ((m = re.exec(html)) !== null) out.push(m[0].replace(/<[^>]+>/g, " "));
  return out.join(" ").replace(/\s+/g, " ").trim();
}
function wc(t){ t = String(t).replace(/\s+/g, " ").trim(); return t ? t.split(" ").length : 0; }

/* ---------- पाठ-पाठ → HTML ---------- */
function para(line){
  /* "लेबल: बाक़ी" जैसी छोटी शुरुआत को मोटा करो (लेबल 1-5 शब्द) */
  const t = esc(line);
  const m = t.match(/^([^:।?!]{2,40}):\s+(.+)$/);
  if (m && wc(m[1]) <= 5) return "<p><b>" + m[1] + ":</b> " + m[2] + "</p>";
  const h = t.match(/^([^:।?!]{2,60}):$/);
  if (h && wc(h[1]) <= 8) return '<p class="tg-sub"><b>' + h[1] + ":</b></p>";
  return "<p>" + t + "</p>";
}
function textToHtml(text){
  const lines = String(text).split(/\n+/).map(s => s.trim()).filter(Boolean);
  const out = []; let list = null;
  for (const ln of lines){
    const lm = ln.match(/^(\d{1,2})[.)]\s+(.+)$/);
    if (lm){
      if (!list) list = { start: +lm[1], items: [] };
      list.items.push(lm[2]); continue;
    }
    if (list){
      out.push("<ol" + (list.start !== 1 ? ' start="' + list.start + '"' : "") + ">" + list.items.map(x => "<li>" + esc(x) + "</li>").join("") + "</ol>");
      list = null;
    }
    out.push(para(ln));
  }
  if (list) out.push("<ol" + (list.start !== 1 ? ' start="' + list.start + '"' : "") + ">" + list.items.map(x => "<li>" + esc(x) + "</li>").join("") + "</ol>");
  return out.join("\n");
}

/* ---------- रेखा-चित्र: पाठ का नक़्शा (800×800) ---------- */
const NAVY = "#0B1F3A", BLUE = "#1565C0", GOLD = "#F9A825", GREEN = "#2E7D32", OFFW = "#F5F7FA";
const FONT = "Noto Sans Devanagari, Inter, sans-serif";
function cw(ch, fs){
  const c = ch.codePointAt(0);
  if (c >= 0x0900 && c <= 0x097F){
    if ([0x093E,0x093F,0x0940,0x0949,0x094A,0x094B,0x094C].indexOf(c) >= 0) return fs * 0.30;
    if ((c >= 0x0900 && c <= 0x0903) || c === 0x093A || c === 0x093C || (c >= 0x0941 && c <= 0x0948) || c === 0x094D || (c >= 0x0951 && c <= 0x0957) || c === 0x0962 || c === 0x0963) return 0;
    return fs * 0.68;
  }
  if (ch === " ") return fs * 0.28;
  if (/[A-Z]/.test(ch)) return fs * 0.64;
  if (/[a-z]/.test(ch)) return fs * 0.53;
  if (/[0-9]/.test(ch)) return fs * 0.56;
  return fs * 0.36;
}
function tw(s, fs){ let w = 0; for (const ch of Array.from(s)) w += cw(ch, fs); return w; }
function wrap(text, maxW, fs, maxLines){
  const words = String(text).split(/\s+/).filter(Boolean); const lines = []; let cur = "";
  for (const w of words){
    const t = cur ? cur + " " + w : w;
    if (tw(t, fs) <= maxW || !cur) cur = t; else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) return null;
  for (const l of lines) if (tw(l, fs) > maxW) return null;
  return lines;
}
function fitWrap(text, maxW, fsList, maxLines){
  for (const fs of fsList){ const ls = wrap(text, maxW, fs, maxLines); if (ls) return { fs, lines: ls }; }
  return null;
}
function T(x, y, s, o){
  o = o || {};
  return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || "middle") + '" font-family="' + FONT + '" font-size="' + (o.fs || 20) +
    '" font-weight="' + (o.fw || 700) + '" fill="' + (o.f || NAVY) + '">' + esc(s) + "</text>";
}
function MOTIF(kind){
  /* स्थानीय निर्देशांक: केंद्र (0,0), लगभग ±62 के भीतर; रेखाएँ नेवी, मुख्य रेखा सोना */
  const N = 'stroke="' + NAVY + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const G = 'stroke="' + GOLD + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  switch (kind){
    case "shield": return '<path ' + N + ' d="M0 -62 L48 -44 L48 4 C48 34 26 54 0 64 C-26 54 -48 34 -48 4 L-48 -44 Z"/><path ' + G + ' d="M-22 2 L-6 18 L24 -16"/>';
    case "firstaid": return '<rect ' + N + ' x="-56" y="-40" width="112" height="84" rx="12"/><path ' + N + ' d="M-20 -40 L-20 -56 L20 -56 L20 -40"/><path ' + G + ' d="M0 -22 L0 26 M-24 2 L24 2"/>';
    case "people": return '<circle ' + N + ' cx="-26" cy="-28" r="16"/><path ' + N + ' d="M-54 40 C-54 6 2 6 2 40"/><circle ' + G + ' cx="28" cy="-20" r="16"/><path ' + G + ' d="M2 48 C2 14 54 14 54 48"/>';
    case "scissors": return '<circle ' + N + ' cx="-30" cy="38" r="16"/><circle ' + N + ' cx="30" cy="38" r="16"/><path ' + N + ' d="M-20 26 L28 -58"/><path ' + G + ' d="M20 26 L-28 -58"/><circle cx="0" cy="-8" r="5" fill="' + NAVY + '"/>';
    case "machine": return '<path ' + N + ' d="M-60 44 L60 44 M-50 44 L-50 -30 L40 -30 C52 -30 56 -24 56 -12 L56 6 L40 6"/><path ' + N + ' d="M-50 -30 L-50 -46 L20 -46"/><path ' + G + ' d="M44 6 L44 34"/><path ' + N + ' d="M34 34 L54 34"/><circle ' + N + ' cx="-30" cy="-6" r="12"/>';
    case "shelf": return '<path ' + N + ' d="M-58 -50 L-58 54 M58 -50 L58 54 M-58 -8 L58 -8 M-58 50 L58 50"/><rect ' + G + ' x="-46" y="-42" width="30" height="30"/><rect ' + N + ' x="-8" y="-38" width="26" height="26"/><rect ' + N + ' x="-46" y="14" width="40" height="32"/><rect ' + G + ' x="8" y="18" width="32" height="28"/>';
    case "spool": return '<path ' + N + ' d="M-34 -50 L34 -50 M-34 50 L34 50 M-24 -50 L-24 50 M24 -50 L24 50"/><path ' + G + ' d="M-24 -30 L24 -22 M-24 -12 L24 -4 M-24 6 L24 14 M-24 24 L24 32"/><path ' + N + ' d="M24 32 C44 36 54 50 60 62"/>';
    case "tape": return '<circle ' + N + ' cx="-14" cy="0" r="40"/><circle ' + N + ' cx="-14" cy="0" r="12"/><path ' + G + ' d="M26 0 L62 0 L62 22 L26 22"/><path ' + N + ' d="M34 0 L34 10 M42 0 L42 14 M50 0 L50 10 M58 0 L58 14"/>';
    case "pattern": return '<path ' + N + ' d="M-48 -58 L30 -58 L48 -40 L48 58 L-48 58 Z"/><path ' + G + ' stroke-dasharray="10 9" d="M-30 -34 C0 -46 18 -30 22 -8 C26 18 6 36 -28 36"/><path ' + N + ' d="M-56 66 L56 66"/><path ' + N + ' d="M-40 66 L-40 56 M-20 66 L-20 60 M0 66 L0 56 M20 66 L20 60 M40 66 L40 56"/>';
    case "stitch": return '<path ' + N + ' d="M-52 52 L40 -40"/><ellipse ' + N + ' cx="46" cy="-46" rx="6" ry="10" transform="rotate(45 46 -46)"/><path ' + G + ' stroke-dasharray="14 10" d="M-58 30 L58 30"/><path ' + N + ' d="M52 -52 C66 -30 60 -6 40 8"/>';
    case "garment": return '<path ' + N + ' d="M-22 -58 L-58 -38 L-46 -10 L-34 -16 L-34 60 L34 60 L34 -16 L46 -10 L58 -38 L22 -58"/><path ' + G + ' d="M-22 -58 C-14 -40 14 -40 22 -58"/><path ' + N + ' stroke-dasharray="6 7" d="M0 -40 L0 54"/>';
    case "magnifier": return '<circle ' + N + ' cx="-10" cy="-10" r="40"/><path ' + N + ' d="M20 20 L58 58"/><path ' + G + ' d="M-28 -10 L-14 4 L10 -22"/>';
    case "parcel": return '<path ' + N + ' d="M-52 -20 L0 -46 L52 -20 L52 40 L0 64 L-52 40 Z M-52 -20 L0 6 L52 -20 M0 6 L0 64"/><path ' + G + ' d="M-26 -33 L26 -7"/>';
    case "report": return '<path ' + N + ' d="M-44 -60 L24 -60 L44 -40 L44 60 L-44 60 Z"/><path ' + N + ' d="M-30 -36 L20 -36 M-30 -20 L28 -20"/><path ' + G + ' d="M-28 44 L-28 22 M-10 44 L-10 8 M8 44 L8 16 M26 44 L26 -2"/>';
    case "leaf": return '<path ' + N + ' d="M-48 48 C-56 -20 0 -60 56 -56 C60 0 20 52 -48 48 Z"/><path ' + G + ' d="M-48 48 C-14 14 10 -10 40 -40"/>';
    case "lock": return '<rect ' + N + ' x="-46" y="-6" width="92" height="66" rx="10"/><path ' + N + ' d="M-28 -6 L-28 -28 C-28 -66 28 -66 28 -28 L28 -6"/><path ' + G + ' d="M0 16 L0 38"/><circle cx="0" cy="14" r="7" fill="' + GOLD + '"/>';
    case "coin": return '<circle ' + N + ' cx="0" cy="0" r="56"/><circle ' + G + ' cx="0" cy="0" r="42"/>' + '<text x="0" y="20" text-anchor="middle" font-family="' + FONT + '" font-size="56" font-weight="800" fill="' + NAVY + '">₹</text>';
    case "shop": return '<path ' + N + ' d="M-58 -20 L-50 -54 L50 -54 L58 -20 Z M-50 -20 L-50 56 L50 56 L50 -20"/><path ' + G + ' d="M-58 -20 C-50 -4 -36 -4 -29 -20 C-22 -4 -7 -4 0 -20 C7 -4 22 -4 29 -20 C36 -4 50 -4 58 -20"/><rect ' + N + ' x="-14" y="14" width="28" height="42"/>';
    case "chip": return '<rect ' + N + ' x="-42" y="-42" width="84" height="84" rx="10"/><path ' + N + ' d="M-24 -42 L-24 -60 M0 -42 L0 -60 M24 -42 L24 -60 M-24 42 L-24 60 M0 42 L0 60 M24 42 L24 60 M-42 -24 L-60 -24 M-42 0 L-60 0 M-42 24 L-60 24 M42 -24 L60 -24 M42 0 L60 0 M42 24 L60 24"/>' + '<text x="0" y="12" text-anchor="middle" font-family="Inter, sans-serif" font-size="32" font-weight="800" fill="' + GOLD + '">AI</text>';
    case "growth": return '<path ' + N + ' d="M-56 56 L-56 -56 M-56 56 L60 56"/><path ' + N + ' d="M-38 56 L-38 26 M-14 56 L-14 8 M10 56 L10 -6"/><path ' + G + ' d="M-40 6 L-12 -14 L10 -26 L46 -52 M30 -52 L46 -52 L46 -36"/>';
    default: throw new Error("अनजान रेखा-निशान: " + kind);
  }
}
/* हर पाठ के 5 प्रश्न एक ही ढाँचे पर लिखे हैं (पाठ-सूची v1.9 के परिणाम-खाने 1 से 5) */
const OUTCOME = ["ज़रूरत", "मूल समझ", "विज्ञान और कारण", "विधि", "जाँच और ग़लती"];
/* चित्र का विषय-नाम = फ़ैक्टरी का वीडियो-खोज वाला प्रश्न-नाम, दिखाने लायक़ बनाकर:
   खोज-शब्द "हिंदी (में)" हटे; Roman संक्षेप देवनागरी में (लिपि-नियम; पूरा Roman रूप पाठ में कोष्ठक के साथ है) */
const LBL_PHRASE = [[/ease grain balance/, "ढील, ग्रेन और संतुलन"], [/best case worst case/, "सबसे अच्छी और सबसे बुरी स्थिति"],
  [/opening stock receipt issue balance/, "शुरुआती स्टॉक, आवक, जावक और बाक़ी"]];
const LBL_WORD = { MCB:"एमसीबी", UPI:"यूपीआई", QR:"क्यूआर", ID:"आईडी", AI:"एआई", ChatGPT:"चैटजीपीटी", SAM:"एसएएम", TODAY:"टुडे", DAYS:"डेज़",
  USP:"यूएसपी", CAC:"सीएसी", ROAS:"आरओएएस", ROI:"आरओआई", RACI:"आरएसीआई", EMI:"ईएमआई", RBI:"आरबीआई", DPDP:"डीपीडीपी", OSCE:"ओएससीई" };
function topicLabel(q){
  let t = String(q).replace(/\s+/g, " ").trim();
  LBL_PHRASE.forEach(r => { t = t.replace(r[0], r[1]); });
  t = t.replace(/[A-Za-z]+/g, w => { if (!LBL_WORD[w]) throw new Error("चित्र-नाम में अनजान Roman शब्द: " + w + " (" + q + ")"); return LBL_WORD[w]; });
  t = t.replace(/\s*(आसान\s+)?(हिंदी|हिन्दी)(\s+में)?(\s+समझें)?\s*$/, "").trim();
  if (/(हिंदी|हिन्दी)\s*$/.test(t) || t.length < 6) throw new Error("चित्र-नाम ठीक नहीं बना: " + q);
  return t;
}
/* 2×3 खाने: 5 प्रश्न + 1 इकाई-निशान (फ़ोन पर भी पढ़ने लायक़ बड़े अक्षर) */
const TILE = { w: 364, h: 216, xs: [24, 412], ys: [112, 340, 568] };
function unitPage(n){ return String(n).replace(/\bAI\b/g, "एआई (AI)"); }
function unitSvg(n){ return String(n).replace(/\bAI\b/g, "एआई"); }
function lessonSvg(l, course){
  let s = '<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
    escAttr("पाठ का नक़्शा: " + l.title + "। इस पाठ के पाँच प्रश्न और इस इकाई का निशान।") + '">';
  s += '<rect x="4" y="4" width="792" height="792" rx="26" fill="' + OFFW + '" stroke="' + NAVY + '" stroke-width="4"/>';
  /* ऊपर: इकाई का नाम और इकाई में इस पाठ की जगह */
  const dots = l.uTot, dx = 30, dEnd = 760, x0 = dEnd - (dots - 1) * dx;
  const posTxt = "पाठ " + l.uPos + "/" + l.uTot;
  const posW = tw(posTxt, 28);
  const uLine = fitWrap("इकाई: " + unitSvg(l.unit_name), x0 - 30 - posW - 22 - 36, [30, 28, 26, 24, 22, 20, 18], 1);
  if (!uLine) throw new Error("इकाई-नाम नहीं समाया: " + l.id);
  s += T(36, 62, uLine.lines[0], { a: "start", fs: uLine.fs, f: BLUE });
  s += T(x0 - 22, 62, posTxt, { a: "end", fs: 28, f: NAVY, fw: 800 });
  for (let i = 0; i < dots; i++){
    const cx = x0 + i * dx;
    s += (i + 1 === l.uPos)
      ? '<circle cx="' + cx + '" cy="52" r="12" fill="' + GOLD + '" stroke="' + NAVY + '" stroke-width="3"/>'
      : '<circle cx="' + cx + '" cy="52" r="9" fill="none" stroke="' + NAVY + '" stroke-width="3"/>';
  }
  s += '<line x1="24" y1="92" x2="776" y2="92" stroke="' + GOLD + '" stroke-width="4"/>';
  /* 5 प्रश्न-खाने */
  l.vqr.forEach((v, i) => {
    const x = TILE.xs[i % 2], y = TILE.ys[Math.floor(i / 2)];
    /* चौड़ाई और ऊँचाई दोनों में समाए: सबसे बड़ा font जो दोनों में आए (Chrome-माप से जाँचा) */
    const label = topicLabel(v.q), AV_TOP = y + 58, AV_H = TILE.h - 58 - 14;
    let fw = null, lh = 0, H = 0;
    for (const fs of [38, 36, 34, 32, 30, 28, 26]){
      const ls = wrap(label, TILE.w - 56, fs, 6); if (!ls) continue;
      const lh2 = Math.round(fs * 1.22), H2 = (ls.length - 1) * lh2 + Math.round(fs * 1.35);
      if (H2 <= AV_H){ fw = { fs, lines: ls }; lh = lh2; H = H2; break; }
    }
    if (!fw) throw new Error("प्रश्न-नाम नहीं समाया: " + l.id + " प्रश्न " + (i + 1) + ": " + v.q);
    const top = AV_TOP + (AV_H - H) / 2;
    s += '<rect x="' + x + '" y="' + y + '" width="' + TILE.w + '" height="' + TILE.h + '" rx="18" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/>';
    s += '<circle cx="' + (x + 38) + '" cy="' + (y + 34) + '" r="22" fill="' + NAVY + '"/>';
    s += T(x + 38, y + 44, String(i + 1), { fs: 28, f: "#fff", fw: 800 });
    s += T(x + 72, y + 43, OUTCOME[i], { a: "start", fs: 24, f: BLUE, fw: 700 });
    fw.lines.forEach((ln, k) => { s += T(x + TILE.w / 2, Math.round(top + fw.fs * 1.02 + k * lh), ln, { fs: fw.fs, f: NAVY, fw: 700 }); });
  });
  /* छठा खाना: इकाई का रेखा-निशान (सोना = मुख्य विषय) + समय */
  const x6 = TILE.xs[1], y6 = TILE.ys[2];
  s += '<rect x="' + x6 + '" y="' + y6 + '" width="' + TILE.w + '" height="' + TILE.h + '" rx="18" fill="#FFF8E1" stroke="' + GOLD + '" stroke-width="5"/>';
  s += '<g transform="translate(' + (x6 + 92) + ' ' + (y6 + 108) + ') scale(1.05)">' + MOTIF(UNIT_MOTIF[l.unit]) + "</g>";
  [["थ्योरी", 22, NAVY, 600], [l.T + " मिनट", 30, NAVY, 800], ["प्रैक्टिकल", 22, NAVY, 600], [l.P + " मिनट", 30, NAVY, 800]].forEach((r, k) => {
    s += T(x6 + 272, y6 + 50 + k * 44, r[0], { fs: r[1], f: r[2], fw: r[3] });
  });
  s += "</svg>";
  return s;
}

/* ---------- पाठ का content-HTML ---------- */
function loadMenu(){
  const src = fs.readFileSync(path.join(ROOT, "assets", "links.js"), "utf8");
  const box = {};
  new Function("window", src + "; window.__L = (typeof ACS_LINKS !== 'undefined') ? ACS_LINKS : null;")(box);
  if (!box.__L || !Array.isArray(box.__L.menu)) throw new Error("links.js से menu नहीं पढ़ा गया");
  return box.__L.menu;
}
const MENU_HTML = loadMenu().map(m =>
  '<a class="acs-mitem" href="' + m.href + '"><span class="e">' + m.icon + "</span> " + m.label + "</a>").join("\n");
const MENU_FALLBACK_JS =
  '<script>if(typeof acsOpenMenu!=="function"){window.acsOpenMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.add("open");if(s)s.classList.add("open");};window.acsCloseMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("open");};window.acsLangToggle=window.acsLangToggle||function(){};}</scr' + 'ipt>';

/* Founder-नियम (01-Dec-2026, दोहराया हुआ): सभी कोर्स के शीर्षक बीच में (center)। सुनहरी रेखा बाईं ओर की जगह शीर्षक के नीचे बीच में। */
const CENTER_CSS = ".lsn-head h1{text-align:center}" +
  ".lsn-sec h2{text-align:center;border-left:0;padding-left:0}" +
  ".lsn-sec h2::after{content:\"\";display:block;width:84px;height:4px;background:#F9A825;border-radius:2px;margin:10px auto 0}" +
  ".tg-qhead{text-align:center}.ci-unit{text-align:center}.tg-safe h3{text-align:center}";
const PAGE_CSS = "<style>" + CENTER_CSS +
  ".tg-box{border-radius:12px;padding:14px 16px;margin:18px 0;font-size:18px}" +
  ".tg-box p{margin:0 0 8px}.tg-box p:last-child{margin-bottom:0}" +
  ".tg-pr{background:#FFF8E1;border:2px solid #F9A825}" +
  ".tg-safe{background:#FDECEA;border:2px solid #B71C1C}.tg-safe h3{color:#B71C1C;margin:0 0 8px;font-size:20px}" +
  ".tg-safe ul{margin:0 0 8px;padding-left:22px}" +
  ".tg-src{font-size:16px;line-height:1.7;background:#F5F7FA;border-left:4px solid #1565C0;border-radius:8px;padding:10px 14px;margin:14px 0 6px}" +
  ".tg-src ol{margin:4px 0 0;padding-left:22px}.tg-src a{color:#1565C0;word-break:break-word}" +
  ".tg-qhead{font-size:17px;color:#1565C0;font-weight:700;margin:0 0 4px}" +
  ".tg-vid{display:inline-block;margin:8px 0 0;font-size:17px;font-weight:700;padding:9px 14px;border-radius:10px;background:#1565C0;color:#fff;text-decoration:none}" +
  ".tg-sub{margin-top:18px}" +
  ".lsn-sec ol,.lsn-sec ul{padding-left:30px;margin:0 0 14px}.lsn-sec li{margin:0 0 6px}" +
  ".tg-check li{margin:0 0 8px}" +
  ".tg-reg{text-align:center;background:#E8F5E9;border:2px solid #2E7D32}" +
  ".tg-reg a{display:inline-block;margin-top:8px;background:#2E7D32;color:#fff;font-weight:700;border-radius:10px;padding:10px 18px;text-decoration:none}" +
  ".lsn-fig.tg-map svg{max-width:560px}" +
  "@media(max-width:640px){.lsn-fig.tg-map{margin:10px -16px;padding:8px 0;border-radius:0;border-left:0;border-right:0}.lsn-fig.tg-map svg{max-width:none}}" +
  "</style>";

function practicalBox(l){
  if (l.P <= 0) return "";
  const lines = [];
  if (l.mode === "वर्कशॉप"){
    lines.push("<p><b>🛠️ यह प्रैक्टिकल पाठ है।</b> इसका असली काम उस्ताद की वर्कशॉप में होता है। प्रैक्टिकल समय: " + l.P + " मिनट।</p>");
    lines.push("<p>यह पन्ना काम की तैयारी के लिए है। इसे पढ़कर वर्कशॉप जाइए। इस पन्ने की पढ़ाई के 15 मिनट प्रैक्टिकल समय में ही गिने जाते हैं।</p>");
  } else {
    lines.push("<p><b>🛠️ इस पाठ में पढ़ाई और प्रैक्टिकल दोनों हैं।</b> पढ़ाई (" + l.T + " मिनट) इसी पन्ने पर होगी। प्रैक्टिकल (" + l.P + " मिनट) उस्ताद की वर्कशॉप में होगा।</p>");
  }
  lines.push("<p>पाठ के अंत में उस्ताद आपका काम जाँचेंगे। वे 0 से 4 अंक देंगे, और सुरक्षा में पास होना ज़रूरी है। उस्ताद उसी दिन अंक और काम का सबूत ACS डैशबोर्ड पर दर्ज करेंगे।</p>");
  return '<div class="tg-box tg-pr">\n' + lines.join("\n") + "\n</div>\n";
}
function safetyBox(l){
  const S = l.suraksha; if (!S) return "";
  return '<div class="tg-box tg-safe">\n<h3>⚠️ ' + esc(S.title) + "</h3>\n<ul>" + S.lines.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>\n" +
    "<p><b>" + esc(S.machine) + "</b></p>\n<p>(" + esc(S.legend) + ")</p>\n</div>\n";
}
function sourcesHtml(a){
  if (!a.sources || !a.sources.length)
    return '<div class="tg-src"><b>स्रोत:</b> इस उत्तर की बाहरी स्रोत-कड़ी अभी नहीं जुड़ी है। ACS टीम इसकी जाँच कर रही है।</div>';
  return '<div class="tg-src"><b>स्रोत (बाहरी कड़ियाँ, नई खिड़की में):</b><ol>' +
    a.sources.map(s => '<li><a href="' + escAttr(s.url) + '" target="_blank" rel="noopener">' + esc(cleanExt(s.title) || s.url) + "</a></li>").join("") +
    "</ol></div>";
}
function ytLink(q){
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
}
function lessonContent(l){
  /* यही सामग्री शब्द-गिनती में जाती है */
  const parts = [];
  parts.push('<section class="lsn-sec lsn-lead">\n<h2>पाठ की शुरुआत</h2>\n' + textToHtml(l.intro) + "\n</section>");
  l.answers.forEach((a, i) => {
    parts.push('<section class="lsn-sec tg-ans" id="prashn-' + (i + 1) + '">\n<p class="tg-qhead">प्रश्न ' + (i + 1) + " / 5 · " + OUTCOME[i] + "</p>\n<h2>" + esc(l.q[i]) + "</h2>\n" +
      textToHtml(a.text) + "\n" + sourcesHtml(a) + "\n" +
      '<p><a class="tg-vid" href="' + escAttr(ytLink(l.vqr[i].q)) + '" target="_blank" rel="noopener">🎬 इस प्रश्न के वीडियो YouTube पर खोजें</a></p>\n' +
      (i === 3 ? safetyBox(l) : "") + "</section>");
  });
  return parts.join("\n\n");
}
function allLessonLinks(course, cur){
  /* मशरूम v1.1 जैसा: इसी खंड के पाठ + पूरी सूची की कड़ी (हर पन्ने पर 216 कड़ियाँ दोहराना जगह खाता है) */
  const inMod = PARTS[course.part].filter(x => x.module === cur.module);
  return '<p style="margin:0 0 6px;font-weight:700">इस खंड के पाठ: ' + esc(MODULE_NAME[cur.module]) + "</p>\n" +
    inMod.map(x => x === cur
      ? '<span class="lsn-jumpcur">पाठ ' + x.ord + " (यही)</span>"
      : '<a href="' + fileName(x) + '">पाठ ' + x.ord + "</a>").join(" ") +
    '\n<p style="margin:10px 0 0"><a href="./#tg-suchi">📚 पूरी सूची (' + PARTS[course.part].length + " पाठ): कोर्स-परिचय पर</a></p>";
}
function photoHtml(course, l){
  const rel = "img/" + l.slug.slice(0, 6) + ".webp";   /* tg-001 → img/tg-001.webp */
  const abs = path.join(ROOT, "courses", course.lang, course.slug, rel);
  if (!fs.existsSync(abs)) return "";
  return '<img class="lsn-photo" src="' + rel + '" alt="' + escAttr(l.img_alt) + '" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px;margin:0 0 16px">\n';
}
function lessonBody(course, l, prev, next){
  const minutes = Math.max(10, Math.round(l.words / 110));
  const prevB = prev ? '<a class="lsn-navbtn" href="' + fileName(prev) + '">← पिछला पाठ</a>'
                     : '<a class="lsn-navbtn" href="./">← कोर्स-परिचय</a>';
  const nextB = next ? '<a class="lsn-navbtn lsn-next" href="' + fileName(next) + '" data-nextlsn>अगला पाठ →</a>'
                     : '<a class="lsn-navbtn lsn-next" href="./">कोर्स-परिचय पर लौटें →</a>';
  const check = '<section class="lsn-sec tg-check">\n<h2>📝 अपने-आप जाँचो</h2>\n' +
    "<p>इन 5 प्रश्नों के उत्तर बिना देखे, अपने शब्दों में बोलकर या लिखकर दीजिए। उस्ताद की ऑफ़लाइन परीक्षा में यही 5 प्रश्न लिखकर देने होते हैं।</p>\n<ol>" +
    l.q.map((q, i) => '<li><a href="#prashn-' + (i + 1) + '">' + esc(q) + "</a></li>").join("") + "</ol>\n</section>";
  const reg = '<div class="tg-box tg-reg">\n<p><b>📝 रजिस्ट्रेशन</b></p>\n<p>पढ़ाई मुफ़्त है, बिना login भी। परीक्षा, प्रमाणपत्र और उस्ताद की वर्कशॉप से जुड़ने के लिए ACS पर रजिस्ट्रेशन कीजिए।</p>\n' +
    '<a href="/join.html">📝 यहाँ क्लिक / टच करें</a>\n</div>';
  return '\n<article class="lsn-wrap" data-lsn-num="' + l.ord + '" data-course="' + course.slug + '">\n' +
    '<header class="lsn-head">\n' +
    '<p class="lsn-crumb"><a href="/courses/hi/">कोर्स</a> › <a href="./">' + esc(course.title) + "</a> › " + esc(MODULE_NAME[l.module]) + "</p>\n" +
    "<h1>पाठ " + l.ord + ": " + esc(l.title) + "</h1>\n" +
    '<p class="lsn-meta">पढ़ने का समय: लगभग ' + minutes + " मिनट · पाठ " + l.ord + " / " + l.total + " · पढ़ाई पूरी तरह मुफ़्त</p>\n" +
    '<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो</button>' +
    '<a class="lsn-toolbtn" href="./">📖 कोर्स-परिचय</a>' +
    '<details class="lsn-jump"><summary>📚 सभी पाठ</summary>\n<div class="lsn-jumplist">\n' + allLessonLinks(course, l) + "\n</div>\n</details></div>\n" +
    "</header>\n\n" +
    photoHtml(course, l) +
    '<figure class="lsn-fig lsn-hero tg-map">\n' + lessonSvg(l, course) + "\n<figcaption>पाठ का नक़्शा: बीच में इस इकाई का निशान, चारों ओर इस पाठ के पाँच प्रश्न।</figcaption>\n</figure>\n\n" +
    practicalBox(l) +
    lessonContent(l) + "\n\n" + check + "\n\n" + reg + "\n\n" +
    '<nav class="lsn-nav">' + prevB + nextB + "</nav>\n" +
    "</article>\n";
}

/* ---------- check-robot ---------- */
function robot(course, l, body){
  const holes = [];
  const vis = visibleText(body);
  const coreWords = wc(visibleText(lessonContent(l)));
  if (coreWords < 1200) holes.push("शब्द-गिनती " + coreWords + " (< 1200)");
  const svgs = body.match(/<svg[\s\S]*?<\/svg>/g) || [];
  const sq = svgs.filter(x => /viewBox="0 0 800 800"/.test(x));
  if (sq.length !== 1) holes.push("वर्गाकार रेखा-चित्र " + sq.length + " (1 चाहिए)");
  if (/[\[\]]/.test(vis) || /[\[\]]/.test(svgText(body))) holes.push("square bracket दिखने वाले text में");
  if (/—/.test(vis) || /—/.test(svgText(body))) holes.push("लंबी रेखा (—) दिखने वाले text में");
  const fsz = (body.match(/font-size\s*[:=]\s*"?\s*0*([0-9]{1,2})(?:\.[0-9]+)?(px|")/gi) || []);
  for (const m of fsz){ const n = parseInt(m.match(/([0-9]{1,2})/)[1], 10); if (n < 16) holes.push("font-size " + n + " (< 16): " + m); }
  if (/\btg\b|TG-L\d/i.test(vis) || /\btg\b|TG-L\d/i.test(svgText(body))) holes.push("कूट-नाम दिखने वाले text में");
  if (/data-ans|class="qz|data-quiz|why_correct|why_wrong/.test(body)) holes.push("MCQ का निशान पन्ने में (परीक्षा-बैंक सिर्फ़ server पर)");
  if (/undefined|NaN|\[object/.test(body)) holes.push("undefined/NaN/[object] पन्ने में");
  return { holes, coreWords };
}

/* ---------- टेम्पलेट में जड़ना ---------- */
const TPL = fs.readFileSync(path.join(ROOT, "_TEMPLATE.html"), "utf8");
const S_MARK = "<!-- PAGE-CONTENT-START -->", E_MARK = "<!-- PAGE-CONTENT-END -->";
if (TPL.indexOf(S_MARK) < 0 || TPL.indexOf(E_MARK) < 0) { console.error("❌ _TEMPLATE.html में PAGE-CONTENT निशान नहीं"); process.exit(1); }
const GEN_NOTE = "<!-- ⚙️ यह पन्ना generator से बना है (generator/build_silai_pages.js " + VER + " · " + STAMP + "),\n" +
  "     हाथ से न बदलें। बदलाव: data/टेम्पलेट में करके generator दोबारा चलाएँ (परत-4 नियम)। -->";
const ROBOTS = () => (MODE === "release" ? "index, follow, max-image-preview:large" : "noindex, nofollow");

function wrapPage(body, head){
  let page = TPL.slice(0, TPL.indexOf(S_MARK) + S_MARK.length) + "\n" + body + "\n" + TPL.slice(TPL.indexOf(E_MARK));
  page = page.replace(/<title>[\s\S]*?<\/title>/, head.title);
  page = page.replace("</head>", head.extra + "\n</head>");
  page = page.replace('<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + MENU_HTML + "\n</div>");
  page = page.replace("</body>", MENU_FALLBACK_JS + (head.lessonJs ? '\n<script src="/assets/course-lesson.js" defer></scr' + 'ipt>' : "") + "\n</body>");
  page = page.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + GEN_NOTE);
  return page;
}
function seoTitle(l, course){
  let t = l.title + " | " + course.short + " | ACS";
  if (Array.from(t).length > 65) t = l.title + " | ACS";
  return t;
}
function seoDesc(l){
  const s = String(l.intro).replace(/\s+/g, " ").trim();
  let d = "";
  for (const sen of s.split(/(?<=[।?!])\s+/)){ if (Array.from(d + " " + sen).length > 150) break; d = (d ? d + " " : "") + sen; }
  if (!d) d = Array.from(s).slice(0, 140).join("") + "।";
  return d + " मुफ़्त पाठ, सरल हिंदी में।";
}
function buildLesson(course, l, prev, next){
  const body = lessonBody(course, l, prev, next);
  const r = robot(course, l, body);
  if (r.holes.length){ console.error("❌ " + l.id + " check-robot fail:\n   • " + r.holes.join("\n   • ")); return null; }
  const canonical = "https://acslearn.com/courses/" + course.lang + "/" + course.slug + "/" + fileName(l);
  const mt = escAttr(seoTitle(l, course)), md = escAttr(seoDesc(l));
  const ld = { "@context": "https://schema.org", "@type": "LearningResource",
    "name": "पाठ " + l.ord + ": " + l.title, "description": seoDesc(l), "inLanguage": "hi", "isAccessibleForFree": true,
    "learningResourceType": "Lesson", "url": canonical,
    "isPartOf": { "@type": "Course", "name": course.title, "description": course.pitch,
      "provider": { "@type": "Organization", "name": "Applied Computer School (ACS)", "url": "https://acslearn.com" } } };
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "होम", "item": "https://acslearn.com/" },
    { "@type": "ListItem", "position": 2, "name": "कोर्स", "item": "https://acslearn.com/courses/hi/" },
    { "@type": "ListItem", "position": 3, "name": course.title, "item": "https://acslearn.com/courses/" + course.lang + "/" + course.slug + "/" },
    { "@type": "ListItem", "position": 4, "name": "पाठ " + l.ord + ": " + l.title, "item": canonical } ] };
  const page = wrapPage(body, {
    title: "<title>" + mt + "</title>\n" + '<meta name="description" content="' + md + '">\n' +
      '<meta name="robots" content="' + ROBOTS() + '">\n' + '<link rel="canonical" href="' + canonical + '">',
    extra: '<meta property="og:title" content="' + mt + '">\n<meta property="og:description" content="' + md + '">\n' +
      '<meta property="og:type" content="article">\n<meta property="og:url" content="' + canonical + '">\n' +
      '<meta property="og:site_name" content="Applied Computer School (ACS)">\n' +
      '<script type="application/ld+json">' + JSON.stringify(ld) + "</scr" + "ipt>\n" +
      '<script type="application/ld+json">' + JSON.stringify(bc) + "</scr" + "ipt>\n" +
      '<link rel="stylesheet" href="/assets/course-lesson.css">\n' + PAGE_CSS,
    lessonJs: true });
  if (page.indexOf("/assets/course-lesson.js") < 0 || page.indexOf("/assets/course-lesson.css") < 0)
    throw new Error("स्थायी-नियम भंग: course-lesson इंजन-कड़ी नहीं: " + l.id);
  return { page, words: r.coreWords };
}

/* ---------- कोर्स-परिचय (index.html) ---------- */
function hours(min){ return Math.round(min / 60); }
function feeTable(course){
  const td = 'style="padding:10px;border:1px solid #c9d4e4"';
  const row = (a, b) => "<tr><td " + td + ">" + a + "</td><td " + td + ">" + b + "</td></tr>";
  return '<table style="width:100%;border-collapse:collapse;font-size:17px">\n' +
    '<tr style="background:#0B1F3A;color:#fff"><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">क्या</th><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">फीस</th></tr>\n' +
    row("सभी " + PARTS[course.part].length + " पाठ online पढ़ना", "<b>₹0: पूरी तरह मुफ़्त</b>, बिना login भी") + "\n" +
    row("उस्ताद की वर्कशॉप में प्रैक्टिकल", "Paid: राशि वर्कशॉप या केंद्र की सूचना से (ACS का न्यूनतम नियम लागू)") + "\n" +
    row("ऑनलाइन परीक्षा (120 प्रश्न; एक दिन में 2 परीक्षाएँ तक)", "₹0: सबके लिए मुफ़्त। बस ईमेल से रजिस्ट्रेशन चाहिए। " +
        '(<a href="/dashboard/" style="color:#1565C0;font-weight:700;text-decoration:underline">ACS-ID से login</a> करके)') + "\n" +
    row("डिजिटल प्रमाणपत्र-PDF (QR-जाँच सहित), परीक्षा पास करने के बाद",
        "<b>₹125</b>: मर्ज़ी हो तो लें। इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है। न लें, तो भी पढ़ाई मुफ़्त रहती है।<br><b>रजिस्ट्रेशन ज़रूरी है।</b> " +
        '<a href="/join.html" style="display:inline-block;margin-top:6px;background:#2E7D32;color:#fff;font-weight:700;border-radius:8px;padding:7px 14px;text-decoration:none">📝 यहाँ क्लिक / टच करें</a>') + "\n" +
    "</table>\n" +
    '<p style="font-size:17px">नियम सीधा है: <b>पढ़ना सबके लिए मुफ़्त</b>। पैसा दो जगह लगता है: वर्कशॉप की सेवा लेने पर, और प्रमाणपत्र-PDF लेने पर (₹125; इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है)। परीक्षा मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए।</p>\n';
}
function certSvg(course){
  const n = PARTS[course.part].length;
  return '<div style="max-width:760px;margin:14px auto;border:1px solid #c9d4e4;border-radius:10px;overflow:hidden;background:#fff">\n' +
    '<svg viewBox="0 0 800 566" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="प्रमाणपत्र का नमूना (SAMPLE)" style="display:block;width:100%;height:auto">\n' +
    '<rect x="0" y="0" width="800" height="566" fill="#F5F7FA"/>\n' +
    '<rect x="14" y="14" width="772" height="538" fill="#ffffff" stroke="#0B1F3A" stroke-width="3"/>\n' +
    '<rect x="24" y="24" width="752" height="518" fill="none" stroke="#F9A825" stroke-width="2"/>\n' +
    '<text x="400" y="66" text-anchor="middle" font-size="22" font-weight="bold" fill="#0B1F3A">FFGPMTrust · Applied Computer School (ACS)</text>\n' +
    '<text x="400" y="92" text-anchor="middle" font-size="16" fill="#1565C0">जारीकर्ता: FFGPMTrust · प्रशिक्षण-साझेदार: ACS (acslearn.com)</text>\n' +
    '<text x="400" y="140" text-anchor="middle" font-size="26" font-weight="bold" fill="#0B1F3A">' + esc(course.certHi) + "</text>\n" +
    '<text x="400" y="168" text-anchor="middle" font-size="17" fill="#0B1F3A">' + esc(course.certEn).replace(/&amp;/g, "&amp;") + "</text>\n" +
    '<text x="400" y="212" text-anchor="middle" font-size="18" fill="#0B1F3A">प्रमाणित किया जाता है कि</text>\n' +
    '<text x="400" y="248" text-anchor="middle" font-size="22" font-weight="bold" fill="#1565C0">__________ (विद्यार्थी का नाम) __________</text>\n' +
    '<text x="400" y="286" text-anchor="middle" font-size="17" fill="#0B1F3A">ने ' + n + " पाठों का यह कोर्स पढ़कर ऑनलाइन परीक्षा में ____ / 120 अंक (____%) पाए।</text>\n" +
    '<text x="400" y="318" text-anchor="middle" font-size="16" fill="#2E7D32">जारी करने की तारीख़: __-__-____ · प्रमाणपत्र-संख्या: ACS-CC-____-______</text>\n' +
    '<text x="400" y="356" text-anchor="middle" font-size="16" fill="#0B1F3A">नोट: यह online पढ़ाई और ऑनलाइन परीक्षा का प्रमाणपत्र है।</text>\n' +
    '<text x="400" y="390" text-anchor="middle" font-size="16" fill="#0B1F3A">online जाँच की मान्य तारीख़: जारी होने से 5 साल तक।</text>\n' +
    '<rect x="640" y="420" width="96" height="96" fill="none" stroke="#0B1F3A" stroke-width="2"/>\n' +
    '<text x="688" y="474" text-anchor="middle" font-size="18" fill="#0B1F3A">QR</text>\n' +
    '<text x="688" y="532" text-anchor="middle" font-size="16" fill="#0B1F3A">जाँच-QR (यहाँ)</text>\n' +
    '<line x1="70" y1="492" x2="300" y2="492" stroke="#0B1F3A" stroke-width="2"/>\n' +
    '<text x="185" y="516" text-anchor="middle" font-size="16" fill="#0B1F3A">अधिकृत हस्ताक्षर (FFGPMTrust)</text>\n' +
    '<text x="400" y="330" text-anchor="middle" font-size="110" font-weight="bold" fill="#1565C0" opacity="0.14" transform="rotate(-24 400 300)">नमूना SAMPLE</text>\n' +
    "</svg>\n</div>\n";
}
function h2c(icon, t, id){
  return '<h2' + (id ? ' id="' + id + '"' : "") + ' style="text-align:center;border-left:0;padding-left:0;margin:34px 0 14px"><span style="display:inline-block;background:#0B1F3A;color:#F9A825;border:2px solid #F9A825;border-radius:999px;padding:10px 26px;font-size:20px;box-shadow:0 3px 10px rgba(11,31,58,.25)">' + icon + " " + t + "</span></h2>\n";
}
/* ---------- कोर्स-परिचय: विश्व-मिलान चार्ट (hero के ठीक नीचे) ---------- */
function extA(url, text){
  if (!EXT_OK.has(url)) throw new Error("बिना-जाँची बाहरी कड़ी: " + url);
  return '<a href="' + escAttr(url) + '" target="_blank" rel="noopener">' + text + " ↗</a>";
}
function vishwaHtml(course){
  const S = VM.SCHOOLS, R = ROWSX;
  const nowRows = R.filter(r => r.now > 0).length, aageRows = R.filter(r => r.aage).length;
  const stat = (big, small) => '<div class="vm-stat"><b>' + big + "</b><span>" + small + "</span></div>";
  const strip = '<div class="vm-stats">' +
    stat(R.length, "विषय जाँचे") +
    stat(nowRows + " / " + R.length, "विषयों पर आज हमारे पाठ हैं") +
    stat(ALL.length, "पाठ (दोनों भाग)") +
    stat(aageRows, "विषयों में हम आगे") + "</div>\n";
  /* स्तंभ-क्रम (फ़ोन पहले): विषय | कितने संस्थान | ACS के पाठ | फिर 10 संस्थान (खिसकाकर) */
  const head = '<thead><tr><th class="vm-tp" scope="col">विषय</th>' +
    '<th class="vm-ct" scope="col">कितने संस्थान</th><th class="vm-ac" scope="col">ACS के पाठ</th>' +
    S.map(x => '<th class="vm-sc" scope="col"><span>' + esc(x.name) + "</span></th>").join("") + "</tr></thead>\n";
  const body = "<tbody>\n" + R.map(r => {
    const cells = S.map(x => r.schools.indexOf(x.k) >= 0
      ? '<td class="vm-y" aria-label="' + escAttr(x.name) + ': सूची में है">●</td>'
      : '<td class="vm-n" aria-label="' + escAttr(x.name) + ': सूची में नहीं दिखा">○</td>').join("");
    const pct = Math.round(r.schools.length * 10);
    const ct = '<td class="vm-ct"><b>' + r.schools.length + '</b><span class="vm-bar"><i style="width:' + pct + '%"></i></span></td>';
    let acs = "";
    if (r.now >= 6) acs += '<span class="vm-ok">✅ ' + r.now + " पाठ</span>";
    else acs += '<span class="vm-few">🟡 ' + r.now + " पाठ" + (r.note ? ": " + esc(r.note) : "") + "</span>";
    if (r.aage) acs += '<span class="vm-aage">⭐ हम आगे</span>';
    return '<tr><th class="vm-tp" scope="row">' + esc(r.topic) + "</th>" + ct + '<td class="vm-ac">' + acs + "</td>" + cells + "</tr>";
  }).join("\n") + "\n</tbody>\n";
  const ev = '<details class="vm-ev"><summary>📖 हर संस्थान के पहले साल में क्या है (प्रमाण और कड़ियाँ)</summary>\n<ol>\n' +
    S.map(x => "<li><b>" + esc(x.full) + "</b><br>" + esc(x.place) + " · " + esc(x.rank) +
      "<br>पहला साल: " + esc(x.first) + "<br>" + extA(x.url, "आधिकारिक पन्ना") + "</li>").join("\n") +
    "\n</ol>\n<p>रैंक का स्रोत: " + extA(VM.RANK_SRC.url, esc(VM.RANK_SRC.name)) + "।</p>\n" +
    "<p>इस सूची के 7, 9 और 10 नंबर इस मिलान में नहीं हैं। Royal College of Art सिर्फ़ ऊँची पढ़ाई (मास्टर) कराता है। Paris College of Art और Fashion Design Institut का शुरुआती पाठ्यक्रम हमने नहीं जाँचा। उनकी जगह Istituto Marangoni, Bunka और NIFT जोड़े।</p>\n" +
    "</details>\n";
  return h2c("🌍", "दुनिया के 10 नामी फैशन संस्थानों से मिलान", "tg-vishwa") +
    '<section class="lsn-sec vm-sec">\n' +
    "<p>दुनिया के बड़े फैशन संस्थान पहले साल में क्या पढ़ाते हैं? हमारे सिलाई कोर्स (दोनों भाग) में वह है या नहीं? यह चार्ट सीधा मिलान दिखाता है।</p>\n" +
    "<p>हर पंक्ति में पहले देखो: कितने संस्थान यह विषय पढ़ाते हैं, और हमारे कितने पाठ हैं। दाईं ओर हर संस्थान का निशान है।</p>\n" +
    "<p>संस्थानों का चुनाव सीईओवर्ल्ड (CEOWORLD) पत्रिका की 2026 की विश्व-सूची से है।</p>\n" +
    strip +
    '<p class="vm-hint">👉 फ़ोन पर चार्ट को बाईं ओर खिसकाओ: हर संस्थान का निशान दिखेगा।</p>\n' +
    '<div class="vm-scroll" role="region" aria-label="विश्व-मिलान चार्ट" tabindex="0">\n<table class="vm">\n' + head + body + "</table>\n</div>\n" +
    '<p class="vm-key">● = उनकी पहले साल की प्रकाशित सूची में यह विषय है। ○ = उस सूची में नहीं दिखा (आगे के सालों में हो सकता है)।<br>' +
    "ACS के पाठ: ✅ = पूरी इकाई · 🟡 = थोड़ा · ⭐ = यहाँ हम दुनिया के शुरुआती कोर्स से आगे हैं।</p>\n" +
    ev +
    '<div class="vm-honest"><p><b>ईमानदार बात:</b> ये संस्थान 3 से 4 साल की डिग्री देते हैं। हमारा कोर्स मुफ़्त बुनियादी कोर्स है: रोज़गार और अपने काम के लिए।</p>' +
    "<p>हम उनकी बराबरी का दावा नहीं करते। हम उनसे सीखते हैं।</p>" +
    "<p>संस्थानों की जानकारी " + esc(VM.CHECKED) + " की है। ख़ुद भी जाँचें।</p></div>\n" +
    "</section>\n";
}

/* ---------- कोर्स-परिचय: आगे की पढ़ाई की सीढ़ी ---------- */
function ladderHtml(course){
  const LD = VM.LADDER;
  const itemList = items => '<ul class="ld-list">\n' + items.map(i => "<li><b>" + esc(i.name) + "</b><br>" + esc(i.detail) +
    "<br>" + extA(i.url, esc(i.link)) + (i.honest ? '<br><span class="ld-honest">' + esc(i.honest) + "</span>" : "") + "</li>").join("\n") + "\n</ul>\n";
  const step = (n, title, inner) => '<li class="ld-step"><span class="ld-num">' + n + '</span><div class="ld-body"><h3>' + title + "</h3>\n" + inner + "</div></li>\n";
  const s1 = step(1, "यही कोर्स (ACS): मुफ़्त बुनियाद",
    "<p>दोनों भाग मुफ़्त पढ़ो। उस्ताद की वर्कशॉप में हाथ पक्का करो। परीक्षा देकर प्रमाणपत्र लो।</p>" +
    "<p>इतने से घर या दुकान से काम शुरू हो सकता है। आगे पढ़ना हो, तो नीचे की सीढ़ी है।</p>\n");
  const s2 = step(2, esc(LD.iti.title), "<p>" + esc(LD.iti.note) + "</p>\n" + itemList(LD.iti.items) +
    "<p>" + extA(LD.iti.more.url, esc(LD.iti.more.name)) + "</p>\n");
  const s3 = step(3, esc(LD.poly.title), "<p>" + esc(LD.poly.note) + "</p>\n" + itemList(LD.poly.items));
  const s4 = step(4, esc(LD.rashtriya.title), itemList(LD.rashtriya.items));
  const s5 = step(5, "दुनिया के 10 नामी फैशन संस्थान",
    "<p>ये विदेश और भारत की 3 से 4 साल की डिग्री हैं। दाख़िले की शर्तें और फीस उनके अपने पन्ने पर देखो।</p>\n" +
    '<ol class="ld-world">\n' + VM.SCHOOLS.map(x => "<li><b>" + esc(x.full) + "</b>: " + esc(x.place) + " · " + esc(x.rank) + "<br>" + extA(x.url, "आधिकारिक पन्ना") + "</li>").join("\n") + "\n</ol>\n" +
    '<p><a href="#tg-vishwa">🌍 ऊपर के चार्ट में देखो कि वे पहले साल में क्या पढ़ाते हैं</a></p>\n');
  return h2c("🎓", "आगे की पढ़ाई: अगली सीढ़ी", "tg-aage") +
    '<section class="lsn-sec ld-sec">\n<p>यह कोर्स पहली सीढ़ी है। आगे पढ़ना चाहो, तो ये सरकारी और नामी रास्ते हैं।</p>\n' +
    '<ol class="ld">\n' + s1 + s2 + s3 + s4 + s5 + "</ol>\n" +
    '<p class="ld-note">हर कड़ी आधिकारिक पन्ने की है। जानकारी ' + esc(VM.CHECKED) + " की है: दाख़िले से पहले ख़ुद जाँचें।</p>\n</section>\n";
}
const VM_CSS =
  ".vm-stats{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}" +
  ".vm-stat{flex:1 1 140px;background:#F5F7FA;border:2px solid #E2E8F0;border-radius:12px;padding:12px;text-align:center}" +
  ".vm-stat b{display:block;font-size:26px;color:#0B1F3A;line-height:1.2}.vm-stat span{display:block;font-size:16px;color:#1565C0;font-weight:600}" +
  ".vm-hint{font-size:16px;color:#1565C0;margin:6px 0}" +
  ".vm-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;border:2px solid #E2E8F0;border-radius:12px;background:#fff;margin:8px 0 10px}" +
  ".vm{border-collapse:separate;border-spacing:0;min-width:740px;width:100%;font-size:16px}" +
  ".vm th,.vm td{border-bottom:1px solid #E2E8F0;padding:8px 6px;text-align:center;vertical-align:middle}" +
  ".vm thead th{background:#0B1F3A;color:#fff;font-weight:700}" +
  ".vm .vm-tp{position:sticky;left:0;z-index:2;text-align:left;min-width:124px;max-width:160px;background:#fff;color:#0B1F3A;font-weight:700;line-height:1.4;box-shadow:2px 0 0 #E2E8F0}" +
  ".vm thead .vm-tp{background:#0B1F3A;color:#F9A825;z-index:3}" +
  ".vm-sc{width:38px;height:132px;padding:6px 2px}.vm-sc span{display:inline-block;writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;font-size:16px}" +
  ".vm-y{color:#0B1F3A;font-size:20px}.vm-n{color:#B8C2D0;font-size:18px}" +
  ".vm tbody tr:nth-child(even) td,.vm tbody tr:nth-child(even) .vm-tp{background:#F5F7FA}" +
  ".vm .vm-ct{width:62px;min-width:62px}.vm td.vm-ct b{display:block;font-size:20px;color:#0B1F3A}.vm-bar{display:block;width:44px;height:8px;margin:4px auto 0;background:#E2E8F0;border-radius:4px;overflow:hidden}.vm-bar i{display:block;height:100%;background:#1565C0;border-radius:4px}" +
  ".vm td.vm-ac,.vm td.vm-ct{border-right:2px solid #E2E8F0}" +
  ".vm .vm-ac{text-align:left;min-width:150px;max-width:190px}.vm-ac span{display:block;font-size:16px;line-height:1.5}" +
  ".vm-ok{color:#2E7D32;font-weight:700}.vm-few{color:#8A5A00;font-weight:700}.vm-aage{color:#8A5A00;font-weight:700}" +
  ".vm-key{font-size:16px;line-height:1.7;color:#0B1F3A}" +
  ".vm-ev{border:2px solid #E2E8F0;border-radius:12px;background:#F5F7FA;margin:12px 0}.vm-ev summary{cursor:pointer;padding:12px 14px;font-size:18px;font-weight:800;color:#0B1F3A}" +
  ".vm-ev ol{margin:0 14px 10px;padding-left:24px}.vm-ev li{margin:0 0 12px;font-size:16px;line-height:1.7}.vm-ev p{margin:0 14px 12px;font-size:16px}" +
  ".vm-ev a,.ld a{color:#1565C0;font-weight:700;word-break:break-word}" +
  ".vm-honest{background:#E8F5E9;border:2px solid #2E7D32;border-radius:12px;padding:12px 16px;margin:12px 0}.vm-honest p{margin:0 0 6px;font-size:17px}" +
  ".lsn-sec .ld{list-style:none;padding:0;margin:14px 0}.lsn-sec .ld-list,.lsn-sec .ld-world{padding-left:20px}.ld-step{display:flex;gap:12px;margin:0 0 16px}" +
  ".ld-num{flex:0 0 44px;height:44px;border-radius:50%;background:#F9A825;color:#0B1F3A;font-weight:800;font-size:22px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(11,31,58,.2)}" +
  ".ld-body{flex:1;background:#fff;border:2px solid #E2E8F0;border-left:4px solid #1565C0;border-radius:12px;padding:10px 14px}" +
  ".ld-body h3{text-align:center;color:#0B1F3A;font-size:19px;margin:4px 0 8px}.ld-body p{font-size:17px;margin:0 0 8px}" +
  ".ld-list,.ld-world{margin:6px 0 10px;padding-left:22px}.ld-list li,.ld-world li{font-size:16px;line-height:1.7;margin:0 0 10px}" +
  ".ld-honest{display:inline-block;margin-top:4px;background:#FFF8E1;border-left:4px solid #F9A825;padding:4px 8px;color:#0B1F3A}" +
  ".ld-note{font-size:16px;color:#5B6B80}" +
  "";

function buildIndex(course){
  const L = PARTS[course.part];
  const mods = [], units = [];
  L.forEach(l => { if (mods.indexOf(l.module) < 0) mods.push(l.module); if (units.indexOf(l.unit) < 0) units.push(l.unit); });
  const tMin = L.reduce((s, l) => s + l.T, 0), pMin = L.reduce((s, l) => s + l.P, 0);
  const other = COURSES[course.part === 1 ? 2 : 1];
  const chip = t => '<span style="display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.45);color:#fff;border-radius:20px;padding:7px 14px;font-size:16px;margin:4px 6px 0 0">' + t + "</span>";
  const heroImg = fs.existsSync(path.join(ROOT, "courses", course.lang, course.slug, "img", "tg-hero.webp"))
    ? '<img src="img/tg-hero.webp" width="1200" height="675" alt="' + escAttr(course.heroAlt + ": " + course.title) + '" style="display:block;width:100%;height:auto;border-radius:14px;margin:0 0 18px;box-shadow:0 6px 24px rgba(0,0,0,.35)">\n' : "";
  const hero =
    '<section style="background:linear-gradient(135deg,#0B1F3A 0%,#1565C0 100%);border-bottom:4px solid #F9A825;border-radius:14px;padding:26px 20px;margin:0 0 26px;color:#fff;text-align:center">\n' +
    '<p class="lsn-crumb" style="color:#cfe0f5;margin:0 0 10px"><a href="/courses/hi/" style="color:#F9A825">कोर्स</a> › ' + esc(course.title) + "</p>\n" + heroImg +
    '<h1 style="color:#fff;margin:0 0 6px;line-height:1.35">' + esc(course.title) + "</h1>\n" +
    '<p style="font-size:17px;color:#cfe0f5;margin:0 0 10px">' + esc(course.titleEn) + "</p>\n" +
    '<p style="font-size:19px;color:#eaf2fc;margin:0 0 12px">' + esc(course.pitch) + "</p>\n" +
    chip("📖 " + L.length + " पाठ: पढ़ाई पूरी तरह मुफ़्त") + chip("🛠️ प्रैक्टिकल उस्ताद की वर्कशॉप में") + chip("📜 प्रमाणपत्र ₹125: गोल्डन बैज के साथ") +
    chip("🌍 दुनिया के 10 नामी संस्थानों से मिलान: नीचे") + "\n" +
    '<p style="margin:18px 0 0">\n' +
    '<a href="' + fileName(L[0]) + '" style="display:inline-block;background:#F9A825;color:#0B1F3A;font-weight:bold;font-size:20px;border-radius:10px;padding:13px 22px;text-decoration:none;margin:0 10px 10px 0">🚀 पाठ 1 से पढ़ना शुरू करो</a>\n' +
    '<a href="#tg-fees" style="display:inline-block;background:transparent;color:#fff;border:2px solid #fff;font-size:18px;border-radius:10px;padding:11px 18px;text-decoration:none;margin:0 0 10px">💰 फीस चार्ट देखो</a></p>\n' +
    '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;justify-content:center">\n' +
    [mods.length + " खंड", units.length + " इकाई", L.length + " पाठ", hours(tMin + pMin) + " घंटे"].map(t =>
      '<div style="flex:1 1 120px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.35);border-radius:10px;padding:10px;text-align:center;font-size:17px;font-weight:bold">' + t + "</div>").join("\n") +
    "\n</div>\n</section>\n";

  const who = '<section class="lsn-sec">\n<h2>यह कोर्स किसके लिए है</h2>\n' +
    (course.part === 1
      ? "<p>यह कोर्स उनके लिए है जो सिलाई-कटाई सीखकर घर से या अपनी दुकान से कमाना चाहते हैं: गाँव-कस्बे के बच्चे, युवा, महिलाएँ और पहले से सिलाई करने वाले, जो अपना काम पक्का करना चाहते हैं।</p>\n"
      : "<p>यह कोर्स उनके लिए है जो सिलाई जानते हैं और अब उसे धंधा बनाना चाहते हैं: अपना बुटीक, अपनी टीम, अपना हिसाब-किताब और बैंक से कर्ज़ के लिए अपनी प्रोजेक्ट रिपोर्ट।</p>\n" +
        '<p>पहले <a href="/courses/hi/' + other.slug + '/">' + esc(other.title) + "</a> पढ़ लें, तो यह कोर्स और आसान लगेगा।</p>\n") +
    "<p><b>पढ़ाई:</b> कोई तय डिग्री ज़रूरी नहीं। कक्षा-6 तक की हिंदी पढ़ लेना काफ़ी है।</p>\n" +
    "<p><b>उम्र:</b> सिलाई का शुरुआती ज्ञान 10 साल से। हर उम्र के लिए मशीन का अलग नियम है, जो हर प्रैक्टिकल पाठ में लिखा है। असली नौकरी और पैसे वाला काम 18 साल से।</p>\n" +
    (course.part === 2 ? "<p><b>18 साल से कम:</b> असली ग्राहक वाला पायलट-काम सिर्फ़ अभिभावक की लिखित सहमति और उस्ताद की देखरेख में।</p>\n" : "") +
    "<p><b>समय:</b> कुल " + hours(tMin + pMin) + " घंटे: थ्योरी " + hours(tMin) + " घंटे और प्रैक्टिकल " + hours(pMin) + " घंटे।</p>\n</section>\n";

  const how = '<section class="lsn-sec">\n<h2>कोर्स कैसे चलता है</h2>\n<ol>' +
    "<li><b>पढ़ो:</b> हर पाठ यहीं online, मुफ़्त। हर पाठ में 5 प्रश्न और उनके उत्तर हैं। यही उस पाठ की सीख है।</li>" +
    "<li><b>करो:</b> प्रैक्टिकल उस्ताद की वर्कशॉप में। हर प्रैक्टिकल पाठ के अंत में उस्ताद 0 से 4 अंक देते हैं, और सुरक्षा में पास होना ज़रूरी है।</li>" +
    "<li><b>परीक्षा दो:</b> 120 प्रश्नों की ऑनलाइन परीक्षा, अपने डैशबोर्ड (Dashboard) से। उस्ताद की ऑफ़लाइन परीक्षा में हर पाठ के वही 5 प्रश्न आते हैं।</li>" +
    "<li><b>प्रमाण पाओ:</b> ऑनलाइन परीक्षा पास करने पर प्रमाणपत्र, जिस पर ऑनलाइन अंक होते हैं। वर्कशॉप में पूरा प्रैक्टिकल करने पर डिप्लोमा, जिसमें प्रैक्टिकल के अंक अलग खाने में होते हैं।</li>" +
    "</ol>\n</section>\n";

  const modBlocks = mods.map(m => {
    const inM = L.filter(l => l.module === m);
    const uList = UNIT_SEQ.filter(u => UNIT_INFO[u].module === m && UNIT_INFO[u].part === course.part && inM.some(l => l.unit === u));
    const inner = uList.map(u => {
      const inU = inM.filter(l => l.unit === u);
      return '<p class="ci-unit">इकाई: ' + esc(unitPage(UNIT_INFO[u].name)) + "</p>\n<ul class=\"ci-list\">\n" +
        inU.map(l => '<li class="ci-item"><a class="crs-lsn" data-num="' + l.ord + '" href="' + fileName(l) + '">पाठ ' + l.ord + ": " + esc(l.title) +
          '</a><span class="ci-min">' + (l.P > 0 ? "🛠️ प्रैक्टिकल" : "📖 पढ़ाई") + "</span></li>").join("\n") +
        "\n</ul>\n";
    }).join("");
    return '<details class="ci-part">\n<summary><span>' + esc(MODULE_NAME[m]) + '</span><span class="ci-rng">' + inM.length + " पाठ ▼</span></summary>\n" + inner + "</details>\n";
  }).join("\n");

  const parts2 = '<section class="lsn-sec">\n<h2>पूरा सिलाई कोर्स: दो भाग</h2>\n' +
    "<p>भाग-1: " + (course.part === 1 ? "<b>" + esc(course.title) + "</b> (यही)" : '<a href="/courses/hi/' + other.slug + '/">' + esc(other.title) + "</a>") + "।</p>\n" +
    "<p>भाग-2: " + (course.part === 2 ? "<b>" + esc(course.title) + "</b> (यही)" : '<a href="/courses/hi/' + other.slug + '/">' + esc(other.title) + "</a>") + "।</p>\n</section>\n";

  const body = '\n<article class="lsn-wrap ci-wrap" data-course-index="' + course.slug + '">\n' + hero + vishwaHtml(course) + ladderHtml(course) + who + how +
    h2c("📜", "प्रमाणपत्र का नमूना") +
    "<p>पूरा कोर्स पढ़कर ऑनलाइन परीक्षा पास करने पर ऐसा डिजिटल प्रमाणपत्र मिलेगा। इस पर आपका नाम, अंक, तारीख़ और जाँच के लिए अपना अलग नंबर व QR होगा। नीचे सिर्फ़ नमूना है।</p>\n" +
    certSvg(course) +
    '<p style="font-size:17px"><b>ध्यान:</b> ऊपर वाला चित्र सिर्फ़ नमूना है। यह किसी का असली प्रमाणपत्र नहीं है। असली प्रमाणपत्र परीक्षा पास करने पर ही बनता है।</p>\n' +
    h2c("💰", "फीस चार्ट", "tg-fees") + feeTable(course) +
    h2c("📚", "सभी पाठ (खंड-वार)", "tg-suchi") +
    modBlocks + "\n" + parts2 +
    '<nav class="lsn-nav"><a class="lsn-navbtn" href="/">🏠 होम</a>' +
    '<a class="lsn-navbtn lsn-next" style="background:#F9A825;border-bottom-color:#c47f12;color:#0B1F3A" href="' + fileName(L[0]) + '">पाठ 1 से शुरू करें →</a>' +
    '<a class="lsn-navbtn" href="/dashboard/">🔑 लॉगिन</a></nav>\n</article>\n';

  /* index-robot */
  const vis = visibleText(body), holes = [];
  if (/[\[\]]/.test(vis)) holes.push("square bracket");
  if (/—/.test(vis) || /—/.test(svgText(body))) holes.push("लंबी रेखा");
  for (const m of (body.match(/font-size\s*[:=]\s*"?\s*0*([0-9]{1,2})(?:\.[0-9]+)?(px|")/gi) || [])){ const n = parseInt(m.match(/([0-9]{1,2})/)[1], 10); if (n < 16) holes.push("font " + n); }
  if (/\btg\b|TG-L\d/i.test(vis)) holes.push("कूट-नाम");
  if (/undefined|NaN/.test(body)) holes.push("undefined/NaN");
  if (/\bU\d\d\b|TG-L\d{3}/.test(vis)) holes.push("पाठ या इकाई का भीतरी कोड दिखा");
  let em; const reExt = /<a\s[^>]*href="(https?:[^"]+)"[^>]*>/g;
  while ((em = reExt.exec(body)) !== null){
    const u = em[1].replace(/&amp;/g, "&");
    if (!EXT_OK.has(u)) holes.push("बिना-जाँची कड़ी " + u);
    if (!/target="_blank"/.test(em[0]) || !/rel="noopener"/.test(em[0])) holes.push("बाहरी कड़ी नई खिड़की में नहीं " + u);
  }
  const extInData = new Set(); { const re3 = /href="(https?:[^"]+)"/g; let m3; while ((m3 = re3.exec(body)) !== null) extInData.add(m3[1].replace(/&amp;/g, "&")); }
  EXT_OK.forEach(u => { if (!extInData.has(u)) holes.push("data की कड़ी पन्ने पर नहीं " + u); });
  if (holes.length){ console.error("❌ कोर्स-परिचय (" + course.slug + ") robot fail: " + holes.join(" · ")); return null; }

  const canonical = "https://acslearn.com/courses/" + course.lang + "/" + course.slug + "/";
  const desc = escAttr(course.title + ": " + L.length + " पाठों का पूरा मुफ़्त ऑनलाइन कोर्स, सरल हिंदी में। प्रैक्टिकल उस्ताद की वर्कशॉप में, परीक्षा और प्रमाणपत्र ACS से।");
  const ld = { "@context": "https://schema.org", "@type": "Course", "name": course.title, "description": course.pitch, "inLanguage": "hi",
    "isAccessibleForFree": true, "url": canonical,
    "provider": { "@type": "Organization", "name": "Applied Computer School (ACS)", "url": "https://acslearn.com" } };
  return wrapPage(body, {
    title: "<title>" + escAttr(course.title) + " | मुफ़्त ऑनलाइन कोर्स | ACS</title>\n" + '<meta name="description" content="' + desc + '">\n' +
      '<meta name="robots" content="' + ROBOTS() + '">\n<link rel="canonical" href="' + canonical + '">',
    extra: '<meta property="og:title" content="' + escAttr(course.title) + '">\n<meta property="og:description" content="' + desc + '">\n' +
      '<meta property="og:type" content="website">\n<meta property="og:url" content="' + canonical + '">\n' +
      '<script type="application/ld+json">' + JSON.stringify(ld) + "</scr" + "ipt>\n" +
      '<link rel="stylesheet" href="/assets/course-lesson.css">\n' +
      "<style>" + CENTER_CSS + VM_CSS + ".ci-list{list-style:none;padding:0;margin:8px 0 14px}.ci-item{display:flex;justify-content:space-between;gap:10px;padding:12px 4px;border-bottom:1px solid #E2E8F0;font-size:18px}" +
      ".ci-item a{color:#1565C0;text-decoration:none;font-weight:600}.ci-min{color:#2E7D32;font-size:16px;white-space:nowrap}" +
      ".ci-part{border:2px solid #E2E8F0;border-radius:12px;margin:12px 0;background:#F5F7FA}.ci-part summary{cursor:pointer;display:flex;justify-content:space-between;gap:10px;padding:14px 16px;font-size:19px;font-weight:800;color:#0B1F3A}" +
      ".ci-part[open] summary{border-bottom:2px solid #F9A825}.ci-part ul,.ci-part .ci-unit{margin-left:14px;margin-right:14px}.ci-unit{font-size:17px;font-weight:800;color:#1565C0;margin-top:14px}" +
      ".ci-rng{color:#2E7D32;font-size:17px;white-space:nowrap}.ci-part summary{list-style:none}.ci-part summary::-webkit-details-marker{display:none}" +
      ".lsn-sec ol,.lsn-sec ul{padding-left:30px}.lsn-sec li{margin:0 0 8px}</style>",
    lessonJs: false });
}

/* ---------- digest (release-मुहर) ---------- */
function contentDigest(){
  const parts = DATA_FILES.concat([VM_FILE, path.join(ROOT, "_TEMPLATE.html"), __filename]).map(f =>
    path.basename(f) + ":" + crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex"));
  return crypto.createHash("sha256").update(parts.join("\n")).digest("hex");
}
if (MODE === "digest"){ console.log(contentDigest()); process.exit(0); }
if (MODE === "release"){
  const mf = path.join(__dirname, "data", "silai_release_manifest.json");
  if (!fs.existsSync(mf)) { console.error("❌ release-mode: data/silai_release_manifest.json नहीं (Founder-मुहर के बिना release नहीं)"); process.exit(1); }
  const M = JSON.parse(fs.readFileSync(mf, "utf8"));
  if (M.founder_approved !== true) { console.error("❌ manifest में founder_approved true नहीं"); process.exit(1); }
  if (M.content_sha256 !== contentDigest()) { console.error("❌ मुहर बासी: स्वीकृति के बाद सामग्री/टेम्पलेट/generator बदला"); process.exit(1); }
}

/* ---------- मुख्य: tmp में बनाओ, जाँचो, फिर atomic promote ---------- */
const results = [];
let fail = 0;
for (const p of [1, 2]){
  const course = COURSES[p], L = PARTS[p];
  const finalDir = path.join(ROOT, "courses", course.lang, course.slug);
  const tmp = finalDir + ".tmp-build";
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(tmp, { recursive: true });
  let ok = 0, wmin = 1e9, wmax = 0;
  L.forEach((l, i) => {
    const b = buildLesson(course, l, L[i - 1] || null, L[i + 1] || null);
    if (!b) { fail++; return; }
    fs.writeFileSync(path.join(tmp, fileName(l)), b.page, "utf8");
    ok++; wmin = Math.min(wmin, b.words); wmax = Math.max(wmax, b.words);
  });
  const idx = buildIndex(course);
  if (!idx) fail++; else fs.writeFileSync(path.join(tmp, "index.html"), idx, "utf8");
  results.push({ course, finalDir, tmp, ok, wmin, wmax });
}
function abort(msg){
  console.error("❌ " + msg + " (tmp हटाए, पुराना output अछूता)");
  results.forEach(r => fs.rmSync(r.tmp, { recursive: true, force: true }));
  process.exit(1);
}
if (fail) abort("check-robot fail: " + fail);

/* post-build जाँच */
for (const r of results){
  const names = fs.readdirSync(r.tmp).filter(f => /\.html$/.test(f));
  const want = PARTS[r.course.part].length + 1;
  if (names.length !== want) abort(r.course.slug + ": पन्ना-गिनती " + names.length + " (" + want + " चाहिए)");
  const set = {}; names.forEach(n => { set[n] = 1; });
  for (const n of names){
    const h = fs.readFileSync(path.join(r.tmp, n), "utf8");
    const a = h.indexOf(S_MARK), b = h.indexOf(E_MARK);
    if (a < 0 || b < 0) abort(n + ": PAGE-CONTENT निशान नहीं");
    const bc = h.slice(a, b);
    if (/<script\b/i.test(bc)) abort(n + ": content में <script>");
    if (/\son[a-z]+\s*=/i.test(bc)) abort(n + ": content में on*-attribute");
    let m; const re = /href="(tg-[^"#]+\.html)(#[^"]*)?"/g;
    while ((m = re.exec(bc)) !== null) if (!set[m[1]]) abort(n + ": मरी-href " + m[1]);
    const re2 = /href="\/courses\/hi\/(silai-[a-z-]+)\/"/g;
    while ((m = re2.exec(bc)) !== null) if (m[1] !== COURSES[1].slug && m[1] !== COURSES[2].slug) abort(n + ": अनजान कोर्स-कड़ी " + m[1]);
    if (h.indexOf('name="robots" content="' + ROBOTS()) < 0) abort(n + ": robots-meta mode से बेमेल");
  }
}
/* promote */
for (const r of results){
  const bak = r.finalDir + ".bak-swap";
  fs.rmSync(bak, { recursive: true, force: true });
  const hadOld = fs.existsSync(r.finalDir);
  try {
    if (hadOld) fs.renameSync(r.finalDir, bak);
    fs.renameSync(r.tmp, r.finalDir);
  } catch (e){
    if (hadOld && !fs.existsSync(r.finalDir) && fs.existsSync(bak)) try { fs.renameSync(bak, r.finalDir); } catch (_){}
    abort("promote-त्रुटि: " + e.message);
  }
  const bi = path.join(bak, "img"), fi = path.join(r.finalDir, "img");
  if (fs.existsSync(bi) && !fs.existsSync(fi)) fs.renameSync(bi, fi);
  fs.rmSync(bak, { recursive: true, force: true });
  console.log("✅ " + r.course.slug + ": " + r.ok + " पाठ + परिचय (शब्द " + r.wmin + " से " + r.wmax + ")");
}
console.log("🏁 सिलाई generator " + VER + " · mode=" + MODE + (MODE === "preview" ? " (noindex)" : "") + " · कुल " + (PARTS[1].length + PARTS[2].length + 2) + " पन्ने");
