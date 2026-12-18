/* ============================================================
   sudhar_twv_mitra.js v1.0 · 01-Dec-2026 (परत-4, सुधार-script)
   टू-व्हीलर कोर्स (SE022) को डिजिटल मित्र जैसा बनाना (Founder की कोर्स-सुधार योजना, क्रम में तीसरा कोर्स:
   DCA → ई-कॉमर्स → टू-व्हीलर)।
   ------------------------------------------------------------
   क्यों सुधार-script, generator नहीं: generator/build_twv_pages.js का data (twv_course_data.js) पुराना है।
   4-Aug की भराव-सफ़ाई (laptop-औज़ार twv_safai.js) सीधे पन्नों पर हुई थी, data में नहीं लौटी। पुराना generator
   चलाने पर 448 पन्नों में भराव ("धन्यवाद", "शुभकामनाएँ" जैसे ख़ाली हिस्से) लौट आता है। इसलिए इस कोर्स का सच
   अभी live पन्ने हैं; यह script उन्हीं पन्नों में सिर्फ़ ये हिस्से बदलती है, पाठ की पढ़ाई का एक भी शब्द नहीं:
   हर पाठ (466):
     1. ऊपर डिजिटल मित्र जैसी 3-बटन पंक्ति: 🔊 पूरा पाठ सुनो | 📖 कोर्स-परिचय | 📚 सभी पाठ (अध्याय के पाठों की
        वही सूची, जो पहले सरल-सार के नीचे अलग डिब्बे में थी; अलग डिब्बा हटा)। "पढ़ना कठिन लगे?" वाली
        पंक्ति हटी (डिजिटल मित्र में नहीं है; 🔊 बटन वहीं है)।
     2. पाठ-फ़ोटो की जगह: img/<पाठ-पता>.webp हो तभी फ़ोटो; न हो तो कुछ नहीं (टूटी तस्वीर कभी नहीं)।
     3. वीडियो-हिस्सा: "तब तक दो जीवित रास्ते:" + YouTube-खोज (जैसा था) + सरकारी भारत स्किल्स (ITI की
        मुफ़्त पढ़ाई, ट्रेड Mechanic Two and Three Wheeler)। लंबी रेखा हटी। वीडियो-रोबोट (VQR) की सूची
        आने पर player यहीं वीडियो दिखाता है (assets/vqr-player.js v1.5)।
     4. पिछला/अगला: कोर्स का सही क्रम (assets/toc/SE022.json, अध्याय-दर-अध्याय)। पहले अध्याय-13 के
        पाठ 26-30 कड़ी में कोर्स के अंत में जुड़े थे (दर्ज होल); अब 13.25 → 13.26 … 13.30 → 14.1, और
        आख़िरी पाठ (27.6) पर "🎉 कोर्स-सूची पर लौटें"। बाक़ी 461 पन्नों की कड़ी जैसी थी वैसी।
     5. ऊपर की टिप्पणी: "पुराना generator न चलाएँ, सुधार इस script से"।
   कोर्स-घर (index.html):
     hero (नीली पट्टी, नाम, 3 छोटे संदेश, 2 बटन, 4 गिनती-खाने; img/twv-hero.webp हो तो उसकी तस्वीर भी),
     "यह कोर्स किसके लिए है", प्रमाणपत्र का नमूना, फ़ीस-चार्ट। प्रमाणपत्र का नाम = courses_data.js का
     SE022 cert_hi/cert_en (एक चीज़ = एक जगह; dashboard का प्रमाणपत्र भी वहीं से)। अध्याय-सूची जैसी थी।
   ------------------------------------------------------------
   हर बार वही नतीजा: पुराने रूप पर भी, बदले रूप पर भी (दोबारा चलाने पर कुछ नहीं बदलता)।
   चलाना (repo-रूट से):  node generator/sudhar_twv_mitra.js          (लिखता है)
                        node generator/sudhar_twv_mitra.js --check  (कुछ नहीं लिखता; कोई पन्ना बाक़ी हो तो exit 1)
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const DIR = path.join(ROOT, "courses", "hi", "two-wheeler");
const IMG = path.join(DIR, "img");
const HOME = "/courses/hi/two-wheeler/";
const CHECK = process.argv.indexOf("--check") >= 0;
const N = s => String(s).normalize("NFC");             /* पन्नों में ड़/ढ़ अलग-अलग अक्षर-जोड़ से लिखे हैं (NFC) */
const stop = m => { console.error("[STOP] " + m); process.exit(1); };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attr = s => esc(s).replace(/"/g, "&quot;");

/* ---------- कोर्स का क्रम: assets/toc/SE022.json (अध्याय-दर-अध्याय) ---------- */
const TOC = JSON.parse(fs.readFileSync(path.join(ROOT, "assets", "toc", "SE022.json"), "utf8"));
const ORDER = [].concat.apply([], TOC.chapters.map(c => c.lessons.map(l => l.u.split("/").pop())));
const PAGES = fs.readdirSync(DIR).filter(f => /^twv-[0-9a-z-]+\.html$/.test(f)).sort();
if (TOC.course_id !== "SE022" || TOC.chapters.length !== 30 || ORDER.length !== 466 || new Set(ORDER).size !== 466) stop("assets/toc/SE022.json: 30 अध्याय, 466 अलग पाठ चाहिए");
if (PAGES.length !== 466 || PAGES.some(f => ORDER.indexOf(f) < 0)) stop("courses/hi/two-wheeler में 466 पाठ-पन्ने चाहिए, हर एक सूची में (मिले " + PAGES.length + ")");

/* ---------- प्रमाणपत्र का नाम: courses_data.js (SE022) ---------- */
const CERT = (function () {
  const w = {};
  new Function("window", "self", fs.readFileSync(path.join(ROOT, "assets", "courses_data.js"), "utf8") + ";window.__S=SELF_EMP_COURSES;")(w, w);
  const c = w.__S.find(x => x && x.id === "SE022");
  if (!c || !c.cert_hi || !c.cert_en) stop("courses_data.js में SE022 का cert_hi/cert_en नहीं");
  return c;
})();
const CERT_HI = CERT.cert_hi, CERT_EN = CERT.cert_en;

/* ---------- पाठ-पन्ना ---------- */
const NOTE_RE = /<!-- ⚙️ यह पेज generator से बना है \(generator\/build_twv_pages\.js v1\.0 · 03-Aug-2026\)[\s\S]*?-->/;
const NOTE = N("<!-- ⚙️ यह पेज generator/build_twv_pages.js v1.0 (03-Aug-2026) से बना था। 01-Dec-2026 से इसमें सुधार सिर्फ़\n" +
  "     generator/sudhar_twv_mitra.js से (3-बटन पंक्ति, फ़ोटो की जगह, वीडियो-हिस्सा, सही क्रम)। पुराना generator न चलाएँ:\n" +
  "     उसका data पुराना है, पाठ की सुधरी सामग्री उसमें नहीं। हाथ से भी न बदलें। -->");
const HARD = N('<p class="lsn-meta">पढ़ना कठिन लगे? हर हिस्से का 🔊 बटन दबाओ — पाठ बोलकर सुनाएगा।</p>\n');
const OLD_TOOLS = '<p class="lsn-tools"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो</button> <a class="lsn-toolbtn" href="' + HOME + '">📖 कोर्स-परिचय</a></p>\n';
const OLD_JUMP_RE = new RegExp("\\n\\n<details class=\"lsn-jump\">\\n<summary>" + N("📚 इस अध्याय के सब पाठ") + "</summary>\\n<div class=\"lsn-jumplist\">\\n([\\s\\S]*?)\\n</div>\\n</details>\\n\\n");
const T3_RE = /<div class="lsn-tools3">[\s\S]*?<div class="lsn-jumplist">\n([\s\S]*?)\n<\/div>\n<\/details><\/div>\n/;
const tools3 = list => '<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो</button>' +
  '<a class="lsn-toolbtn" href="' + HOME + '">📖 कोर्स-परिचय</a><details class="lsn-jump"><summary>📚 सभी पाठ</summary>\n' +
  '<div class="lsn-jumplist">\n' + list + '\n</div>\n</details></div>\n';
const VID_OLD = N("<p>इस पाठ का जाँचा-परखा वीडियो जल्द यहीं जुड़ेगा। तब तक एक जीवित रास्ता —</p>");
const VID_NEW = N("<p>इस पाठ का जाँचा-परखा वीडियो जल्द यहीं जुड़ेगा। तब तक दो जीवित रास्ते:</p>");
const GOV = ' <a class="lsn-vidbtn lsn-vidgov" href="https://bharatskills.gov.in/Home/CTS" target="_blank" rel="noopener">' + N("🏛️ भारत स्किल्स: सरकारी ITI की मुफ़्त पढ़ाई") + "</a>";
const NOTEV_OLD = N('<p class="lsn-vidnote">(नई खिड़की में; वीडियो बिना भी पाठ पूरा — पढ़ाई कहीं नहीं रुकती।)</p>');
const NOTEV_NEW = N('<p class="lsn-vidnote">(दोनों नई खिड़की में खुलते हैं। बाहरी site है, जानकारी ख़ुद जाँचें। वीडियो बिना भी पाठ पूरा है, पढ़ाई कहीं नहीं रुकती।)</p>');
const photoName = f => f.replace(/\.html$/, ".webp");
const once = (s, sub, what) => { const i = s.indexOf(sub); if (i < 0 || s.indexOf(sub, i + 1) >= 0) throw new Error(what + ": ठीक एक बार नहीं मिला"); return i; };

function lessonPage(f, html, prev, next) {
  let s = html;
  /* 5. ऊपर की टिप्पणी */
  if (s.indexOf(NOTE) < 0) { if (!NOTE_RE.test(s)) throw new Error("ऊपर की generator-टिप्पणी नहीं मिली"); s = s.replace(NOTE_RE, () => NOTE); }
  /* 1. 3-बटन पंक्ति */
  let list;
  const oj = OLD_JUMP_RE.exec(s);
  if (oj) {
    if (T3_RE.test(s)) throw new Error("पुराना अलग डिब्बा और नई पंक्ति दोनों");
    list = oj[1];
    s = s.replace(OLD_JUMP_RE, "\n\n");
    if (s.indexOf(HARD) >= 0) { once(s, HARD, "पढ़ना कठिन लगे"); s = s.replace(HARD, ""); }
    once(s, OLD_TOOLS, "पुरानी 2-बटन पंक्ति");
    s = s.replace(OLD_TOOLS, () => tools3(list));
  } else {
    const t = T3_RE.exec(s);
    if (!t) throw new Error("न पुराना सूची-डिब्बा, न नई 3-बटन पंक्ति");
    list = t[1];
    s = s.replace(T3_RE, () => tools3(list));
  }
  if ((s.match(/<span class="lsn-jumpcur">/g) || []).length !== 1 || (s.match(/class="lsn-jump"/g) || []).length !== 1) throw new Error("सूची में अभी का पाठ ठीक एक बार नहीं");
  if (s.indexOf('<p class="lsn-tools">') >= 0 || s.indexOf(HARD) >= 0) throw new Error("पुरानी पंक्ति बची");
  /* 2. पाठ-फ़ोटो की जगह */
  s = s.replace(/<img class="lsn-photo" [^>]*>\n/g, "");
  if (fs.existsSync(path.join(IMG, photoName(f)))) {
    const h1 = (/<h1>[^<]*?: ([^<]*)<\/h1>/.exec(s) || [])[1] || "";
    once(s, "</header>\n\n", "</header>");
    s = s.replace("</header>\n\n", () => "</header>\n\n" + '<img class="lsn-photo" src="img/' + photoName(f) + '" alt="' + attr(h1) + '" loading="lazy" ' +
      'style="display:block;width:100%;height:auto;border-radius:12px;margin:0 0 16px">\n');
  }
  /* 3. वीडियो-हिस्सा */
  if (s.indexOf(VID_NEW) < 0) { once(s, VID_OLD, "वीडियो-वाक्य"); s = s.replace(VID_OLD, () => VID_NEW); }
  if (s.indexOf(GOV) < 0) {
    const m = /(<p class="lsn-vidrow"><a class="lsn-vidbtn" href="https:\/\/www\.youtube\.com\/results\?search_query=[^"]+" target="_blank" rel="noopener">🎬 YouTube पर इस पाठ के वीडियो खोजें<\/a>)(<\/p>)/.exec(s);
    if (!m) throw new Error("YouTube-खोज बटन नहीं मिला");
    s = s.replace(m[0], () => m[1] + GOV + m[2]);
  }
  if (s.indexOf(NOTEV_NEW) < 0) { once(s, NOTEV_OLD, "वीडियो-नोट"); s = s.replace(NOTEV_OLD, () => NOTEV_NEW); }
  const vsec = (s.match(/<section class="lsn-sec lsn-video">[\s\S]*?<\/section>/) || [])[0] || "";
  if (!vsec || vsec.indexOf("—") >= 0) throw new Error("वीडियो-हिस्से में लंबी रेखा");
  /* 4. पिछला/अगला (सही क्रम) */
  const pv = prev ? '<a class="lsn-navbtn" href="' + prev + '">← पिछला पाठ</a>' : '<a class="lsn-navbtn" href="' + HOME + '">← कोर्स-परिचय</a>';
  const nx = next ? '<a class="lsn-navbtn lsn-next" href="' + next + '">अगला पाठ →</a>' : '<a class="lsn-navbtn lsn-next" href="' + HOME + '">🎉 कोर्स-सूची पर लौटें</a>';
  if ((s.match(/<nav class="lsn-nav">[\s\S]*?<\/nav>/g) || []).length !== 1) throw new Error("lsn-nav ठीक एक नहीं");
  s = s.replace(/<nav class="lsn-nav">[\s\S]*?<\/nav>/, () => '<nav class="lsn-nav">' + pv + nx + "</nav>");
  return s;
}

/* ---------- कोर्स-घर ---------- */
const TOTAL = ORDER.length, CH = TOC.chapters.length;
const FIRST = ORDER[0];
const EARN = ORDER.filter(f => /^twv-01-09-5-/.test(f))[0];            /* पाठ 1.9.5 "कमाई-पहले रास्ता" */
if (!EARN) stop("पाठ 1.9.5 (कमाई-पहले रास्ता) नहीं मिला");
const HERO_TITLE = N("मोटरसाइकिल व टू-व्हीलर रिपेयरिंग, सर्विसिंग, EV एवं उद्यमिता कोर्स");   /* 12-Nov Founder: दोनों शब्द (seo_index_meta.js जैसा) */
const HERO_EN = CERT.name_en;                                           /* courses_data: Motorcycle & Two-Wheeler Repair, Servicing, EV & Entrepreneurship */

function heroBlock() {
  const chip = t => '<span style="display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.45);color:#fff;border-radius:20px;padding:7px 14px;font-size:16px;margin:4px 6px 0 0">' + t + '</span>';
  /* hero-चित्र: img/twv-hero.webp हो तभी (नाप लिखा ताकि पन्ना नीचे न कूदे; न खुले तो हटे) */
  const img = fs.existsSync(path.join(IMG, "twv-hero.webp"))
    ? '<img src="img/twv-hero.webp" width="1200" height="675" alt="' + N("वर्कशॉप में मोटरसाइकिल की मरम्मत और इलेक्ट्रिक स्कूटर की बैटरी जाँचते युवा मैकेनिक: मोटरसाइकिल व टू-व्हीलर रिपेयरिंग कोर्स") + '" onerror="this.remove()" style="display:block;width:100%;height:auto;border-radius:14px;margin:0 0 18px;box-shadow:0 6px 24px rgba(0,0,0,.35)">\n' : "";
  return '<section style="background:linear-gradient(135deg,#0B1F3A 0%,#1565C0 100%);border-bottom:4px solid #F9A825;border-radius:14px;padding:26px 20px;margin:0 0 26px;color:#fff">\n' +
    '<p class="lsn-crumb" style="color:#cfe0f5;margin:0 0 10px"><a href="/courses/hi/" style="color:#F9A825">कोर्स</a> › ' + esc(HERO_TITLE) + '</p>\n' + img +
    '<h1 style="color:#fff;margin:0 0 6px;line-height:1.35">' + esc(HERO_TITLE) + '</h1>\n' +
    '<p style="font-size:17px;color:#cfe0f5;margin:0 0 10px">' + esc(HERO_EN) + '</p>\n' +
    '<p style="font-size:19px;color:#eaf2fc;margin:0 0 12px">' + N("पंक्चर से इंजन तक, पेट्रोल बाइक से EV तक: मोटरसाइकिल और स्कूटर की मरम्मत व सर्विसिंग सीखकर कमाना, फिर अपना वर्कशॉप खोलना। सुरक्षा, औज़ार, इंजन, क्लच-गियर, ब्रेक, बिजली, EV बैटरी, ग्राहक से बात और धंधे का हिसाब, कक्षा-6 की हिंदी में।") + '</p>\n' +
    chip("📖 " + TOTAL + N(" पाठ: पूरी तरह मुफ़्त")) + chip(N("📝 120-प्रश्न online परीक्षा: मुफ़्त (ईमेल से रजिस्ट्रेशन)")) + chip(N("📜 प्रमाणपत्र ₹125: गोल्डन बैज के साथ")) + "\n" +
    '<p style="margin:18px 0 0">\n' +
    '<a href="' + FIRST + '" style="display:inline-block;background:#F9A825;color:#0B1F3A;font-weight:bold;font-size:20px;border-radius:10px;padding:13px 22px;text-decoration:none;margin:0 10px 10px 0">' + N("🚀 पाठ-1 से पढ़ना शुरू करो") + '</a>\n' +
    '<a href="#twv-fees" style="display:inline-block;background:transparent;color:#fff;border:2px solid #fff;font-size:18px;border-radius:10px;padding:11px 18px;text-decoration:none;margin:0 0 10px">' + N("💰 फ़ीस चार्ट देखो") + '</a></p>\n' +
    '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px">\n' +
    [CH + N(" अध्याय"), TOTAL + N(" पाठ"), (TOTAL * 5).toLocaleString("en-IN") + N(" अभ्यास-सवाल"), N("कक्षा-6 हिंदी · बिना login")].map(t =>
      '<div style="flex:1 1 120px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.35);border-radius:10px;padding:10px;text-align:center;font-size:17px;font-weight:bold">' + t + '</div>').join("\n") + '\n' +
    '</div>\n</section>\n\n';
}
function introBlock() {
  return '<section class="lsn-sec">\n<h2>' + N("यह कोर्स किसके लिए है") + '</h2>\n' +
    "<p>" + N("यह कोर्स उनके लिए है जो मोटरसाइकिल और स्कूटर की मरम्मत सीखकर कमाना चाहते हैं: नए सीखने वाले, दुकान पर हेल्पर, पहले से काम करने वाले मिस्त्री, और अपना वर्कशॉप खोलने का सपना देखने वाले। पढ़ने के लिए कक्षा-6 तक की हिंदी काफ़ी है।") + "</p>\n" +
    "<p>" + N(CH + " अध्यायों में " + TOTAL + " पाठ हैं। शुरुआत सुरक्षा और औज़ार से होती है। फिर इंजन, क्लच-गियर, ब्रेक, बिजली, स्कूटर, EV बैटरी, सड़क पर मरम्मत और प्राथमिक-चिकित्सा। अंत में गुणवत्ता और क़ानून, अपना धंधा, बैंक-योग्य प्रोजेक्ट रिपोर्ट और आगे की राह।") + "</p>\n" +
    "<p>" + N("जल्दी कमाना है? पहले ") + '<a href="' + EARN + '">' + N("पाठ 1.9.5: कमाई-पहले रास्ता") + "</a>" + N(" पढ़ें। वह बताता है कि किस क्रम में पढ़ें।") + "</p>\n" +
    "<p>" + N("पढ़ाई का रास्ता सीधा है: <b>पहले यहाँ मुफ़्त पढ़ो</b>। हर पाठ के अंत में 5 छोटे प्रश्न हैं, जिनसे अपनी समझ जाँच सकते हो। कोर्स पूरा होने पर 120-प्रश्न की ऑनलाइन परीक्षा (dashboard से) है। पास करने पर «") + CERT_HI + N("» मिलता है।") + "</p>\n" +
    "</section>\n\n";
}
const PILL = t => '<h2 style="text-align:center;border-left:0;padding-left:0;margin:34px 0 14px"><span style="display:inline-block;background:#0B1F3A;color:#F9A825;border:2px solid #F9A825;border-radius:999px;padding:10px 26px;font-size:20px;box-shadow:0 3px 10px rgba(11,31,58,.25)">' + t + '</span></h2>\n';
function certFeeBlock() {
  const tx = (x, y, size, t, o) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '"' + (o || "") + '>' + t + '</text>';
  const svg = '<svg viewBox="0 0 800 566" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + N("प्रमाणपत्र का नमूना (SAMPLE)") + '" style="display:block;width:100%;height:auto">' +
    '<rect x="0" y="0" width="800" height="566" fill="#F5F7FA"/><rect x="14" y="14" width="772" height="538" fill="#ffffff" stroke="#0B1F3A" stroke-width="3"/>' +
    '<rect x="24" y="24" width="752" height="518" fill="none" stroke="#F9A825" stroke-width="2"/>' +
    tx(400, 66, 22, "FFGPMTrust · Applied Computer School (ACS)", ' font-weight="bold" fill="#0B1F3A"') +
    tx(400, 92, 16, N("जारीकर्ता: FFGPMTrust · प्रशिक्षण-साझेदार: ACS (acslearn.com)"), ' fill="#1565C0"') +
    tx(400, 132, 24, N("ऑनलाइन कोर्स-पूर्णता प्रमाणपत्र"), ' font-weight="bold" fill="#1565C0"') +
    tx(400, 156, 16, "Online Course Completion Certificate", ' fill="#1565C0"') +
    tx(400, 196, 18, N("प्रमाणित किया जाता है कि"), ' fill="#0B1F3A"') +
    tx(400, 232, 22, N("__________ (विद्यार्थी का नाम) __________"), ' font-weight="bold" fill="#1565C0"') +
    tx(400, 266, 17, N("ने " + TOTAL + " पाठों का यह कोर्स पढ़कर ऑनलाइन परीक्षा में ____% अंक पाए:"), ' fill="#0B1F3A"') +
    tx(400, 304, 24, esc(CERT_HI), ' font-weight="bold" fill="#0B1F3A"') +
    tx(400, 330, 17, esc(CERT_EN), ' fill="#0B1F3A"') +
    tx(400, 368, 16, N("जारी: __.__.____ · ऑनलाइन जाँच मान्य: __.__.____ तक (5 साल)"), ' fill="#2E7D32"') +
    tx(400, 396, 16, N("प्रमाणपत्र-संख्या: ACS-CC-____-______ · यह सरकारी प्रमाणपत्र नहीं है।"), ' fill="#0B1F3A"') +
    '<rect x="640" y="420" width="96" height="96" fill="none" stroke="#0B1F3A" stroke-width="2"/>' + tx(688, 474, 18, "QR", ' fill="#0B1F3A"') + tx(688, 532, 16, N("जाँच-QR (यहाँ)"), ' fill="#0B1F3A"') +
    '<line x1="70" y1="492" x2="300" y2="492" stroke="#0B1F3A" stroke-width="2"/>' + tx(185, 516, 16, N("अधिकृत हस्ताक्षर (FFGPMTrust)"), ' fill="#0B1F3A"') +
    '<text x="400" y="330" text-anchor="middle" font-size="110" font-weight="bold" fill="#1565C0" opacity="0.14" transform="rotate(-24 400 300)">' + N("नमूना SAMPLE") + '</text></svg>';
  const td = 'style="padding:10px;border:1px solid #c9d4e4"';
  return '<section class="lsn-sec">\n' +
    PILL(N("📜 प्रमाणपत्र का नमूना")) +
    "<p>" + N("पूरा कोर्स पढ़कर ऑनलाइन परीक्षा पास करने पर ऐसा डिजिटल प्रमाणपत्र मिलेगा: <b>") + esc(CERT_HI) + "</b> (" + esc(CERT_EN) + N(")। इस पर आपका नाम, अंक, जारी होने की तारीख़, और जाँच (verify) के लिए अपना अलग नंबर व QR होगा। जारी होने से 5 साल तक दुनिया में कहीं से भी ऑनलाइन असली-नक़ली जाँचा जा सकेगा। नीचे सिर्फ़ नमूना है।") + "</p>\n" +
    '<div style="max-width:760px;margin:14px auto;border:1px solid #c9d4e4;border-radius:10px;overflow:hidden;background:#fff">\n' + svg + '\n</div>\n' +
    '<p style="font-size:16px">' + N("<b>ध्यान:</b> ऊपर वाला चित्र सिर्फ़ नमूना (sample) है। यह किसी का असली प्रमाणपत्र नहीं है। असली प्रमाणपत्र परीक्षा पास करने पर ही बनता है।") + "</p>\n" +
    "<p>" + N("<b>practical अलग है:</b> ऑनलाइन परीक्षा पास करने पर ऊपर वाला प्रमाणपत्र मिलता है। किसी ACS केंद्र पर practical (हाथ से काम) अलग सेवा है। उसकी जानकारी केंद्र देगा।") + "</p>\n" +
    PILL(N("💰 फ़ीस चार्ट")).replace("<h2 ", '<h2 id="twv-fees" ') +
    '<table style="width:100%;border-collapse:collapse;font-size:17px">\n' +
    '<tr style="background:#0B1F3A;color:#fff"><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">' + N("क्या") + '</th><th style="padding:10px;border:1px solid #c9d4e4;text-align:left">' + N("फ़ीस") + '</th></tr>\n' +
    "<tr><td " + td + ">" + N("सभी " + TOTAL + " पाठ online पढ़ना + हर पाठ के 5 अभ्यास-सवाल") + "</td><td " + td + ">" + N("<b>₹0: पूरी तरह मुफ़्त</b>, बिना login भी") + "</td></tr>\n" +
    "<tr><td " + td + ">" + N("ऑनलाइन परीक्षा (120 प्रश्न; एक दिन में 2 परीक्षाएँ तक)") + "</td><td " + td + ">" + N("<b>₹0: सबके लिए मुफ़्त</b>। बस ईमेल से रजिस्ट्रेशन चाहिए। (") +
      '<a href="/dashboard/" style="color:#1565C0;font-weight:700;text-decoration:underline">' + N("ACS-ID से login") + "</a>" + N(" करके)") + "</td></tr>\n" +
    "<tr><td " + td + ">" + N("डिजिटल प्रमाणपत्र-PDF (") + esc(CERT_HI) + N(", QR-जाँच सहित), परीक्षा पास करने के बाद") + "</td><td " + td + ">" + N("<b>₹125</b>: मर्ज़ी हो तो लें। इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है। न लें, तो भी पढ़ाई मुफ़्त रहती है।<br><b>रजिस्ट्रेशन ज़रूरी है।</b> रजिस्ट्रेशन के लिए ") +
      '<a href="/join.html" style="display:inline-block;margin-top:6px;background:#2E7D32;color:#fff;font-weight:700;border-radius:8px;padding:7px 14px;text-decoration:none">' + N("📝 यहाँ क्लिक / टच करें") + "</a></td></tr>\n" +
    "<tr><td " + td + ">" + N("केंद्र पर offline प्रशिक्षण (practical)") + "</td><td " + td + ">" + N("Paid: राशि केंद्र की सूचना से (ACS-न्यूनतम नियम लागू)") + "</td></tr>\n" +
    "</table>\n" +
    '<p style="font-size:16px">' + N("नियम सीधा है: <b>पढ़ना सबके लिए मुफ़्त</b>। पैसा दो जगह लगता है: प्रमाणपत्र-PDF लेने पर (₹125; इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है), और केंद्र की सेवा लेने पर। परीक्षा मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए।") + "</p>\n" +
    "</section>\n\n";
}
/* नए हिस्सों की अपनी जाँच (fail = कुछ नहीं लिखा जाता) */
function checkNewIndexParts(html) {
  const vis = html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
  const holes = [];
  if (vis.indexOf("—") >= 0) holes.push("लंबी रेखा");
  if (/[\[\]]/.test(vis)) holes.push("square bracket");
  (html.match(/font(?:-size)?\s*[:=]\s*"?0*([0-9]{1,3})(?:\.[0-9]+)?(px|")/gi) || []).forEach(m => { const n = parseInt(m.match(/([0-9]{1,3})/)[1], 10); if (n < 16) holes.push("font " + n); });
  if (/इन्होंने अभी तक प्रैक्टिकल/.test(vis)) holes.push("practical वाली पंक्ति (17-Nov नियम)");
  if (holes.length) stop("कोर्स-घर के नए हिस्से: " + holes.join(" · "));
}
const IDX_START = '<article class="lsn-wrap">\n';
const IDX_END = '<section class="lsn-sec">\n<h2>' + N("अध्याय-1: परिचय") + "</h2>";
function indexPage(html) {
  let s = html;
  if (s.indexOf(NOTE) < 0) { if (!NOTE_RE.test(s)) throw new Error("ऊपर की generator-टिप्पणी नहीं मिली"); s = s.replace(NOTE_RE, () => NOTE); }
  const a = once(s, IDX_START, "कोर्स-घर का article"), b = once(s, IDX_END, "अध्याय-1 की सूची");
  if (b < a) throw new Error("अध्याय-1 article से पहले");
  const head = s.slice(a + IDX_START.length, b);
  if (head.indexOf("lsn-sec") >= 0 && head.indexOf('id="twv-fees"') < 0) throw new Error("article और अध्याय-1 के बीच कुछ अनजाना");
  const neu = "\n" + heroBlock() + introBlock() + certFeeBlock();
  checkNewIndexParts(neu);
  return s.slice(0, a + IDX_START.length) + neu + s.slice(b);
}

/* ---------- मुख्य ---------- */
let changed = 0;
const out = [];
ORDER.forEach((f, i) => {
  const p = path.join(DIR, f), old = fs.readFileSync(p, "utf8");
  let neu;
  try { neu = lessonPage(f, old, ORDER[i - 1] || null, ORDER[i + 1] || null); } catch (e) { stop(f + ": " + e.message); }
  if (neu !== old) { changed++; out.push([p, neu]); }
});
const ip = path.join(DIR, "index.html"), iold = fs.readFileSync(ip, "utf8");
let ineu;
try { ineu = indexPage(iold); } catch (e) { stop("index.html: " + e.message); }
if (ineu !== iold) { changed++; out.push([ip, ineu]); }
if (CHECK) {
  if (changed) { console.log("बाक़ी: " + changed + " पन्ने (" + out.slice(0, 5).map(x => path.basename(x[0])).join(", ") + (changed > 5 ? " …" : "") + ")"); process.exit(1); }
  console.log("sudhar_twv_mitra: 466 पाठ + कोर्स-घर, सब ठीक वैसे जैसे यह script बनाती है");
  process.exit(0);
}
out.forEach(([p, s]) => fs.writeFileSync(p, s, "utf8"));
console.log("sudhar_twv_mitra v1.0: " + changed + " पन्ने बदले (466 पाठ + कोर्स-घर में से)" + (fs.existsSync(path.join(IMG, "twv-hero.webp")) ? " · hero-चित्र: हाँ" : " · hero-चित्र: अभी नहीं"));
