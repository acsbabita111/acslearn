/* ============================================================
   build_home.js v2.0 (28-Dec-2026: सिर्फ़ 3 काम, नीचे main() देखें) · v1.4 (16-Dec-2026: हिंदी के सिवा हर होम की हिंदी-मात्र कड़ियाँ English पन्नों पर) · v1.3 (परत-4, 12-Nov-2026) : होम-पेज (हिंदी / और English /en/) का हीरो, खोज-बॉक्स, "6 कदम"
   क्या करता है (हर बार वही नतीजा; दोबारा चलाने पर कुछ नहीं बदलता):
   1) <main>…</main> का पूरा हिस्सा generator/data/home_strings.js के पाठ से बनाता है।
   2) <title>, meta description, og:title (हिंदी में og:description भी) वहीं के पाठ से।
   3) /assets/home.css और /assets/home-search.js की कड़ी जोड़ता है। हर कड़ी में फ़ाइल की छाप (?v=…) रहती है,
      ताकि फ़ाइल बदले तो फ़ोन पुरानी प्रति न दिखाए (ये असेट cache-first हैं)।
   बाक़ी <head> (hreflang, schema, canonical) और header/footer को यह नहीं छूता।
   v1.1 (Founder, 12-Nov): (क) हर कदम के ऊपर उसका रेखा-चित्र (नीचे ART : हल्का SVG, कोई फ़ोटो नहीं; चित्र के नीचे
   पाठ हमेशा रहता है)। (ख) SEO-शब्द पहरा: home_strings.js की seoWords सूची का हर शब्द पेज में होना ज़रूरी है;
   एक भी शब्द छूटे तो यह generator रुक जाता है (पेज बनता ही नहीं)।
   ध्यान: 43 भाषा-होम अभी पुराने रूप में हैं; वे generator/data/mirror_home_src_v1.html से बनते हैं
   (build_mirror_homes.js)। उनका नया रूप अगले दौर में, home_strings.js में अनुवाद जुड़ने पर।
   v1.2 (12-Nov): शीर्षक-क्रम (heading order)। होम पर h1 और h2 के बाद सीधे footer का h5 आता था : बीच के स्तर छूटते
   थे, इसलिए PageSpeed का Accessibility 98 पर रुका था। footer के h5 को aria-level="3" दिया (tag और शैली वही),
   ताकि क्रम 1 → 2 → 3 → 4 बने। यह सिर्फ़ इन दो होम-पेजों पर है; साझा साँचा (बाक़ी सब पेज) नहीं छुआ।
   v1.3 (12-Nov): भाषा-होम भी नए रूप में। जिन भाषाओं का पाठ data/home_strings_mirror.js में है, उनका होम
   build_mirror_homes.js बनाते समय यहीं के transformMirror से गुज़रता है (वही <main>, वही खोज, वही 6 कदम)।
   उन पेजों में चारों दरवाज़े और सुनहरी पट्टी का पाठ पुराने भाषा-होम से ही लिया जाता है (दोबारा अनुवाद नहीं);
   विवरण = नया वाक्य + "Applied Computer School (ACS)." (छोटा, ताकि खोज-नतीजे में कटे नहीं)। पुराने विवरण के शब्द
   ("गाँव से ग्लोबल साउथ तक") पेज की ऊपर की पट्टी, नीचे के हिस्से और og:description में बने रहते हैं।
   (24-Nov-2026, Founder: "अब 130 भाषा का कोई लॉजिक नहीं": नारा अब "अपनी भाषा में, गाँव से ग्लोबल साउथ तक!"; data की पंक्तियाँ generator/sudhar_naara_apni.js से बदलीं।)
   क्रम: build_sitemap.js → build_search_index.js → build_home.js → build_mirror_homes.js → build_sitemap.js।
   चलाना: node generator/build_home.js [--check]
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, ".."), S = require("./data/home_strings.js");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ver = rel => crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, rel)).toString("latin1").replace(/\r\n/g, "\n"), "latin1").digest("hex").slice(0, 8);
/* v2.0 (28-Dec-2026, Founder 12:36: "इस पेज को अब सीधे 3 काम के लिए तैयार करना है … बस इतना ही"): होम पर सिर्फ़ तीन कार्ड:
   1 करियर टेस्ट · 2 स्किल और भाषा · 3 उद्यम। खोज-बॉक्स, सुनहरी पट्टी, "6 कदम" हटे (खोज कोर्स-पन्ने पर है; बाक़ी राहें मेन्यू में)।
   चित्र: करियर टेस्ट वाले ही (assets/apt-photo), नई फ़ाइल नहीं। 🔊 बटन assets/home-awaz.js बनाता है, जब फ़ोन में उस भाषा की आवाज़ हो।
   दूसरी भाषाओं के शीर्षक और कोर्स-बटन पुराने जाँचे पाठ से; "शुरू करो" START से (AI-मसौदा, समिति-जाँच बाक़ी)। */
const START = { mai: "शुरू करू", sa: "आरभ्यताम्", gom: "सुरू करात", doi: "शुरू करो", ks: "شُروٗع کٔرِو", mni: "হৌবিয়ু", brx: "जागायदो", sat: "ᱮᱛᱦᱚᱵ ᱢᱮ", zh: "开始", es: "Empezar", ar: "ابدأ", fr: "Commencer", bn: "শুরু করুন", pt: "Começar", ru: "Начать", id: "Mulai", ur: "شروع کریں", de: "Starten", ja: "はじめる", mr: "सुरू करा",
  te: "ప్రారంభించండి", ko: "시작하기", he: "התחילו", ta: "தொடங்குங்கள்", kn: "ಆರಂಭಿಸಿ", gu: "શરૂ કરો", ml: "തുടങ്ങൂ", pa: "ਸ਼ੁਰੂ ਕਰੋ", or: "ଆରମ୍ଭ କରନ୍ତୁ", as: "আৰম্ভ কৰক", ne: "सुरु गर्नुहोस्", ms: "Mula",
  tl: "Magsimula", vi: "Bắt đầu", th: "เริ่ม", sw: "Anza", tr: "Başla", fa: "شروع کنید", uz: "Boshlash", kk: "Бастау", az: "Başla", so: "Bilow", am: "ይጀምሩ", ha: "Fara", yo: "Bẹ̀rẹ̀", zu: "Qala",
  si: "අරඹන්න", my: "စတင်ပါ", km: "ចាប់ផ្តើម", ps: "پیل کړئ", sd: "شروع ڪريو" };
const RTL_ARROW = { ar: 1, ur: 1, he: 1, fa: 1, ps: 1, sd: 1, ks: 1 };
const noArrow = t => String(t).replace(/\s*[→←]\s*$/, "").trim(), noEmo = t => String(t).replace(/^[^\p{L}\p{N}¡¿]+/u, "").trim();
function teen(T, code) {
  if (T.teen) return T.teen;
  const ar = RTL_ARROW[code] ? " ←" : " →"; if (!START[code]) throw new Error("build_home (" + code + "): START में शब्द नहीं");
  const cap = t => t.charAt(0).toLocaleUpperCase(code) + t.slice(1);
  const own = "/" + code + "/aptitude-test.html", test = fs.existsSync(path.join(ROOT, own.slice(1))) ? own : T.testUrl;
  return [
    { img: ["home-photo/ladki_computer"], h: noArrow(T.startA), b: [[test, START[code] + ar]] },
    { img: ["home-photo/engine_marammat", "learn_lang"], h: cap(T.h1b.replace(/^¡(.)/, (m, c) => "¡" + c.toUpperCase())), b: [["/courses/en/#hunar", "🛠️ " + noArrow(T.steps[1][2]) + ar], ["/courses/en/", "💬 " + noArrow(T.steps[2][2]) + ar]] },
    { img: ["home-photo/driver_class"], h: noEmo(T.doors[3][2]), b: [["/en/industries/", START[code] + ar]] }
  ];
}
function main(T, code) {
  const K = teen(T, code); if (K.length !== 3) throw new Error("build_home: ठीक 3 काम चाहिए");
  const PH = i => "assets/" + (i.indexOf("/") > 0 ? i : "apt-photo/" + i) + ".webp";   /* home-photo = सिर्फ़ होम के चित्र (Founder 28-Dec 13:41) */
  const WH = i => /ladki_computer|driver_class/.test(i) ? 'width="800" height="450"' : 'width="512" height="512"';
  K.forEach(k => { k.img.forEach(i => { if (!fs.existsSync(path.join(ROOT, PH(i)))) throw new Error("चित्र नहीं: " + i); });
    k.b.forEach(b => { const f = b[0].replace(/^\//, "").replace(/#.*$/, ""); if (!fs.existsSync(path.join(ROOT, f.endsWith("/") ? f + "index.html" : f))) throw new Error("build_home (" + code + "): कड़ी की फ़ाइल नहीं: " + b[0]); }); });
  return '<main>\n<section class="teen">\n  <h1>' + esc(T.hA || T.h1a) + ' <span>' + esc(T.hB || T.h1b) + '</span></h1>\n  <div class="teen-in">\n' +
    K.map((k, i) => '    <article class="kaam k' + (i + 1) + '">\n      <a class="ph' + (k.img.length > 1 ? " do" : "") + '" href="' + k.b[0][0] + '" tabindex="-1" aria-hidden="true">' +
      k.img.map(x => '<img class="' + x.replace(/^.*\//, "") + '" src="/' + PH(x) + '" ' + WH(x) + ' alt="">').join("") + '</a><span class="n" aria-hidden="true">' + (i + 1) + '</span>\n' +
      '      <div class="kt"><h2>' + esc(k.h) + '</h2>\n' + k.b.map(b => '        <a class="kb" href="' + b[0] + '">' + esc(b[1]) + '</a>\n').join("") + '      </div>\n    </article>\n').join("") +
    '  </div>\n  <p class="sach">' + esc(T.truth) + '</p>\n</section>\n</main>';
}
function once(s, re, rep, what) { const n = (s.match(new RegExp(re.source, re.flags.replace("g", "") + "g")) || []).length; if (n !== 1) throw new Error("build_home: " + what + " ठीक 1 बार चाहिए, मिला " + n); return s.replace(re, () => rep); }
function page(code) {
  const T = S[code], f = path.join(ROOT, T.out); let s = fs.readFileSync(f, "utf8");
  const nl = s.indexOf("\r\n") > -1 ? "\r\n" : "\n"; s = s.replace(/\r\n/g, "\n");
  s = transformT(code, s, T);
  return { f, s: nl === "\n" ? s : s.replace(/\n/g, nl), rel: T.out };
}
/* भाषा-होम: सूची वाली 38 पंक्तियों से वही खाँचा बनाओ जो हिंदी/English का है */
const MS = require("./data/home_strings_mirror.js");
const EMO = ["🧭", "🛠️", "🗣️", "🏆", "🤝", "📣"];
const unesc = t => String(t).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
function mirrorT(code, html) {
  const a = MS[code]; if (!a || a.length !== 38) throw new Error("home_strings_mirror (" + code + "): 38 पंक्तियाँ चाहिए");
  const pill = (html.match(/<span class="pill">([\s\S]*?)<\/span>/) || [])[1];
  const row = (html.match(/<div class="cta-row">([\s\S]*?)<\/div>/) || [, ""])[1];
  const doors = [...row.matchAll(/<a class="btn btn-(?:white|green)( stack)?" href="([^"]+)">([\s\S]*?)<\/a>/g)].map(m => [m[2], m[1] || "", unesc(m[3])]);
  if (!pill || doors.length !== 4) throw new Error("build_home (" + code + "): भाषा-होम में पट्टी या चार दरवाज़े नहीं मिले");
  /* 27-Nov-2026 (खेप SEO-सफ़ाई v2): नेटवर्क की कड़ी English पन्ने पर (नेटवर्क के पन्ने हिंदी और English में ही हैं;
     दूसरी भाषा के पाठक के लिए पुल English है)। पहले यह हिंदी पन्ने पर जाती थी, और English के 935 नेटवर्क-पन्नों तक
     किसी होम से सीधी कड़ी नहीं थी। */
  /* 10-Dec-2026 (पैनल-ऑडिट v1.1): "सभी कोर्स" की कड़ी (allUrl) English कोर्स-पन्ने /courses/en/ पर; हिंदी /courses/hi/ पर नहीं (Founder 16-Nov)। */
  const test = doors[0][0], hrefs = [test, "/hunar.html", "/bhasha.html", "/career-kit.html", "/en/network.html", "WA"];
  if (!fs.existsSync(path.join(ROOT, test.replace(/^\//, "")))) throw new Error("build_home (" + code + "): करियर-पेज नहीं मिला: " + test);
  /* शीर्षक (Founder 28-Dec 13:02): "हुनर और भाषा सीखकर उद्यम सेवा शुरू करें!": दूसरी भाषाओं में जाँचे हुए दो वाक्य साथ (सीखो! + अपना उद्यम शुरू करो!) */
  const hA = a[2] + " " + a[3], hB = noEmo(unesc(doors[3][2]));
  return { hA, hB, title: a[0], desc: a[1] + " Applied Computer School (ACS).", ogdesc: null, pill: unesc(pill), h1a: a[2], h1b: a[3], sAria: a[4], sPh: a[5], sBtn: "🔍 " + a[6], sEg: a[7],
    kind: { b: a[8], h: a[9], u: a[10], k: a[11] }, none: a[12], fail: a[13], allLabel: a[14], allUrl: "/courses/en/", startQ: a[15], startA: a[16], testUrl: test, doors,
    pathH: a[17], pathSub: "", steps: [0, 1, 2, 3, 4, 5].map(i => [EMO[i] + " " + a[18 + i * 3], a[19 + i * 3], a[20 + i * 3], hrefs[i]]),
    share: a[36] + ": https://acslearn.com/" + code + "/", truth: a[37], seoWords: ["ACS"] };
}
function transformT(code, s, T) {
  let mainHtml = main(T, code);
  if (/<html[^>]* dir="rtl"/.test(s)) {   /* दाएँ-से-बाएँ वाली भाषा: Latin टुकड़े (ACS, DCA, welding…) अपनी दिशा में रहें */
    mainHtml = mainHtml.replace(/>([^<]+)</g, (m, t) => ">" + t.replace(/[A-Za-z][A-Za-z0-9 ,.\-]*[A-Za-z0-9]/g, x => '<bdi dir="ltr">' + x + "</bdi>") + "<");
  }
  s = once(s, /<main>[\s\S]*?<\/main>/, mainHtml, "<main>");
  /* 28-Dec-2026 (Founder 13:19): होम पर काली पट्टी नहीं: नाम, नारा और दोनों बटन एक ही तिरंगा पट्टी में (home.css)। पहले से बदला हो तो कुछ नहीं। */
  if (!/<header class="acs-nav ek-patti">/.test(s)) {
    const fb = (s.match(/\n<div class="acs-freebar">[\s\S]*?<\/div>/) || [])[0]; if (!fb) throw new Error("build_home (" + code + "): नारे की पट्टी नहीं मिली");
    s = s.replace(fb, "");
    s = once(s, /<header class="acs-nav">/, '<header class="acs-nav ek-patti">', "header");
    s = once(s, /\n    <div class="acs-navbtns">/, fb.replace(/\n/g, "\n    ") + '\n    <div class="acs-navbtns">', "acs-navbtns");
  }
  s = once(s, /<title>[\s\S]*?<\/title>/, "<title>" + esc(T.title) + "</title>", "<title>");
  s = once(s, /<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="' + esc(T.desc) + '" />', "description");
  s = once(s, /<meta property="og:title" content="[^"]*" \/>/, '<meta property="og:title" content="' + esc(T.title) + '" />', "og:title");
  if (T.ogdesc) s = once(s, /<meta property="og:description" content="[^"]*" \/>/, '<meta property="og:description" content="' + esc(T.ogdesc) + '" />', "og:description");
  const CSS = '<link rel="stylesheet" href="/assets/home.css?v=' + ver("assets/home.css") + '"><!-- build_home -->';
  const JS = '<script src="/assets/home-awaz.js?v=' + ver("assets/home-awaz.js") + '" defer></script><!-- build_home -->';
  s = s.replace(/\n<link rel="stylesheet" href="\/assets\/home\.css[^\n]*<!-- build_home -->/, "").replace(/\n<script src="\/assets\/home-(?:search|awaz)\.js[^\n]*<!-- build_home -->/, "");
  s = once(s, /<link rel="stylesheet" href="\/acs-style\.css">/, '<link rel="stylesheet" href="/acs-style.css">\n' + CSS, "acs-style.css कड़ी");
  s = once(s, /<script src="\/assets\/acs-universal\.js"><\/script>/, '<script src="/assets/acs-universal.js"></script>\n' + JS, "acs-universal.js कड़ी");
  s = once(s, /<h5 id="acsFootName"(?: aria-level="\d")?>/, '<h5 id="acsFootName" aria-level="3">', "footer का h5");
  { /* शीर्षक-क्रम पहरा: नीचे की ओर कोई स्तर न छूटे */
    const lv = [...s.matchAll(/<h([1-6])\b([^>]*)>/g)].map(m => { const a = m[2].match(/aria-level="(\d)"/); return a ? +a[1] : +m[1]; });
    if (lv[0] !== 1) throw new Error("build_home (" + code + "): पहला शीर्षक h1 नहीं");
    for (let i = 1; i < lv.length; i++) if (lv[i] > lv[i - 1] + 1) throw new Error("build_home (" + code + "): शीर्षक-क्रम में स्तर छूटा: " + lv.join(" → "));
  }
  if (/—/.test(main(T, code)) && code === "hi") throw new Error("build_home: हिंदी होम में लंबी रेखा");
  /* SEO-शब्द पहरा: सूची का हर शब्द पेज के पाठ (title + description + दिखने वाला पाठ) में होना चाहिए */
  const hay = (s.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ") + " " + T.title + " " + T.desc).toLowerCase().replace(/\s+/g, " ");
  const lost = (T.seoWords || []).filter(w => hay.indexOf(String(w).toLowerCase()) < 0);
  if (lost.length) throw new Error("build_home (" + code + "): SEO-शब्द पेज से ग़ायब: " + lost.join(" · "));
  /* v1.4 (16-Dec-2026, Founder: "हिन्दी के अलावे कोई भाषा का कोई पेज अगर हिन्दी पर आता है तो उसको इंग्लिश पर जाने के
     लिए डायवर्ट करना होगा"): हिंदी के सिवा हर होम (English + 43 भाषा-होम) के तीन हिंदी-मात्र पन्ने English पन्नों पर:
     भाषा-कोर्स और हुनर-कोर्स → /courses/en/, अपना उद्यम → /en/industries/। हिंदी होम पहले जैसा। */
  if (code !== "hi") {
    [['href="/bhasha.html"', 'href="/courses/en/"'], ['href="/hunar.html"', 'href="/courses/en/"'], ['href="/udyam-shuruat.html"', 'href="/en/industries/"']]
      .forEach(([a, b]) => { s = s.split(a).join(b); });   /* दोबारा चलाने पर कड़ी पहले से बदली मिलती है: कुछ नहीं बदलता */
    if (/href="\/(bhasha|hunar|udyam-shuruat)\.html"/.test(s)) throw new Error("build_home (" + code + "): हिंदी-मात्र कड़ी बची");
  }
  return s;
}
function run(opt) {
  opt = opt || {}; const pend = [];
  for (const code of Object.keys(S)) { const p = page(code); if (fs.readFileSync(p.f, "utf8") !== p.s) { pend.push(p.rel); if (!opt.check) fs.writeFileSync(p.f, p.s, "utf8"); } }
  return pend;
}
module.exports = { run, hasMirror: c => !!MS[c], transformMirror: (code, s) => transformT(code, s, mirrorT(code, s)) };
if (require.main === module) {
  const chk = process.argv.includes("--check"), pend = run({ check: chk });
  if (chk) { if (pend.length) { console.log("❌ होम बासी है: " + pend.join(", ") + " : चलाएँ node generator/build_home.js"); process.exit(1); } console.log("🏁 होम-पेज generator से मेल खाते हैं"); }
  else console.log("🏁 build_home v1.4 : " + Object.keys(S).length + " होम (" + (pend.length ? "बदले: " + pend.join(", ") : "कोई बदलाव नहीं") + ")");
}
