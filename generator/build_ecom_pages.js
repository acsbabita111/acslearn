/* ============================================================
   build_ecom_pages.js — ACS ई-कॉमर्स मास्टरी (SE009) पाठ-पेजों का generator (परत-4)
   v1.1-ब · 01-Dec-2026 शाम (Founder: "सब बीमारी को खतम करना है"): कोर्स-घर के खंड-dropdown में "पाठ 1-12" खुलने पर
               उल्टा घूम जाता था। अब गिनती अलग <span class="ci-rng"> में, सिर्फ़ ▼ घूमता है (वेल्डिंग जैसा)।
               सिर्फ़ कोर्स-घर बदला; पाठ-पन्ने byte-वैसे ही (इसलिए पन्नों पर छपी मुहर नहीं बदली)।
   v1.1 · 01-Dec-2026 (Founder, 30-Nov: "डिजिटल मित्र जैसा ही सभी हुनर कोर्स"; DCA के बाद तय क्रम में दूसरा कोर्स):
     build_dca_pages.js v1.1 वाले वही चार बदलाव:
     1. पाठ के ऊपर डिजिटल मित्र जैसी 3-बटन पंक्ति: सुनो (बाएँ) | कोर्स-परिचय (बीच) | सभी पाठ (दाएँ, dropdown)।
        पहले का अलग "इस खंड के सब पाठ" डिब्बा इसी dropdown में गया (वही कड़ियाँ: इस खंड के पाठ + पूरी सूची)।
     2. पाठ-फ़ोटो की जगह: img/ecm-NNN.webp मौजूद हो तभी पाठ में फ़ोटो लगती है। फ़ाइल न हो तो कुछ नहीं जुड़ता।
     3. वीडियो-खंड का पाठ अब लंबी रेखा के बिना (Founder का विराम-नियम: दिखने वाले नए पाठ में ":")।
     4. कोर्स-परिचय (index) डिजिटल मित्र जैसा: ऊपर hero (नीली पट्टी, नाम, 3 छोटे संदेश, 2 बटन, 4 गिनती-खाने;
        img/ecom-hero.webp हो तो उसकी तस्वीर भी), फिर प्रमाणपत्र का नमूना और फ़ीस-चार्ट।
        hero-चित्र (Founder ने 01-Dec को भेजा, 1200×675, 97 KB): नाप लिखा (width/height, पन्ना नीचे न कूदे),
        alt में चित्र का वर्णन, न खुले तो अपने-आप हटे। (DCA जैसा।)
        प्रमाणपत्र का नाम = courses_data.js का SE009 cert_hi/cert_en («ई-कॉमर्स में प्रमाणपत्र», पहले से t2 में यही)।
        फ़ीस-पंक्तियाँ Founder के 13-Nov नियमों से (DCA जैसी): पढ़ाई ₹0 · परीक्षा ₹0 (16-Dec-2026 से सबके लिए, पहले बैज वालों को)
        (दिन में 2 तक) · प्रमाणपत्र-PDF ₹125 (मर्ज़ी से) · केंद्र की सेवा केंद्र की सूचना से। नमूने पर practical वाली पंक्ति नहीं।
        नए हिस्सों पर अपनी जाँच: लंबी रेखा नहीं, square bracket नहीं, कोई font 16px से छोटा नहीं; fail = index नहीं बनता।
     (छूकर-जवाब वाले 5 प्रश्न पहले से हैं: ecom-progress.js, /assets/ecom_quiz/ से। वीडियो-रोबोट की सूची
      /assets/vqr/SE009/ से vqr-player.js v1.4 लगाता है; सूची न हो तो YouTube-खोज बटन जैसा था।)
   v1.0 · 18-Aug-2026
   ------------------------------------------------------------
   लोहे का नियम: कोई पाठ-पेज हाथ से न बने — सिर्फ़ यह script।
   स्रोत:  /_TEMPLATE.html (परत-2 — root मास्टर टेम्पलेट)
         + generator/data/ecom_course_data.js (परत-3 — meta, 24 खंड)
         + generator/data/ecom_lessons_kNN.js (परत-3 — md-सामग्री, 24 shard)
   चलाना: repo-रूट से → node generator/build_ecom_pages.js
          (नमूना: node generator/build_ecom_pages.js --only 74,75)
   नतीजा: /courses/hi/digital/ecom/ecm-NNN-slug.html + index.html

   पाठ-md का ढाँचा (लेखन-नियम, rc_ecom.py से मेल):
     ═══…
     # पाठ-N: शीर्षक
     ═══…
     *(ई-कॉमर्स मास्टरी · खंड-K · … · स्तर X · रास्ता Y · volatility Z)*
     ## 1. उद्देश्य … ## 10. योग्यता-जाँच (- [ ] चेकबॉक्स)
     ```svg … ``` (पाठ का अपना रेखा-चित्र — यही figure बनता है)

   check-robot (fail = पेज बनेगा ही नहीं):
   1. हर पाठ ≥ 1150 शब्द  2. ≥ 1 रेखा-चित्र (svg)
   3. दिखने वाले text में square bracket नहीं  4. कोई font-size < 16px नहीं
   5. कूट-नाम (ecm) दिखने वाले text में नहीं  6. योग्यता-जाँच ≥ 3 checkbox
   7. course-lesson.css/js कड़ी अनिवार्य
   ============================================================ */

"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const { ECOM_COURSE } = require(path.join(__dirname, "data", "ecom_course_data.js"));
const C = ECOM_COURSE;
const LESSON_SRC = {};
for (const p of C.parts){
  const sh = require(path.join(__dirname, "data", "ecom_lessons_k" + String(p.no).padStart(2, "0") + ".js"));
  Object.assign(LESSON_SRC, sh.LESSONS);
}
const TPL = fs.readFileSync(path.join(ROOT, "_TEMPLATE.html"), "utf8");

const STAMP = "01-Dec-2026";
const GEN_NOTE =
  "<!-- ⚙️ यह पेज generator से बना है (generator/build_ecom_pages.js v1.1 · " + STAMP + ") —\n" +
  "     हाथ से न बदलें। बदलाव: data/टेम्पलेट में करके generator दोबारा चलाएँ (परत-4 नियम)। -->";

/* ---------- देवनागरी → Roman slug (build_mushroom_pages से समान) ---------- */
const TR = {
  "क":"k","ख":"kh","ग":"g","घ":"gh","ङ":"n","च":"ch","छ":"chh","ज":"j","झ":"jh","ञ":"n",
  "ट":"t","ठ":"th","ड":"d","ढ":"dh","ण":"n","त":"t","थ":"th","द":"d","ध":"dh","न":"n",
  "प":"p","फ":"ph","ब":"b","भ":"bh","म":"m","य":"y","र":"r","ल":"l","व":"v","श":"sh",
  "ष":"sh","स":"s","ह":"h","ळ":"l","क़":"q","ख़":"kh","ग़":"g","ज़":"z","ड़":"r","ढ़":"rh",
  "फ़":"f","य़":"y","अ":"a","आ":"aa","इ":"i","ई":"ee","उ":"u","ऊ":"oo","ऋ":"ri","ए":"e",
  "ऐ":"ai","ओ":"o","औ":"au","ा":"a","ि":"i","ी":"i","ु":"u","ू":"u","ृ":"ri","े":"e",
  "ै":"ai","ो":"o","ौ":"au","ं":"n","ँ":"n","ः":"","्":"","़":"","ॐ":"om"
};
const CONS = "कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळक़ख़ग़ज़ड़ढ़फ़य़";
const MATRA = "ािीुूृेैोौंँः्";
function slugify(t){
  const chars = Array.from(t);
  let s = "";
  for (let i = 0; i < chars.length; i++){
    const ch = chars[i];
    if (TR[ch] === undefined){ s += ch; continue; }
    s += TR[ch];
    if (CONS.indexOf(ch) >= 0){
      const nx = chars[i+1];
      const wordEnd = (nx === undefined) || MATRA.indexOf(nx) < 0 && CONS.indexOf(nx) < 0 && TR[nx] === undefined;
      if (nx !== undefined && MATRA.indexOf(nx) < 0 && !wordEnd) s += "a";
    }
  }
  s = s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  return s || "paath";
}
function pad3(n){ return String(n).padStart(3, "0"); }
const SLUG_PIN = {};
function fileName(l){
  if (SLUG_PIN[l.num]) l.slug = SLUG_PIN[l.num];
  let base = C.code + "-" + pad3(l.num) + "-" + l.slug;
  if (base.length > 60) base = base.slice(0, 60).replace(/-$/, "");
  if (!/^[a-z0-9-]+$/.test(base)) throw new Error("slug-नियम टूटा: " + base);
  return base + ".html";
}

/* ---------- md → HTML ---------- */
function esc(t){ return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function inline(t){
  t = esc(t);
  t = t.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  t = t.replace(/\*([^*\n]+)\*/g, "<i>$1</i>");
  t = t.replace(/«([^»]+)»/g, "<b>«$1»</b>");
  t = t.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  t = t.replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, '<a href="$2">$1</a>');
  /* नंगी https-कड़ी → क्लिक-योग्य (स्रोत-खंड में) */
  t = t.replace(/(^|[\s(—])(https?:\/\/[^\s<)"।]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  return t;
}
function mdToHtml(body){
  const svgs = [];
  body = body.replace(/```svg\s*([\s\S]*?)```/g, (m, sv) => { svgs.push(sv.trim()); return "\n@@SVG" + (svgs.length-1) + "@@\n"; });
  const lines = body.split("\n");
  const out = []; let para = [], list = [], olist = [], chks = [];
  function flushPara(){ if (para.length){ out.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; } }
  function flushList(){ if (list.length){ out.push("<ul>" + list.map(x => "<li>" + inline(x) + "</li>").join("") + "</ul>"); list = []; } }
  function flushOList(){ if (olist.length){ out.push("<ol>" + olist.map(x => "<li>" + inline(x) + "</li>").join("") + "</ol>"); olist = []; } }
  function flushChks(){
    if (chks.length){
      out.push('<div class="ecm-chkbox">' + chks.map((x, i) =>
        '<label class="ecm-chk"><input type="checkbox" class="ecm-q" data-q="' + i + '"> <span>' + inline(x) + "</span></label>"
      ).join("") + "</div>");
      chks = [];
    }
  }
  function flushAll(){ flushPara(); flushList(); flushOList(); flushChks(); }
  for (let raw of lines){
    const t = raw.replace(/\s+$/,"").trim();
    if (!t){ flushAll(); continue; }
    if (/^@@SVG\d+@@$/.test(t)){ flushAll(); out.push(t); continue; }
    if (/^---+$/.test(t)){ flushAll(); continue; }
    if (/^### /.test(t)){ flushAll(); out.push("<h3>" + inline(t.replace(/^### /,"")) + "</h3>"); continue; }
    if (/^>\s?/.test(t)){ flushAll(); out.push("<blockquote>" + inline(t.replace(/^>\s?/,"")) + "</blockquote>"); continue; }
    if (/^- \[ \]\s?/.test(t) || /^☐\s?/.test(t)){ flushPara(); flushList(); flushOList(); chks.push(t.replace(/^- \[ \]\s?/,"").replace(/^☐\s?/,"")); continue; }
    if (/^- /.test(t)){ flushPara(); flushOList(); flushChks(); list.push(t.replace(/^- /,"")); continue; }
    flushList(); flushOList(); flushChks();
    para.push(t);
  }
  flushAll();
  let html = out.join("\n");
  svgs.forEach((sv, i) => { html = html.replace("@@SVG" + i + "@@", '<figure class="lsn-fig lsn-hero">' + sv + "</figure>"); });
  return html;
}

function parseLesson(n){
  const src = LESSON_SRC[String(n)];
  if (!src) return null;
  const hm = src.match(/^# पाठ-(\d+):\s*(.+)$/m);
  if (!hm || parseInt(hm[1],10) !== n) throw new Error("पाठ-" + n + ": header बेमेल");
  const title = hm[2].trim();
  const meta = (src.match(/^\*\((ई-कॉमर्स मास्टरी[^)]*)\)\*/m) || [,""])[1];
  const lv = (meta.match(/स्तर\s+([^·]+)/) || [,"—"])[1].trim();
  const pth = (meta.match(/रास्ता\s+([^·]+)/) || [,"—"])[1].trim();
  const vol = (meta.match(/volatility\s+([A-Z]+)/) || [,"LOW"])[1].trim();
  /* सारी सामग्री header/meta के बाद; ## से sections */
  const after = src.replace(/^═+\n# पाठ-\d+:.*\n═+\n/m, "").replace(/^\*\(ई-कॉमर्स मास्टरी[^)]*\)\*\s*\n/m, "");
  const parts = after.split(/^## /m).slice(1);
  const sections = parts.map(p => { const nl = p.indexOf("\n"); return { t: p.slice(0, nl).trim(), body: p.slice(nl + 1) }; });
  const words = (after.replace(/```svg[\s\S]*?```/g," ").match(/[\u0900-\u097FA-Za-z0-9]+/g) || []).length;
  const minutes = Math.max(9, Math.round(words / 110));
  return { num: n, title, level: lv, pathTag: pth, vol, sections, slug: slugify(title), minutes };
}

/* ---------- check-robot ---------- */
function visibleText(html){
  return html.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function wordCount(html){ const m = visibleText(html).match(/[\u0900-\u097FA-Za-z0-9]+/g); return m ? m.length : 0; }
function checkRobot(l, contentHtml){
  const holes = [];
  const words = wordCount(contentHtml);
  if (words < 1150) holes.push("शब्द-गिनती " + words + " (< 1150)");
  if (!/<svg[\s>]/.test(contentHtml)) holes.push("रेखा-चित्र (svg) नहीं");
  /* svg XML-वैधता (18-Aug सीख: कच्चा & व बिना-जोड़ी </g> ब्राउज़र में चित्र तोड़ते हैं) */
  (contentHtml.match(/<svg[\s\S]*?<\/svg>/g) || []).forEach((sv, i) => {
    if (/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/.test(sv)) holes.push("svg-" + (i+1) + ": कच्चा & (&amp; लिखो)");
    const open = (sv.match(/<g[\s>]/g) || []).length, close = (sv.match(/<\/g>/g) || []).length;
    if (open !== close) holes.push("svg-" + (i+1) + ": <g> " + open + " बनाम </g> " + close);
    if (/<rect[^>]*height="(2[5-9]|[3-9]\d|\d{3,})"[^>]*width="(1[5-9]\d|[2-9]\d\d)"[^>]*\/>/.test(sv)) {}
  });
  const vis = visibleText(contentHtml);
  if (/[\[\]]/.test(vis)) holes.push("दिखने वाले text में square bracket");
  const small = contentHtml.match(/font(?:-size)?\s*[:=]\s*["']?0*([0-9]{1,2})(?:\.[0-9]+)?(?:px)?["']?/gi) || [];
  for (const m of small){
    const num = parseInt(m.match(/([0-9]{1,2})(?:\.[0-9]+)?/)[1], 10);
    if (num < 16 && num > 4) holes.push("font-size " + num + " (< 16): " + m.trim());
  }
  const codeRe = new RegExp("\\b" + C.code + "\\b", "i");
  if (codeRe.test(vis)) holes.push("कूट-नाम दिखने वाले text में");
  const chkN = (contentHtml.match(/class="ecm-q"/g) || []).length;
  if (chkN < 3) holes.push("योग्यता-जाँच checkbox " + chkN + " (< 3)");
  return { words, holes };
}

/* ---------- menu (links.js से) ---------- */
function loadMenu(){
  const src = fs.readFileSync(path.join(ROOT, "assets", "links.js"), "utf8");
  const box = {};
  new Function("window", src + "; window.__L = (typeof ACS_LINKS !== 'undefined') ? ACS_LINKS : null;")(box);
  if (!box.__L || !Array.isArray(box.__L.menu)) throw new Error("links.js से menu नहीं पढ़ा गया");
  return box.__L.menu;
}
const MENU_HTML = loadMenu().map(m => '<a class="acs-mitem" href="' + m.href + '"><span class="e">' + m.icon + "</span> " + m.label + "</a>").join("\n");
const MENU_FALLBACK_JS =
  '<script>if(typeof acsOpenMenu!=="function"){window.acsOpenMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.add("open");if(s)s.classList.add("open");};window.acsCloseMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("open");};window.acsLangToggle=window.acsLangToggle||function(){};}</scr' + 'ipt>';

function PART(num){ return C.parts.find(p => num >= p.from && num <= p.to) || C.parts[C.parts.length-1]; }

function jumpList(all, cur){
  const pt = PART(cur);
  const inPart = all.filter(x => x.num >= pt.from && x.num <= pt.to);
  return inPart.map(x =>
    x.num === cur ? '<span class="lsn-jumpcur">पाठ-' + x.num + " (यही)</span>" : '<a href="' + fileName(x) + '">पाठ-' + x.num + "</a>"
  ).join(" ") + ' <a href="./">📖 पूरी सूची (' + C.totalLessons + ' पाठ)</a>';
}

/* v1.1: पाठ-फ़ोटो (डिजिटल मित्र जैसी) — फ़ाइल हो तभी; न हो तो ख़ाली (टूटी तस्वीर कभी नहीं) */
const PHOTO_DIR = path.join(ROOT, "courses", "hi", "digital", "ecom", "img");
function photoName(l){ return "ecm-" + String(l.num).padStart(3, "0") + ".webp"; }
function photoHtml(l){
  if (!fs.existsSync(path.join(PHOTO_DIR, photoName(l)))) return "";
  return '<img class="lsn-photo" src="img/' + photoName(l) + '" alt="' + esc(l.title).replace(/"/g, "&quot;") + '" loading="lazy" ' +
    'style="display:block;width:100%;height:auto;border-radius:12px;margin:0 0 16px">\n';
}

function lessonBody(l, all, prevFile, nextFile){
  const secs = l.sections.map(s =>
    '<section class="lsn-sec">\n<h2>' + esc(s.t) + "</h2>\n" + mdToHtml(s.body).trim() + "\n</section>"
  ).join("\n\n");
  const prev = prevFile ? '<a class="lsn-navbtn" href="' + prevFile + '">← पिछला पाठ</a>' : '<a class="lsn-navbtn" href="./">← कोर्स-परिचय</a>';
  const next = nextFile ? '<a class="lsn-navbtn lsn-next" href="' + nextFile + '" data-nextlsn>अगला पाठ →</a>' : '<a class="lsn-navbtn lsn-next" href="./">🎉 कोर्स-सूची पर लौटें</a>';
  const pt = PART(l.num);
  const volTxt = l.vol === "HIGH" ? "⚡ तेज़ बदलने वाला विषय (Δ) — तिमाही जाँच" : (l.vol === "MEDIUM" ? "🔄 बदल सकने वाला विषय — छमाही जाँच" : "🟢 स्थिर विषय");
  return '\n<article class="lsn-wrap" data-lsn-num="' + l.num + '">\n' +
    '<header class="lsn-head">\n' +
    '<p class="lsn-crumb"><a href="/courses/hi/">कोर्स</a> › ' + esc(C.title) + " › खंड-" + pt.no + ": " + esc(pt.name) + "</p>\n" +
    "<h1>पाठ-" + l.num + ": " + esc(l.title) + "</h1>\n" +
    '<p class="lsn-meta">पढ़ाई का समय: लगभग ' + l.minutes + " मिनट · योग्यता-स्तर: " + esc(l.level) + " · रास्ता: " + esc(l.pathTag) +
      " · " + volTxt + " · पाठ " + l.num + " / " + C.totalLessons + " · पढ़ाई पूरी तरह मुफ़्त</p>\n" +
    '<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो</button>' +
      '<a class="lsn-toolbtn" href="./">📖 कोर्स-परिचय</a>' +
      '<details class="lsn-jump"><summary>📚 सभी पाठ</summary>\n<div class="lsn-jumplist">\n' +
      jumpList(all, l.num) + "\n</div>\n</details></div>\n" +
    "</header>\n\n" +
    photoHtml(l) + secs + "\n\n" +
    '<section class="lsn-sec lsn-video">\n<h2>वीडियो (Video)</h2>\n' +
    "<p>इस पाठ का जाँचा-परखा वीडियो जल्द यहीं जुड़ेगा। तब तक दो जीवित रास्ते:</p>\n" +
    '<p class="lsn-vidrow">' +
      '<a class="lsn-vidbtn" href="https://www.youtube.com/results?search_query=' + encodeURIComponent("ई-कॉमर्स " + l.title + " हिंदी") +
        '" target="_blank" rel="noopener">🎬 YouTube पर इस पाठ के वीडियो खोजें</a> ' +
      '<a class="lsn-vidbtn lsn-vidgov" href="https://www.ondc.org" target="_blank" rel="noopener">🏛️ ONDC: सरकारी खुला e-commerce नेटवर्क</a></p>\n' +
    '<p class="lsn-vidnote">(दोनों नई खिड़की में खुलते हैं। बाहरी site है, जानकारी ख़ुद जाँचें। वीडियो बिना भी पाठ पूरा है, पढ़ाई कहीं नहीं रुकती।)</p>\n' +
    "</section>\n\n" +
    '<nav class="lsn-nav">' + prev + next + "</nav>\n</article>\n";
}

function assemble(body, meta){
  const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
  const a = TPL.indexOf(S), b = TPL.indexOf(E);
  if (a < 0 || b < 0) throw new Error("_TEMPLATE.html में PAGE-CONTENT निशान नहीं");
  let page = TPL.slice(0, a + S.length) + "\n" + body + "\n" + TPL.slice(b);
  page = page.replace(/<title>[\s\S]*?<\/title>/,
    "<title>" + meta.title + "</title>\n<meta name=\"description\" content=\"" + meta.desc + "\">\n" +
    '<meta name="robots" content="index, follow, max-image-preview:large">\n<link rel="canonical" href="' + meta.canonical + '">');
  page = page.replace("</head>",
    '<meta property="og:title" content="' + meta.title + '">\n<meta property="og:description" content="' + meta.desc + '">\n' +
    '<meta property="og:type" content="article">\n<meta property="og:url" content="' + meta.canonical + '">\n' +
    '<meta property="og:site_name" content="Applied Computer School (ACS)">\n' +
    (meta.ld ? '<script type="application/ld+json">' + JSON.stringify(meta.ld) + "</scr" + "ipt>\n" : "") +
    '<link rel="stylesheet" href="/assets/course-lesson.css">\n</head>');
  page = page.replace('<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + MENU_HTML + "\n</div>");
  page = page.replace("</body>", MENU_FALLBACK_JS + '\n<script src="/assets/course-lesson.js" defer></scr' + 'ipt>' + '\n<script src="/assets/ecom-progress.js" defer></scr' + 'ipt>\n</body>');
  if (page.indexOf('/assets/course-lesson.js') < 0 || page.indexOf('/assets/course-lesson.css') < 0) throw new Error("स्थायी-नियम भंग: course-lesson कड़ी नहीं");
  page = page.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + GEN_NOTE);
  return page;
}

function buildLessonPage(l, all, i){
  const prevFile = i > 0 ? fileName(all[i-1]) : null;
  const nextFile = i < all.length - 1 ? fileName(all[i+1]) : null;
  const body = lessonBody(l, all, prevFile, nextFile);
  const { words, holes } = checkRobot(l, body);
  if (holes.length){ console.error("❌ पाठ-" + l.num + " check-robot fail:"); holes.forEach(h => console.error("   • " + h)); return null; }
  const canonical = "https://acslearn.com/courses/" + C.lang + "/" + C.slug + "/" + fileName(l);
  const ld = { "@context":"https://schema.org", "@type":"LearningResource", "name":"पाठ-"+l.num+": "+l.title,
    "description": l.title + " — " + C.title + " (मुफ़्त हिंदी पाठ)", "inLanguage":"hi","isAccessibleForFree":true,
    "learningResourceType":"Lesson","url":canonical,
    "isPartOf":{ "@type":"Course","name":C.title,"description":C.tagline,
      "provider":{ "@type":"Organization","name":"Applied Computer School (ACS)","url":"https://acslearn.com" } } };
  return { page: assemble(body, { title: "पाठ-" + l.num + ": " + l.title + " | " + C.title + " | ACS",
    desc: l.title + " — मुफ़्त हिंदी पाठ, " + C.title + " (ACS)। कक्षा-6 स्तर की सरल भाषा में।", canonical, ld }), words };
}

function buildIndex(all){
  const have = {}; all.forEach(l => have[l.num] = l);
  function partBlock(pt){
    const items = [];
    for (let n = pt.from; n <= pt.to; n++){
      const l = have[n];
      if (l) items.push('<li class="ci-item"><a class="ecm-lsn" data-num="' + l.num + '" href="' + fileName(l) + '">पाठ-' + l.num + ": " + esc(l.title) + '</a><span class="ci-min">' + l.minutes + " मिनट</span></li>");
      else items.push('<li class="ci-item"><span class="ecm-lsn ecm-soon">पाठ-' + n + '</span><span class="ci-min">जल्द जुड़ेगा</span></li>');
    }
    return '<details class="ci-drop" data-from="' + pt.from + '" data-to="' + pt.to + '">\n' +
      '<summary><span>खंड-' + pt.no + ": " + esc(pt.name) + '</span><span class="ci-rng">पाठ ' + pt.from + "-" + pt.to + ' <span class="ci-arrow">▼</span></span></summary>\n' +
      '<ul class="ci-list">\n' + items.join("\n") + '\n</ul>\n</details>\n\n';
  }
  const hero = heroBlock(fileName(all[0])), certFee = certFeeBlock();
  checkNewIndexParts(hero + certFee);
  const body = '\n<article class="lsn-wrap ci-wrap" data-ecm-index>\n' +
    '<style>.ci-drop>summary .ci-rng{flex:0 0 auto;color:#F9A825;font-size:18px;white-space:nowrap}.ci-drop>summary .ci-rng .ci-arrow{display:inline-block}</style>\n' +   /* 01-Dec शाम: पाठ-गिनती सीधी, बस ▼ घूमे */
    hero +
    '<section class="lsn-sec">\n<h2>यह कोर्स किसके लिए है</h2>\n' +
    "<p>यह कोर्स उनके लिए है जो अपना सामान online बेचना चाहते हैं, या दुकानदारों का online-काम सँभालकर कमाना चाहते हैं — दुकानदार, कारीगर, युवा, घर से काम करने वाली महिलाएँ। पढ़ने के लिए कक्षा-6 तक की हिंदी काफ़ी है। सभी " + C.totalLessons + " पाठ पढ़ना ज़रूरी नहीं — पाँच योग्यता-स्तर हैं: Foundation (30) · Operator (60) · Specialist (120) · Professional (200) · Mastery (326)। और तीन रास्ते: रास्ता-A अपना व्यापार · रास्ता-B सेवा-सहायक · रास्ता-C पूरा।</p>\n" +
    "<p>पढ़ाई का रास्ता सीधा है — <b>पहले यहाँ मुफ़्त पढ़ो</b>, साथ-साथ छोटे-छोटे काम (काम-कार्ड) करते चलो। हर पाठ के अंत में योग्यता-जाँच के डिब्बे व अभ्यास-प्रश्न हैं। कोर्स पूरा होने पर 120-प्रश्न की ऑनलाइन परीक्षा (dashboard से) है। पास करने पर «" + CERT_HI + "» मिलता है।</p>\n" +
    '<p class="ecm-legend"><b>रंग का मतलब:</b> <span class="lg lg-done">हरा = पढ़ा और जाँच पूरी</span> · <span class="lg lg-todo">काला = अभी बाक़ी</span> · <span class="lg lg-miss">लाल = छूट गया</span></p>\n' +
    "</section>\n\n" + certFee + C.parts.map(partBlock).join("") + "</article>\n";
  const canonical = "https://acslearn.com/courses/" + C.lang + "/" + C.slug + "/";
  return assemble(body, { title: C.title + " — मुफ़्त हिंदी कोर्स (" + C.totalLessons + " पाठ) | ACS",
    desc: C.tagline + " कुल " + C.totalLessons + " पाठ, 24 खंड — पूरी तरह मुफ़्त, हिंदी में।", canonical,
    ld: { "@context":"https://schema.org","@type":"Course","name":C.title,"description":C.tagline,"inLanguage":"hi","isAccessibleForFree":true,"url":canonical,
      "provider":{ "@type":"Organization","name":"Applied Computer School (ACS)","url":"https://acslearn.com" } } });
}

/* ---------- v1.1: कोर्स-परिचय का hero, प्रमाणपत्र-नमूना, फ़ीस-चार्ट (डिजिटल मित्र जैसा) ---------- */
/* प्रमाणपत्र का नाम: courses_data.js का SE009 cert_hi/cert_en (एक चीज़ = एक जगह; dashboard का प्रमाणपत्र भी वहीं से) */
const CERT = (function(){ const w = {}; new Function("window", "self", fs.readFileSync(path.join(ROOT, "assets", "courses_data.js"), "utf8") + ";window.__S=SELF_EMP_COURSES;")(w, w);
  const c = w.__S.find(x => x && x.id === C.id); if (!c || !c.cert_hi || !c.cert_en) throw new Error("courses_data.js में " + C.id + " का cert_hi/cert_en नहीं"); return c; })();
const CERT_HI = CERT.cert_hi, CERT_EN = CERT.cert_en;
/* hero में कोर्स का नाम विराम-नियम से (लंबी रेखा की जगह ":"); बाक़ी पन्नों का C.title जैसा था */
const HERO_TITLE = C.title.replace(/\s*\u2014\s*/g, ": ");
function heroBlock(firstFile){
  const chip = t => '<span style="display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.45);color:#fff;border-radius:20px;padding:7px 14px;font-size:16px;margin:4px 6px 0 0">' + t + '</span>';
  /* hero-चित्र: img/ecom-hero.webp हो तभी (Founder का भेजा, 01-Dec: 1200×675, नाप लिखा ताकि पन्ना नीचे न कूदे) */
  const img = fs.existsSync(path.join(PHOTO_DIR, "ecom-hero.webp"))
    ? '<img src="img/ecom-hero.webp" width="1200" height="675" alt="लैपटॉप और फ़ोन पर ऑनलाइन दुकान सँभालती एक युवती, पास में पार्सल, पीछे काम करते साथी: ई-कॉमर्स कोर्स" onerror="this.remove()" style="display:block;width:100%;height:auto;border-radius:14px;margin:0 0 18px;box-shadow:0 6px 24px rgba(0,0,0,.35)">\n' : "";
  return '<section style="background:linear-gradient(135deg,#0B1F3A 0%,#1565C0 100%);border-bottom:4px solid #F9A825;border-radius:14px;padding:26px 20px;margin:0 0 26px;color:#fff">\n' +
    '<p class="lsn-crumb" style="color:#cfe0f5;margin:0 0 10px"><a href="/courses/hi/" style="color:#F9A825">कोर्स</a> › ' + esc(HERO_TITLE) + '</p>\n' + img +
    '<h1 style="color:#fff;margin:0 0 6px;line-height:1.35">' + esc(HERO_TITLE) + '</h1>\n' +
    '<p style="font-size:17px;color:#cfe0f5;margin:0 0 10px">E-Commerce Mastery</p>\n' +
    '<p style="font-size:19px;color:#eaf2fc;margin:0 0 12px">WhatsApp से Amazon तक, गाँव की दुकान से विश्व-बाज़ार तक: अपना सामान online बेचना, या दुकानदारों का online-काम सँभालकर कमाना। फ़ोटो, लिस्टिंग, WhatsApp Business, Meesho, Flipkart, ONDC, पैसे का हिसाब और सुरक्षा, कक्षा-6 की हिंदी में।</p>\n' +
    chip("📖 " + C.totalLessons + " पाठ: पूरी तरह मुफ़्त") + chip("📝 120-प्रश्न online परीक्षा: मुफ़्त (ईमेल से रजिस्ट्रेशन)") + chip("📜 प्रमाणपत्र ₹125: गोल्डन बैज के साथ") + "\n" +
    '<p style="margin:18px 0 0">\n' +
    '<a href="' + firstFile + '" style="display:inline-block;background:#F9A825;color:#0B1F3A;font-weight:bold;font-size:20px;border-radius:10px;padding:13px 22px;text-decoration:none;margin:0 10px 10px 0">🚀 पाठ-1 से पढ़ना शुरू करो</a>\n' +
    '<a href="#ecom-fees" style="display:inline-block;background:transparent;color:#fff;border:2px solid #fff;font-size:18px;border-radius:10px;padding:11px 18px;text-decoration:none;margin:0 0 10px">💰 फ़ीस चार्ट देखो</a></p>\n' +
    '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px">\n' +
    [C.parts.length + " खंड", C.totalLessons + " पाठ", (C.totalLessons * 5).toLocaleString("en-IN") + " अभ्यास-सवाल", "कक्षा-6 हिंदी · बिना login"].map(t =>
      '<div style="flex:1 1 120px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.35);border-radius:10px;padding:10px;text-align:center;font-size:17px;font-weight:bold">' + t + '</div>').join("\n") + '\n' +
    '</div>\n</section>\n\n';
}
const PILL = t => '<h2 style="text-align:center;border-left:0;padding-left:0;margin:34px 0 14px"><span style="display:inline-block;background:#0B1F3A;color:#F9A825;border:2px solid #F9A825;border-radius:999px;padding:10px 26px;font-size:20px;box-shadow:0 3px 10px rgba(11,31,58,.25)">' + t + '</span></h2>\n';
function certFeeBlock(){
  const tx = (x, y, size, t, o) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '"' + (o || "") + '>' + t + '</text>';
  const svg = '<svg viewBox="0 0 800 566" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="प्रमाणपत्र का नमूना (SAMPLE)" style="display:block;width:100%;height:auto">' +
    '<rect x="0" y="0" width="800" height="566" fill="#F5F7FA"/><rect x="14" y="14" width="772" height="538" fill="#ffffff" stroke="#0B1F3A" stroke-width="3"/>' +
    '<rect x="24" y="24" width="752" height="518" fill="none" stroke="#F9A825" stroke-width="2"/>' +
    tx(400, 66, 22, "FFGPMTrust · Applied Computer School (ACS)", ' font-weight="bold" fill="#0B1F3A"') +
    tx(400, 92, 16, "जारीकर्ता: FFGPMTrust · प्रशिक्षण-साझेदार: ACS (acslearn.com)", ' fill="#1565C0"') +
    tx(400, 132, 24, "ऑनलाइन कोर्स-पूर्णता प्रमाणपत्र", ' font-weight="bold" fill="#1565C0"') +
    tx(400, 156, 16, "Online Course Completion Certificate", ' fill="#1565C0"') +
    tx(400, 196, 18, "प्रमाणित किया जाता है कि", ' fill="#0B1F3A"') +
    tx(400, 232, 22, "__________ (विद्यार्थी का नाम) __________", ' font-weight="bold" fill="#1565C0"') +
    tx(400, 266, 17, "ने " + C.totalLessons + " पाठों का यह कोर्स पढ़कर ऑनलाइन परीक्षा में ____% अंक पाए:", ' fill="#0B1F3A"') +
    tx(400, 304, 26, CERT_HI, ' font-weight="bold" fill="#0B1F3A"') +
    tx(400, 330, 17, CERT_EN, ' fill="#0B1F3A"') +
    tx(400, 368, 16, "जारी: __.__.____ · ऑनलाइन जाँच मान्य: __.__.____ तक (5 साल)", ' fill="#2E7D32"') +
    tx(400, 396, 16, "प्रमाणपत्र-संख्या: ACS-CC-____-______ · यह सरकारी प्रमाणपत्र नहीं है।", ' fill="#0B1F3A"') +
    '<rect x="640" y="420" width="96" height="96" fill="none" stroke="#0B1F3A" stroke-width="2"/>' + tx(688, 474, 18, "QR", ' fill="#0B1F3A"') + tx(688, 532, 16, "जाँच-QR (यहाँ)", ' fill="#0B1F3A"') +
    '<line x1="70" y1="492" x2="300" y2="492" stroke="#0B1F3A" stroke-width="2"/>' + tx(185, 516, 16, "अधिकृत हस्ताक्षर (FFGPMTrust)", ' fill="#0B1F3A"') +
    '<text x="400" y="330" text-anchor="middle" font-size="110" font-weight="bold" fill="#1565C0" opacity="0.14" transform="rotate(-24 400 300)">नमूना SAMPLE</text></svg>';
  const td = 'style="padding:10px;border:1px solid #c9d4e4"';
  return '<section class="lsn-sec">\n' +
    PILL("📜 प्रमाणपत्र का नमूना") +
    "<p>पूरा कोर्स पढ़कर ऑनलाइन परीक्षा पास करने पर ऐसा डिजिटल प्रमाणपत्र मिलेगा: <b>" + CERT_HI + "</b> (" + CERT_EN + ")। इस पर आपका नाम, अंक, जारी होने की तारीख़, और जाँच (verify) के लिए अपना अलग नंबर व QR होगा। जारी होने से 5 साल तक दुनिया में कहीं से भी ऑनलाइन असली-नक़ली जाँचा जा सकेगा। नीचे सिर्फ़ नमूना है।</p>\n" +
    '<div style="max-width:760px;margin:14px auto;border:1px solid #c9d4e4;border-radius:10px;overflow:hidden;background:#fff">\n' + svg + '\n</div>\n' +
    '<p style="font-size:16px"><b>ध्यान:</b> ऊपर वाला चित्र सिर्फ़ नमूना (sample) है। यह किसी का असली प्रमाणपत्र नहीं है। असली प्रमाणपत्र परीक्षा पास करने पर ही बनता है।</p>\n' +
    "<p><b>practical अलग है:</b> ऑनलाइन परीक्षा पास करने पर ऊपर वाला प्रमाणपत्र मिलता है। किसी ACS केंद्र पर practical (हाथ से काम) अलग सेवा है। उसकी जानकारी केंद्र देगा।</p>\n" +
    PILL("💰 फ़ीस चार्ट").replace("<h2 ", '<h2 id="ecom-fees" ') +
    '<table style="width:100%;border-collapse:collapse;font-size:17px">\n' +
    '<tr style="background:#0B1F3A;color:#fff"><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">क्या</th><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">फ़ीस</th></tr>\n' +
    "<tr><td " + td + ">सभी " + C.totalLessons + " पाठ online पढ़ना + हर पाठ के 5 अभ्यास-सवाल</td><td " + td + "><b>₹0: पूरी तरह मुफ़्त</b>, बिना login भी</td></tr>\n" +
    "<tr><td " + td + ">ऑनलाइन परीक्षा (120 प्रश्न; एक दिन में 2 परीक्षाएँ तक)</td><td " + td + "><b>₹0: सबके लिए मुफ़्त</b>। बस ईमेल से रजिस्ट्रेशन चाहिए। (" +
      '<a href="/dashboard/" style="color:#1565C0;font-weight:700;text-decoration:underline">ACS-ID से login</a> करके)</td></tr>\n' +
    "<tr><td " + td + ">डिजिटल प्रमाणपत्र-PDF (" + CERT_HI + ", QR-जाँच सहित), परीक्षा पास करने के बाद</td><td " + td + "><b>₹125</b>: मर्ज़ी हो तो लें। इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है। न लें, तो भी पढ़ाई मुफ़्त रहती है।<br><b>रजिस्ट्रेशन ज़रूरी है।</b> रजिस्ट्रेशन के लिए " +
      '<a href="/join.html" style="display:inline-block;margin-top:6px;background:#2E7D32;color:#fff;font-weight:700;border-radius:8px;padding:7px 14px;text-decoration:none">📝 यहाँ क्लिक / टच करें</a></td></tr>\n' +
    "<tr><td " + td + ">केंद्र पर offline प्रशिक्षण (practical)</td><td " + td + ">Paid: राशि केंद्र की सूचना से (ACS-न्यूनतम नियम लागू)</td></tr>\n" +
    "</table>\n" +
    '<p style="font-size:16px">नियम सीधा है: <b>पढ़ना सबके लिए मुफ़्त</b>। पैसा दो जगह लगता है: प्रमाणपत्र-PDF लेने पर (₹125; इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है), और केंद्र की सेवा लेने पर। परीक्षा मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए।</p>\n' +
    "</section>\n\n";
}
/* नए हिस्सों की अपनी जाँच (fail = index नहीं बनता) */
function checkNewIndexParts(html){
  const vis = html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
  const holes = [];
  if (vis.indexOf("—") >= 0) holes.push("लंबी रेखा");
  if (/[\[\]]/.test(vis)) holes.push("square bracket");
  (html.match(/font(?:-size)?\s*[:=]\s*"?0*([0-9]{1,3})(?:\.[0-9]+)?(px|")/gi) || []).forEach(m => { const n = parseInt(m.match(/([0-9]{1,3})/)[1], 10); if (n < 16) holes.push("font " + n); });
  if (/इन्होंने अभी तक प्रैक्टिकल/.test(vis)) holes.push("practical वाली पंक्ति (17-Nov नियम)");
  if (holes.length) throw new Error("कोर्स-परिचय के नए हिस्से: " + holes.join(" · "));
}

/* ---------- मुख्य ---------- */
const args = process.argv.slice(2);
const onlyIdx = args.indexOf("--only");
const ONLY = onlyIdx >= 0 ? args[onlyIdx+1].split(",").map(Number) : null;
const ALL = [];
const MISSING = [];
for (let n = 1; n <= C.totalLessons; n++){ const l = parseLesson(n); if (l) ALL.push(l); else MISSING.push(n); }
if (MISSING.length) console.warn("⚠️ shard में सामग्री नहीं (पेज नहीं बनेंगे): " + MISSING.length + " पाठ — " + MISSING[0] + "…" + MISSING[MISSING.length-1]);
const seen = {};
ALL.forEach(l => { let f = fileName(l); if (seen[f]) { l.slug = l.slug + "-" + l.num; f = fileName(l); } seen[f] = 1; });
const outDir = path.join(ROOT, "courses", C.lang, C.slug);
fs.mkdirSync(outDir, { recursive: true });

/* पास-1: check-robot — कौन पाठ गेट पार करते हैं (मरी-कड़ी निषेध: index/nav सिर्फ़ पास वालों के बीच) */
const OK = [];
const FAILED = [];
ALL.forEach((l, i) => {
  const body = lessonBody(l, ALL, null, null);
  const { words, holes } = checkRobot(l, body);
  if (holes.length){ FAILED.push(l.num); console.error("❌ पाठ-" + l.num + " check-robot fail:"); holes.forEach(h => console.error("   • " + h)); }
  else OK.push(l);
});
/* पास-2: सिर्फ़ पास पाठों के बीच prev/next व jump */
let ok = 0, fail = FAILED.length;
OK.forEach((l, i) => {
  if (ONLY && ONLY.indexOf(l.num) < 0) return;
  const built = buildLessonPage(l, OK, i);
  if (!built){ fail++; return; }
  fs.writeFileSync(path.join(outDir, fileName(l)), built.page, "utf8");
  console.log("✅ पाठ-" + l.num + " → " + fileName(l) + " (" + built.words + " शब्द)");
  ok++;
});
if (!ONLY){ fs.writeFileSync(path.join(outDir, "index.html"), buildIndex(OK), "utf8"); console.log("✅ कोर्स-परिचय → index.html (" + OK.length + " पाठ जीवित, " + (FAILED.length + MISSING.length) + " \"जल्द जुड़ेगा\")"); }
if (FAILED.length) console.warn("⚠️ check-robot fail (पेज नहीं बने, index पर \"जल्द जुड़ेगा\"): " + FAILED.join(","));
console.log("---- कुल: " + ok + " ✅ · " + fail + " ❌ · अनुपस्थित " + MISSING.length + " ----");
if (fail) process.exit(1);
/* 11-Nov-2026 (SEO): अंतिम SEO-परत : छोटा शीर्षक, पेज-विशेष description, attribute-escape (नियम lib_seo_hunar.js) */
require("./build_seo_meta.js").run({ quiet: true });
