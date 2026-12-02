/* ============================================================
   build_fwd_pages.js — SE024 चार-पहिया चालक कोर्स पाठ-पेजों का generator (परत-4)
   v1.0 · 07-Sep-2026 — build_mushroom_pages.js (v1.0) की नक़ल, SE024-रूप
   v1.2 · 01-Dec-2026 (Founder, 30-Nov: "डिजिटल मित्र जैसा ही सभी हुनर कोर्स"; क्रम में पाँचवाँ कोर्स चालक):
               DCA, ई-कॉमर्स, टू-व्हीलर और वेल्डिंग वाले वही बदलाव, पाठ का एक भी शब्द नहीं बदला:
               1. पाठ के ऊपर डिजिटल मित्र जैसी 3-बटन पंक्ति: सुनो (बाएँ) | कोर्स-परिचय (बीच) | सभी पाठ (दाएँ, dropdown)।
                  पहले का अलग "इस अध्याय के सब पाठ" डिब्बा इसी dropdown में गया (वही कड़ियाँ: अध्याय के पाठ + पूरी सूची)।
               2. पाठ-फ़ोटो की जगह: img/fwd-CC-NN.webp मौजूद हो तभी पाठ में फ़ोटो लगती है। फ़ाइल न हो तो कुछ नहीं।
               3. वीडियो-खंड, पाठ-नक़्शे की पंक्ति और लाइसेंस-खंड का शीर्षक अब लंबी रेखा के बिना;
                  YouTube-खोज में "ड्राइविंग" दो बार नहीं। वीडियो-रोबोट की सूची /assets/vqr/SE024/ से vqr-player.js v1.7
                  लगाता है (ऊपर के 3)।
               4. कोर्स-परिचय (index) डिजिटल मित्र जैसा: ऊपर hero (नीली पट्टी, नाम, 3 छोटे संदेश, 3 बटन, 4 गिनती-खाने;
                  img/fwd-hero.webp हो तो उसकी तस्वीर भी), फिर रामदीन चाचा की बात, कमाई की सीढ़ी, "किसके लिए", फ़ीस-चार्ट,
                  फिर 28 अध्याय dropdown में (पाठ-गिनती सीधी, बस ▼ घूमता है)। पढ़े पाठ हरे, छूटे लाल: fwd-progress.js।
                  इस कोर्स की ऑनलाइन परीक्षा अभी नहीं है: इसलिए प्रमाणपत्र का नमूना नहीं, फ़ीस-चार्ट में परीक्षा "जल्द"।
                  कोर्स-घर पर course-lesson.js नहीं (वेल्डिंग जैसा)।
                  नए हिस्सों पर अपनी जाँच: लंबी रेखा नहीं, square bracket नहीं, font 16px से छोटा नहीं; fail = index नहीं बनता।
   v1.3 · 01-Dec-2026 (Founder, 01-Dec: चालक की hero-फ़ोटो भेजी, "सब बीमारी को खतम करना है"):
               1. hero में Founder की फ़ोटो img/fwd-hero.webp (1200×675), alt में उसी का वर्णन।
               2. पुराना heroBanner-SVG हटा (फ़ोन पर अक्षर बहुत छोटे); कमाई की सीढ़ी अब असली HTML-कार्ड।
               3. कोर्स-परिचय पर अध्याय-नाम, अध्याय-पंक्ति और स्तर-पट्टियाँ लंबी रेखा के बिना (data नहीं बदला)।
                  रामदीन चाचा की बात में भी लंबी रेखा नहीं। पाठों के अपने नाम अलग दौर में।
   v1.4 · 02-Dec-2026 (Founder, 02-Dec: गुणवत्ता-योजना चरण-2 "अब आगे"):
               कोर्स-परिचय पर फ़ीस-चार्ट के ठीक नीचे "प्रमाणपत्र का नमूना" (सिलाई और पायथन जैसा SVG, नमूना-ठप्पे सहित)।
               परीक्षा अभी नहीं जुड़ी: इसलिए नमूने के ऊपर साफ़ लिखा है कि परीक्षा जुड़ने पर ऐसा प्रमाणपत्र मिलेगा।
               प्रमाणपत्र पर भी लिखा है कि यह सरकारी ड्राइविंग लाइसेंस नहीं है। कोई फ़ीस-वादा नहीं (₹ की जाँच वैसी ही)।
               पाठ-पन्ने अछूते (440 पन्ने byte-हूबहू)।
   ------------------------------------------------------------
   लोहे का नियम: कोई पाठ-पेज हाथ से न बने — सिर्फ़ यह script।
   स्रोत:  /_TEMPLATE.html (परत-2 — root मास्टर टेम्पलेट)
         + generator/data/fwd_course_data.js (परत-3 — meta)
         + generator/data/fwd_lessons_ch01..28.js (परत-3 — सामग्री, 440 पाठ)
   चलाना: repo-रूट से → node generator/build_fwd_pages.js
          (नमूना: node generator/build_fwd_pages.js --only 1.1,1.2)
   नतीजा: /courses/hi/four-wheeler-driver/fwd-CC-NN-slug.html
          + index.html (कोर्स-परिचय व पूरी पाठ-सूची)

   check-robot (fail = पेज बनेगा ही नहीं):
   1. हर पाठ ≥ 1200 शब्द (Addendum v6.4)
   2. हर पाठ में ≥ 1 रेखा-चित्र (svg)
   3. दिखने वाले text में square bracket नहीं — सिर्फ़ गोल ( )
   4. कोई font-size 16px से नीचे नहीं (svg समेत)
   5. कूट-नाम (fwd / SE024) दिखने वाले text में नहीं
   6. अल्पविराम-घनत्व ≤ 12 प्रति 100 शब्द
   7. लाइसेंस-पंक्ति हर पेज पर (v6.4 स्थायी पंक्ति)
   8. course-lesson.css/js कड़ी अनिवार्य (30-Jul स्थायी-नियम)
   ============================================================ */

"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const { FWD_COURSE } = require(path.join(__dirname, "data", "fwd_course_data.js"));
const C = FWD_COURSE;

/* पाठ-सामग्री: 28 अध्याय-shard फ़ाइलों से (एक चीज़ = एक जगह; upload-सुगम) */
const LESSON_SRC = {};
for (let k = 1; k <= 28; k++){
  const sh = require(path.join(__dirname, "data", "fwd_lessons_ch" + String(k).padStart(2, "0") + ".js"));
  Object.assign(LESSON_SRC, sh.LESSONS);
}
const TPL = fs.readFileSync(path.join(ROOT, "_TEMPLATE.html"), "utf8");

const STAMP = "01-Dec-2026";
const GEN_NOTE =
  "<!-- ⚙️ यह पेज generator से बना है (generator/build_fwd_pages.js v1.3 · " + STAMP + ") —\n" +
  "     हाथ से न बदलें। बदलाव: data/टेम्पलेट में करके generator दोबारा चलाएँ (परत-4 नियम)। -->";

/* ---------- देवनागरी → Roman slug (mushroom v1.0 से हूबहू) ---------- */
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
  s = s.toLowerCase()
       .replace(/[^a-z0-9]+/g, "-")
       .replace(/-+/g, "-").replace(/^-|-$/g, "");
  return s || "paath";
}
function pad2(n){ return String(n).padStart(2, "0"); }
/* slug-पिन नियम: live हो चुका पता कभी न बदले — अभी सूची ख़ाली (पहला build)। */
const SLUG_PIN = {};
function fileName(l){
  if (SLUG_PIN[l.key]) l.slug = SLUG_PIN[l.key];
  let base = C.code + "-" + pad2(l.ch) + "-" + pad2(l.n) + "-" + l.slug;
  if (base.length > 60) base = base.slice(0, 60).replace(/-$/, "");
  if (!/^[a-z0-9-]+$/.test(base)) throw new Error("slug-नियम टूटा: " + base);
  return base + ".html";
}
function chapterOf(l){
  const c = C.chapters.find(c => c.no === l.ch);
  if (!c) throw new Error("अनजान अध्याय: " + l.ch);
  return c;
}
function levelOf(ch){
  return C.levels.find(v => ch >= v.from && ch <= v.to) || C.levels[C.levels.length-1];
}
/* v1.2: पाठ-फ़ोटो (डिजिटल मित्र जैसी): img/fwd-CC-NN.webp हो तभी; न हो तो ख़ाली (टूटी तस्वीर कभी नहीं) */
const PHOTO_DIR = path.join(ROOT, "courses", C.lang, C.slug, "img");
function lessonId(l){ return C.code + "-" + pad2(l.ch) + "-" + pad2(l.n); }
function photoHtml(l){
  const f = lessonId(l) + ".webp";
  if (!fs.existsSync(path.join(PHOTO_DIR, f))) return "";
  return '<img class="lsn-photo" src="img/' + f + '" alt="' + xesc(l.title) + '" loading="lazy" ' +
    'style="display:block;width:100%;height:auto;border-radius:12px;margin:0 0 16px">\n';
}

/* ---------- md पढ़ना व पार्स (mushroom-इंजन की नक़ल) ---------- */
function esc(t){ return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

function inline(t){
  t = esc(t);
  t = t.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  t = t.replace(/\*([^*\n]+)\*/g, "<i>$1</i>");
  t = t.replace(/«([^»]+)»/g, "<b>«$1»</b>");
  return t;
}

function mdToHtml(body){
  const lines = body.split("\n");
  const out = [];
  let para = [], table = [], list = [];
  function flushPara(){
    if (para.length){ out.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; }
  }
  function flushTable(){
    if (!table.length) return;
    let h = '<div class="lsn-tblwrap"><table class="lsn-tbl">';
    table.forEach((row, i) => {
      const cells = row.replace(/^\||\|$/g, "").split("|").map(c => c.trim());
      if (cells.every(c => /^:?-{2,}:?$/.test(c))) return;
      const tag = (i === 0) ? "th" : "td";
      h += "<tr>" + cells.map(c => "<" + tag + ">" + inline(c) + "</" + tag + ">").join("") + "</tr>";
    });
    h += "</table></div>";
    out.push(h); table = [];
  }
  function flushList(){
    if (list.length){ out.push("<ul>" + list.map(x => "<li>" + inline(x) + "</li>").join("") + "</ul>"); list = []; }
  }
  function flushAll(){ flushPara(); flushTable(); flushList(); }

  for (let raw of lines){
    const t = raw.replace(/\s+$/,"").trim();
    if (!t){ flushAll(); continue; }
    if (/^---+$/.test(t)){ flushAll(); continue; }
    if (/^\|/.test(t)){ flushPara(); flushList(); table.push(t); continue; }
    flushTable();
    if (/^>\s?/.test(t)){ flushAll(); out.push("<blockquote>" + inline(t.replace(/^>\s?/,"")) + "</blockquote>"); continue; }
    if (/^- /.test(t)){ flushPara(); list.push(t.replace(/^- /,"")); continue; }
    flushList();
    para.push(t);
  }
  flushAll();
  return out.join("\n");
}

function parseLesson(key){
  const src = LESSON_SRC[key];
  if (!src) throw new Error("पाठ-" + key + " shard में नहीं");
  const hm = src.match(/^## पाठ (\d+)\.(\d+)\s*[—-]\s*(.+)$/m);
  if (!hm || (hm[1] + "." + hm[2]) !== key) throw new Error("पाठ-" + key + ": header बेमेल");
  const title = hm[3].trim();
  const cm = src.match(/\*\*चित्र-नुस्ख़ा:\*\*\s*(.+)/);
  const vm = src.match(/\*\*वीडियो-नुस्ख़ा:\*\*\s*(.+)/);
  const parts = src.split(/^### /m).slice(1);
  const sections = parts.map(p => {
    const nl = p.indexOf("\n");
    return { t: p.slice(0, nl).trim(), body: p.slice(nl + 1) };
  });
  return {
    key, ch: parseInt(hm[1],10), n: parseInt(hm[2],10),
    title, chitra: cm ? cm[1].trim() : "", video: vm ? vm[1].trim() : "",
    sections, slug: slugify(title)
  };
}

/* ============================================================
   hero-इंजन (v5.1 शिक्षण-रेखा-चित्र नियम का SE024-रूप — "पाठ-नक़्शा")
   एक पाठ = एक जान-चित्र · 800×800 वर्गाकार · सिर्फ़ ACS-5 रंग ·
   font ≥16 · legend-पट्टी · जगह-पट्टी · सच्चाई-नियम: हर पंक्ति पाठ के
   अपने मैटर (खंड-शीर्षक + आज-की-सीख का पहला वाक्य) से — गढ़ा कुछ नहीं;
   कटाई शब्द-सीमा पर, "…" जोड़ना निषिद्ध।
   ============================================================ */
const CLR = { navy:"#0B1F3A", blue:"#1565C0", gold:"#F9A825", green:"#2E7D32", off:"#F5F7FA" };

function xesc(t){ return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function stripMd(t){
  return String(t).replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*\n]+)\*/g,"$1")
          .replace(/[«»`]/g,"").replace(/\s+/g," ").trim();
}
function wrap(t, maxCh, maxLines){
  const words = stripMd(t).split(" ");
  const lines = []; let cur = "";
  for (const w of words){
    if ((cur + " " + w).trim().length > maxCh){
      if (cur) lines.push(cur.trim());
      cur = w;
      if (lines.length === maxLines) break;
    } else cur = (cur + " " + w);
  }
  if (lines.length < maxLines && cur.trim()) lines.push(cur.trim());
  return lines.slice(0, maxLines);
}
function firstSentence(t){
  t = stripMd(t);
  const i = t.indexOf("।");
  return (i > 0 ? t.slice(0, i + 1) : t).trim();
}
function seekhLine(l){
  const s = l.sections[l.sections.length - 1];
  if (!s) return "";
  for (const ln of s.body.split("\n")){
    const t = ln.trim();
    if (!t || /^[|>#-]/.test(t) || /^---/.test(t)) continue;
    return firstSentence(t);
  }
  return "";
}
function tspanLines(lines, x, y0, lh, extra){
  return lines.map((ln, i) =>
    '<text x="' + x + '" y="' + (y0 + i*lh) + '" ' + extra + '>' + xesc(ln) + '</text>'
  ).join("");
}

function heroSVG(l){
  const c = chapterOf(l);
  const lv = levelOf(l.ch);
  const titleL = wrap(l.title, 36, 2);
  const seekh = seekhLine(l);
  const seekhL = wrap(seekh, 62, 2);
  /* खंड-शीर्षक (गिनती हटाकर) — पाठ के अपने मैटर से */
  const steps = l.sections.map(s => s.t.replace(/^\d+\.\s*/, ""));

  let s = '<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + xesc(l.title) + ' — पाठ-नक़्शा">';
  s += '<rect x="0" y="0" width="800" height="800" rx="22" fill="' + CLR.off + '"/>';

  /* शीर्षक-पट्टी */
  const th = titleL.length > 1 ? 92 : 66;
  s += '<rect x="16" y="16" width="768" height="' + th + '" rx="16" fill="' + CLR.navy + '"/>';
  s += '<rect x="16" y="16" width="10" height="' + th + '" rx="5" fill="' + CLR.gold + '"/>';
  s += tspanLines(titleL, 400, titleL.length > 1 ? 50 : 52, 32,
       'font-size="27" font-weight="700" fill="' + CLR.off + '" text-anchor="middle"');
  /* जगह-पट्टी */
  s += '<text x="400" y="' + (16 + th - 12) + '" font-size="16" fill="' + CLR.gold + '" text-anchor="middle">अध्याय-' + l.ch + ' · पाठ ' + l.n + ' / ' + c.count + ' · स्तर-' + lv.no + ': ' + xesc(lv.name) + '</text>';

  /* legend-पट्टी */
  const ly = 16 + th + 10;
  s += '<rect x="16" y="' + ly + '" width="768" height="34" rx="10" fill="#FFFFFF" stroke="' + CLR.blue + '"/>';
  s += '<text x="400" y="' + (ly + 23) + '" font-size="16" fill="' + CLR.navy + '" text-anchor="middle">सोना = पाठ का रास्ता · नीला अंक = खंड-क्रम · नीचे हरी पट्टी = आज की सीख</text>';

  /* दृश्य-मंच: खंड-नक़्शा (2 स्तंभ) */
  const cy = ly + 44;
  const chH = 560 - th;
  s += '<rect x="16" y="' + cy + '" width="768" height="' + chH + '" rx="16" fill="#FFFFFF" stroke="' + CLR.blue + '" stroke-width="2"/>';
  const rows = Math.ceil(steps.length / 2);
  const rowH = Math.min(84, Math.floor((chH - 24) / rows));
  const colX = [32, 404];
  steps.forEach((st, i) => {
    const col = i < rows ? 0 : 1;
    const row = i % rows;
    const bx = colX[col], by = cy + 14 + row * rowH;
    const bw = 364, bh = rowH - 10;
    s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="12" fill="' + CLR.off + '" stroke="' + CLR.blue + '"/>';
    s += '<circle cx="' + (bx + 26) + '" cy="' + (by + bh/2) + '" r="18" fill="' + CLR.blue + '"/>';
    s += '<text x="' + (bx + 26) + '" y="' + (by + bh/2 + 6) + '" font-size="17" font-weight="700" fill="' + CLR.off + '" text-anchor="middle">' + (i + 1) + '</text>';
    const stepL = wrap(st, 26, 2);
    s += tspanLines(stepL, bx + 52,
      by + (stepL.length > 1 ? bh/2 - 5 : bh/2 + 6), 22,
      'font-size="17" font-weight="600" fill="' + CLR.navy + '"');
  });
  /* सोना-रास्ता तीर: स्तंभ-1 से स्तंभ-2 */
  if (steps.length > rows){
    const ay = cy + 14 + (rows * rowH) / 2;
    s += '<defs><marker id="arF" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="24" refX="20" refY="12" orient="auto"><path d="M2,2 L24,12 L2,22 z" fill="' + CLR.gold + '" stroke="' + CLR.navy + '" stroke-width="2"/></marker></defs>';
    s += '<line x1="380" y1="' + ay + '" x2="400" y2="' + ay + '" stroke="' + CLR.gold + '" stroke-width="6" marker-end="url(#arF)"/>';
  }

  /* आज-की-सीख पट्टी (हरा किनारा — पाठ के अपने अंतिम खंड से) */
  const gy = cy + chH + 12;
  s += '<rect x="16" y="' + gy + '" width="768" height="' + (seekhL.length > 1 ? 78 : 54) + '" rx="14" fill="#FFFFFF" stroke="' + CLR.green + '" stroke-width="3"/>';
  s += tspanLines(seekhL.length ? seekhL : ["इस पाठ की सीख नीचे पूरी पढ़िए।"], 400, gy + 33, 26,
       'font-size="18" font-weight="600" fill="' + CLR.navy + '" text-anchor="middle"');

  /* नीचे की सोना-गोली */
  s += '<rect x="120" y="748" width="560" height="40" rx="27" fill="' + CLR.gold + '"/>';
  s += '<text x="400" y="774" font-size="17" font-weight="700" fill="' + CLR.navy + '" text-anchor="middle">पढ़ाई मुफ़्त — acslearn.com · सुरक्षा सबसे पहले</text>';
  s += "</svg>";
  return s;
}

/* ---------- check-robot ---------- */
function visibleText(html){
  return html
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ").trim();
}
function wordCount(html){
  const t = visibleText(html);
  const m = t.match(/[\u0900-\u097FA-Za-z0-9]+/g);
  return m ? m.length : 0;
}
function checkRobot(l, contentHtml){
  const holes = [];
  const words = wordCount(contentHtml);
  if (words < 1200) holes.push("शब्द-गिनती " + words + " (< 1200)");
  if (!/<svg[\s>]/.test(contentHtml)) holes.push("रेखा-चित्र (svg) नहीं");
  const vis = visibleText(contentHtml);
  if (/[\[\]]/.test(vis)) holes.push("दिखने वाले text में square bracket");
  const commas = (vis.match(/,/g) || []).length;
  if (commas * 100 / Math.max(words,1) > 12)
    holes.push("अल्पविराम-रोग: " + Math.round(commas*100/words) + "/100 शब्द");
  const small = contentHtml.match(/font(?:-size)?\s*[:=]\s*["']?0*([0-9]{1,2})(?:\.[0-9]+)?(?:px)?["']?/gi) || [];
  for (const m of small){
    const num = parseInt(m.match(/([0-9]{1,2})(?:\.[0-9]+)?/)[1], 10);
    if (num < 16 && num > 4) holes.push("font-size " + num + " (< 16): " + m.trim());
  }
  if (/\bfwd\b/i.test(vis)) holes.push("कूट-नाम (fwd) दिखने वाले text में");
  if (/\bSE024\b/i.test(vis)) holes.push("कूट-नाम (SE024) दिखने वाले text में");
  if (vis.indexOf("सरकारी ड्राइविंग लाइसेंस (Driving Licence) का विकल्प नहीं") < 0)
    holes.push("लाइसेंस-पंक्ति नहीं (v6.4 स्थायी पंक्ति)");
  return { words, holes };
}

/* ---------- menu (links.js से — एक चीज़ = एक जगह) ---------- */
function loadMenu(){
  const src = fs.readFileSync(path.join(ROOT, "assets", "links.js"), "utf8");
  const box = {};
  new Function("window", src + "; window.__L = (typeof ACS_LINKS !== 'undefined') ? ACS_LINKS : null;")(box);
  if (!box.__L || !Array.isArray(box.__L.menu)) throw new Error("links.js से menu नहीं पढ़ा गया");
  return box.__L.menu;
}
const MENU_HTML = loadMenu().map(m =>
  '<a class="acs-mitem" href="' + m.href + '"><span class="e">' + m.icon + "</span> " + m.label + "</a>"
).join("\n");
const MENU_FALLBACK_JS =
  '<script>if(typeof acsOpenMenu!=="function"){window.acsOpenMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.add("open");if(s)s.classList.add("open");};window.acsCloseMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("open");};window.acsLangToggle=window.acsLangToggle||function(){};}</scr' + 'ipt>';

/* ---------- पाठ-body ---------- */
function jumpList(all, cur){
  const sibs = all.filter(x => x.ch === cur.ch);
  return sibs.map(x =>
    x.key === cur.key
      ? '<span class="lsn-jumpcur">पाठ-' + x.key + " (यही)</span>"
      : '<a href="' + fileName(x) + '">पाठ-' + x.key + "</a>"
  ).join(" ") +
  ' <a href="./">📖 पूरी सूची (440 पाठ)</a>';
}

function lessonBody(l, all, prevFile, nextFile){
  const c = chapterOf(l);
  const lv = levelOf(l.ch);
  const secs = l.sections.map(s =>
    '<section class="lsn-sec">\n<h2>' + esc(s.t) + "</h2>\n" + mdToHtml(s.body).trim() + "\n</section>"
  ).join("\n\n");

  const prev = prevFile
    ? '<a class="lsn-navbtn" href="' + prevFile + '">← पिछला पाठ</a>'
    : '<a class="lsn-navbtn" href="./">← कोर्स-परिचय</a>';
  const next = nextFile
    ? '<a class="lsn-navbtn lsn-next" href="' + nextFile + '" data-nextlsn>अगला पाठ →</a>'
    : '<a class="lsn-navbtn lsn-next" href="./">🎉 कोर्स-सूची पर लौटें</a>';

  return '\n<article class="lsn-wrap" data-lsn-num="' + l.key + '">\n' +
    '<header class="lsn-head">\n' +
    '<p class="lsn-crumb"><a href="/courses/hi/">कोर्स</a> › ' + esc(C.title) + " › " +
      "अध्याय-" + l.ch + ": " + esc(c.name) + "</p>\n" +
    "<h1>पाठ-" + l.key + ": " + esc(l.title) + "</h1>\n" +
    '<p class="lsn-meta">पढ़ाई का समय: लगभग 12 मिनट · अध्याय-' + l.ch + " का पाठ " + l.n + " / " + c.count +
      " · स्तर-" + lv.no + ": " + esc(lv.name) + " · पढ़ाई पूरी तरह मुफ़्त</p>\n" +
    '<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो</button>' +   /* v1.2 */
      '<a class="lsn-toolbtn" href="/courses/' + C.lang + "/" + C.slug + '/">📖 कोर्स-परिचय</a>' +
      '<details class="lsn-jump"><summary>📚 सभी पाठ</summary>\n<div class="lsn-jumplist">\n' +
      jumpList(all, l) + "\n</div>\n</details></div>\n" +
    "</header>\n\n" +
    photoHtml(l) +
    '<figure class="lsn-fig lsn-hero">\n' + heroSVG(l) +
    '\n<figcaption>पाठ-नक़्शा (एक नज़र में): ' + esc(l.title) + '</figcaption>\n</figure>\n\n' +   /* v1.2: लंबी रेखा नहीं */
    secs + "\n\n" +
    '<section class="lsn-sec lsn-video">\n<h2>वीडियो (Video)</h2>\n' +
    "<p>इस पाठ का जाँचा-परखा वीडियो जल्द यहीं जुड़ेगा। तब तक दो जीवित रास्ते:</p>\n" +   /* v1.2: लंबी रेखा नहीं */
    '<p class="lsn-vidrow">' +
      '<a class="lsn-vidbtn" href="https://www.youtube.com/results?search_query=' +
        encodeURIComponent((l.title.indexOf("ड्राइविंग") >= 0 ? "" : "ड्राइविंग ") + l.title + " हिंदी") +   /* v1.2: "ड्राइविंग" दो बार नहीं */
        '" target="_blank" rel="noopener">🎬 YouTube पर इस पाठ के वीडियो खोजें</a> ' +
      '<a class="lsn-vidbtn lsn-vidgov" href="https://parivahan.gov.in" target="_blank" rel="noopener">🏛️ परिवहन विभाग (सरकारी): नियम और सेवाएँ</a></p>\n' +
    '<p class="lsn-vidnote">(दोनों नई खिड़की में खुलते हैं। बाहरी site है, जानकारी ख़ुद जाँचें। वीडियो बिना भी पाठ पूरा है, पढ़ाई कहीं नहीं रुकती।)</p>\n' +
    "</section>\n\n" +
    '<section class="lsn-sec lsn-lic">\n<h2>ज़रूरी बात: लाइसेंस (Licence)</h2>\n' +
    "<p>" + esc(C.licenceLine) + "</p>\n</section>\n\n" +
    '<nav class="lsn-nav">' + prev + next + "</nav>\n" +
    "</article>\n";
}

/* ---------- टेम्पलेट में जड़ना (mushroom v1.0 से हूबहू) ---------- */
function assemble(body, meta){
  const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
  const a = TPL.indexOf(S), b = TPL.indexOf(E);
  if (a < 0 || b < 0) throw new Error("_TEMPLATE.html में PAGE-CONTENT निशान नहीं");
  let page = TPL.slice(0, a + S.length) + "\n" + body + "\n" + TPL.slice(b);
  page = page.replace(/<title>[\s\S]*?<\/title>/,
    "<title>" + meta.title + "</title>\n" +
    '<meta name="description" content="' + meta.desc + '">\n' +
    '<meta name="robots" content="index, follow, max-image-preview:large">\n' +
    '<link rel="canonical" href="' + meta.canonical + '">');
  page = page.replace("</head>",
    '<meta property="og:title" content="' + meta.title + '">\n' +
    '<meta property="og:description" content="' + meta.desc + '">\n' +
    '<meta property="og:type" content="article">\n' +
    '<meta property="og:url" content="' + meta.canonical + '">\n' +
    '<meta property="og:site_name" content="Applied Computer School (ACS)">\n' +
    (meta.ld ? '<script type="application/ld+json">' + JSON.stringify(meta.ld) + "</scr" + "ipt>\n" : "") +
    '<link rel="stylesheet" href="/assets/course-lesson.css">\n</head>');
  page = page.replace('<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + MENU_HTML + "\n</div>");
  /* v1.2: कोर्स-घर पर course-lesson.js नहीं (वेल्डिंग जैसा: पढ़ाई-गिनती और ⏱ सिर्फ़ पाठ पर); वहाँ fwd-progress.js */
  const pageJs = meta.index ? "/assets/fwd-progress.js" : "/assets/course-lesson.js";
  page = page.replace("</body>",
    MENU_FALLBACK_JS +
    '\n<script src="' + pageJs + '" defer></scr' + 'ipt>\n</body>');
  if (page.indexOf(pageJs) < 0 || page.indexOf('/assets/course-lesson.css') < 0)
    throw new Error("स्थायी-नियम भंग: course-lesson/fwd-progress कड़ी नहीं");
  page = page.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + GEN_NOTE);
  return page;
}

function buildLessonPage(l, all, i){
  const prevFile = i > 0 ? fileName(all[i-1]) : null;
  const nextFile = i < all.length - 1 ? fileName(all[i+1]) : null;
  const body = lessonBody(l, all, prevFile, nextFile);
  const { words, holes } = checkRobot(l, body);
  if (holes.length){
    console.error("❌ पाठ-" + l.key + " check-robot fail:");
    holes.forEach(h => console.error("   • " + h));
    return null;
  }
  const canonical = "https://acslearn.com/courses/" + C.lang + "/" + C.slug + "/" + fileName(l);
  const ld = { "@context":"https://schema.org", "@type":"LearningResource",
    "name":"पाठ-"+l.key+": "+l.title,
    "description": l.title + " — " + C.title + " (मुफ़्त हिंदी पाठ)",
    "inLanguage":"hi","isAccessibleForFree":true,"learningResourceType":"Lesson","url":canonical,
    "isPartOf":{ "@type":"Course","name":C.title,"description":C.tagline,
      "provider":{ "@type":"Organization","name":"Applied Computer School (ACS)","url":"https://acslearn.com" } } };
  const page = assemble(body, {
    title: "पाठ-" + l.key + ": " + l.title + " | " + C.title + " | ACS",
    desc: l.title + " — मुफ़्त हिंदी पाठ, " + C.title + " (ACS)। कक्षा-6 स्तर की सरल भाषा में।",
    canonical, ld
  });
  return { page, words };
}

/* ---------- कोर्स-index (v1.1 — Founder-सुधार: पहला पेज = दिल + दृश्य + रास्ता) ---------- */
const CH_ICONS = ["🚗","🛡️","🤝","⚠️","🎛️","🚦","👁️","🔧","⚡","🔍","🌧️","💪","⛑️","🆘","🧳","📦","⛽","📱","📜","💰","🌏","🛂","🧮","🗺️","🗣️","🏦","🪜","🚀"];
const CH_LINE = [
  "गाड़ी चलाने वाले से वैश्विक पेशेवर तक का पहला क़दम",
  "जान सबसे पहले — सोच जो हर पाठ में साथ चलेगी",
  "मीठी ज़बान और पक्का समय — कमाई का असली राज़",
  "जिन ग़लतियों से करियर डूबता है — पहले ही जान लो",
  "गियर, ब्रेक, स्टीयरिंग — गाड़ी को अपना दोस्त बनाओ",
  "संकेत और नियम — सड़क की भाषा सीखो",
  "ख़तरा आने से पहले दिखे — यही असली हुनर है",
  "इंजन से डैशबोर्ड तक — गाड़ी के भीतर की दुनिया",
  "ईवी और नई तकनीक — कल की गाड़ी आज सीखो",
  "रोज़ की जाँच — बड़ी ख़राबी से पहले पकड़ो",
  "बारिश, कोहरा, पहाड़, रात — हर हाल में सुरक्षित",
  "चालक की सेहत — नींद, थकान और शरीर की रक्षा",
  "दुर्घटना हो जाए तो — पहले मिनटों का ज्ञान",
  "गाड़ी बीच रास्ते रुके तो — घबराओ नहीं, सँभालो",
  "यात्री ख़ुश तो काम पक्का — सेवा की कला",
  "सामान की सुरक्षा — भरोसे की कमाई",
  "कम तेल में ज़्यादा दूरी — जेब की सीधी बचत",
  "मोबाइल और ऐप — डिजिटल ज़माने का चालक",
  "काग़ज़ पूरे तो डर किस बात का — क़ानून की समझ",
  "टैक्सी से फ़्लीट तक — कमाई के सब रास्ते",
  "विदेश में चालक-नौकरी — सपने की तैयारी",
  "पासपोर्ट, वीज़ा और धोखे से बचाव — आँखें खोलो",
  "विदेश जाने का पूरा हिसाब — फ़ायदे-नुक़सान साफ़",
  "हर देश के अपने नियम — जाने से पहले जानो",
  "एक हुनर + एक भाषा = दुगुनी कमाई",
  "कमाई को संपत्ति बनाओ — पैसे की समझ",
  "चालक से मालिक तक — अपनी सीढ़ी ख़ुद चढ़ो",
  "आगे की दुनिया — और उसमें आपकी जगह"
];

/* v1.3: पुराना heroBanner-SVG हटा: फ़ोन पर उसके अक्षर बहुत छोटे दिखते थे; अब hero में असली फ़ोटो है */

/* v1.3: कमाई की सीढ़ी अब SVG नहीं, असली HTML-कार्ड (फ़ोन पर भी अक्षर 16px से छोटे नहीं) */
function ladderHtml(){
  const steps = [
    ["📖","पहले मुफ़्त पढ़ो","यहीं, आज से"],
    ["🚗","स्थानीय काम","गाँव-शहर में कमाई"],
    ["🚕","टैक्सी व फ़्लीट","अपनी गाड़ी, अपना धंधा"],
    ["🌏","विदेश-नौकरी","देश से विदेश तक"]
  ];
  return '<section class="fw-ladder" aria-label="कमाई की सीढ़ी">\n' +
    '<h2 class="fw-ladder-h">🪜 कमाई की सीढ़ी: एक-एक पायदान, साफ़ रास्ता</h2>\n' +
    '<ol class="fw-steps">\n' +
    steps.map((st, i) => '<li class="fw-step' + (i === 3 ? ' fw-step-top' : '') + '"><span class="fw-step-n">पायदान ' + (i + 1) + '</span>' +
      '<span class="fw-step-i" aria-hidden="true">' + st[0] + '</span><b>' + st[1] + '</b><span class="fw-step-s">' + st[2] + '</span></li>').join("\n") +
    '\n</ol>\n</section>\n';
}

const IDX_CSS =
'<style>' +
'.fw-cta{display:flex;flex-wrap:wrap;gap:12px;margin:18px 0}' +
'.fw-btn{flex:1 1 200px;display:block;text-align:center;padding:16px 12px;border-radius:14px;font-size:19px;font-weight:700;text-decoration:none}' +
'.fw-btn-go{background:#F9A825;color:#0B1F3A;border:2px solid #0B1F3A}' +
'.fw-btn-alt{background:#FFFFFF;color:#1565C0;border:2px solid #1565C0}' +
'.fw-heart{background:#FFF8E1;border:2px solid #F9A825;border-radius:16px;padding:16px 18px;margin:16px 0}' +
'.fw-lvl{border-radius:14px;padding:10px 16px;margin:26px 0 10px;color:#F5F7FA;font-size:20px;font-weight:700}' +
/* v1.2: अध्याय dropdown (पहले बिना रूप के थे); पाठ-गिनती घूमने वाले तीर से बाहर, बस ▼ घूमता है */
'.ci-drop{border:1px solid #1565C0;border-radius:14px;margin:14px 0;background:#FFFFFF;overflow:hidden}' +
'.ci-drop>summary{cursor:pointer;list-style:none;padding:14px 16px;font-size:19px;font-weight:700;color:#F5F7FA;background:#0B1F3A;' +
'display:flex;justify-content:space-between;align-items:center;gap:10px}' +
'.ci-drop>summary::-webkit-details-marker{display:none}' +
'.ci-drop>summary .fw-chline{display:block;font-size:16px;font-weight:600;color:#cfe0f5;margin-top:4px}' +
'.ci-drop>summary .ci-rng{flex:0 0 auto;white-space:nowrap;font-size:17px;color:#F9A825}' +
'.ci-drop>summary .ci-arrow{display:inline-block;transition:transform .2s}' +
'.ci-drop[open]>summary .ci-arrow{transform:rotate(180deg)}' +
'.ci-list{list-style:none;padding:0;margin:12px 0}' +
'.ci-drop .ci-list{padding:10px 16px}' +
'.ci-item{display:flex;justify-content:space-between;gap:10px;padding:12px 4px;border-bottom:1px solid #E2E8F0;font-size:18px}' +
'.ci-item a{color:#0B1F3A;text-decoration:none;font-weight:600}' +
'.ci-min{color:#2E7D32;font-size:16px;white-space:nowrap}' +
'.ci-item a.crs-lsn.fwd-g{color:#2E7D32;font-weight:700}.ci-item a.crs-lsn.fwd-r{color:#C62828;font-weight:700}' +
'.crs-legend .lg{white-space:nowrap}.crs-legend .lg-done{color:#2E7D32;font-weight:700}.crs-legend .lg-miss{color:#C62828;font-weight:700}' +
'@media (prefers-reduced-motion:reduce){.ci-drop>summary .ci-arrow{transition:none}}' +
/* v1.3: कमाई की सीढ़ी के HTML-कार्ड */
'.fw-ladder{background:#FFFFFF;border:2px solid #1565C0;border-radius:16px;padding:16px;margin:18px 0}' +
'.fw-ladder-h{margin:0 0 12px;font-size:20px;color:#0B1F3A;border-left:0;padding-left:0}' +
'.fw-steps{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px}' +
'.fw-step{flex:1 1 140px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;background:#F5F7FA;border:2px solid #1565C0;border-radius:14px;padding:12px 8px;font-size:18px;color:#0B1F3A}' +
'.fw-step-n{font-size:16px;color:#1565C0;font-weight:700}.fw-step-i{font-size:28px;line-height:1.2}.fw-step-s{font-size:16px;color:#1565C0}' +
'.fw-step-top{background:#2E7D32;border-color:#2E7D32;color:#FFFFFF}.fw-step-top .fw-step-n,.fw-step-top .fw-step-s{color:#FFF8E1}' +
'</style>';

/* ---------- v1.2: कोर्स-परिचय का hero, "किसके लिए", फ़ीस-चार्ट (डिजिटल मित्र जैसा) ---------- */
/* अंग्रेज़ी नाम: courses_data.js का SE024 name_en (एक चीज़ = एक जगह) */
const COURSE_ID = "SE024";
const CD = (function(){ const w = {}; new Function("window", "self", fs.readFileSync(path.join(ROOT, "assets", "courses_data.js"), "utf8") + ";window.__S=SELF_EMP_COURSES;")(w, w);
  const c = w.__S.find(x => x && x.id === COURSE_ID); if (!c || !c.name_en) throw new Error("courses_data.js में " + COURSE_ID + " का name_en नहीं"); return c; })();
/* दिखने वाला नाम: data के नाम में लंबी रेखा है; hero में उसकी जगह ":" (data नहीं बदला) */
const TITLE_SHOW = C.title.replace(/\s+—\s+/g, ": ");
const escH = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/* v1.3: कोर्स-परिचय पर दिखने वाले नाम/पंक्तियों में लंबी रेखा की जगह ":" (data नहीं बदला) */
const nd = t => String(t).replace(/\s*—\s*/g, ": ");
const PILL = t => '<h2 style="text-align:center;border-left:0;padding-left:0;margin:34px 0 14px"><span style="display:inline-block;background:#0B1F3A;color:#F9A825;border:2px solid #F9A825;border-radius:999px;padding:10px 26px;font-size:20px;box-shadow:0 3px 10px rgba(11,31,58,.25)">' + t + '</span></h2>\n';
function heroBlock(firstFile){
  const chip = t => '<span style="display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.45);color:#fff;border-radius:20px;padding:7px 14px;font-size:16px;margin:4px 6px 0 0">' + t + '</span>';
  const btn = (href, t, go) => '<a href="' + href + '" style="display:inline-block;' + (go
    ? 'background:#F9A825;color:#0B1F3A;font-weight:bold;font-size:20px;border-radius:10px;padding:13px 22px'
    : 'background:transparent;color:#fff;border:2px solid #fff;font-size:18px;border-radius:10px;padding:11px 18px') + ';text-decoration:none;margin:0 10px 10px 0">' + t + '</a>\n';
  /* hero-चित्र: img/fwd-hero.webp हो तभी (v1.3: Founder का चित्र 01-Dec-2026 को आया; alt में उसी का वर्णन) */
  const heroF = C.code + "-hero.webp";
  const img = fs.existsSync(path.join(PHOTO_DIR, heroF))
    ? '<img src="img/' + heroF + '" width="1200" height="675" alt="हवाई अड्डे के पास सीट-बेल्ट बाँधकर गाड़ी चलाता वर्दी वाला पेशेवर चालक: ' + escH(TITLE_SHOW) + '" onerror="this.remove()" style="display:block;width:100%;height:auto;border-radius:14px;margin:0 0 18px;box-shadow:0 6px 24px rgba(0,0,0,.35)">\n' : "";
  return '<section style="background:linear-gradient(135deg,#0B1F3A 0%,#1565C0 100%);border-bottom:4px solid #F9A825;border-radius:14px;padding:26px 20px;margin:0 0 26px;color:#fff">\n' +
    '<p class="lsn-crumb" style="color:#cfe0f5;margin:0 0 10px"><a href="/courses/hi/" style="color:#F9A825">कोर्स</a> › ' + escH(TITLE_SHOW) + '</p>\n' + img +
    '<h1 style="color:#fff;margin:0 0 6px;line-height:1.35">' + escH(TITLE_SHOW) + '</h1>\n' +
    '<p style="font-size:17px;color:#cfe0f5;margin:0 0 10px">' + escH(CD.name_en) + '</p>\n' +
    '<p style="font-size:19px;color:#eaf2fc;margin:0 0 12px">जो हाथ स्टीयरिंग थामना जानते हैं, उनके लिए दुनिया में कहीं भी काम है। सुरक्षित ड्राइविंग, सड़क के नियम, गाड़ी की समझ, यात्री-सेवा, कमाई के रास्ते और विदेश जाने की पूरी तैयारी: सब कक्षा-6 की हिंदी में।</p>\n' +
    chip("📖 " + C.totalLessons + " पाठ: पूरी तरह मुफ़्त") + chip("🪪 लाइसेंस: सिर्फ़ सरकारी विभाग से") + chip("📝 ऑनलाइन परीक्षा: जल्द") + "\n" +
    '<p style="margin:18px 0 0">\n' +
    btn(firstFile, "🚀 पाठ-1 से पढ़ना शुरू करो", true) + btn("#fwlist", "📖 पूरी पाठ-सूची", false) + btn("#fwd-fees", "💰 फ़ीस चार्ट देखो", false) +
    '</p>\n' +
    '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px">\n' +
    [C.levels.length + " स्तर", C.chapters.length + " अध्याय", C.totalLessons + " पाठ", "कक्षा-6 हिंदी · बिना login"].map(t =>
      '<div style="flex:1 1 120px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.35);border-radius:10px;padding:10px;text-align:center;font-size:17px;font-weight:bold">' + t + '</div>').join("\n") + '\n' +
    '</div>\n</section>\n\n';
}
function introBlock(){
  return '<section class="lsn-sec">\n<h2>यह कोर्स किसके लिए है</h2>\n' +
    "<p><b>उस युवा के लिए</b> जो नया सीखकर पहली कमाई चाहता है। <b>उस चलते चालक के लिए</b> जो टैक्सी, फ़्लीट या विदेश तक आगे जाना चाहता है। <b>उस परिवार के लिए</b> जो अपने बेटे-बेटी को सुरक्षित और इज़्ज़तदार हुनर देना चाहता है। पढ़ने के लिए कक्षा-6 तक की हिंदी काफ़ी है।</p>\n" +
    "<p>" + C.levels.length + " स्तरों और " + C.chapters.length + " अध्यायों में " + C.totalLessons + " पाठ हैं। पहला स्तर नींव है: सुरक्षा की सोच, अच्छा व्यवहार, सड़क के नियम और गाड़ी पर नियंत्रण। दूसरा स्तर असली ड्राइविंग है: ख़तरे की पहचान, गाड़ी की तकनीक, ईवी, रोज़ की जाँच, कठिन मौसम, सेहत और दुर्घटना में पहली मदद। तीसरा स्तर कमाई का है: यात्री, सामान, ईंधन की बचत, मोबाइल-ऐप, क़ानून और कमाई के रास्ते। चौथा स्तर देश से विदेश तक है: पासपोर्ट, वीज़ा, धोखे से बचाव, भाषा, पैसे की समझ और मालिक बनने की सीढ़ी।</p>\n" +
    "<p>पढ़ाई का रास्ता सीधा है: <b>पहले यहाँ मुफ़्त पढ़ो</b>। गाड़ी का असली अभ्यास हमेशा किसी सिखाने वाले की देख-रेख में, खुली और सुरक्षित जगह पर करो। इस कोर्स की ऑनलाइन परीक्षा अभी नहीं जुड़ी है। जुड़ते ही यहीं लिखा जाएगा।</p>\n";
}
function feeBlock(){
  const td = 'style="padding:10px;border:1px solid #c9d4e4"';
  return '<section class="lsn-sec">\n' +
    PILL("💰 फ़ीस चार्ट").replace("<h2 ", '<h2 id="fwd-fees" ') +
    '<table style="width:100%;border-collapse:collapse;font-size:17px">\n' +
    '<tr style="background:#0B1F3A;color:#fff"><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">क्या</th><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">फ़ीस</th></tr>\n' +
    "<tr><td " + td + ">सभी " + C.totalLessons + " पाठ online पढ़ना</td><td " + td + "><b>₹0: पूरी तरह मुफ़्त</b>, बिना login भी</td></tr>\n" +
    "<tr><td " + td + ">ऑनलाइन परीक्षा और प्रमाणपत्र</td><td " + td + "><b>⏳ जल्द</b>: इस कोर्स की ऑनलाइन परीक्षा अभी नहीं जुड़ी है। जुड़ते ही यहीं उसकी फ़ीस और नियम लिखे जाएँगे।</td></tr>\n" +
    "<tr><td " + td + ">गाड़ी चलाने का असली अभ्यास (practical)</td><td " + td + ">Paid: यह पढ़ाई से अलग सेवा है। हमेशा किसी अनुभवी सिखाने वाले की देख-रेख में। राशि सिखाने वाली जगह (केंद्र या ड्राइविंग स्कूल) की सूचना से।</td></tr>\n" +
    "<tr><td " + td + ">ड्राइविंग लाइसेंस (Driving Licence)</td><td " + td + ">सिर्फ़ सरकारी परिवहन विभाग से, उसकी अपनी सरकारी फ़ीस पर। ACS लाइसेंस नहीं बनाता।</td></tr>\n" +
    "</table>\n" +
    '<p style="font-size:16px">नियम सीधा है: <b>पढ़ना सबके लिए मुफ़्त</b>। पैसा सिर्फ़ गाड़ी चलाने के असली अभ्यास और सरकारी लाइसेंस पर लगता है, और ये दोनों ACS की फ़ीस नहीं हैं।</p>\n' +
    "</section>\n\n";
}
/* v1.4 (02-Dec-2026): प्रमाणपत्र का नमूना (सिलाई/पायथन वाला ढाँचा)। परीक्षा अभी नहीं: ऊपर ईमानदार पंक्ति। */
const CERT_HI = "चार पहिया पेशेवर चालक का प्रमाणपत्र: देश से विदेश तक";
const CERT_EN = "Certificate: Global Professional Driver (Four-Wheeler)";
function certBlock(){
  const t = (x, y, size, txt, extra) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '"' + (extra || ' fill="#0B1F3A"') + ">" + txt + "</text>\n";
  return '<section class="lsn-sec">\n' + PILL("📜 प्रमाणपत्र का नमूना") +
    '<p style="text-align:center;font-size:17px">यह सिर्फ़ नमूना है। इस कोर्स की ऑनलाइन परीक्षा अभी नहीं जुड़ी है। परीक्षा जुड़ने पर, उसे पास करने वाले को ऐसा प्रमाणपत्र मिलेगा।</p>\n' +
    '<p style="text-align:center;font-size:17px">प्रमाणपत्र <b>FFGPMTrust</b> देता है। पढ़ाई <b>ACS</b> कराता है। दोनों के नाम प्रमाणपत्र पर रहते हैं।</p>\n' +
    '<div style="max-width:760px;margin:14px auto;border:1px solid #c9d4e4;border-radius:10px;overflow:hidden;background:#fff">\n' +
    '<svg viewBox="0 0 800 566" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="प्रमाणपत्र का नमूना (SAMPLE)" style="display:block;width:100%;height:auto">\n' +
    '<rect x="0" y="0" width="800" height="566" fill="#F5F7FA"/>\n' +
    '<rect x="14" y="14" width="772" height="538" fill="#ffffff" stroke="#0B1F3A" stroke-width="3"/>\n' +
    '<rect x="24" y="24" width="752" height="518" fill="none" stroke="#F9A825" stroke-width="2"/>\n' +
    t(400, 66, 22, "FFGPMTrust · Applied Computer School (ACS)", ' font-weight="bold" fill="#0B1F3A"') +
    t(400, 92, 16, "जारीकर्ता: FFGPMTrust · प्रशिक्षण-साझेदार: ACS (acslearn.com)", ' fill="#1565C0"') +
    t(400, 138, 24, escH(CERT_HI), ' font-weight="bold" fill="#0B1F3A"') +
    t(400, 166, 17, escH(CERT_EN)) +
    t(400, 208, 18, "प्रमाणित किया जाता है कि") +
    t(400, 244, 22, "__________ (विद्यार्थी का नाम) __________", ' font-weight="bold" fill="#1565C0"') +
    t(400, 282, 17, "ने " + C.totalLessons + " पाठों का यह कोर्स पढ़कर ऑनलाइन परीक्षा में ____ / 120 अंक (____%) पाए।") +
    t(400, 314, 16, "जारी करने की तारीख़: __-__-____ · प्रमाणपत्र-संख्या: ACS-CC-____-______", ' fill="#2E7D32"') +
    t(400, 350, 16, "नोट: यह online पढ़ाई और ऑनलाइन परीक्षा का प्रमाणपत्र है।") +
    t(400, 378, 16, "यह सरकारी ड्राइविंग लाइसेंस (Driving Licence) नहीं है। लाइसेंस सिर्फ़ परिवहन विभाग देता है।", ' font-weight="bold" fill="#0B1F3A"') +
    t(400, 406, 16, "online जाँच की मान्य तारीख़: जारी होने से 5 साल तक।") +
    '<rect x="640" y="420" width="96" height="96" fill="none" stroke="#0B1F3A" stroke-width="2"/>\n' +
    t(688, 474, 18, "QR") + t(688, 532, 16, "जाँच-QR (यहाँ)") +
    '<line x1="70" y1="492" x2="300" y2="492" stroke="#0B1F3A" stroke-width="2"/>\n' +
    t(185, 516, 16, "अधिकृत हस्ताक्षर (FFGPMTrust)") +
    '<text x="400" y="330" text-anchor="middle" font-size="110" font-weight="bold" fill="#1565C0" opacity="0.14" transform="rotate(-24 400 300)">नमूना SAMPLE</text>\n' +
    "</svg>\n</div>\n</section>\n\n";
}
/* नए हिस्सों की अपनी जाँच (fail = index नहीं बनता) */
function checkNewIndexParts(html){
  const vis = html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
  const holes = [];
  if (vis.indexOf("—") >= 0) holes.push("लंबी रेखा");
  if (/[\[\]]/.test(vis)) holes.push("square bracket");
  (html.match(/font(?:-size)?\s*[:=]\s*"?0*([0-9]{1,3})(?:\.[0-9]+)?(px|")/gi) || []).forEach(m => { const n = parseInt(m.match(/([0-9]{1,3})/)[1], 10); if (n < 16) holes.push("font " + n); });
  if (/\bfwd\b|\bSE024\b/i.test(vis)) holes.push("कूट-नाम");
  if (/₹\s*(100|125)\b/.test(vis)) holes.push("परीक्षा/प्रमाणपत्र की फ़ीस का वादा (इस कोर्स की परीक्षा अभी नहीं है)");
  if (holes.length) throw new Error("कोर्स-परिचय के नए हिस्से: " + holes.join(" · "));
}

function buildIndex(all){
  /* v1.2: हर अध्याय एक dropdown; data-ch से fwd-progress.js चालू अध्याय अपने-आप खोलता है, पढ़े पाठ हरे करता है */
  function chapterBlock(c){
    const items = all.filter(l => l.ch === c.no).map(l =>
      '<li class="ci-item"><a class="crs-lsn" data-num="' + l.key + '" href="' + fileName(l) + '">पाठ-' + l.key + ": " + esc(l.title) +
      '</a><span class="ci-min">12 मिनट</span></li>'
    ).join("\n");
    return '<details class="ci-drop" data-ch="' + c.no + '">\n' +
      '<summary><span>' + CH_ICONS[c.no-1] + ' अध्याय-' + c.no + ": " + esc(nd(c.name)) +
      '<span class="fw-chline">' + nd(CH_LINE[c.no-1]) + '</span></span>' +
      /* पाठ-गिनती घूमने वाले तीर से बाहर: अध्याय खुलने पर बस ▼ घूमता है, "10 पाठ" सीधा रहता है */
      '<span class="ci-rng">' + c.count + ' पाठ <span class="ci-arrow">▼</span></span></summary>\n' +
      '<ul class="ci-list">\n' + items + '\n</ul>\n</details>\n';
  }
  const lvlColors = { 1:"#2E7D32", 2:"#1565C0", 3:"#0B1F3A", 4:"#F9A825" };
  const lvlText   = { 1:"#F5F7FA", 2:"#F5F7FA", 3:"#F5F7FA", 4:"#0B1F3A" };
  const lvlSub = {
    1: "गाड़ी छूने से पहले: सोच, सुरक्षा और इरादा",
    2: "स्टीयरिंग से सड़क तक: असली ड्राइविंग की पूरी विद्या",
    3: "अब कमाई की बारी: यात्री, सामान, ऐप और क़ानून",
    4: "देश से विदेश तक: पासपोर्ट, भाषा, पैसा और मालिक बनने की राह"
  };
  const firstFile = fileName(all[0]);
  const levelsHtml = C.levels.map(lv =>
    '<div class="fw-lvl" style="background:' + lvlColors[lv.no] + ';color:' + lvlText[lv.no] + '">' +
    '🎓 स्तर-' + lv.no + ": " + esc(nd(lv.name)) + '<span style="display:block;font-weight:600;font-size:17px;margin-top:4px">' + lvlSub[lv.no] + '</span></div>\n' +
    C.chapters.filter(c => c.no >= lv.from && c.no <= lv.to).map(chapterBlock).join("")
  ).join("\n");
  const hero = heroBlock(firstFile), intro = introBlock(), fee = feeBlock(), cert = certBlock(), ladder = ladderHtml();
  /* v1.3: जाँच अब सीढ़ी, स्तर-पट्टियों और अध्याय-शीर्षकों पर भी (पाठों के अपने नाम अलग दौर में) */
  const summaries = (levelsHtml.match(/<div class="fw-lvl"[\s\S]*?<\/div>|<summary>[\s\S]*?<\/summary>/g) || []).join("\n");
  checkNewIndexParts(hero + intro + fee + cert + ladder + summaries);

  const body = '\n<article class="lsn-wrap ci-wrap" data-course-index="' + C.slug + '">\n' + IDX_CSS + '\n' +
    hero +
    '<div class="fw-heart">\n' +
    '<p><b>एक छोटी-सी बात, दिल से।</b> हमारे इलाक़े में रामदीन चाचा तीस साल से स्कूल की गाड़ी चलाते हैं। तीस साल में एक भी बच्चे को खरोंच नहीं आई। आज पूरा इलाक़ा उन्हें सलाम करता है, और उनके बेटे के पास तीन गाड़ियाँ हैं।</p>\n' +
    '<p>यह इज़्ज़त और यह कमाई किसी जादू से नहीं आई। यह <b>सीखे हुए हुनर</b> से आई। वही हुनर, पूरा का पूरा, इन 440 पाठों में है। आपकी अपनी भाषा में। बिल्कुल मुफ़्त।</p>\n' +
    '<p>कोई किताब नहीं ख़रीदनी। कोई फ़ीस नहीं। बस रोज़ थोड़ा पढ़िए, और अपने सपने की गाड़ी ख़ुद चलाइए।</p>\n' +
    '</div>\n\n' +
    ladder + '\n' +
    intro +
    "<p><b>" + esc(C.licenceLine) + "</b></p>\n" +   /* v6.4 की स्थायी लाइसेंस-पंक्ति, हूबहू */
    '<p class="crs-legend"><b>रंग का मतलब:</b> <span class="lg lg-done">हरा = पढ़ लिया</span> · <span class="lg">काला = अभी बाक़ी</span> · <span class="lg lg-miss">लाल = छूट गया</span></p>\n' +
    "</section>\n\n" +
    fee + cert +
    '<h2 id="fwlist" style="color:#0B1F3A">📖 पूरी पाठ-सूची: अपनी गति से, अपने रास्ते</h2>\n' +
    levelsHtml + '\n' +
    '<div class="fw-cta">' +
    '<a class="fw-btn fw-btn-go" href="' + firstFile + '">🚀 अभी पाठ-1 से शुरू करें: पहला क़दम आज</a>' +
    '<a class="fw-btn fw-btn-alt" href="/aptitude-test.html">🧭 पहले अपनी रुचि जाँचें</a>' +
    '</div>\n' +
    "</article>\n";
  const canonical = "https://acslearn.com/courses/" + C.lang + "/" + C.slug + "/";
  return assemble(body, {
    title: C.title + " — मुफ़्त हिंदी कोर्स (440 पाठ) | ACS",
    desc: C.tagline + " कुल 440 पाठ, 28 अध्याय — पूरी तरह मुफ़्त, हिंदी में।",
    canonical, index: true,
    ld: { "@context":"https://schema.org","@type":"Course","name":C.title,"description":C.tagline,
      "inLanguage":"hi","isAccessibleForFree":true,"url":canonical,
      "provider":{ "@type":"Organization","name":"Applied Computer School (ACS)","url":"https://acslearn.com" } }
  });
}

/* ---------- मुख्य ---------- */
const args = process.argv.slice(2);
const onlyIdx = args.indexOf("--only");
const ONLY = onlyIdx >= 0 ? args[onlyIdx+1].split(",") : null;

const ALL = [];
C.chapters.forEach(c => {
  for (let n = 1; n <= c.count; n++) ALL.push(parseLesson(c.no + "." + n));
});
if (ALL.length !== C.totalLessons)
  throw new Error("गिनती बेमेल: " + ALL.length + " ≠ " + C.totalLessons);

/* slug-टकराव जाँच */
const seen = {};
ALL.forEach(l => {
  let f = fileName(l);
  if (seen[f]) { l.slug = (l.slug + "-" + l.n).slice(0, 44); f = fileName(l); }
  if (seen[f]) throw new Error("slug-टकराव नहीं सुलझा: " + f);
  seen[f] = 1;
});

const outDir = path.join(ROOT, "courses", C.lang, C.slug);
fs.mkdirSync(outDir, { recursive: true });

let ok = 0, fail = 0, minW = 99999, sumW = 0;
ALL.forEach((l, i) => {
  if (ONLY && ONLY.indexOf(l.key) < 0) return;
  const built = buildLessonPage(l, ALL, i);
  if (!built){ fail++; return; }
  fs.writeFileSync(path.join(outDir, fileName(l)), built.page, "utf8");
  if (ONLY) console.log("✅ पाठ-" + l.key + " → " + fileName(l) + " (" + built.words + " शब्द)");
  minW = Math.min(minW, built.words); sumW += built.words;
  ok++;
});

if (!ONLY){
  fs.writeFileSync(path.join(outDir, "index.html"), buildIndex(ALL), "utf8");
  console.log("✅ कोर्स-परिचय → index.html");
}
console.log("---- कुल: " + ok + " ✅ · " + fail + " ❌ · न्यूनतम-शब्द " + (ok?minW:0) + " · औसत " + (ok?Math.round(sumW/ok):0) + " ----");
if (fail) process.exit(1);
/* 11-Nov-2026 (SEO): अंतिम SEO-परत : छोटा शीर्षक, पेज-विशेष description, attribute-escape (नियम lib_seo_hunar.js) */
require("./build_seo_meta.js").run({ quiet: true });
