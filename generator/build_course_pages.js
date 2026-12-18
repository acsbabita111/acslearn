/* ============================================================
   build_course_pages.js — कोर्स-पाठ पेजों का generator (परत-4)
   v1.5-ब · 01-Dec-2026 शाम (Founder ने वेल्डिंग की hero-फ़ोटो भेजी): img/wld-hero.webp (1200×675) अब कोर्स-घर की
               नीली पट्टी में; alt में उसी का वर्णन। सिर्फ़ कोर्स-घर बदला, पाठ-पन्ने byte-वैसे ही।
   v1.5 · 01-Dec-2026 (Founder, 30-Nov: "डिजिटल मित्र जैसा ही सभी हुनर कोर्स"; क्रम में चौथा कोर्स वेल्डिंग):
               DCA, ई-कॉमर्स और टू-व्हीलर वाले वही बदलाव, पाठ का एक भी शब्द नहीं बदला:
               1. पाठ के ऊपर डिजिटल मित्र जैसी 3-बटन पंक्ति: सुनो (बाएँ) | कोर्स-परिचय (बीच) | सभी पाठ (दाएँ, dropdown)।
                  पहले का अलग "सब पाठ" डिब्बा इसी dropdown में गया (वही 630 कड़ियाँ)।
               2. पाठ-फ़ोटो की जगह: img/wld-NNN.webp मौजूद हो तभी पाठ में फ़ोटो लगती है। फ़ाइल न हो तो कुछ नहीं।
               3. वीडियो-खंड का पाठ अब लंबी रेखा के बिना; YouTube-खोज में "वेल्डिंग" दो बार नहीं।
                  वीडियो-रोबोट की सूची /assets/vqr/SE021/ से vqr-player.js v1.6 लगाता है (ऊपर के 3)।
               4. कोर्स-परिचय (index) डिजिटल मित्र जैसा: ऊपर hero (नीली पट्टी, नाम, 3 छोटे संदेश, 2 बटन, 4 गिनती-खाने;
                  img/wld-hero.webp हो तो उसकी तस्वीर भी), फिर "किसके लिए", प्रमाणपत्र का नमूना और फ़ीस-चार्ट,
                  फिर 12 हिस्से dropdown में (wld-progress.js पढ़े पाठ हरे करता है और चालू हिस्सा अपने-आप खोलता है)।
                  प्रमाणपत्र का नाम = courses_data.js का SE021 cert_hi/cert_en (एक चीज़ = एक जगह)।
                  नए हिस्सों पर अपनी जाँच: लंबी रेखा नहीं, square bracket नहीं, font 16px से छोटा नहीं; fail = index नहीं बनता।
   v1.4 · 30-Nov-2026 (दो होल-बंदी): (1) data में हिस्से का नंबर `n` नाम से है, generator `no` पढ़ता था —
               631 पन्नों पर "हिस्सा-undefined" छपता था; अब `n`। (2) आख़िरी पाठ पर "अगला पाठ: जल्द"
               की जगह बाक़ी कोर्सों जैसा "🎉 कोर्स-सूची पर लौटें" (कोर्स 630/630 पूरा)। बाक़ी हर byte वही। पहले का:
   v1.3 · 19-Aug-2026 (वेल्डिंग-पूर्ति: article पर data-lsn-num/data-course, index पर data-course-index + a.crs-lsn[data-num],
               course.progressJs हो तो <script> जुड़े — प्रगति-रंग व अभ्यास-प्रश्न के लिए; अछूते कोर्स byte-अछूते)। पहले का:
   v1.2 · 16-Jul-2026 (काम-कोर्स-2: + videoUrl/videoNote-खाना — प्रति-पाठ सत्यापित वीडियो;
              बिना-वीडियो पाठों में सत्यापित BharatSkills सरकारी-मंच कड़ी। पहले का:
   v1.1 · 16-Jul-2026 (+ कोर्स-परिचय पेज (index.html) निर्माण;
              पाठ-1 का पिछला-बटन अब कोर्स-परिचय पर। पाठ-पेजों का GEN_NOTE v1.0 ही —
              ताकि अछूते पाठ byte-अछूते रहें।)
   ------------------------------------------------------------
   लोहे का नियम: कोई पाठ-पेज हाथ से न बने — सिर्फ़ यह script।
   स्रोत:  /_TEMPLATE.html (परत-2 — root मास्टर टेम्पलेट, home वाला universal ढाँचा)
         + generator/data/welding_lessons_data.js (परत-3 — पाठ-सामग्री का एकमात्र घर)
   चलाना: repo-रूट से → node generator/build_course_pages.js
   नतीजा: /courses/hi/<course-slug>/<code>-<num>-<slug>.html (SEO-नामकरण नियम)

   check-robot (fail = पेज नहीं बनेगा):
   1. हर पाठ ≥ 1200 शब्द (Founder-नियम 15-Jul: 1200-1300 न्यूनतम)
   2. हर पाठ में ≥ 1 रेखा-चित्र (svg) — अनिवार्य
   3. दिखने वाले text में square bracket नहीं — सिर्फ़ गोल ( )
   4. कोई font-size 16px से नीचे नहीं
   5. कूट-नाम (course.code आदि) पेज के दिखने वाले text में नहीं
   ============================================================ */

"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const { WELDING_COURSE, WELDING_LESSONS } =
  require(path.join(__dirname, "data", "welding_lessons_data.js"));

const TPL = fs.readFileSync(path.join(ROOT, "_TEMPLATE.html"), "utf8");

const STAMP = "01-Dec-2026";
const GEN_NOTE =
  "<!-- ⚙️ यह पेज generator से बना है (generator/build_course_pages.js v1.5 · " + STAMP + ") —\n" +
  "     हाथ से न बदलें। बदलाव: data/टेम्पलेट में करके generator दोबारा चलाएँ (परत-4 नियम)। -->";

/* ---------- सहायक ---------- */
function pad3(n){ return String(n).padStart(3, "0"); }

function fileName(course, l){
  /* SEO नियम: [code]-[num]-[slug].html · lowercase · hyphen · max 60 */
  const name = (course.code + "-" + pad3(l.num) + "-" + l.slug).toLowerCase();
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error("slug-नियम टूटा: " + name);
  if (name.length > 60) throw new Error("slug 60 से लंबा: " + name);
  return name + ".html";
}

function visibleText(html){
  /* svg + tags हटाकर सिर्फ़ पढ़ा जाने वाला text */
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

/* ---------- check-robot ---------- */
function checkRobot(course, l, contentHtml){
  const holes = [];
  /* v3.1 नियम-11: हर पाठ पर हुनर-टैग; (R)-पाठ में disclaimer-पंक्ति अनिवार्य */
  if (!l.tag || !/^[KDPAR+]+$/.test(l.tag)) holes.push("हुनर-टैग नहीं/ग़लत: " + l.tag);
  if (l.tag && l.tag.split("+").indexOf("R") !== -1 && visibleText(contentHtml).indexOf("यह परिचय है") === -1)
    holes.push("(R)-पाठ में परिचय-disclaimer पंक्ति नहीं");
  const words = wordCount(contentHtml);
  /* शब्द-जाँच अब buildPage में coreHtml पर (24-Aug फ़िक्स) */
  if (!/<svg[\s>]/.test(contentHtml)) holes.push("रेखा-चित्र (svg) नहीं मिला");
  const vis = visibleText(contentHtml);
  if (/[\[\]]/.test(vis)) holes.push("दिखने वाले text में square bracket");
  const small = contentHtml.match(/font(?:-size)?\s*:\s*0*([0-9]{1,2})(?:\.[0-9]+)?px/gi) || [];
  for (const m of small){
    const n = parseInt(m.match(/([0-9]{1,2})(?:\.[0-9]+)?px/i)[1], 10);
    if (n < 16) holes.push("font-size " + n + "px (< 16px): " + m.trim());
  }
  /* svg के font: shorthand भी जाँचो */
  const svgFonts = contentHtml.match(/font\s*:\s*[0-9]{3}\s+0*([0-9]{1,2})px/gi) || [];
  for (const m of svgFonts){
    const n = parseInt(m.match(/([0-9]{1,2})px/i)[1], 10);
    if (n < 16) holes.push("svg font " + n + "px (< 16px)");
  }
  /* svg font-size="NNpx" attribute-रूप भी जाँचो (20-Aug होल-फ़िक्स: पहले सिर्फ़ CSS-रूप देखता था) */
  const svgFontAttrs = contentHtml.match(/font-size\s*=\s*"0*([0-9]{1,2})px"/gi) || [];
  for (const m of svgFontAttrs){
    const n = parseInt(m.match(/([0-9]{1,2})px/i)[1], 10);
    if (n < 16) holes.push("svg font-size attribute " + n + "px (< 16px): " + m.trim());
  }
  const codeRe = new RegExp("\\b" + course.code + "\\b", "i");
  if (codeRe.test(vis)) holes.push("कूट-नाम (" + course.code + ") दिखने वाले text में");
  return { words, holes };
}

/* ---------- पाठ का content-HTML ---------- */
function loadMenu(){
  const src = fs.readFileSync(path.join(ROOT, "assets", "links.js"), "utf8");
  const box = {};
  new Function("window", src + "; window.__L = (typeof ACS_LINKS !== \'undefined\') ? ACS_LINKS : null;")(box);
  if (!box.__L || !Array.isArray(box.__L.menu)) throw new Error("links.js से menu नहीं पढ़ा गया");
  return box.__L.menu;
}
const MENU = loadMenu();
const MENU_HTML = MENU.map(m =>
  '<a class="acs-mitem" href="' + m.href + '"><span class="e">' + m.icon + "</span> " + m.label + "</a>"
).join("\n");
const MENU_FALLBACK_JS =
  '<script>if(typeof acsOpenMenu!=="function"){window.acsOpenMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.add("open");if(s)s.classList.add("open");};window.acsCloseMenu=function(){var d=document.getElementById("acsDrawer"),s=document.getElementById("acsScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("open");};window.acsLangToggle=window.acsLangToggle||function(){};}</scr' + 'ipt>';

function PART(num){ return WELDING_COURSE.parts.find(p => num >= p.from && num <= p.to) || WELDING_COURSE.parts[WELDING_COURSE.parts.length-1]; }

function ALL_LESSON_LINKS(course, curNum){
  return WELDING_LESSONS.map(x =>
    x.num === curNum
      ? '<span class="lsn-jumpcur">पाठ-' + x.num + " (यही)</span>"
      : '<a href="' + fileName(course, x) + '">पाठ-' + x.num + "</a>"
  ).join(" ");
}

/* v1.5: पाठ-फ़ोटो (डिजिटल मित्र जैसी): img/<code>-NNN.webp हो तभी; न हो तो ख़ाली (टूटी तस्वीर कभी नहीं) */
function photoDir(course){ return path.join(ROOT, "courses", course.lang, course.slug, "img"); }
function photoName(course, l){ return course.code + "-" + pad3(l.num) + ".webp"; }
function photoHtml(course, l){
  if (!fs.existsSync(path.join(photoDir(course), photoName(course, l)))) return "";
  return '<img class="lsn-photo" src="img/' + photoName(course, l) + '" alt="' + String(l.title).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;") + '" loading="lazy" ' +
    'style="display:block;width:100%;height:auto;border-radius:12px;margin:0 0 16px">\n';
}

function lessonBody(course, l, prevFile, nextFile){
  const secs = l.sections.map(s =>
    '<section class="lsn-sec">\n<h2>' + s.t + "</h2>\n" + s.h.trim() + "\n</section>"
  ).join("\n\n");

  const prev = prevFile
    ? '<a class="lsn-navbtn" href="' + prevFile + '">← पिछला पाठ</a>'
    : '<a class="lsn-navbtn" href="/courses/' + course.lang + '/' + course.slug + '/">← कोर्स-परिचय</a>';
  const next = nextFile
    ? '<a class="lsn-navbtn lsn-next" href="' + nextFile + '">अगला पाठ →</a>'
    : '<a class="lsn-navbtn lsn-next" href="./">🎉 कोर्स-सूची पर लौटें</a>';   /* v1.4 */

  return '\n<article class="lsn-wrap" data-lsn-num="' + l.num + '" data-course="' + course.slug + '">\n' +
    '<header class="lsn-head">\n' +
    '<p class="lsn-crumb"><a href="/courses/hi/">कोर्स</a> › ' + course.title + " › " +
      "हिस्सा-" + PART(l.num).n + ": " + PART(l.num).name + "</p>\n" +
    "<h1>पाठ-" + l.num + ": " + l.title + "</h1>\n" +
    '<p class="lsn-meta">पढ़ाई का समय: ' + l.minutes + " मिनट · पाठ " + l.num + " / " +
      course.totalLessons + " · पढ़ाई पूरी तरह मुफ़्त</p>\n" +
    '<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो</button>' +   /* v1.5 */
      '<a class="lsn-toolbtn" href="/courses/' + course.lang + "/" + course.slug + '/">📖 कोर्स-परिचय</a>' +
      '<details class="lsn-jump"><summary>📚 सभी पाठ</summary>\n<div class="lsn-jumplist">\n' +
      ALL_LESSON_LINKS(course, l.num) + "\n</div>\n</details></div>\n" +
    "</header>\n\n" +
    photoHtml(course, l) + secs + "\n\n" +
    '<section class="lsn-sec lsn-video">\n<h2>वीडियो (Video)</h2>\n' +
    (l.videoUrl
      ? '<p><a class="lsn-vidbtn" href="' + l.videoUrl + '" target="_blank" rel="noopener">▶ इस पाठ का जाँचा हुआ वीडियो देखें</a>' +
        (l.videoNote ? " — " + l.videoNote : "") + "</p>\n"
      : "<p>इस पाठ का जाँचा-परखा वीडियो जल्द यहीं जुड़ेगा। तब तक दो जीवित रास्ते:</p>\n") +   /* v1.5: लंबी रेखा नहीं */
    '<p class="lsn-vidrow">' +
      '<a class="lsn-vidbtn" href="https://www.youtube.com/results?search_query=' +
        encodeURIComponent((l.title.indexOf("वेल्डिंग") >= 0 ? "" : "वेल्डिंग ") + l.title + " हिंदी") +   /* v1.5: "वेल्डिंग" दो बार नहीं */
        '" target="_blank" rel="noopener">🎬 YouTube पर इस पाठ के वीडियो खोजें</a> ' +
      '<a class="lsn-vidbtn lsn-vidgov" href="https://bskillforum.bharatskills.gov.in/Home/video?flag=1&amp;pkTrade_ID=Welder&amp;pkCourse_ID=CTS" target="_blank" rel="noopener">🏛️ BharatSkills सरकारी वीडियो-मंच</a></p>\n' +
    '<p class="lsn-vidnote">(दोनों नई खिड़की में खुलते हैं। बाहरी site है, जानकारी ख़ुद जाँचें। वीडियो बिना भी पाठ पूरा है, पढ़ाई कहीं नहीं रुकती।)</p>\n' +
    "</section>\n\n" +
    '<nav class="lsn-nav">' + prev + next + "</nav>\n" +
    "</article>\n";
}

/* ---------- टेम्पलेट में जड़ना ---------- */
function buildPage(course, l, prevFile, nextFile){
  const body = lessonBody(course, l, prevFile, nextFile);
  /* 24-Aug robot-फ़िक्स: शब्द-गिनती सिर्फ़ पाठ-सामग्री (sections) पर — jumplist/ढाँचा-पाठ गिनती से बाहर */
  const coreHtml = l.sections.map(s => s.t + " " + s.h).join(" ");
  const { holes } = checkRobot(course, l, body);
  const coreWords = wordCount(coreHtml);
  if (coreWords < 1200) holes.push("शब्द-गिनती (सिर्फ़ सामग्री) " + coreWords + " (< 1200)");
  if (holes.length){
    console.error("❌ पाठ-" + l.num + " check-robot fail:");
    holes.forEach(h => console.error("   • " + h));
    return null;
  }

  const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
  const a = TPL.indexOf(S), b = TPL.indexOf(E);
  if (a < 0 || b < 0) throw new Error("_TEMPLATE.html में PAGE-CONTENT निशान नहीं मिले");

  let page = TPL.slice(0, a + S.length) + "\n" + body + "\n" + TPL.slice(b);

  /* head: title/meta/canonical (SEO) + पाठ-CSS */
  const canonical = "https://acslearn.com/courses/" + course.lang + "/" + course.slug + "/" +
                    fileName(course, l);
  page = page.replace(/<title>[\s\S]*?<\/title>/,
    "<title>" + l.metaTitle + "</title>\n" +
    '<meta name="description" content="' + l.metaDesc + '">\n' +
    '<meta name="robots" content="index, follow, max-image-preview:large">\n' +
    '<link rel="canonical" href="' + canonical + '">');
  const ld = { "@context": "https://schema.org", "@type": "LearningResource",
    "name": "पाठ-" + l.num + ": " + l.title, "description": l.metaDesc,
    "inLanguage": "hi", "isAccessibleForFree": true, "learningResourceType": "Lesson",
    "url": canonical,
    "isPartOf": { "@type": "Course", "name": course.title, "description": course.tagline,
      "provider": { "@type": "Organization", "name": "Applied Computer School (ACS)", "url": "https://acslearn.com" } } };
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "होम", "item": "https://acslearn.com/" },
    { "@type": "ListItem", "position": 2, "name": "कोर्स", "item": "https://acslearn.com/courses/hi/" },
    { "@type": "ListItem", "position": 3, "name": course.title, "item": "https://acslearn.com/courses/" + course.lang + "/" + course.slug + "/" },
    { "@type": "ListItem", "position": 4, "name": "पाठ-" + l.num + ": " + l.title, "item": canonical } ] };
  page = page.replace("</head>",
    '<meta property="og:title" content="' + l.metaTitle + '">\n' +
    '<meta property="og:description" content="' + l.metaDesc + '">\n' +
    '<meta property="og:type" content="article">\n' +
    '<meta property="og:url" content="' + canonical + '">\n' +
    '<meta property="og:site_name" content="Applied Computer School (ACS)">\n' +
    '<script type="application/ld+json">' + JSON.stringify(ld) + "</scr" + "ipt>\n" +
    '<script type="application/ld+json">' + JSON.stringify(bc) + "</scr" + "ipt>\n" +
    '<link rel="stylesheet" href="/assets/course-lesson.css">\n</head>');
  page = page.replace('<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + MENU_HTML + "\n</div>");
  page = page.replace("</body>", MENU_FALLBACK_JS + '\n<script src="/assets/course-lesson.js" defer></scr' + 'ipt>' + (course.progressJs ? '\n<script src="' + course.progressJs + '" defer></scr' + 'ipt>' : '') + '\n</body>');
  /* ── (30-Jul स्थायी-नियम, Founder) घड़ी+प्रगति-इंजन का लोहे का पहरा ──
     भविष्य का हर कोर्स-पाठ इसी नियम पर: course-lesson.css+js अनिवार्य।
     टेम्पलेट-बदलाव से कड़ी छूटे = build यहीं fail (पेज बनेगा ही नहीं)।
     दायरा: सिर्फ़ पाठ-पन्ने — course-details/index जैसे मेटा-पन्ने बाहर
     (उन पर "पढ़ा"-दर्ज = पाठ-गिनती का झूठा फुलाव)। */
  if (page.indexOf('/assets/course-lesson.js') < 0 || page.indexOf('/assets/course-lesson.css') < 0)
    throw new Error("स्थायी-नियम भंग: course-lesson इंजन-कड़ी पाठ-पेज में नहीं — " + (l && l.id));

  page = page.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + GEN_NOTE);
  return { page, words: coreWords };
}

/* ---------- मुख्य ---------- */
const outDir = path.join(ROOT, "courses", WELDING_COURSE.lang, WELDING_COURSE.slug);
fs.mkdirSync(outDir, { recursive: true });

let ok = 0, fail = 0;
WELDING_LESSONS.forEach((l, i) => {
  const prev = i > 0 ? fileName(WELDING_COURSE, WELDING_LESSONS[i-1]) : null;
  const next = i < WELDING_LESSONS.length - 1 ? fileName(WELDING_COURSE, WELDING_LESSONS[i+1]) : null;
  const built = buildPage(WELDING_COURSE, l, prev, next);
  if (!built){ fail++; return; }
  const f = fileName(WELDING_COURSE, l);
  fs.writeFileSync(path.join(outDir, f), built.page, "utf8");
  console.log("✅ पाठ-" + l.num + " → courses/" + WELDING_COURSE.lang + "/" +
    WELDING_COURSE.slug + "/" + f + " (" + built.words + " शब्द)");
  ok++;
});

/* ---------- v1.5: कोर्स-परिचय का hero, "किसके लिए", प्रमाणपत्र-नमूना, फ़ीस-चार्ट (डिजिटल मित्र जैसा) ---------- */
/* प्रमाणपत्र का नाम: courses_data.js का SE021 cert_hi/cert_en (एक चीज़ = एक जगह; dashboard का प्रमाणपत्र भी वहीं से) */
const COURSE_ID = "SE021";
const CERT = (function(){ const w = {}; new Function("window", "self", fs.readFileSync(path.join(ROOT, "assets", "courses_data.js"), "utf8") + ";window.__S=SELF_EMP_COURSES;")(w, w);
  const c = w.__S.find(x => x && x.id === COURSE_ID); if (!c || !c.cert_hi || !c.cert_en || !c.name_en) throw new Error("courses_data.js में " + COURSE_ID + " का cert_hi/cert_en/name_en नहीं"); return c; })();
const CERT_HI = CERT.cert_hi, CERT_EN = CERT.cert_en;
const escH = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const PILL = t => '<h2 style="text-align:center;border-left:0;padding-left:0;margin:34px 0 14px"><span style="display:inline-block;background:#0B1F3A;color:#F9A825;border:2px solid #F9A825;border-radius:999px;padding:10px 26px;font-size:20px;box-shadow:0 3px 10px rgba(11,31,58,.25)">' + t + '</span></h2>\n';
function heroBlock(course, firstFile){
  const chip = t => '<span style="display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.45);color:#fff;border-radius:20px;padding:7px 14px;font-size:16px;margin:4px 6px 0 0">' + t + '</span>';
  /* hero-चित्र: img/wld-hero.webp हो तभी (v1.5-ब: Founder का चित्र 01-Dec-2026 को आया; alt में उसी का वर्णन) */
  const img = fs.existsSync(path.join(photoDir(course), course.code + "-hero.webp"))
    ? '<img src="img/' + course.code + '-hero.webp" width="1200" height="675" alt="वर्कशॉप में हेलमेट और दस्ताने पहनकर वेल्डिंग करते और सीखते युवा: ' + escH(course.title) + '" onerror="this.remove()" style="display:block;width:100%;height:auto;border-radius:14px;margin:0 0 18px;box-shadow:0 6px 24px rgba(0,0,0,.35)">\n' : "";
  return '<section style="background:linear-gradient(135deg,#0B1F3A 0%,#1565C0 100%);border-bottom:4px solid #F9A825;border-radius:14px;padding:26px 20px;margin:0 0 26px;color:#fff">\n' +
    '<p class="lsn-crumb" style="color:#cfe0f5;margin:0 0 10px"><a href="/courses/hi/" style="color:#F9A825">कोर्स</a> › ' + escH(course.title) + '</p>\n' + img +
    '<h1 style="color:#fff;margin:0 0 6px;line-height:1.35">' + escH(course.title) + '</h1>\n' +
    '<p style="font-size:17px;color:#cfe0f5;margin:0 0 10px">' + escH(CERT.name_en) + '</p>\n' +
    '<p style="font-size:19px;color:#eaf2fc;margin:0 0 12px">आँख की सुरक्षा से अपनी वेल्डिंग दुकान तक: पहले वेल्डर-सहायक बनकर कमाना, फिर अपनी दुकान खोलना। छड़-वेल्डिंग, गैस-वेल्डिंग और कटाई, MIG, TIG, पाइप, दोष की जाँच और धंधे का हिसाब, कक्षा-6 की हिंदी में।</p>\n' +
    chip("📖 " + course.totalLessons + " पाठ: पूरी तरह मुफ़्त") + chip("📝 120-प्रश्न online परीक्षा: मुफ़्त (ईमेल से रजिस्ट्रेशन)") + chip("📜 प्रमाणपत्र ₹125: गोल्डन बैज के साथ") + "\n" +
    '<p style="margin:18px 0 0">\n' +
    '<a href="' + firstFile + '" style="display:inline-block;background:#F9A825;color:#0B1F3A;font-weight:bold;font-size:20px;border-radius:10px;padding:13px 22px;text-decoration:none;margin:0 10px 10px 0">🚀 पाठ-1 से पढ़ना शुरू करो</a>\n' +
    '<a href="#wld-fees" style="display:inline-block;background:transparent;color:#fff;border:2px solid #fff;font-size:18px;border-radius:10px;padding:11px 18px;text-decoration:none;margin:0 0 10px">💰 फ़ीस चार्ट देखो</a></p>\n' +
    '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px">\n' +
    [course.parts.length + " हिस्से", course.totalLessons + " पाठ", (course.totalLessons * 5).toLocaleString("en-IN") + " अभ्यास-सवाल", "कक्षा-6 हिंदी · बिना login"].map(t =>
      '<div style="flex:1 1 120px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.35);border-radius:10px;padding:10px;text-align:center;font-size:17px;font-weight:bold">' + t + '</div>').join("\n") + '\n' +
    '</div>\n</section>\n\n';
}
function introBlock(course){
  return '<section class="lsn-sec">\n<h2>यह कोर्स किसके लिए है</h2>\n' +
    "<p>यह कोर्स उनके लिए है जो वेल्डिंग का हुनर सीखकर कमाना चाहते हैं: नए सीखने वाले, दुकान पर हेल्पर, पहले से काम करने वाले वेल्डर, और अपनी वेल्डिंग दुकान खोलने का सपना देखने वाले। पढ़ने के लिए कक्षा-6 तक की हिंदी काफ़ी है।</p>\n" +
    "<p>" + course.parts.length + " हिस्सों में " + course.totalLessons + " पाठ हैं। शुरुआत सुरक्षा, यंत्रों और धातु की पहचान से होती है। फिर छड़-वेल्डिंग, वेल्डिंग का नक़्शा और चिह्न, गैस-वेल्डिंग और कटाई, MIG, TIG और दूसरी विधियाँ, पाइप और फ़ैब्रिकेशन, दोष की जाँच और गुणवत्ता, और आधुनिक वेल्डिंग। अंत में अपनी दुकान की पूरी सीढ़ी और कमाई की राह।</p>\n" +
    "<p>पढ़ाई का रास्ता सीधा है: <b>पहले यहाँ मुफ़्त पढ़ो</b>। हर पाठ के अंत में 5 छोटे अभ्यास-प्रश्न हैं, जिनसे अपनी समझ जाँच सकते हो। कोर्स पूरा होने पर 120-प्रश्न की ऑनलाइन परीक्षा (dashboard से) है। पास करने पर «" + escH(CERT_HI) + "» मिलता है।</p>\n" +
    '<p class="wld-legend"><b>रंग का मतलब:</b> <span class="lg lg-done">हरा = पढ़ लिया</span> · <span class="lg">काला = अभी बाक़ी</span> · <span class="lg lg-miss">लाल = छूट गया</span></p>\n' +
    "</section>\n\n";
}
function certFeeBlock(course){
  const T = course.totalLessons;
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
    tx(400, 266, 17, "ने " + T + " पाठों का यह कोर्स पढ़कर ऑनलाइन परीक्षा में ____% अंक पाए:", ' fill="#0B1F3A"') +
    tx(400, 304, 26, escH(CERT_HI), ' font-weight="bold" fill="#0B1F3A"') +
    tx(400, 330, 17, escH(CERT_EN), ' fill="#0B1F3A"') +
    tx(400, 368, 16, "जारी: __.__.____ · ऑनलाइन जाँच मान्य: __.__.____ तक (5 साल)", ' fill="#2E7D32"') +
    tx(400, 396, 16, "प्रमाणपत्र-संख्या: ACS-CC-____-______ · यह सरकारी प्रमाणपत्र नहीं है।", ' fill="#0B1F3A"') +
    '<rect x="640" y="420" width="96" height="96" fill="none" stroke="#0B1F3A" stroke-width="2"/>' + tx(688, 474, 18, "QR", ' fill="#0B1F3A"') + tx(688, 532, 16, "जाँच-QR (यहाँ)", ' fill="#0B1F3A"') +
    '<line x1="70" y1="492" x2="300" y2="492" stroke="#0B1F3A" stroke-width="2"/>' + tx(185, 516, 16, "अधिकृत हस्ताक्षर (FFGPMTrust)", ' fill="#0B1F3A"') +
    '<text x="400" y="330" text-anchor="middle" font-size="110" font-weight="bold" fill="#1565C0" opacity="0.14" transform="rotate(-24 400 300)">नमूना SAMPLE</text></svg>';
  const td = 'style="padding:10px;border:1px solid #c9d4e4"';
  return '<section class="lsn-sec">\n' +
    PILL("📜 प्रमाणपत्र का नमूना") +
    "<p>पूरा कोर्स पढ़कर ऑनलाइन परीक्षा पास करने पर ऐसा डिजिटल प्रमाणपत्र मिलेगा: <b>" + escH(CERT_HI) + "</b> (" + escH(CERT_EN) + ")। इस पर आपका नाम, अंक, जारी होने की तारीख़, और जाँच (verify) के लिए अपना अलग नंबर व QR होगा। जारी होने से 5 साल तक दुनिया में कहीं से भी ऑनलाइन असली-नक़ली जाँचा जा सकेगा। नीचे सिर्फ़ नमूना है।</p>\n" +
    '<div style="max-width:760px;margin:14px auto;border:1px solid #c9d4e4;border-radius:10px;overflow:hidden;background:#fff">\n' + svg + '\n</div>\n' +
    '<p style="font-size:16px"><b>ध्यान:</b> ऊपर वाला चित्र सिर्फ़ नमूना (sample) है। यह किसी का असली प्रमाणपत्र नहीं है। असली प्रमाणपत्र परीक्षा पास करने पर ही बनता है।</p>\n' +
    "<p><b>practical अलग है:</b> ऑनलाइन परीक्षा पास करने पर ऊपर वाला प्रमाणपत्र मिलता है। किसी ACS केंद्र या वर्कशॉप पर practical (हाथ से वेल्डिंग) अलग सेवा है। उसकी जानकारी केंद्र देगा।</p>\n" +
    PILL("💰 फ़ीस चार्ट").replace("<h2 ", '<h2 id="wld-fees" ') +
    '<table style="width:100%;border-collapse:collapse;font-size:17px">\n' +
    '<tr style="background:#0B1F3A;color:#fff"><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">क्या</th><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">फ़ीस</th></tr>\n' +
    "<tr><td " + td + ">सभी " + T + " पाठ online पढ़ना + हर पाठ के 5 अभ्यास-सवाल</td><td " + td + "><b>₹0: पूरी तरह मुफ़्त</b>, बिना login भी</td></tr>\n" +
    "<tr><td " + td + ">ऑनलाइन परीक्षा (120 प्रश्न; एक दिन में 2 परीक्षाएँ तक)</td><td " + td + "><b>₹0: सबके लिए मुफ़्त</b>। बस ईमेल से रजिस्ट्रेशन चाहिए। (" +
      '<a href="/dashboard/" style="color:#1565C0;font-weight:700;text-decoration:underline">ACS-ID से login</a> करके)</td></tr>\n' +
    "<tr><td " + td + ">डिजिटल प्रमाणपत्र-PDF (" + escH(CERT_HI) + ", QR-जाँच सहित), परीक्षा पास करने के बाद</td><td " + td + "><b>₹125</b>: मर्ज़ी हो तो लें। इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है। न लें, तो भी पढ़ाई मुफ़्त रहती है।<br><b>रजिस्ट्रेशन ज़रूरी है।</b> रजिस्ट्रेशन के लिए " +
      '<a href="/join.html" style="display:inline-block;margin-top:6px;background:#2E7D32;color:#fff;font-weight:700;border-radius:8px;padding:7px 14px;text-decoration:none">📝 यहाँ क्लिक / टच करें</a></td></tr>\n' +
    "<tr><td " + td + ">केंद्र या वर्कशॉप पर offline प्रशिक्षण (practical)</td><td " + td + ">Paid: राशि केंद्र की सूचना से (ACS-न्यूनतम नियम लागू)</td></tr>\n" +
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

/* ---------- कोर्स-परिचय पेज (index.html) — SEO-नियम: /courses/[lang]/[slug]/index.html ---------- */
function buildCourseIndex(course, lessons){
  const GEN_NOTE_IDX =
    "<!-- ⚙️ यह पेज generator से बना है (generator/build_course_pages.js v1.5 · 01-Dec-2026) —\n" +
    "     हाथ से न बदलें। बदलाव: data/टेम्पलेट में करके generator दोबारा चलाएँ (परत-4 नियम)। -->";

  /* v1.5: हर हिस्सा एक dropdown (data-from/data-to: wld-progress.js चालू हिस्सा अपने-आप खोलता है, पढ़े पाठ हरे करता है) */
  function partBlock(pt){
    const inPart = lessons.filter(l => l.num >= pt.from && l.num <= pt.to);
    if (!inPart.length) return "";
    const items = inPart.map(l =>
      '<li class="ci-item"><a class="crs-lsn" data-num="' + l.num + '" href="' + fileName(course, l) + '">पाठ-' + l.num + ": " + l.title +
      '</a><span class="ci-min">' + l.minutes + " मिनट</span></li>"
    ).join("\n");
    const last = inPart[inPart.length - 1].num;
    const soon = (last < pt.to) ? '\n<p class="ci-soon">पाठ ' + (last + 1) + "-" + pt.to + ": जल्द जुड़ेंगे।</p>" : "";
    return '<details class="ci-drop" data-from="' + pt.from + '" data-to="' + pt.to + '">\n' +
      /* पाठ-गिनती घूमने वाले तीर से बाहर: हिस्सा खुलने पर बस ▼ घूमता है, "पाठ 1-20" सीधा रहता है */
      '<summary><span>हिस्सा-' + pt.n + ": " + pt.name + '</span><span class="ci-rng">पाठ ' + pt.from + "-" + pt.to + ' <span class="ci-arrow">▼</span></span></summary>\n' +
      '<ul class="ci-list">\n' + items + "\n</ul>" + soon + "\n</details>\n\n";
  }
  const partSections = course.parts.map(partBlock).join("");
  const complete = lessons.length === course.totalLessons;
  const firstFile = fileName(course, lessons[0]);
  const hero = heroBlock(course, firstFile), intro = introBlock(course), certFee = certFeeBlock(course);
  checkNewIndexParts(hero + intro + certFee);

  const body = '\n<article class="lsn-wrap ci-wrap" data-course-index="' + course.slug + '">\n' +
    hero + intro + certFee +
    PILL("📚 सभी " + course.totalLessons + " पाठ, " + course.parts.length + " हिस्सों में") +
    partSections +
    (complete ? "" :
      '<section class="lsn-sec">\n<h2>आगे के हिस्से</h2>\n' +
      "<p>पूरा कोर्स " + course.totalLessons + " पाठों का है। हर नया पाठ तैयार होते ही यहीं जुड़ता है। जो पाठ अभी नहीं बना, उसका झूठा बटन यहाँ कभी नहीं मिलेगा।</p>\n</section>\n\n") +
    '<nav class="lsn-nav"><a class="lsn-navbtn lsn-next" href="' + firstFile + '">पाठ-1 से शुरू करें →</a></nav>\n' +
    "</article>\n";

  /* index की check-robot: bracket · font · कूट-नाम (शब्द-गिनती नियम पाठों का है, परिचय का नहीं) */
  const vis = visibleText(body);
  const holes = [];
  if (/[\[\]]/.test(vis)) holes.push("square bracket");
  const small = body.match(/font(?:-size)?\s*:\s*0*([0-9]{1,2})(?:\.[0-9]+)?px/gi) || [];
  for (const m of small){
    const n = parseInt(m.match(/([0-9]{1,2})(?:\.[0-9]+)?px/i)[1], 10);
    if (n < 16) holes.push("font " + n + "px");
  }
  if (new RegExp("\\b" + course.code + "\\b", "i").test(vis)) holes.push("कूट-नाम दिखने वाले text में");
  if (holes.length){ console.error("❌ कोर्स-परिचय check-robot fail: " + holes.join(" · ")); return false; }

  const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
  const a = TPL.indexOf(S), b = TPL.indexOf(E);
  let page = TPL.slice(0, a + S.length) + "\n" + body + "\n" + TPL.slice(b);
  const canonical = "https://acslearn.com/courses/" + course.lang + "/" + course.slug + "/";
  page = page.replace(/<title>[\s\S]*?<\/title>/,
    "<title>" + course.title + " — मुफ़्त ऑनलाइन कोर्स | ACS</title>\n" +
    '<meta name="description" content="' + course.title + ' का पूरा मुफ़्त ऑनलाइन कोर्स सरल हिंदी में — सुरक्षा से हुनर तक, ' + course.totalLessons + ' पाठ। बिना login पढ़िए, अपनी गति से।">\n' +
    '<meta name="robots" content="index, follow, max-image-preview:large">\n' +
    '<link rel="canonical" href="' + canonical + '">');
  page = page.replace("</head>",
    '<link rel="stylesheet" href="/assets/course-lesson.css">\n' +
    "<style>.ci-list{list-style:none;padding:0;margin:12px 0}.ci-item{display:flex;justify-content:space-between;gap:10px;padding:12px 4px;border-bottom:1px solid #E2E8F0;font-size:18px}.ci-item a{color:#1565C0;text-decoration:none;font-weight:600}.ci-min{color:#2E7D32;font-size:16px;white-space:nowrap}.ci-soon{color:#0B1F3A;font-size:17px;font-weight:600;margin-top:10px}" +
    /* v1.5: हिस्सों के dropdown (wld-progress.js भी यही रूप लगाता है; JS न चले तब भी सूची साफ़ दिखे) */
    ".ci-drop{border:1px solid #1565C0;border-radius:14px;margin:14px 0;background:#FFFFFF;overflow:hidden}.ci-drop>summary{cursor:pointer;list-style:none;padding:16px 18px;font-size:21px;font-weight:700;color:#F5F7FA;background:#0B1F3A;display:flex;justify-content:space-between;align-items:center;gap:10px}.ci-drop>summary::-webkit-details-marker{display:none}.ci-drop>summary .ci-rng{color:#F9A825;font-size:18px;white-space:nowrap}.ci-drop>summary .ci-arrow{display:inline-block;color:#F9A825;font-size:18px}.ci-drop .ci-list{padding:10px 16px}</style>\n</head>");
  page = page.replace('<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + MENU_HTML + "\n</div>");
  page = page.replace("</body>", MENU_FALLBACK_JS + (course.progressJs ? '\n<script src="' + course.progressJs + '" defer></scr' + 'ipt>' : "") + "\n</body>");
  page = page.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + GEN_NOTE_IDX);
  fs.writeFileSync(path.join(outDir, "index.html"), page, "utf8");
  console.log("✅ कोर्स-परिचय → courses/" + course.lang + "/" + course.slug + "/index.html");
  return true;
}
if (!buildCourseIndex(WELDING_COURSE, WELDING_LESSONS)) fail++;

console.log("\n— नतीजा: " + ok + " पेज बने · " + fail + " fail —");
if (fail) process.exit(1);
/* 11-Nov-2026 (SEO): अंतिम SEO-परत : छोटा शीर्षक, पेज-विशेष description, attribute-escape (नियम lib_seo_hunar.js) */
require("./build_seo_meta.js").run({ quiet: true });
