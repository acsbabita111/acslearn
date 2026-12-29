/* ============================================================
   build_udyam_intro_pages.js — उद्यम-परिचय पेजों का generator (परत-4)
   v1.1 · 27-Jul-2026 (45MB-फ़ाइल-विभाजन — GitHub-अपलोड-सीमा के कारण data अब
   24 MG-टुकड़ों + 1 साझा-फ़ाइल में; पुराना: v1.0 · 22-Jul-2026)
   ------------------------------------------------------------
   लोहे का नियम: कोई परिचय-पेज हाथ से न बने — सिर्फ़ यह script (परत-4)।
   स्रोत: /_TEMPLATE.html (परत-2 — root मास्टर टेम्पलेट)
        + generator/data/udyam_intro_shared.js (LEAD + MG_INTRO)
        + generator/data/udyam_intro_mg01.js ... mg24.js (24 MG-टुकड़े — हर एक का
          अपना UDYAM_INTRO-हिस्सा; हर फ़ाइल के अंत में 🔮 भविष्य-स्लॉट — नए उद्यम
          हमेशा यहीं जोड़े जाएँ, कोई संख्या-सीमा नहीं)
   चलाना: repo-रूट से → node generator/build_udyam_intro_pages.js
   नतीजा: /udyam/[slug].html (SEO-नामकरण नियम — v2.4-क8 का url-नियम इसी से भरेगा)

   v1.2 (30-Nov-2026, Founder: "सभी होल बंद करो"): पढ़ने वाले पाठ में लंबी रेखा (— –) नहीं। data-फ़ाइलें lib_nodash.js से एक बार साफ़,
   पन्ने पर फिर वही नियम, और रोबोट-जाँच 6: पन्ने के दिखने वाले पाठ, title, meta और JSON-LD में एक भी रेखा = पन्ना नहीं बनेगा।
   check-robot (fail = पेज नहीं बनेगा):
   1. शब्द-गिनती 3800 से 4800 के बीच (Founder-निर्देश 24-Jul-2026 तीसरा दौर: ऊपरी-सीमा
      4200→4800 बढ़ाई गई, ताकि हर परिचय-पेज को ज़्यादा विस्तृत, संपूर्ण content मिल सके —
      बाज़ार-आँकड़े · सुरक्षा-आँकड़े · माँग-संख्या · मिलते-जुलते धंधे — चार नए data-सेक्शन जुड़े)
   2. ≥ 2 रेखा-चित्र (svg) अनिवार्य (पहले ≥1 था — अब L-सीढ़ी + कम-से-कम 1 डेटा-चार्ट)
   3. दिखने वाले text में square bracket नहीं — सिर्फ़ गोल ( )
   4. कोई font-size 16px से नीचे नहीं
   5. हर बाहरी कड़ी (Wikipedia/बड़े-नाम/शोध-स्रोत) के पास "बाहरी site" verify-नोट अनिवार्य
   ============================================================ */
"use strict";
const fs = require("fs");
const path = require("path");
const { noDashHtml, dashesInReaderText } = require("./lib_nodash.js");   /* v1.1: दोनों helper अब lib में (एक चीज़ = एक जगह) */

const ROOT = path.join(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");

/* ---------- 24 MG-टुकड़े + साझा-फ़ाइल जोड़ना (v1.1 विभाजन) ---------- */
const { LEAD, MG_INTRO } = require(path.join(DATA_DIR, "udyam_intro_shared.js"));
/* 29-Nov-2026 (सेक्टर-सुधार): सेक्टर-परिचय में "N अलग-अलग उद्यम" की गिनती हाथ की नहीं, कार्ड-सूची से (assets/udyam_data.js) */
const CARD_MG = {};
new Function(fs.readFileSync(path.join(ROOT, "assets/udyam_data.js"), "utf8") + ";return ALL_SECTORS;")().forEach((c) => { CARD_MG[c.mg] = (CARD_MG[c.mg] || 0) + 1; });
const liveBody = (g, body) => String(body || "").replace(/\d+ अलग-अलग उद्यम/g, (CARD_MG[g] || 0) + " अलग-अलग उद्यम");
const UDYAM_INTRO = {};
for (let mg = 1; mg <= 24; mg++) {
  const mgTag = String(mg).padStart(2, "0");
  const piece = require(path.join(DATA_DIR, "udyam_intro_mg" + mgTag + ".js"));
  Object.assign(UDYAM_INTRO, piece);
}

/* v1.2 (04-Aug-2026, नाम-टक्कर SEO-सुधार): एक ही नाम दो MG में हो तो
   title/description/h1/og/JSON-LD में MG-संदर्भ जुड़े — MG-नाम का एकमात्र
   घर assets/mg_names.js (एक चीज़ = एक जगह)। बाक़ी पेज byte-अछूते। */
const vm = require("vm");
const _w = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/mg_names.js"), "utf8"), { window: _w });
const MG_LABEL = _w.MG_NAMES || {};
/* नाम-टक्कर: MG-संदर्भ सिर्फ़ दोहरे नाम पर — module-स्तर helper (साझा-scope नियम v2.3) */
function seoNameOf(u){
  return u.title_hi + ((NAME_DUP[u.title_hi] > 1 && MG_LABEL[u.mg]) ? " (" + MG_LABEL[u.mg].n + " क्षेत्र)" : "");   /* 26-Nov-2026: नाम में लंबी रेखा नहीं (Founder); पहले " — <सेक्टर> क्षेत्र" था */
}
const NAME_DUP = {};
{
  const _seen = {};
  for (const _k in UDYAM_INTRO) {
    const _t = UDYAM_INTRO[_k] && UDYAM_INTRO[_k].title_hi;
    if (_t) _seen[_t] = (_seen[_t] || 0) + 1;
  }
  Object.assign(NAME_DUP, _seen);
}

const TPL = fs.readFileSync(path.join(ROOT, "_TEMPLATE.html"), "utf8");
const STAMP = "23-Jul-2026";
const GEN_NOTE =
  "<!-- ⚙️ यह पेज generator से बना है (generator/build_udyam_intro_pages.js v1.1 · " + STAMP + ") —\n" +
  "     हाथ से न बदलें। बदलाव: generator/data/udyam_intro_data.js में करके generator दोबारा चलाएँ (परत-4 नियम)। -->";

/* ---------- कार्ड के कोर्स: निकली सूची से (v1.3, 26-Nov-2026, सेक्टर-नियम v1.2) ----------
   जिस कार्ड के «सेक्टर-कार्ड» कोड पर चालू कोर्स हैं (assets/courses_data.js), वे सब यहाँ अपने-आप आते हैं:
   एक कोर्स = पहले जैसा एक बटन; कई कोर्स = हर कोर्स का अपना बटन; बहुत (12 से ज़्यादा) = सूची के पन्ने का एक बटन।
   जिस कार्ड का अपना कोर्स नहीं, वहाँ udyam_data.js की "संबंधित कोर्स" कड़ी (course) पहले जैसी। */
const LIBS = require("./lib_sector.js");
const _D = LIBS.load(ROOT), _X = LIBS.derive(_D);
function loadCourses(n){
  const e = _X.card[n], c = _X.byN[n], ptr = (c && c.course) ? c.course : null;
  if (!e) return ptr ? { one: ptr } : null;
  if (e.l) return { list: e.l, k: e.k };
  if (e.c.length === 1) return { one: (ptr && LIBS.normUrl(ptr) === e.c[0][3]) ? ptr : e.c[0][3] };
  return { many: e.c.map((x) => ({ name: x[1], url: x[3] })) };
}

/* ---------- menu (links.js से — build_course_pages.js जैसा पैटर्न) ---------- */
function loadMenu(){
  const src = fs.readFileSync(path.join(ROOT, "assets", "links.js"), "utf8");
  const box = {};
  new Function("window", src + "; window.__L = (typeof ACS_LINKS !== 'undefined') ? ACS_LINKS : null;")(box);
  if (!box.__L || !Array.isArray(box.__L.menu)) throw new Error("links.js से menu नहीं पढ़ा गया");
  return box.__L.menu;
}
const MENU = loadMenu();
const MENU_HTML = MENU.map(m =>
  '<a class="acs-mitem" href="' + m.href + '"><span class="e">' + m.icon + "</span> " + m.label + "</a>"
).join("\n");
const MENU_FALLBACK_JS =
  '<script>if(typeof acsOpenMenu!=="function"){window.acsOpenMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.add("open");if(s)s.classList.add("open");};window.acsCloseMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("open");};window.acsLangToggle=window.acsLangToggle||function(){};}</scr' + 'ipt>';

/* ---------- सहायक ---------- */
function visibleText(html){
  return html
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
function wordCount(html){
  const t = visibleText(html);
  return t ? t.split(" ").length : 0;
}

const SEC_LABELS = [
  ["parichay", "परिचय"],
  ["outlook", "2026 का नज़ारा (Outlook)"],
  ["bazar", "बाज़ार-आँकड़े (Market Size व Growth)"],
  ["trends", "रुझान (Trends)"],
  ["leaders", "बड़े नाम (Leaders: Global व India)"],
  ["lscale", "L1 से L15: निवेश-सीढ़ी"],
  ["milte", "मिलते-जुलते धंधे (तुलना)"],
  ["yogyata", "योग्यता"],
  ["asafal", "असफलता के कारण"],
  ["suraksha", "सुरक्षा-आँकड़े (दुनिया-भर की रिपोर्ट से)"],
  ["safalta", "सफलता के सूत्र"],
  ["maang", "माँग-संख्या (कितनी नौकरियाँ/मौक़े)"],
  ["yojana", "सरकारी योजनाएँ"],
  ["gyan", "ज्ञान-स्रोत"],
  ["tour", "इंडस्ट्रियल टूर (Industrial Tour)"],
  ["sandesh", "ACS का संदेश"]
];

/* ---------- check-robot ---------- */
function checkRobot(bodyHtml){
  const holes = [];
  const words = wordCount(bodyHtml);
  if (words < 3800) holes.push("शब्द-गिनती " + words + " (< 3800)");
  if (words > 4800) holes.push("शब्द-गिनती " + words + " (> 4800)");
  const svgCount = (bodyHtml.match(/<svg[\s>]/g) || []).length;
  if (svgCount < 2) holes.push("रेखा-चित्र (svg) सिर्फ़ " + svgCount + " (< 2 चाहिए)");
  const vis = visibleText(bodyHtml);
  if (/[\[\]]/.test(vis)) holes.push("दिखने वाले text में square bracket");
  const small = bodyHtml.match(/font(?:-size)?\s*:\s*0*([0-9]{1,2})(?:\.[0-9]+)?px/gi) || [];
  for (const m of small){
    const n = parseInt(m.match(/([0-9]{1,2})(?:\.[0-9]+)?px/i)[1], 10);
    if (n < 16) holes.push("font-size " + n + "px (< 16px): " + m.trim());
  }
  /* बाहरी कड़ी (target=_blank) के पास verify-नोट अनिवार्य — प्रति-कड़ी नहीं, पेज-स्तर पर कम-से-कम एक बार */
  const extLinks = (bodyHtml.match(/target="_blank"/g) || []).length;
  if (extLinks > 0 && !/बाहरी site/.test(bodyHtml)) holes.push("बाहरी-कड़ी पर verify-नोट (\"बाहरी site\") नहीं मिला");
  /* v1.3 (30-Nov-2026): भीतरी काम-काज की पंक्तियाँ पाठक तक न पहुँचें (बैच, समूह-गिनती, भीतरी कोड, नियम-संस्करण) */
  const LEAK = /\(v\d+\.\d+|\bv\d+\.\d+-?\s?क\d*|\bn\d{3,4}\b|MG-\d+|\d+\/\d+ (?:उद्यम )?पूर्ण|इस बैच|उद्यम-बैच|कुल भंडार|उद्यम-भंडार|यथावत/;
  const lk = vis.match(LEAK);
  if (lk) holes.push("भीतरी पंक्ति पाठक तक: \"" + lk[0] + "\" (" + vis.slice(Math.max(0, lk.index - 40), lk.index + 40) + ")");
  return { words, holes };
}

/* ---------- पेज-body बनाना ---------- */
/* MG-साझा-हिस्से — v1.2 (23-Jul काम-4ख ढाँचा): ये keys पहले उद्यम-विशेष (udy.parts) में खोजे जाते हैं;
   न मिलें तो MG_INTRO से (साझा-रूप) लिए जाते हैं — ताकि 24 MG × 1 रिसर्च से 950 उद्यम ढके जा सकें। */
const MG_SHARED_KEYS = [];   /* 29-Dec-2026 (Founder 22:00): सेक्टर की साझा सूची बंद। हर उद्यम की अपनी सूची: data/udyam_bade_naam.js, build_bade_naam.js इसके बाद चलाओ */

/* v1.2 (30-Nov-2026, Founder: "सभी होल बंद करो"): छोटी साझा झलक।
   पूरी साझा झलक (बाज़ार + बड़े नाम) जोड़ने से पन्ना 4,800 शब्द पार करे, या प्रविष्टि पर mg_saajha:false हो,
   तो उसी सेक्टर की उसी जाँची हुई झलक का छोटा रूप लगता है: कोई नया तथ्य नहीं, सिर्फ़ चुनाव।
   स्तर 1 से 4 (हर सूची के 5, 4, 3, 2 नाम; बाज़ार के अंक वाले अनुच्छेद 220, 170, 130, 90 शब्द तक); पहला स्तर जो 4,800 में आए।
   कोई भी स्तर न आए, तभी झलक नहीं लगती (पहले जैसा)। */
const SHARED_USED = { v: false }, SAAJHA_LVL = {};
const CHHOTA = [null, { k: 5, b: 220 }, { k: 4, b: 170 }, { k: 3, b: 130 }, { k: 2, b: 90 }];
function chhotaLeaders(html, k) {
  const out = ['<p>इस सेक्टर के कुछ जाने-माने नाम नीचे हैं: भारत, ग्लोबल साउथ और दुनिया से। यह पक्की रैंकिंग नहीं है। (बाहरी site: जानकारी ख़ुद verify करें।)</p>'];
  const re = /<ol[^>]*>[\s\S]*?<\/ol>/g; let m, last = 0, groups = 0;
  while ((m = re.exec(html)) !== null) {
    const pre = html.slice(last, m.index); last = m.index + m[0].length;
    const hm = pre.match(/(<h3[^>]*>[\s\S]*?<\/h3>|<p[^>]*>\s*<b>[^<]*<\/b>\s*<\/p>)\s*$/);
    const lis = m[0].match(/<li[\s>][\s\S]*?<\/li>/g) || []; if (!lis.length) continue;
    const kk = Math.min(k, lis.length);
    let head = hm ? hm[1] : "";
    head = head.replace(/(\d+)(\s*बड़े नाम)/, kk + "$2");
    out.push(head + m[0].match(/^<ol[^>]*>/)[0] + lis.slice(0, kk).join("") + "</ol>"); groups++;
  }
  return groups ? out.join("\n") : "";
}
function chhotaBazar(html, budget) {
  const blocks = html.match(/<p[\s>][\s\S]*?<\/p>|<div class="udy-svg-wrap"[\s\S]*?<\/div>/g) || [];
  const wc = (h) => visibleText(h).split(" ").filter(Boolean).length;
  const paras = blocks.filter((b) => /^<p/.test(b) && !/udy-note/.test(b) && /[0-9]/.test(visibleText(b)));
  const chosen = new Set(); let used = 0;
  for (const b of paras) { const w = wc(b); if (used + w <= budget) { chosen.add(b); used += w; } }
  if (!chosen.size && paras.length) chosen.add(paras.slice().sort((x, y) => wc(x) - wc(y))[0]);
  const keep = blocks.filter((b) => chosen.has(b) || /udy-note/.test(b) || /^<div class="udy-svg-wrap"/.test(b));
  return chosen.size ? keep.join("\n") : "";
}

/* CTA-बटन नियम (Founder, 23-Jul): अलग-अलग पैराग्राफ़/सेक्शन पर फैले हों, एक जगह ढेर न हों।
   key = जिस सेक्शन के ठीक बाद बटन दिखे। */
function ctaHtml(label, href, emoji){
  return '\n<p class="udy-cta-wrap"><a class="udy-cta" href="' + href + '">' + emoji + " " + label + "</a></p>\n";
}
/* 02-Dec-2026: कोष्ठक के भीतर कोष्ठक भी पूरा हटे (पहले "लेडीज़ टेलर  )" बचता था) */
function noParen(t){ let s = String(t || ""), p; do { p = s; s = s.replace(/\([^()]*\)/g, ""); } while (s !== p); return s.replace(/\s+/g, " ").trim(); }
function buildCtaAfter(n, udy, K){
  const map = {};
  map["leaders"] = ctaHtml("अपना सही उद्यम पता करने के लिए अभी टेस्ट शुरू करें", "/aptitude-test.html", "🧭");
  if (K && K.one){
    map["lscale"] = ctaHtml(noParen(udy.title_hi) + " कोर्स अभी शुरू करें", K.one, "📚");
  } else if (K && K.list){
    map["lscale"] = ctaHtml("इस उद्यम के " + K.k + " मुफ़्त कोर्स देखें", K.list, "📚");
  } else if (K && K.many){
    map["lscale"] = K.many.map((x) => ctaHtml(x.name + " (मुफ़्त कोर्स)", x.url, "📚")).join("");
  }
  map["yojana"] = ctaHtml("रजिस्ट्रेशन करें", "/join.html", "📝");
  return map;
}

function buildBody(n, udy, lvl){
  lvl = lvl || 0;
  const mg = MG_INTRO[udy.mg] || null;
  const ctaAfter = buildCtaAfter(n, udy, loadCourses(n));
  const secsHtml = SEC_LABELS.map(([key, label]) => {
    let html = udy.parts[key];
    /* 29-Nov-2026 (सेक्टर-सुधार): जिस प्रविष्टि पर mg_saajha:false हो, वह सेक्टर की साझा सूची (बाज़ार, बड़े नाम) नहीं लेती।
       ऐसा उन पन्नों पर है जो पहले बिना साझा सूची के बने थे और नए सेक्टर की सूची जुड़ने से शब्द-सीमा (4800) पार करते (suchi_factory.js) */
    if (!html && mg && MG_SHARED_KEYS.indexOf(key) >= 0 && mg[key]) {
      if (lvl === 0) html = mg[key];
      else if (CHHOTA[lvl]) html = key === "leaders" ? chhotaLeaders(mg[key], CHHOTA[lvl].k) : chhotaBazar(mg[key], CHHOTA[lvl].b);
      if (html) SHARED_USED.v = true;
    }
    if (!html) return "";
    /* 29-Nov-2026 (स्वतंत्र ऑडिट F4): saajha_srot = इस प्रविष्टि की «बाज़ार/बड़े नाम» झलक किस सेक्टर की साझा झलक है।
       उद्यम का सेक्टर बदला, पर नए सेक्टर की अपनी झलक अभी बनी नहीं: पन्ना साफ़ बताता है कि यह किस सेक्टर की है। */
    if (udy.saajha_srot && udy.saajha_srot !== udy.mg && MG_SHARED_KEYS.indexOf(key) >= 0 && udy.parts[key]) {
      const sn = (g) => ((MG_LABEL[g] && MG_LABEL[g].n) || ("सेक्टर " + g));
      html = '<p class="udy-note"><b>ध्यान दें:</b> ' + (key === "bazar"
        ? "नीचे की बाज़ार-झलक «" + sn(udy.saajha_srot) + "» सेक्टर की साझा झलक है। यह उद्यम अब «" + sn(udy.mg) + "» सेक्टर में है। उस सेक्टर की अपनी बाज़ार-झलक अभी बन रही है।"
        : "यह सूची भी «" + sn(udy.saajha_srot) + "» सेक्टर की है। «" + sn(udy.mg) + "» सेक्टर के अपने बड़े नाम अभी जुड़ रहे हैं।") + "</p>\n" + html;
    }
    const cta = ctaAfter[key] || "";
    return '<section class="udy-sec">\n<h2>' + label + "</h2>\n" + html + cta + "\n</section>";
  }).join("\n\n");

  const mgBlock = mg
    ? '<section class="udy-sec udy-mg">\n<h2>यह किस बड़े समूह (Master Group) में आता है</h2>\n' +
      "<p><b>" + mg.name + "</b></p>\n" + liveBody(udy.mg, mg.body) + "\n</section>\n\n"
    : "";

  return '\n<article class="lsn-wrap udy-wrap">\n' +
    '<header class="lsn-head">\n' +
    '<p class="lsn-crumb"><a href="/udyam/">उद्यम</a> › ' + udy.title_hi + "</p>\n" +
    "<h1>" + seoNameOf(udy) + "</h1>\n" +
    '<p class="lsn-meta">उद्यम-सूची क्रमांक ' + n + " · " + udy.title_note + " · मुफ़्त परिचय, बिना login</p>\n" +
    "</header>\n\n" +
    mgBlock + secsHtml + "\n\n" +
    '<section class="udy-sec udy-demand">\n<h2>यह उद्यम पसंद है?</h2>\n' +
    "<p>अगर यह परिचय आपको उपयोगी लगा तो हमें लिखें। हम इस उद्यम पर और content बढ़ाएँगे।</p>\n" +
    '<p><a class="lsn-vidbtn" href="https://wa.me/919431210092?text=' +
      encodeURIComponent("मुझे " + udy.title_hi.replace(/\(.*?\)/g, "").trim() + " (n" + n + ") के बारे में और जानकारी चाहिए") +
      '" target="_blank" rel="noopener">💬 WhatsApp पर लिखें</a></p>\n</section>\n\n' +
    '<nav class="lsn-nav"><a class="lsn-navbtn" href="/udyam/">← सब उद्यम</a></nav>\n' +
    "</article>\n";
}

/* ---------- मुख्य पेज-निर्माण ---------- */
function buildPage(n, udy){
  const seoName = seoNameOf(udy);
  /* v1.2: पूरी साझा झलक (स्तर 0), न समाए तो छोटी (स्तर 1 से 4), फिर भी न समाए तो झलक नहीं (स्तर 5) */
  let lvl = udy.mg_saajha === false ? 1 : 0, body, words, holes;
  for (;;) {
    SHARED_USED.v = false;
    body = buildBody(n, udy, lvl);
    ({ words, holes } = checkRobot(body));
    const over = holes.some((h) => /\(> 4800\)/.test(h));
    if (!over || !SHARED_USED.v || lvl >= CHHOTA.length) break;
    lvl++;
  }
  SAAJHA_LVL[lvl] = (SAAJHA_LVL[lvl] || 0) + 1;
  if (holes.length){
    console.error("❌ उद्यम n" + n + " check-robot fail:");
    holes.forEach(h => console.error("   • " + h));
    return null;
  }

  const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
  const a = TPL.indexOf(S), b = TPL.indexOf(E);
  if (a < 0 || b < 0) throw new Error("_TEMPLATE.html में PAGE-CONTENT निशान नहीं मिले");

  let page = TPL.slice(0, a + S.length) + "\n" + body + "\n" + TPL.slice(b);

  const canonical = "https://acslearn.com/udyam/" + udy.slug + ".html";
  const metaDesc = seoName + ": परिचय, बाज़ार, कमाई-सीढ़ी, योग्यता व सरकारी योजनाएँ, सरल हिंदी में, ACS पर मुफ़्त।";
  page = page.replace(/<title>[\s\S]*?<\/title>/,
    "<title>" + seoName + ": पूरी जानकारी | ACS</title>\n" +
    '<meta name="description" content="' + metaDesc + '">\n' +
    '<meta name="robots" content="index, follow, max-image-preview:large">\n' +
    '<link rel="canonical" href="' + canonical + '">');

  const ld = { "@context": "https://schema.org", "@type": "Article",
    "headline": seoName, "description": metaDesc, "inLanguage": "hi", "url": canonical,
    "publisher": { "@type": "Organization", "name": "Applied Computer School (ACS)", "url": "https://acslearn.com" } };
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "होम", "item": "https://acslearn.com/" },
    { "@type": "ListItem", "position": 2, "name": "उद्यम", "item": "https://acslearn.com/udyam/" },
    { "@type": "ListItem", "position": 3, "name": seoName, "item": canonical } ] };

  page = page.replace("</head>",
    '<meta property="og:title" content="' + seoName + '">\n' +
    '<meta property="og:description" content="' + metaDesc + '">\n' +
    '<meta property="og:type" content="article">\n' +
    '<meta property="og:url" content="' + canonical + '">\n' +
    '<meta property="og:site_name" content="Applied Computer School (ACS)">\n' +
    '<script type="application/ld+json">' + JSON.stringify(ld) + "</scr" + "ipt>\n" +
    '<script type="application/ld+json">' + JSON.stringify(bc) + "</scr" + "ipt>\n" +
    '<link rel="stylesheet" href="/assets/course-lesson.css">\n' +
    /* नोट (v261): नीचे का .udy-svg-wrap{340px} नियम पुराना है — /acs-style.css का
       ".udy-sec .udy-svg-wrap" graph-card (560px, बीच में, कार्ड-रूप) इसे हराता है।
       यहाँ से हटाना = 950 पेजों का regen — अगले पूर्ण-regen दौर में ही साफ़ करें। */
    "<style>.udy-svg-wrap{margin:14px 0;max-width:340px}.udy-sec h2{font-size:22px}" +
    ".udy-sec p{text-align:justify}" +
    ".udy-cmptbl{width:100%;border-collapse:collapse;margin:14px 0;font-size:17px}" +
    ".udy-cmptbl th,.udy-cmptbl td{border:1px solid #CBD5E1;padding:8px 10px;text-align:left}" +
    ".udy-cmptbl th{background:#0B1F3A;color:#F5F7FA}" +
    ".udy-note{background:#FFF8E1;border-left:4px solid #F9A825;padding:10px 14px;font-size:17px;margin:12px 0;text-align:left}" +
    ".udy-maplink{color:#2E7D32;font-weight:700;text-decoration:none}" +
    ".udy-leadlist{padding-left:30px;list-style-position:outside;margin:10px 0}" +
    ".udy-leadlist li{margin-bottom:10px;padding-left:4px;text-align:left}" +
    ".udy-cta-wrap{text-align:center;margin:26px 0}" +
    ".udy-cta{display:inline-block;background:linear-gradient(135deg,#2E7D32,#1565C0);color:#fff!important;" +
    "padding:14px 26px;border-radius:10px;font-weight:700;font-size:18px;text-decoration:none;" +
    "box-shadow:0 4px 14px rgba(0,0,0,.28)}" +
    ".udy-statcards{display:flex;flex-wrap:wrap;gap:12px;margin:16px 0}" +
    ".udy-statcard{flex:1;min-width:130px;background:#0B1F3A;color:#F5F7FA;border-radius:10px;padding:14px;text-align:center}" +
    ".udy-statcard b{display:block;font-size:23px;color:#F9A825;margin-bottom:4px}" +
    ".udy-iconrow{display:flex;gap:14px;flex-wrap:wrap;margin:16px 0}" +
    ".udy-iconitem{flex:1;min-width:100px;text-align:center;font-size:16px;background:#F5F7FA;" +
    "border-radius:10px;padding:12px}" +
    ".udy-iconitem .ic{font-size:30px;display:block;margin-bottom:6px}</style>\n</head>");
  page = page.replace('<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + MENU_HTML + "\n</div>");
  page = page.replace("</body>", MENU_FALLBACK_JS + "\n</body>");
  page = page.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + GEN_NOTE);
  /* v1.2 (30-Nov-2026): पढ़ने वाले पाठ में लंबी रेखा नहीं (Founder-नियम)। टेम्पलेट से आए पाठ (पैर की पंक्ति, पता) भी इसी नियम से;
     script, style और टिप्पणी अछूते। फिर रोबोट: पूरे पन्ने के दिखने वाले पाठ, title और meta में एक भी — या – = पन्ना नहीं बनेगा */
  page = noDashHtml(page);
  const dashLeft = dashesInReaderText(page);
  if (dashLeft.length) { console.error("❌ उद्यम n" + n + " check-robot fail:\n   • लंबी रेखा बची: " + dashLeft.slice(0, 3).join(" | ")); return null; }
  return { page, words };
}

/* ---------- चलाना ---------- */
const outDir = path.join(ROOT, "udyam");
fs.mkdirSync(outDir, { recursive: true });

let ok = 0, fail = 0;
Object.keys(UDYAM_INTRO).forEach(nStr => {
  const n = parseInt(nStr, 10);
  const udy = UDYAM_INTRO[nStr];
  const built = buildPage(n, udy);
  if (!built){ fail++; return; }
  const f = udy.slug + ".html";
  fs.writeFileSync(path.join(outDir, f), built.page, "utf8");
  console.log("✅ n" + n + " → udyam/" + f + " (" + built.words + " शब्द)");
  ok++;
});

console.log("\n— नतीजा: " + ok + " पेज बने · " + fail + " fail —");
console.log("  (साझा झलक: पूरी " + (SAAJHA_LVL[0] || 0) + " · छोटी " + [1, 2, 3, 4].map((l) => "स्तर-" + l + " " + (SAAJHA_LVL[l] || 0)).join(", ") + " · बिना झलक " + (SAAJHA_LVL[5] || 0) + ")");
if (fail) process.exit(1);
/* 11-Nov-2026 (SEO): अंतिम SEO-परत : 80 अक्षर से लंबे शीर्षक छोटे (नियम lib_seo_hunar.js का udyamTitle) */
require("./build_seo_meta.js").run({ quiet: true });
