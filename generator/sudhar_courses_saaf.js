/* ============================================================
   sudhar_courses_saaf.js v1.0 (10-Dec-2026, पैनल-ऑडिट v1.1)
   Founder का आदेश (10-Dec-2026): "https://acslearn.com/courses/hi/ इस पेज को भी सही कर दो। सभी फालतू शब्द को
   खतम करो। ... सिर्फ 1 बटन रहना है : भाषा कोर्स, हुनर कोर्स | भाषा छूने पर भाषा का ग्रुप दिखे। हुनर छूने पर हुनर
   ग्रुप दिखे। सभी भाषण को खतम करो। नया पेज नहीं तैयार करना, इस पेज को ही एडिट करो। सिर्फ 2 बटन, कोई भाषण नहीं।
   बड़ा-बड़ा कार्ड - साफ सुथरा कार्ड।"

   यह यंत्र courses/hi/index.html (वही पन्ना, वही पता) के बीच का हिस्सा बदलता है; ऊपर की पट्टी, मेन्यू, नीचे का हिस्सा,
   <head> (title, description, hreflang) वही रहते हैं। नया बीच का हिस्सा तीन फ़ाइलों से (परत-3):
     generator/data/courses_saaf/main.html   : दो बड़े बटन + भाषा-खंड (खोज, समूह) + हुनर-खंड
     generator/data/courses_saaf/saaf.css    : नया रूप (पुराने <style> के अंत में जुड़ता है)
     generator/data/courses_saaf/script.html : नया script (भाषा-परत PG_EN समेत, ताकि /courses/en/ भी इसी से बने)
   हटा: ऊपर का बड़ा भाषण-खंड (415, दावे, सफलता-सूत्र), सात टैब की पट्टी, "आपको क्या सीखना है" के तीन बटन, लंबे वाक्य,
   ⭐ लोकप्रिय भाषाएँ, गलियारा-बटन, डिप्लोमा-वाक्य, एकेडमिक/स्वरोजगार/नौकरी के पाँच टैब और उनके data-script।
   meta description का "एकेडमिक व नौकरी के कोर्स" हटा (वे अब इस पन्ने पर नहीं)।
   fail-closed: हर जगह ठीक एक बार मिले, वरना कुछ नहीं लिखा जाता। दोबारा चलाने पर बदलाव शून्य (निशान "courses-saaf v1.0")।
   v1.1 (13-Dec-2026, Founder: "तीसरा बड़ा बटन"): तीसरा बटन "📖 स्कूल की पढ़ाई"; दबाने पर कक्षा 6-12 के 35 विषयों के कार्ड
   (हर कार्ड उस विषय के पन्ने /courses/hi/subject/<slug>.html पर; वहाँ NCERT की आधिकारिक किताबों की कड़ी है)।
   कार्ड main.html के <!--SCHOOL-CARDS--> की जगह यही यंत्र लिखता है: सूची generator/data/school_subjects.js से,
   पता assets/subject_slugs.js से (दोनों एकमात्र घर)। ये कार्ड पन्ने में पहले से लिखे रहते हैं (JS के बिना भी दिखें, Google भी पढ़े)।
   अब यह यंत्र दोबारा चलाने पर पन्ने के तीनों हिस्से (बीच का हिस्सा, नया CSS, नया script) data से फिर लिखता है:
   data बदले, तो पन्ना भी बदलता है; data वही, तो एक भी byte नहीं बदलता। --check = कुछ नहीं लिखता, बासी हो तो FAIL।
   चलाएँ: node generator/sudhar_courses_saaf.js [--check]
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.join(__dirname, "..");
const F = path.join(ROOT, "courses/hi/index.html");
const D = path.join(__dirname, "data", "courses_saaf");
const CHECK = process.argv.includes("--check");
const MARK_RE = /courses-saaf v1\.\d+/;   /* v1.0 या आगे का कोई भी रूप */

let s = fs.readFileSync(F, "utf8");
const crlf = /\r\n/.test(s); if (crlf) s = s.replace(/\r\n/g, "\n");
const LF = t => t.replace(/\r\n/g, "\n");   /* v1.1: Windows की CRLF-प्रति भी वही गिनी जाए */
const MAIN0 = LF(fs.readFileSync(path.join(D, "main.html"), "utf8"));
/* v1.1: स्कूल-विषय के कार्ड (उसी बनावट के, जैसे script का cxCard बनाता है) */
const SUBJ = require(path.join(ROOT, "assets", "subject_slugs.js")), SCHOOL = require("./data/school_subjects.js");
const escH = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const CARDS = SCHOOL.map(x => {
  const slug = SUBJ[x.hi]; if (!slug) throw new Error("assets/subject_slugs.js में इस विषय का पता नहीं: " + x.hi);
  if (!fs.existsSync(path.join(ROOT, "courses/hi/subject", slug + ".html"))) throw new Error("विषय-पन्ना नहीं मिला: courses/hi/subject/" + slug + ".html");
  return '<a class="bh-chip bh-chip-full lang-card cx-card" href="/courses/hi/subject/' + slug + '.html"><span class="lc-seal" aria-hidden="true">📘</span><span class="cx-name">' + escH(x.hi) + '</span><span class="cx-tag">NCERT किताब</span></a>';
}).join("");
if ((MAIN0.match(/<!--SCHOOL-CARDS-->/g) || []).length !== 1) throw new Error("main.html में <!--SCHOOL-CARDS--> ठीक एक बार नहीं");
/* v1.2: मदद की साइटें (एकमात्र घर generator/data/madad_sites.js; तस्वीर assets/madad-photo/<slug>.webp, बिना तस्वीर कोई कार्ड नहीं) */
const MADAD = require("./data/madad_sites.js"), seenU = {};
const MCARDS = MADAD.map(x => {
  if (!x.np && !fs.existsSync(path.join(ROOT, "assets/madad-photo", x.s + ".webp"))) throw new Error("तस्वीर नहीं: " + x.s);
  if (!/^https:\/\//.test(x.u) || seenU[x.u] || !/^[a-gw]+$/.test(x.l) || !x.hi || !x.k || !x.p) throw new Error("madad_sites: " + x.s); seenU[x.u] = 1;
  return '<article class="md-c" data-l="' + x.l + '" data-q="' + escH(x.q || "") + '">' + (x.np ? '<div class="md-p" aria-hidden="true">' + escH(x.hi.replace(/\s*\([^)]*\)/, "")) + '</div>' : '<img src="/assets/madad-photo/' + x.s + '.webp" width="720" height="480" alt="" loading="lazy">') +
    '<div class="md-t"><h3>' + escH(x.hi) + '</h3><b>' + escH(x.k) + '</b><p>' + escH(x.p) + '</p><a href="' + escH(x.u) + '" target="_blank" rel="noopener">🌐 साइट खोलो</a></div></article>';
}).join("\n");
if ((MAIN0.match(/<!--MADAD-CARDS-->/g) || []).length !== 1) throw new Error("main.html में <!--MADAD-CARDS--> ठीक एक बार नहीं");
const MAIN = MAIN0.replace("<!--SCHOOL-CARDS-->", () => CARDS).replace("<!--MADAD-CARDS-->", () => MCARDS);
const CSS = LF(fs.readFileSync(path.join(D, "saaf.css"), "utf8"));
const JS = LF(fs.readFileSync(path.join(D, "script.html"), "utf8"));
const before = s, already = MARK_RE.test(s);

let bad = 0;
function cut(startStr, endStr, neu, name, keepEnd) {
  const a = s.indexOf(startStr), b = a < 0 ? -1 : s.indexOf(endStr, a);
  if (a < 0 || b < 0 || s.indexOf(startStr, a + 1) > -1) { console.log("FAIL " + name + ": सीमा नहीं मिली/दो बार"); bad++; return; }
  s = s.slice(0, a) + neu + s.slice(keepEnd ? b : b + endStr.length);
  console.log("✓ " + name);
}
function rep(a, b, name) {
  const c = s.split(a).length - 1;
  if (c !== 1) { console.log("FAIL " + name + ": ×" + c); bad++; return; }
  s = s.replace(a, () => b); console.log("✓ " + name);
}
const DATA_JS = "<!-- data: भाषा-समूह और हुनर (courses_data.js), भाषा-खोज (bhasha_khoj_data.js + bhasha-khoj.js) -->\n" +
  '<script src="/assets/courses_data.js"></script>\n<script src="/assets/bhasha_khoj_data.js"></script>\n<script src="/assets/bhasha-khoj.js"></script>\n' +
  JS.replace(/\n$/, "");
/* 1) बीच का content: <div id="coursesApp"> से पहले <style> तक */
cut('<div id="coursesApp">', "\n<style>\n/* courses content-CSS", MAIN.replace(/\n$/, "") + "\n", "बीच का हिस्सा (तीन बटन + तीन खंड)", true);
if (!already) {
  /* पहली बार (पुराना सात-टैब पन्ना) */
  /* 2) नया CSS: पुराने content-<style> के अंत में */
  rep(".toast.show{transform:translateX(-50%) translateY(0);opacity:1}\n</style>", ".toast.show{transform:translateX(-50%) translateY(0);opacity:1}\n" + CSS.replace(/\n$/, "") + "\n</style>", "नया रूप (CSS)");
  /* 3) data-script: सिर्फ़ भाषा/हुनर की तीन फ़ाइलें; पुराना inline script → नया */
  cut("<!-- data + render (4-tab", "\n\n  </main>", DATA_JS, "data-script + नया script", true);
  /* 4) meta description: हटे टैब का ज़िक्र नहीं */
  rep("साथ में हुनर, एकेडमिक व नौकरी के कोर्स।", "साथ में हुनर के कोर्स।", "description");
} else {
  /* दोबारा (v1.1): पन्ना पहले से साफ़ रूप में; नया CSS और नया script data से फिर लिखो */
  const TOAST = ".toast.show{transform:translateX(-50%) translateY(0);opacity:1}\n";   /* नया CSS ठीक इस पंक्ति के बाद से </style> तक */
  cut(TOAST, "\n</style>", TOAST + CSS.replace(/\n$/, ""), "नया रूप (CSS) data से", true);
  cut("<!-- data: भाषा-समूह और हुनर (courses_data.js)", "\n\n  </main>", DATA_JS, "data-script data से", true);
}
/* v1.2 (29-Dec-2026, Founder 18:49: सब पन्ने एक जैसे): ऊपर होम वाली एक ही तिरंगा पट्टी (home.css), काली पट्टी नहीं */
if (!/<header class="acs-nav ek-patti">/.test(s)) {
  const fb = (s.match(/\n<div class="acs-freebar">[\s\S]*?<\/div>/) || [])[0];
  if (!fb) { console.log("FAIL नारे की पट्टी"); bad++; } else {
    rep(fb, "", "नारे की पट्टी हटी"); rep('<header class="acs-nav">', '<header class="acs-nav ek-patti">', "header");
    rep('\n    <div class="acs-navbtns">', fb.replace(/\n/g, "\n    ") + '\n    <div class="acs-navbtns">', "नारा पट्टी के भीतर");
  }
}
const HOMECSS = '<link rel="stylesheet" href="/assets/home.css?v=' + require("crypto").createHash("sha256").update(LF(fs.readFileSync(path.join(ROOT, "assets/home.css"), "utf8"))).digest("hex").slice(0, 8) + '"/>';
if (/<link rel="stylesheet" href="\/assets\/home\.css\?v=[^>]*>/.test(s)) s = s.replace(/<link rel="stylesheet" href="\/assets\/home\.css\?v=[^>]*>/, HOMECSS);
else rep('<link rel="stylesheet" href="/acs-universal.css"/>', '<link rel="stylesheet" href="/acs-universal.css"/>\n  ' + HOMECSS, "home.css");
{ const n = (fs.readFileSync(path.join(ROOT, "assets/udyam_data.js"), "utf8").match(/"?\bn"?:\s*\d+/g) || []).length;   /* गिनती data से मिले */
  if (MAIN0.indexOf(n + " उद्यम") < 0) { console.log("FAIL उद्यम-गिनती: data में " + n); bad++; } }
if (bad) { console.log("कुछ नहीं लिखा।"); process.exit(1); }
/* जाँच: हर inline script की syntax; पुराने टैब/भाषण के निशान शून्य */
for (const sc of (s.match(/<script>[\s\S]*?<\/script>/g) || [])) {
  const r = cp.spawnSync(process.execPath, ["--check"], { input: sc.replace(/^<script>/, "").replace(/<\/script>$/, ""), encoding: "utf8" });
  if (r.status !== 0) { console.log("FAIL syntax: " + (r.stderr || "").split("\n").slice(0, 3).join(" | ")); process.exit(1); }
}
const gone = ["h130-num", "formula-strip", "tab-bar", "raah-row", 'id="sec5"', 'id="sec1"', "bhPopular", "bhCorridors", "khandA", "सफलता का सूत्र", "/assets/udyam_data.js"].filter(x => s.replace(/<style\b[\s\S]*?<\/style>/g, "").indexOf(x) > -1);   /* पुराना CSS (बेकार नियम) रह सकता है, markup/script नहीं */
if (gone.length) { console.log("FAIL पुराने निशान बचे: " + gone.join(", ")); process.exit(1); }
if (s === before) { console.log("पहले से: courses/hi/index.html साफ़ रूप में है (data से मेल)"); process.exit(0); }
if (CHECK) { console.log("FAIL: courses/hi/index.html बासी है, data से मेल नहीं (node generator/sudhar_courses_saaf.js चलाएँ)"); process.exit(1); }
if (crlf) s = s.replace(/\n/g, "\r\n");
fs.writeFileSync(F, s); console.log("✅ लिखा: courses/hi/index.html (साफ़ रूप v1.2, तीन परदे)");
