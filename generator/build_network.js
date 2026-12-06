/* ============================================================
   build_network.js v1.8 (परत-4, 06-Dec-2026, Google Search Console की 06-Dec की सूचियाँ): (1) हर पन्ने के नीचे "इससे जुड़े और पन्ने" की
   कड़ी-पट्टी (generator/lib_sambandh.js): फ़र्म-पन्ने पर उसी ज़िले की 8 और जगहें, ज़िले के पन्ने पर उसी राज्य के 8 और ज़िले, सेक्टर के
   पन्ने पर उसी राज्य की और सूचियाँ, और हर पन्ने पर वही पन्ना दूसरी भाषा में। पहले फ़र्म-पन्ने तक पूरी साइट से सिर्फ़ 1 कड़ी आती थी
   और English के फ़र्म-पन्ने होम से 7 क़दम दूर थे। पट्टी <main> के बाहर है: पन्ने का पाठ और sitemap की तारीख़ वही रहती है।
   (2) निवेदन की कड़ी में "?" की जगह "#" (lib_network.js v1.5)।
   build_network.js v1.7 (परत-4, 30-Nov-2026: कार्ड के हिंदी नाम के कोष्ठक में भी रोमन हो, जैसे "(CSC हेतु)", तो English नाम आख़िरी [ ] से।
   पहले से चल रहे नामों पर कोई असर नहीं: यह रास्ता सिर्फ़ तब, जब पुराना तरीक़ा English नाम न निकाल पाए।)
   build_network.js v1.6 (परत-4, 27-Nov-2026, खेप N-6: बिहार की IT-सूची। बिना-पन्ने वाली सूची का कार्ड अब किसी भी सूची के लायक़:
   कई श्रेणियों वाली सूची में श्रेणी का निशान (दूसरी श्रेणियाँ भी), दुकान का फ़ोन (data में हो तभी), स्रोत की तारीख़ (data में हो तभी),
   "जुड़ना चाहते हैं?" में फ़र्म/उस्ताद के बटन (केंद्र का बटन सिर्फ़ जहाँ ui.js में regCenter हो), कवरेज में फ़ोन/स्रोत की गिनती।
   CSC के पन्ने और data byte-अछूते (इनमें से कोई खाना CSC में नहीं); Two-Wheeler के पन्ने byte-अछूते।)
   (इसी खेप में: टेम्पलेट और असेट पढ़ते समय Windows की पंक्ति-समाप्ति (CRLF) हटती है, ताकि --check Founder के Windows laptop पर भी
   वही नतीजा दे जो GitHub पर: चढ़ाने वाले औज़ार v1.9 का नेटवर्क-दरवाज़ा यही --check चलाता है।)
   build_network.js v1.5 (परत-4, 25-Nov-2026, खेप N-5: पन्ने के नीचे की दोहरी चेतावनी एक हुई: नीचे सिर्फ़ disclaimer;
   सूचना ऊपर ही (फ़र्म-पन्ने पर ऊपर "जाँच की स्थिति")। कोई शब्द नहीं बदला, सिर्फ़ दोहराव हटा। बाक़ी सब v1.4 जैसा।)
   build_network.js v1.4 (परत-4, 25-Nov-2026, खेप N-4, Founder: "नेटवर्क के सर्च में पंचायत भी" और हर फ़र्म के नाम-पते के नीचे
   "सुधार का निवेदन" व "नया फ़र्म जोड़ें"): (1) हर कार्ड पर ये दो बटन (CSC का कार्ड, टू-व्हीलर का कार्ड, फ़र्म का पन्ना); दोनों एक
   पन्ने /network/nivedan/ पर जाते हैं (सूची, राज्य, ज़िला और नाम का ID कड़ी में), जो यहीं बनता है (noindex, sitemap में नहीं);
   उसका काम assets/net-nivedan.js (रजिस्ट्रेशन नंबर, लॉगिन, OTP, फ़ॉर्म; server: office का network_nivedan.js)।
   (2) छँटाई का data (ज़िले की .json): हर नाम के साथ पंचायत/गाँव (pc, lib_network.panchayatOf: सिर्फ़ स्रोत के पते में साफ़ लिखा)
   और पता (a), ताकि खोज-खाना नाम, पंचायत या गाँव, तीनों से चले। index.json में दो बटनों के शब्द और nivedan पन्ने का पता।
   (3) फ़ॉर्म का data assets/network/nivedan_data.json: 24 सेक्टर, 951 उद्यम (हर सेक्टर के अपने), राज्य और ज़िले।
   v1.3 (परत-4, 25-Nov-2026, खेप N-3.1: index.json की CSC-शब्दावली में srcNone भी, ताकि छँटाई का कार्ड स्रोत-कड़ी
   न होने पर साफ़ "स्रोत की कड़ी नहीं" लिखे (ChatGPT ऑडिट CSC-02)। पन्नों का रूप अपरिवर्तित।
   v1.2 (25-Nov-2026, खेप N-3: CSC सूची। जिस सूची के नामों का अलग पन्ना नहीं (recordPages: false),
   उसके ज़िले के पन्ने पर हर नाम का पूरा कार्ड (उसकी अपनी जगह #<id>): सूचीबद्ध + जाँच का निशान, "Official CSC" (सिर्फ़ जहाँ data में),
   प्रखंड (और स्रोत का प्रखंड, जब अलग हो), पता/PIN, स्रोत की कड़ी, ACS सूची-नंबर। प्रखंड "" = "प्रखंड-मिलान बाक़ी" (सबसे नीचे)।
   सूची-विशेष शब्द (सूचना, disclosure, विवरण, जुड़ने का बटन) ui.js के secText से। स्रोत का पाठ जस-का-तस; सिर्फ़ [ ] को
   छापते समय ( ) (ACS नियम: चौकोर कोष्ठक नहीं; data में मूल वैसा ही)। Two-Wheeler के पन्ने byte-अछूते।
   v1.1 (22-Nov-2026, खेप N-1; v1.1 = ऑडिट N1-P0-01/02: लिखने से पहले हर रिकॉर्ड पर
   lib_network.publicProblems() का पहरा; एक भी समस्या = कुछ नहीं लिखा जाता) : व्यावहारिक प्रशिक्षण नेटवर्क के पन्ने और data
   स्रोत: generator/data/network/batches/*.json (import_network.js से) + taxonomy.js + geo.js + ui.js (शब्द)।
   ढाँचा (navbar, footer, मेन्यू) = root मास्टर टेम्पलेट /_TEMPLATE.html (परत-2); English ढाँचा उसी टेम्पलेट से,
   build_menu_lang.js के अनुवाद-यंत्र और menu_lang/_chrome.en.js से (एक चीज़ = एक जगह; टेम्पलेट बदले तो यह generator दोबारा चलाएँ)।
   बनता है (हर भाषा में, पता-नियम v1.1: हिंदी root पर, English /en/ पर):
     /network/<राज्य>/<सेक्टर>/                सेक्टर का राज्य-पन्ना (ज़िलेवार सूची, कवरेज)
     /network/<राज्य>/<सेक्टर>/<ज़िला>/         ज़िले का पन्ना (प्रखंड के हिस्सों में सब जगहें)
     /network/firm/<id>.html                     हर फ़र्म का अपना पन्ना (पता सिर्फ़ ID से: कभी नहीं बदलता)
     /network/ , /network/firm/ , /network/<राज्य>/   पर्ची (नेटवर्क-पन्ने के #praktik पर भेजती है)
     /assets/network/index.json                  नेटवर्क-पन्ने की छँटाई का data (assets/net-praktik.js)
     /assets/network/<राज्य>/<सेक्टर>/<ज़िला>.json  हर ज़िले की सूची (उसी छँटाई के लिए, ज़रूरत पर)
   हर पन्ने पर: जाँच की स्थिति, "सूची में नाम ≠ साझेदारी" वाली सूचना और disclaimer, स्रोत की कड़ी, सुधार का रास्ता।
   कुछ भी गढ़ा नहीं जाता: जो खाना data में ख़ाली है, वह पन्ने पर नहीं छपता।
   चलाएँ:  node generator/build_network.js           जाँच:  node generator/build_network.js --check
   पूरा क्रम (data बदले तब):  1. node generator/import_network.js <BATCH-ID> <Excel>   2. node generator/build_network.js
     3. node generator/build_net_khoj.js (नेटवर्क-पन्ने में data/असेट की छाप)   4. node generator/build_menu_lang.js (English नेटवर्क-पन्ना)
     5. node generator/build_sitemap.js   6. node generator/dev_network_check.js  और  node generator/dev_seo_check.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const N = require("./lib_network.js");
const SB = require("./lib_sambandh.js");
const { ROOT, TX, STATES, LANGS, URL, fileOf, fmt, esc } = N;
const UI = require("./data/network/ui.js");
const CHECK = process.argv.indexOf("--check") > -1;
const BASE = "https://acslearn.com";
const GEN = "<!-- generated by generator/build_network.js (ACS practical training network; data: generator/data/network/batches/*.json) : do not edit by hand -->";
const SLIP_MARK = "<!-- ACS network slip v1 · generator/build_network.js -->";
const hash = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 10);
const rd = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/\r\n/g, "\n");   /* Windows की checkout (CRLF) में भी वही पन्ना, वही छाप बने */
const WA = "919431210092";
const HUB = (lang) => URL.hub(lang) + "#praktik";
function stop(m) { console.error("⛔ " + m); process.exit(1); }

/* ---------- ढाँचा: root मास्टर टेम्पलेट (/_TEMPLATE.html, परत-2) से ----------
   हिंदी = टेम्पलेट जस-का-तस; English = वही टेम्पलेट, build_menu_lang.js के अनुवाद-यंत्र और menu_lang/_chrome.en.js से
   (ढाँचे का English एक ही जगह)। पन्ने का हिस्सा PAGE-CONTENT निशानों के बीच। */
const BML = require("./build_menu_lang.js"), MLG = require("./lib_menu_lang.js"), CHROME_EN = require("./data/menu_lang/_chrome.en.js");
function chrome(lang) {
  let t = rd("_TEMPLATE.html");
  const once = (piece) => { const i = t.indexOf(piece); if (i < 0 || t.indexOf(piece, i + 1) > -1) stop("_TEMPLATE.html में \"" + piece + "\" ठीक एक बार नहीं"); return i; };
  const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
  once("<title>"); once("</head>"); once('<html lang="hi">'); once("<body>");
  const a = once(S), b = once(E);
  t = t.slice(0, a) + "@@BODY@@" + t.slice(b + E.length);
  t = t.replace(/<title>[\s\S]*?<\/title>/, "@@HEAD@@").replace("</head>", "@@EXTRA@@</head>")
       .replace('<html lang="hi">', '<html lang="' + lang + '">').replace("<body>", '<body data-lang="' + lang + '" data-page="network">')
       .replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + GEN);
  if (lang !== "hi") {
    const used = new Set(), L = MLG.readLinks();
    t = BML.translate(t, CHROME_EN.T, BML.linkMap(L, lang), used);
    if (BML.DEV.test(t)) stop("English ढाँचे में देवनागरी बची");
  }
  for (const m of ["@@HEAD@@", "@@EXTRA@@", "@@BODY@@"]) if (t.split(m).length !== 2) stop("ढाँचे में " + m + " ठीक एक बार नहीं");
  return t;
}
const CH = {}; for (const l of LANGS) CH[l] = chrome(l);

/* ---------- असेट की छाप (?v=) ---------- */
const CSS_V = hash(rd("assets/network.css")), SUDHAR_V = hash(rd("assets/net-sudhar.js")), NIVEDAN_V = hash(rd("assets/net-nivedan.js"));

function page(lang, o) {   /* o: title, desc, url, alt{hi,en}, crumbs[[name,url]], body, extraJs, extraHead (v1.2), robots (v1.4) */
  const C = CH[lang], U = UI[lang];
  const bc = { "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: o.crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], item: BASE + c[1] })) };
  const head =
    "<title>" + esc(o.title) + "</title>\n" +
    '  <meta name="description" content="' + esc(o.desc) + '"/>\n' +
    '  <link rel="canonical" href="' + BASE + o.url + '"/>\n' +
    '<link rel="alternate" hreflang="hi" href="' + BASE + o.alt.hi + '">\n' +
    '<link rel="alternate" hreflang="en" href="' + BASE + o.alt.en + '">\n' +
    '<link rel="alternate" hreflang="x-default" href="' + BASE + o.alt.hi + '">\n' +
    '  <meta property="og:type" content="website"/>\n' +
    '  <meta property="og:title" content="' + esc(o.title) + '"/>\n' +
    '  <meta property="og:description" content="' + esc(o.desc) + '"/>\n' +
    '  <meta property="og:url" content="' + BASE + o.url + '"/>\n' +
    '  <meta property="og:image" content="https://acslearn.com/logo.png"/>\n' +
    '  <meta property="og:locale" content="' + U.locale + '"/>\n' +
    '  <meta name="twitter:card" content="summary"/>\n';
  const extra = '<meta name="robots" content="' + (o.robots || "index,follow") + '"/>\n<link rel="stylesheet" href="/assets/network.css?v=' + CSS_V + '"/>\n' +
    '<script type="application/ld+json">' + JSON.stringify(bc).replace(/</g, "\\u003c") + "</script>\n" + (o.extraHead || "");
  const crumbs = '<nav class="nw-crumb" aria-label="' + esc(lang === "hi" ? "आप यहाँ हैं" : "Breadcrumb") + '">' +
    o.crumbs.map((c, i) => (i === o.crumbs.length - 1 ? '<span aria-current="page">' + esc(c[0]) + "</span>" : '<a href="' + c[1] + '">' + esc(c[0]) + "</a>")).join(" › ") + "</nav>";
  const html = C.replace("@@HEAD@@", () => head.replace(/^\s+/, "")).replace("@@EXTRA@@", () => extra)
          .replace("@@BODY@@", () => '<div class="nw-wrap">\n' + crumbs + "\n" + o.body + "\n</div>\n" + (o.extraJs || ""));
  /* v1.8: कड़ी-पट्टी (खोज से बाहर वाले पन्ने, जैसे निवेदन-फ़ॉर्म, पर नहीं) */
  if (/noindex/.test(o.robots || "")) return html;
  const ot = lang === "hi" ? "en" : "hi", links = (o.sbLinks || []).slice();
  if (o.alt && o.alt[ot] && o.alt[ot] !== o.url) links.push([o.alt[ot], U.sbLang, { hreflang: ot }]);
  return SB.apply(html, SB.block(U.sbLabel, o.sbHead || U.sbLangHead, links, lang));
}
/* v1.8: सूची में अपने से आगे के n नाम (सूची गोल घूमती है); सूची छोटी हो, तो बाक़ी सब */
function nextOnes(L, x, n) { const i = L.indexOf(x), k = L.length; if (k <= n + 1) return L.filter((y) => y !== x); const out = []; for (let d = 1; d <= n; d++) out.push(L[(i + d) % k]); return out; }

/* ---------- शब्द और रूप ---------- */
const SEC_OF = (sec) => TX.SECTORS[sec];
const placeOf = (lang, sec) => (lang === "hi" ? SEC_OF(sec).hiPlace : SEC_OF(sec).enPlace);
const stName = (lang, st) => STATES[st][lang];
const dName = (lang, d) => d[lang];
const statusOf = (r) => (N.pubStatus(r) === "VERIFIED" ? "VERIFIED" : "TBV");
function tag(lang, r) { const k = statusOf(r), S = TX.STATUS.public[k]; return '<span class="nw-tag ' + (k === "VERIFIED" ? "ver" : "tbv") + '">' + S.icon + " " + esc(S[lang]) + "</span>"; }
const catLabel = (lang, sec, id) => { const c = N.category(sec, id); return c ? c[lang] : id; };
const tel = (p) => "tel:+91" + (p[0] === "0" ? p.slice(1) : p);
const phoneTxt = (p) => (p.length === 10 ? p.slice(0, 5) + " " + p.slice(5) : p.slice(0, 4) + " " + p.slice(4));
const dmy = (d) => (d ? d.slice(8, 10) + "-" + d.slice(5, 7) + "-" + d.slice(0, 4) : "");
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x";
const coll = (lang) => new Intl.Collator(lang === "hi" ? "hi" : "en", { sensitivity: "base", numeric: true });
/* इलाक़ा, प्रखंड (दोहराव के बिना: "Alauli, Alauli" नहीं; ज़िले के नाम वाला प्रखंड ज़िले के साथ ही) */
const same = (a, b) => String(a || "").toLowerCase().replace(/[^a-z0-9]/g, "") === String(b || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const placeParts = (r, d) => { const out = []; if (r.locality && !same(r.locality, r.block)) out.push(r.locality); if (!d || !same(r.block, d.en)) out.push(r.block); return out; };
const joinHref = (lang, role) => "/join.html?role=" + role + (lang === "hi" ? "" : "&amp;lang=" + lang);
/* v1.4: हर नाम के नीचे दो बटन (Founder 25-Nov): सुधार का निवेदन · नया फ़र्म जोड़ें */
const nvBtns = (lang, r) => '<div class="nw-nv"><a href="' + esc(URL.nivedanFor(lang, r, "sudhar")) + '">' + esc(UI[lang].nvBtn) + "</a>" +
  '<a class="ny" href="' + esc(URL.nivedanFor(lang, r, "naya")) + '">' + esc(UI[lang].nyBtn) + "</a></div>";
/* v1.2: सूची-विशेष शब्द (ui.js secText) और छापने का रूप */
const XT = (lang, sec) => ((UI[lang].secText || {})[sec]) || null;
const noticeOf = (lang, sec) => (XT(lang, sec) ? XT(lang, sec).notice : UI[lang].notice);
const discOf = (lang, sec) => (XT(lang, sec) ? XT(lang, sec).disclosure : UI[lang].disclaimer);
const paren = (v) => String(v).replace(/\[/g, "(").replace(/\]/g, ")");   /* स्रोत का [ ] छपाई में ( ) */
const UNM = "";   /* प्रखंड-मिलान बाक़ी */
/* v1.6: स्रोत का पाठ (नाम, पता) जस-का-तस छपता है। स्रोत में नाम देवनागरी में लिखा हो, तो English पन्ने पर भी वही (अनुवाद/लिप्यंतरण
   गढ़ना होता): उसे <span lang="hi"> में, ताकि browser और पढ़ने वाली मशीन सही भाषा जाने। नीचे का पहरा सिर्फ़ इसी span को छोड़ता है। */
const DEVA = /[ऀ-ॿ]/;
const srcText = (lang, v) => (lang !== "hi" && DEVA.test(String(v)) ? '<span lang="hi">' + esc(v) + "</span>" : esc(v));
const SRC_SPAN = /<span lang="hi">[^<]*<\/span>/g;
const blockLabel = (lang, sec, b) => (b === UNM ? UI[lang].hub.unmapped : b);
const blockSlug = (b) => (b === UNM ? "unmapped" : slug(b));
const sortBlocks = (bs) => bs.filter((b) => b !== UNM).sort(coll("en").compare).concat(bs.indexOf(UNM) > -1 ? [UNM] : []);
function phoneHtml(lang, r, short) {
  const U = UI[lang];
  if (r.phone.length) return r.phone.map((p) => '<a href="' + tel(p) + '">' + phoneTxt(p) + "</a>").join(", ");
  if (r.sharedPhone) return short ? '<a href="' + tel(r.sharedPhone.number) + '">' + phoneTxt(r.sharedPhone.number) + "</a> (" + esc(U.hub.shared) + ")"
    : esc(fmt(U.shared, { p: phoneTxt(r.sharedPhone.number), n: r.sharedPhone.places })) + ' <a href="' + tel(r.sharedPhone.number) + '">' + phoneTxt(r.sharedPhone.number) + "</a>";
  return short ? "" : '<span class="nw-row muted">' + esc(U.noPhone) + "</span>";
}
function regBox(lang, sec) {
  const U = UI[lang], X = XT(lang, sec);
  if (X && X.regCenter) return '<section class="nw-box nw-reg"><h2>' + esc(U.regH) + '</h2><div class="nw-btns"><a class="nw-btn" href="' + joinHref(lang, "center") + '">' + esc(X.regCenter) + "</a></div>" +
    '<p class="nw-note">' + esc(X.regNote) + "</p></section>";
  return '<section class="nw-box nw-reg"><h2>' + esc(U.regH) + '</h2><div class="nw-btns">' +
    '<a class="nw-btn" href="' + joinHref(lang, "workshop") + '">' + esc(U.regFirm) + "</a>" +
    '<a class="nw-btn alt" href="' + joinHref(lang, "ustad") + '">' + esc(U.regUstad) + "</a></div>" +
    '<p class="nw-note">' + esc(U.regNote) + "</p></section>";
}
/* v1.5 (25-Nov-2026, खेप N-5, ऑडिट: "फ़र्म-पन्ने के नीचे लगभग एक ही चेतावनी दो पैराग्राफ़ में"): नीचे सिर्फ़ disclaimer।
   सूचना (notice) ज़िले/सूची के पन्ने के ऊपर पहले से है; फ़र्म-पन्ने के ऊपर "जाँच की स्थिति" का डिब्बा है। दोनों पाठ अक्षरशः वही, बस दोहराव हटा। */
const foot = (lang, sec) => '<p class="nw-disc">' + esc(discOf(lang, sec)) + '</p>\n<p><a class="nw-fixlink" href="' + HUB(lang) + '">' + esc(UI[lang].otherPlaces) + "</a></p>";
/* v1.2: बिना-पन्ने वाली सूची (CSC) का पूरा कार्ड, ज़िले के पन्ने पर उसकी अपनी जगह */
function listedCard(lang, sec, r) {
  const U = UI[lang], H = U.hub, X = XT(lang, sec), sd = r.sectorData || {};
  /* v1.6: कई श्रेणियों वाली सूची (IT) में श्रेणी के निशान; एक श्रेणी वाली (CSC) में नहीं */
  const cats = (TX.CATEGORIES[sec] || []).length > 1 ? [r.primaryCategory].concat(r.secondaryCategories).map((c) => '<span class="nw-tag cat">' + esc(catLabel(lang, sec, c)) + "</span>").join("") : "";
  const ph = phoneHtml(lang, r, true);
  const place = [r.block === UNM ? H.unmapped : r.block];
  if (sd.rawBlock && (r.block === UNM || !same(sd.rawBlock, r.block))) place.push(fmt(H.rawBlock, { b: paren(sd.rawBlock) }));
  const addr = [r.address ? paren(r.address) : "", r.pin ? H.pin + " " + r.pin : ""].filter(Boolean).join(" · ");
  const src = r.sources.map((x) => { const ty = TX.SOURCE_TYPES[x.sourceType] || TX.SOURCE_TYPES.OTHER_PUBLIC;
    return esc(ty[lang]) + (x.sourceName ? ": " + esc(x.sourceName) : "") + (x.checkedAt ? " (" + dmy(x.checkedAt) + ")" : "") + " · " +
      (x.sourceUrl ? '<a href="' + esc(x.sourceUrl) + '" target="_blank" rel="nofollow noopener noreferrer">' + esc(U.srcLink) + "</a>" : esc(U.srcNone)); }).join("; ");
  return '<li class="nw-card" id="' + r.id.toLowerCase() + '"><span class="nw-name">' + srcText(lang, paren(r.firmName)) + "</span>" +
    '<div><span class="nw-tag cat">' + esc(H.listed) + "</span>" + tag(lang, r) + (sd.officialCsc === true ? '<span class="nw-tag cat">' + esc(H.official) + "</span>" : "") + cats + "</div>" +
    '<div class="nw-row">📍 ' + esc(place.join(" · ")) + "</div>" +
    (addr ? '<div class="nw-row">🏠 ' + srcText(lang, addr) + "</div>" : "") + (ph ? '<div class="nw-row">📞 ' + ph + "</div>" : "") + nvBtns(lang, r) +
    '<div class="nw-row">🔗 ' + esc(X.src) + ": " + src + "</div>" +
    '<div class="nw-row muted">' + esc(fmt(X.idLine, { id: r.id })) + "</div></li>";
}
function fixBox(lang, sec, du) {   /* बिना-पन्ने वाली सूची: सुधार WhatsApp से, ACS सूची-नंबर के साथ */
  const X = XT(lang, sec), wa = "[NET-SUDHAR] " + X.waText + " · " + BASE + du + "\n" + UI[lang].fId + ": ";
  return '<section class="nw-box"><h2>' + esc(X.fixH) + '</h2><p class="nw-note">' + esc(X.fixText) + '</p><div class="nw-btns"><a class="nw-btn wa" href="https://wa.me/' + WA +
    "?text=" + encodeURIComponent(wa) + '" target="_blank" rel="noopener">' + esc(X.waFix) + "</a></div></section>";
}
function aboutBox(lang, sec) {
  const X = XT(lang, sec);
  return '<section class="nw-box"><h2>' + esc(X.hAbout) + '</h2><ul class="nw-cats">' + X.about.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></section>";
}
const crumbBase = (lang) => [[UI[lang].crumbHome, lang === "hi" ? "/" : "/en/"], [UI[lang].net, HUB(lang)]];

/* ---------- data ---------- */
const recs = N.loadRecords(), T = N.tree(recs);
if (!recs.length) stop("कोई रिकॉर्ड नहीं (पहले import_network.js चलाएँ)");
/* v1.1 (ऑडिट N1-P0-01/02): कोई पन्ना बनने से पहले हर रिकॉर्ड पर वही पहरा जो importer चलाता है: तय खाने,
   Sector_Data_JSON allowlist, email/फ़ोन-रिसाव नहीं, और RM-रजिस्टर (server) के बिना कोई "सत्यापित" नहीं। */
for (const r of recs) { const pp = N.publicProblems(r); if (pp.length) stop("रिकॉर्ड " + r.id + " सार्वजनिक होने योग्य नहीं: " + pp.join(" · ")); }
const OUT = {};   /* rel-path → सामग्री */
const put = (rel, s) => { if (OUT[rel] !== undefined) stop("एक पता दो बार: " + rel); OUT[rel] = s; };

/* शीर्षक/विवरण एक-से न हों (SEO): दोहराव पर पहले इलाक़ा, फिर ID जोड़ो */
function uniq(list, key, add1, add2) {
  const cnt = (k) => { const m = {}; list.forEach((x) => { m[x[k]] = (m[x[k]] || 0) + 1; }); return m; };
  let m = cnt(key); list.forEach((x) => { if (m[x[key]] > 1 && add1(x)) x[key] += add1(x); });
  m = cnt(key); list.forEach((x) => { if (m[x[key]] > 1) x[key] += add2(x); });
}

for (const lang of LANGS) {
  const U = UI[lang], other = lang === "hi" ? "en" : "hi";
  for (const st of Object.keys(T)) for (const sec of Object.keys(T[st])) {
    const S = SEC_OF(sec), B = T[st][sec], ST = STATES[st], place = placeOf(lang, sec);
    const secRecs = recs.filter((r) => r.state === st && N.secKey(r) === sec);
    const ov = URL.overview(lang, st, sec);
    const dlist = ST.districts.filter((d) => B.d[d.slug]).sort((a, b) => coll(lang).compare(dName(lang, a), dName(lang, b)));
    /* --- राज्य × सेक्टर पन्ना --- */
    const X = XT(lang, sec), RP = N.recordPages(sec);
    const cv = [[U.cvTotal, B.n], [U.cvDistricts, dlist.length + " / " + ST.districts.length], [U.cvBlocks, new Set(secRecs.filter((r) => r.block !== UNM).map((r) => r.district + "/" + r.block)).size],
      [TX.STATUS.public.VERIFIED.icon + " " + TX.STATUS.public.VERIFIED[lang], B.ver], [TX.STATUS.public.TBV.icon + " " + TX.STATUS.public.TBV[lang], B.n - B.ver]].concat(RP ?
      [[U.cvPhone, secRecs.filter((r) => r.phone.length).length], [U.cvWeb, secRecs.filter((r) => r.website).length], [U.cvSrc, secRecs.filter((r) => r.sources.some((x) => x.sourceUrl)).length]] :
      !(X && X.cvOfficial) ?   /* v1.6: बिना-पन्ने वाली आम सूची (IT): फ़ोन, PIN, स्रोत की गिनती (शून्य वाली गिनती नहीं) */
      [[U.cvPhone, secRecs.filter((r) => r.phone.length).length], [U.fPin, secRecs.filter((r) => r.pin).length], [U.cvSrc, secRecs.filter((r) => r.sources.some((x) => x.sourceUrl)).length]].filter((x) => x[1] > 0) :
      [[X.cvOfficial, secRecs.filter((r) => r.sectorData && r.sectorData.officialCsc === true).length], [X.cvUnmapped, secRecs.filter((r) => r.block === UNM).length],
       [X.cvAddr, secRecs.filter((r) => r.address).length], [U.cvSrc, secRecs.filter((r) => r.sources.some((x) => x.sourceUrl)).length]]);
    const cats = (TX.CATEGORIES[sec] || []).map((c) => [c, secRecs.filter((r) => r.primaryCategory === c.id).length]).filter((x) => x[1]);
    let body = '<h1 class="nw-h1">' + esc(fmt(U.overviewH1, { s: stName(lang, st), place })) + "</h1>\n" +
      '<p class="nw-sub">' + esc(S.icon + " " + S[lang] + " · " + TX.SECTOR_STATUS[S.status][lang]) + "</p>\n" +
      '<p class="nw-notice">' + esc(noticeOf(lang, sec)) + "</p>\n" +
      '<section class="nw-box"><h2>' + esc(U.hCoverage) + '</h2><div class="nw-cov">' + cv.map((x) => '<div class="nw-cv"><b>' + x[1] + "</b><span>" + esc(x[0]) + "</span></div>").join("") + "</div>" +
      ((TX.CATEGORIES[sec] || []).length > 1 ? '<h2 style="margin-top:14px">' + esc(U.hByCat) + '</h2><ul class="nw-cats">' + cats.map((x) => "<li>" + esc(x[0][lang]) + ": " + x[1] + "</li>").join("") + "</ul>" : "") + "</section>\n" +
      (X ? aboutBox(lang, sec) + "\n" : "") +
      '<section class="nw-box"><h2>' + esc(U.hDistricts) + '</h2><ul class="nw-dlist">' +
      dlist.map((d) => '<li><a href="' + URL.district(lang, st, sec, d.slug) + '">' + esc(dName(lang, d)) + "<small>" + esc(B.d[d.slug].n === 1 ? U.place1 : fmt(U.places, { n: B.d[d.slug].n })) + "</small></a></li>").join("") + "</ul></section>\n" +
      (S.course ? '<section class="nw-box"><h2>' + esc(U.hCourse) + '</h2><a class="nw-btn" href="' + S.course.url + '">📚 ' + esc(S.course[lang]) + "</a></section>\n" : "") +
      regBox(lang, sec) + "\n" + foot(lang, sec);
    put(fileOf(ov), page(lang, { title: fmt(U.overviewTitle, { s: stName(lang, st), place, n: dlist.length }),
      desc: fmt(X ? X.overviewDesc : U.overviewDesc, { s: stName(lang, st), place, n: dlist.length }), url: ov, alt: { hi: URL.overview("hi", st, sec), en: URL.overview("en", st, sec) },
      crumbs: crumbBase(lang).concat([[S[lang] + " · " + stName(lang, st), ov]]), body,
      sbHead: fmt(U.sbSec, { s: stName(lang, st) }),
      sbLinks: Object.keys(T[st]).filter((k) => k !== sec).map((k) => [URL.overview(lang, st, k), SEC_OF(k).icon + " " + fmt(U.overviewH1, { s: stName(lang, st), place: placeOf(lang, k) })]) }));

    /* --- ज़िले के पन्ने --- */
    for (const d of dlist) {
      const DD = B.d[d.slug], du = URL.district(lang, st, sec, d.slug);
      const blocks = sortBlocks(Object.keys(DD.b));
      const cards = (r) => !RP ? listedCard(lang, sec, r) : '<li class="nw-card' + (statusOf(r) === "VERIFIED" ? " ver" : "") + '"><a class="nw-name" href="' + URL.firm(lang, r.id) + '">' + esc(r.firmName) + "</a>" +
        "<div>" + tag(lang, r) + '<span class="nw-tag cat">' + esc(catLabel(lang, sec, r.primaryCategory)) + "</span></div>" +
        '<div class="nw-row">📍 ' + esc(placeParts(r, null).join(", ")) + "</div>" +
        (phoneHtml(lang, r, true) ? '<div class="nw-row">📞 ' + phoneHtml(lang, r, true) + "</div>" : "") + nvBtns(lang, r) + "</li>";
      let b2 = '<h1 class="nw-h1">' + esc(fmt(U.districtH1, { d: dName(lang, d), s: stName(lang, st), place })) + "</h1>\n" +
        '<p class="nw-sub">' + esc(fmt(U.count, { n: DD.n, v: DD.ver, vn: TX.STATUS.public.VERIFIED.icon + " " + TX.STATUS.public.VERIFIED[lang], t: DD.n - DD.ver, tn: TX.STATUS.public.TBV.icon + " " + TX.STATUS.public.TBV[lang] })) + "</p>\n" +
        '<p class="nw-notice">' + esc(noticeOf(lang, sec)) + "</p>\n" +
        '<ul class="nw-jump" aria-label="' + esc(U.blocks) + '">' + blocks.map((b) => '<li><a href="#b-' + blockSlug(b) + '">' + esc(blockLabel(lang, sec, b)) + " (" + DD.b[b].n + ")</a></li>").join("") + "</ul>\n";
      for (const b of blocks) {
        const rs = DD.recs.filter((r) => r.block === b).sort((x, y) => coll("en").compare(x.firmName, y.firmName) || (x.id < y.id ? -1 : 1));
        b2 += '<section class="nw-blk" id="b-' + blockSlug(b) + '"><h2>' + esc(b === UNM ? blockLabel(lang, sec, b) : U.fBlock + ": " + b) + "</h2>" +
          (b === UNM && X ? '<p class="nw-note">' + esc(X.unmappedNote) + "</p>" : "") + '<ul class="nw-cards">' + rs.map(cards).join("") + "</ul></section>\n";
      }
      b2 += (RP ? "" : fixBox(lang, sec, du) + "\n") + '<p><a class="nw-btn alt" href="' + ov + '">' + esc(U.allDistricts) + "</a></p>\n" +
        (S.course ? '<section class="nw-box"><h2>' + esc(U.hCourse) + '</h2><a class="nw-btn" href="' + S.course.url + '">📚 ' + esc(S.course[lang]) + "</a></section>\n" : "") +
        regBox(lang, sec) + "\n" + foot(lang, sec);
      put(fileOf(du), page(lang, { title: fmt(U.districtTitle, { d: dName(lang, d), s: stName(lang, st), place }),
        desc: fmt(X ? X.districtDesc : U.districtDesc, { d: dName(lang, d), s: stName(lang, st), place }), url: du,
        alt: { hi: URL.district("hi", st, sec, d.slug), en: URL.district("en", st, sec, d.slug) },
        crumbs: crumbBase(lang).concat([[S[lang] + " · " + stName(lang, st), ov], [dName(lang, d), du]]), body: b2,
        sbHead: fmt(U.sbDist, { s: stName(lang, st), place }),
        sbLinks: nextOnes(dlist, d, 8).map((x) => [URL.district(lang, st, sec, x.slug), dName(lang, x) + " (" + B.d[x.slug].n + ")"]),
        /* v1.2: नाम की जगह (#id) पर पहुँचें तो कार्ड ऊपर की पट्टी के नीचे न छिपे (network.css नहीं छुई: Two-Wheeler के पन्ने अछूते) */
        extraHead: RP ? "" : "<style>.nw-card[id],.nw-blk[id]{scroll-margin-top:120px}</style>\n" }));
    }
  }

  /* --- फ़र्म के पन्ने --- */
  const meta = recs.filter((r) => N.recordPages(N.secKey(r))).map((r) => {
    const sec = N.secKey(r), S = SEC_OF(sec), d = N.district(r.state, r.district);
    const loc = placeParts(r, d).map((x) => x + ", ").join("");
    return { r, sec, S, d, title: fmt(U.firmTitle, { name: r.firmName, bd: same(r.block, d.en) ? dName(lang, d) : r.block + " (" + dName(lang, d) + ")", sub: S[lang] }),
      desc: fmt(U.firmDesc, { name: r.firmName, cat: catLabel(lang, sec, r.primaryCategory), loc, d: dName(lang, d), s: stName(lang, r.state) }) };
  });
  uniq(meta, "title", (x) => (x.r.locality ? " · " + x.r.locality : ""), (x) => " · " + x.r.id);
  const NB = {};   /* v1.8: राज्य|सूची|ज़िला → उस ज़िले के सब फ़र्म (ID के क्रम में) */
  for (const m of meta) { const k = m.r.state + "|" + m.sec + "|" + m.r.district; (NB[k] = NB[k] || []).push(m.r); }
  Object.keys(NB).forEach((k) => NB[k].sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0)));
  uniq(meta, "desc", () => "", (x) => " (" + x.r.id + ")");
  for (const m of meta) {
    const { r, sec, S, d } = m, fu = URL.firm(lang, r.id), ov = URL.overview(lang, r.state, sec), du = URL.district(lang, r.state, sec, d.slug);
    const k = statusOf(r), SS = TX.STATUS.public[k];
    const rows = [[U.fId, esc(r.id)], [U.fSector, esc(S.icon + " " + S[lang])], [U.fCategory, esc(catLabel(lang, sec, r.primaryCategory))]];
    if (r.secondaryCategories.length) rows.push([U.fSecondary, esc(r.secondaryCategories.map((c) => catLabel(lang, sec, c)).join(", "))]);
    if (r.businessType) {
      const bl = (TX.BUSINESS_TYPES[sec] || []).find((x) => x.id === r.businessType);
      rows.push(bl ? [U.fBtype, esc(bl[lang])] : [U.fType, esc(r.businessType)]);
    }
    if (r.brandOem.length) rows.push([U.fBrand, esc(r.brandOem.join(", "))]);
    if (r.practicalSkillTags.length) rows.push([U.fSkills, esc(r.practicalSkillTags.map((t) => { const x = (TX.SKILL_TAGS[sec] || []).find((y) => y.id === t); return x ? x[lang] : t; }).join(", "))]);
    if (r.address) rows.push([U.fAddress, esc(r.address)]);
    if (r.locality) rows.push([U.fLocality, esc(r.locality)]);
    rows.push([U.fBlock, esc(r.block)], [U.fDistrict, '<a href="' + du + '">' + esc(dName(lang, d)) + "</a>"], [U.fState, esc(stName(lang, r.state))]);
    if (r.pin) rows.push([U.fPin, esc(r.pin)]);
    rows.push([U.fPhone, phoneHtml(lang, r, false)]);
    if (r.website) rows.push([U.fWebsite, '<a href="' + esc(r.website) + '" target="_blank" rel="nofollow noopener noreferrer">' + esc(r.website.replace(/^https?:\/\//, "").replace(/\/$/, "")) + "</a>"]);
    const srcs = r.sources.map((x) => {
      const ty = TX.SOURCE_TYPES[x.sourceType] || TX.SOURCE_TYPES.OTHER_PUBLIC;
      return "<li>" + esc(ty[lang]) + (x.sourceName ? ": " + esc(x.sourceName) : "") + (x.checkedAt ? " (" + dmy(x.checkedAt) + ")" : "") + " · " +
        (x.sourceUrl ? '<a href="' + esc(x.sourceUrl) + '" target="_blank" rel="nofollow noopener noreferrer">' + esc(U.srcLink) + "</a>" : esc(U.srcNone)) + "</li>";
    });
    const reasons = U.reasons.slice(0, -1).concat(U.reasonsMore, U.reasons.slice(-1));
    const waText = "[NET-SUDHAR] " + r.id + " · " + BASE + fu + "\n" + U.fixH + ": ";
    const fixAttrs = { "data-id": r.id, "data-url": BASE + fu, "data-fill": U.fixFill, "data-wait": U.fixWait, "data-ok": U.fixOk, "data-limit": U.fixLimit, "data-err": U.fixErr };
    const body =
      '<h1 class="nw-h1">' + esc(r.firmName) + "</h1>\n" +
      '<p class="nw-sub">' + esc(S.icon + " " + S[lang]) + " · " + esc(catLabel(lang, sec, r.primaryCategory)) + "<br>" + tag(lang, r) + "</p>\n" +
      nvBtns(lang, r) + "\n" +
      '<a class="nw-fixlink" href="#sudhar">' + esc(U.fixBtn) + "</a>\n" +
      '<section class="nw-box nw-stat ' + (k === "VERIFIED" ? "ver" : "tbv") + '"><h2>' + esc(U.hStatus) + "</h2><b>" + SS.icon + " " + esc(SS[lang]) + "</b><p>" + esc(lang === "hi" ? SS.hiLong : SS.enLong) + "</p>" +
        (r.verificationDate ? '<p class="nw-note">' + esc(dmy(r.verificationDate)) + "</p>" : "") + "</section>\n" +
      '<section class="nw-box"><h2>' + esc(U.hFirm) + '</h2><dl class="nw-dl">' + rows.map((x) => "<dt>" + esc(x[0]) + "</dt><dd>" + x[1] + "</dd>").join("") + "</dl>" +
        (r.phone.length || r.sharedPhone ? '<p class="nw-note">' + esc(U.phoneNote) + "</p>" : "") + "</section>\n" +
      '<section class="nw-box"><h2>' + esc(U.hTraining) + "</h2><p>" + esc(fmt(U.training, { t: TX.TRAINING[r.practicalTrainingAvailability][lang] })) + '</p><p class="nw-note">' + esc(U.trainingNote) + "</p></section>\n" +
      '<section class="nw-box"><h2>' + esc(U.hSource) + '</h2><ul class="nw-src">' + srcs.join("") + '</ul><p class="nw-note">' + esc(fmt(U.listed, { date: dmy(r.createdAt), batch: r.importBatch })) + "</p></section>\n" +
      (S.course ? '<section class="nw-box"><h2>' + esc(U.hCourse) + '</h2><a class="nw-btn" href="' + S.course.url + '">📚 ' + esc(S.course[lang]) + "</a></section>\n" : "") +
      '<section class="nw-box" id="sudhar"><h2>' + esc(U.fixH) + '</h2><p class="nw-note">' + esc(U.fixRule) + "</p>\n" +
        '<div id="nwFix" hidden ' + Object.keys(fixAttrs).map((a) => a + '="' + esc(fixAttrs[a]) + '"').join(" ") + ">" +
        '<label class="nw-lbl" for="nwWhy">' + esc(U.fixWhy) + '</label><select class="nw-inp" id="nwWhy"><option value="">' + esc(U.pick) + "</option>" + reasons.map((x) => '<option value="' + x[0] + '">' + esc(x[1]) + "</option>").join("") + "</select>" +
        '<label class="nw-lbl" for="nwNote">' + esc(U.fixNote) + '</label><textarea class="nw-inp" id="nwNote" rows="3" maxlength="600"></textarea>' +
        '<label class="nw-lbl" for="nwName">' + esc(U.fixName) + '</label><input class="nw-inp" id="nwName" type="text" maxlength="80" autocomplete="name"/>' +
        '<label class="nw-lbl" for="nwMob">' + esc(U.fixMob) + '</label><input class="nw-inp" id="nwMob" type="tel" inputmode="numeric" maxlength="10" autocomplete="tel-national"/>' +
        '<div class="nw-btns"><button class="nw-btn" id="nwSend" type="button">' + esc(U.fixSend) + "</button></div>" +
        '<div class="nw-res" id="nwRes" aria-live="polite"></div></div>\n' +
        '<noscript><p class="nw-note">' + esc(U.jsOff) + "</p></noscript>\n" +
        '<div class="nw-btns"><a class="nw-btn wa" href="https://wa.me/' + WA + "?text=" + encodeURIComponent(waText) + '" target="_blank" rel="noopener">' + esc(U.waFix) + "</a></div></section>\n" +
      '<section class="nw-box nw-reg"><h2>' + esc(U.regH) + '</h2><div class="nw-btns"><a class="nw-btn" href="' + joinHref(lang, "workshop") + '">' + esc(U.firmCta) + '</a><a class="nw-btn alt" href="' + joinHref(lang, "ustad") + '">' + esc(U.ustadCta) + '</a></div><p class="nw-note">' + esc(U.regNote) + "</p></section>\n" +
      foot(lang, sec);
    const js = '<script src="/assets/appcheck-config.js"></script>\n<script type="module" src="/assets/net-sudhar.js?v=' + SUDHAR_V + '"></script>\n';
    put(fileOf(fu), page(lang, { title: m.title, desc: m.desc, url: fu, alt: { hi: URL.firm("hi", r.id), en: URL.firm("en", r.id) },
      crumbs: crumbBase(lang).concat([[S[lang] + " · " + stName(lang, r.state), ov], [dName(lang, d), du], [r.firmName, fu]]), body, extraJs: js,
      sbHead: fmt(U.sbFirm, { d: dName(lang, d) }),
      sbLinks: nextOnes(NB[r.state + "|" + sec + "|" + r.district], r, 8).map((x) => [URL.firm(lang, x.id), x.firmName + (x.block && x.block !== UNM && x.firmName.toLowerCase().indexOf(String(x.block).toLowerCase()) < 0 ? " · " + x.block : "")]) }));
  }

  /* --- पर्चियाँ (पते के बीच के folder) --- */
  const slips = [URL.slip(lang), URL.firmBase(lang)].concat(Object.keys(T).map((st) => URL.slip(lang) + st + "/"));
  for (const s of slips) {
    const to = HUB(lang);
    put(fileOf(s), "<!DOCTYPE html>\n" + SLIP_MARK + '\n<html lang="' + lang + '"><head><meta charset="UTF-8"/><title>' + esc(U.siteNet) + "</title>" +
      '<link rel="canonical" href="' + BASE + URL.hub(lang) + '"/><meta http-equiv="refresh" content="0; url=' + to + '"/>' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0"/></head><body><p><a href="' + to + '">' + esc(U.backHub) + "</a></p>" +
      "<script>location.replace(" + JSON.stringify(to) + ");</script></body></html>\n");
  }
}

/* ---------- नेटवर्क-पन्ने की छँटाई का data ---------- */
const shards = {};
for (const st of Object.keys(T)) for (const sec of Object.keys(T[st])) for (const dslug of Object.keys(T[st][sec].d)) {
  const rs = T[st][sec].d[dslug].recs.slice().sort((x, y) => coll("en").compare(x.firmName, y.firmName) || (x.id < y.id ? -1 : 1));
  const rel = "assets/network/" + st + "/" + sec + "/" + dslug + ".json";
  const json = JSON.stringify({ state: st, sector: SEC_OF(sec).id, district: dslug, r: rs.map((r) => {
    const o = { i: r.id, n: r.firmName, b: r.block, c: r.primaryCategory, s: statusOf(r) === "VERIFIED" ? "V" : "T" };
    if (r.locality) o.l = r.locality;
    const pc = N.panchayatOf(r); if (pc) o.pc = pc;   /* v1.4: पंचायत/गाँव (स्रोत के पते में साफ़ लिखा) */
    if (r.address && N.recordPages(sec)) o.a = r.address;   /* v1.4: टू-व्हीलर का पता भी, खोज के लिए (CSC का नीचे पहले से) */
    if (r.phone.length) o.p = r.phone[0]; else if (r.sharedPhone) { o.p = r.sharedPhone.number; o.sp = 1; }
    if (r.brandOem.length) o.br = r.brandOem;
    if (r.secondaryCategories.length) o.c2 = r.secondaryCategories;
    if (r.practicalSkillTags.length) o.k = r.practicalSkillTags;
    if (!N.recordPages(sec)) {   /* v1.2: बिना-पन्ने वाली सूची: कार्ड के लिए पता, PIN, Official, स्रोत का प्रखंड (जब अलग), स्रोत */
      const sd = r.sectorData || {};
      if (r.address) o.a = r.address;
      if (r.pin) o.pn = r.pin;
      if (sd.officialCsc === true) o.o = 1;
      if (sd.rawBlock && (r.block === UNM || !same(sd.rawBlock, r.block))) o.rb = sd.rawBlock;
      const s0 = r.sources[0]; if (s0) { o.st = s0.sourceType; if (s0.sourceName) o.sn = s0.sourceName; if (s0.sourceUrl) o.su = s0.sourceUrl; }
    }
    return o;
  }) }) + "\n";
  put(rel, json); shards[rel] = hash(json);
}
const idx = { v: 1, sectors: Object.keys(TX.SECTORS).map((k) => { const S = TX.SECTORS[k];
    const o = { key: k, id: S.id, icon: S.icon, hi: S.hi, en: S.en, hiPlace: S.hiPlace, enPlace: S.enPlace, status: S.status,
      cats: (TX.CATEGORIES[k] || []).map((c) => ({ id: c.id, hi: c.hi, en: c.en })), skills: (TX.SKILL_TAGS[k] || []).map((t) => ({ id: t.id, hi: t.hi, en: t.en })) };
    if (!N.recordPages(k)) {   /* v1.2: नेटवर्क-पन्ने की छँटाई: इस सूची के कार्ड ज़िले के पन्ने की जगह पर जाते हैं; सूची की अपनी सूचना/disclosure */
      o.rp = 0;
      if (XT("hi", k)) o.txt = LANGS.reduce((a, l) => { a[l] = { notice: XT(l, k).notice, disc: XT(l, k).disclosure, src: XT(l, k).src, srcLink: UI[l].srcLink, srcNone: UI[l].srcNone }; return a; }, {});
    }
    return o; }),
  sectorStatus: TX.SECTOR_STATUS, status: { V: TX.STATUS.public.VERIFIED, T: TX.STATUS.public.TBV }, empty: TX.EMPTY,
  srcTypes: Object.keys(TX.SOURCE_TYPES).reduce((a, k) => { a[k] = { hi: TX.SOURCE_TYPES[k].hi, en: TX.SOURCE_TYPES[k].en }; return a; }, {}),
  ui: LANGS.reduce((a, l) => { a[l] = Object.assign({}, UI[l].hub, { nvBtn: UI[l].nvBtn, nyBtn: UI[l].nyBtn }); return a; }, {}),
  nv: LANGS.reduce((a, l) => { a[l] = URL.nivedan(l); return a; }, {}),
  states: Object.keys(T).map((st) => ({ slug: st, hi: STATES[st].hi, en: STATES[st].en, sectors: Object.keys(T[st]).reduce((a, sec) => {
    const B = T[st][sec];
    a[sec] = { n: B.n, ver: B.ver, page: { hi: URL.overview("hi", st, sec), en: URL.overview("en", st, sec) },
      districts: STATES[st].districts.filter((d) => B.d[d.slug]).map((d) => { const rel = "assets/network/" + st + "/" + sec + "/" + d.slug + ".json";
        return { slug: d.slug, hi: d.hi, en: d.en, n: B.d[d.slug].n, ver: B.d[d.slug].ver, shard: "/" + rel + "?v=" + shards[rel],
          page: { hi: URL.district("hi", st, sec, d.slug), en: URL.district("en", st, sec, d.slug) } }; }) };
    return a; }, {}) }))
};
const IDX_JSON = JSON.stringify(idx) + "\n";
put("assets/network/index.json", IDX_JSON);

/* ---------- v1.4: निवेदन-फ़ॉर्म का data (assets/network/nivedan_data.json) ----------
   Founder (25-Nov): फ़ॉर्म में 24 सेक्टर, और हर सेक्टर के अपने उद्यम (951 की सूची); इनमें से कोई नहीं, तो नया नाम।
   स्रोत (एक चीज़ = एक जगह): सेक्टर के हिंदी नाम और चिह्न assets/mg_names.js, English नाम
   generator/data/aptitude/en/apt_en_strings.js (mg), उद्यम assets/udyam_data.js (ALL_SECTORS), राज्य/ज़िले geo.js।
   उद्यम का हिंदी नाम छपाई में ( ) के साथ (ACS नियम: [ ] नहीं); English = नाम के कोष्ठक का हिस्सा (उसमें " — " के बाद हिंदी हो, तो उससे पहले तक)। */
function nivedanData() {
  const vm = require("vm"), c = { window: {} }; vm.createContext(c);
  vm.runInContext(rd("assets/mg_names.js"), c);
  vm.runInContext(rd("assets/udyam_data.js") + ";this.__A=ALL_SECTORS;", c);
  const MGH = c.window.MG_NAMES, MGE = require("./data/aptitude/en/apt_en_strings.js").mg, A = c.__A;
  const mg = [];
  for (let i = 1; i <= 24; i++) { if (!MGH[i] || !MGE[i]) stop("सेक्टर " + i + " का नाम नहीं (mg_names.js या apt_en_strings.js)"); mg.push([i, MGH[i].e, MGH[i].n, MGE[i]]); }
  const seen = {};
  const u = A.map((x) => {
    if (!Number.isInteger(x.n) || seen[x.n] || !(x.mg >= 1 && x.mg <= 24)) stop("udyam_data.js: उद्यम " + x.n + " का नंबर या सेक्टर ग़लत"); seen[x.n] = 1;
    const hi = String(x.name).replace(/\[/g, "(").replace(/\]/g, ")").replace(/\s+/g, " ").trim();
    const m = String(x.name).match(/[\[(]([^\[\]()]*[A-Za-z][^\[\]()]*)[\])]/);
    let en = m ? m[1].trim() : "";
    if (/[\u0900-\u097F]/.test(en)) en = en.split(/\s+—\s+|:\s+/)[0].trim();   /* "Ride Hailing: ओला/उबर मॉडल" → "Ride Hailing" (26-Nov-2026: कार्ड के नामों से लंबी रेखा हटी, अब ":" है) */
    if (!en || /[\u0900-\u097F]/.test(en)) {
      /* 30-Nov-2026: हिंदी नाम के कोष्ठक में भी रोमन हो (जैसे "(CSC हेतु)"), तो आख़िरी [ ] वाला English नाम लो */
      const sq = String(x.name).match(/\[([^\[\]]*[A-Za-z][^\[\]]*)\]\s*$/);
      if (sq) en = sq[1].trim();
    }
    if (!en || /[\u0900-\u097F]/.test(en)) stop("udyam_data.js: उद्यम " + x.n + " का English नाम नहीं निकला");
    return [x.n, x.mg, hi, en];
  }).sort((a, b) => a[0] - b[0]);
  const st = Object.keys(STATES).map((k) => [k, STATES[k].hi, STATES[k].en, STATES[k].districts.map((d) => [d.slug, d.hi, d.en])]);
  return { v: 1, mg, u, st };
}
const NV_JSON = JSON.stringify(nivedanData()) + "\n";
put("assets/network/nivedan_data.json", NV_JSON);

/* ---------- v1.4: "सुधार का निवेदन / नया फ़र्म जोड़ें" का पन्ना (हर भाषा में एक) ----------
   पन्ना ख़ुद कुछ नहीं जानता: कड़ी (?m=&id=&s=&k=&d=) से सूची और नाम index.json + ज़िले की .json से लाता है।
   शब्द ui.js के nv से (पन्ने में JSON); काम assets/net-nivedan.js का। noindex: खोज-इंजन में नहीं, sitemap में नहीं। */
for (const lang of LANGS) {
  const U = UI[lang], V = U.nv, nu = URL.nivedan(lang);
  const T = Object.assign({}, V, { nvBtn: U.nvBtn, nyBtn: U.nyBtn, joinUrl: "/join.html" + (lang === "hi" ? "" : "?lang=" + lang),
    dashUrl: "/dashboard/" + (lang === "hi" ? "" : "?lang=" + lang), hubUrl: HUB(lang), wa: WA, lang });
  const body = '<h1 class="nw-h1" id="nvH1">' + esc(V.h1) + "</h1>\n" +
    '<div id="nvApp" class="nv-app" data-index="/assets/network/index.json?v=' + hash(IDX_JSON) + '" data-nvdata="/assets/network/nivedan_data.json?v=' + hash(NV_JSON) + '" aria-live="polite"><p class="nw-note">' + esc(V.loading) + "</p></div>\n" +
    '<noscript><p class="nw-note">' + esc(V.noJs) + "</p></noscript>\n" +
    '<script type="application/json" id="nvT">' + JSON.stringify(T).replace(/</g, "\\u003c") + "</script>\n" +
    '<p class="nw-disc">' + esc(U.disclaimer) + "</p>\n" +
    '<p><a class="nw-fixlink" href="' + HUB(lang) + '">' + esc(U.otherPlaces) + "</a></p>";
  put(fileOf(nu), page(lang, { title: V.title, desc: V.desc, url: nu, alt: { hi: URL.nivedan("hi"), en: URL.nivedan("en") }, robots: "noindex,follow",
    crumbs: crumbBase(lang).concat([[V.crumb, nu]]), body,
    extraJs: '<script type="module" src="/assets/net-nivedan.js?v=' + NIVEDAN_V + '"></script>\n' }));
}

/* ---------- पहरे ---------- */
const DEV = /[ऀ-ॿ]/;
for (const [rel, s] of Object.entries(OUT)) {
  if (!rel.endsWith(".html")) continue;
  const en = rel.startsWith("en/");
  if (en && DEV.test(s.replace(SRC_SPAN, ""))) { const i = s.replace(SRC_SPAN, "").search(DEV); stop("English पन्ने में देवनागरी: " + rel + " … " + s.slice(Math.max(0, i - 60), i + 20).replace(/\n/g, " ")); }
  if (s.indexOf(SLIP_MARK) > -1) continue;
  const sm = /^(?:en\/)?network\/[^\/]+\/([^\/]+)\//.exec(rel), skey = sm ? Object.keys(TX.SECTORS).find((k) => TX.SECTORS[k].slug === sm[1]) : null;
  if (s.indexOf(esc(discOf(en ? "en" : "hi", skey))) < 0) stop("disclaimer नहीं: " + rel);   /* v1.2: अपनी सूची का disclaimer */
  if (XT("hi", skey) && s.indexOf(esc(UI[en ? "en" : "hi"].disclaimer)) > -1) stop("दूसरी सूची का disclaimer: " + rel);
  if (/\{[a-z]+\}/.test(s.replace(/<script[\s\S]*?<\/script>/g, ""))) stop("ख़ाली {खाना} बचा: " + rel);
}
const titles = {}, descs = {};
for (const [rel, s] of Object.entries(OUT)) {
  if (!rel.endsWith(".html") || s.indexOf(SLIP_MARK) > -1) continue;
  const t = s.match(/<title>([^<]*)<\/title>/)[1], d = s.match(/<meta name="description" content="([^"]*)"/)[1];
  if (titles[t]) stop("दोहरा शीर्षक: " + rel + " = " + titles[t]); titles[t] = rel;
  if (descs[d]) stop("दोहरा description: " + rel + " = " + descs[d]); descs[d] = rel;
}

/* ---------- लिखना / जाँच ---------- */
const DIRS = ["network", "en/network", "assets/network"];
function listAll(dir, out) { if (!fs.existsSync(dir)) return out; for (const f of fs.readdirSync(dir)) { const p = path.join(dir, f); if (fs.statSync(p).isDirectory()) listAll(p, out); else out.push(path.relative(ROOT, p).split(path.sep).join("/")); } return out; }
const have = DIRS.reduce((a, d) => listAll(path.join(ROOT, d), a), []);
const stale = have.filter((f) => OUT[f] === undefined);
const norm = (s) => s.replace(/\r\n/g, "\n");
const changed = Object.keys(OUT).filter((f) => !fs.existsSync(path.join(ROOT, f)) || norm(fs.readFileSync(path.join(ROOT, f), "utf8")) !== OUT[f]);
const nPages = Object.keys(OUT).filter((f) => f.endsWith(".html")).length;
if (CHECK) {
  if (changed.length || stale.length) {
    if (changed.length) console.error("⛔ बासी/ग़ायब: " + changed.length + " (जैसे " + changed.slice(0, 3).join(", ") + ")");
    if (stale.length) console.error("⛔ फ़ालतू फ़ाइलें: " + stale.length + " (जैसे " + stale.slice(0, 3).join(", ") + ")");
    console.error("⛔ --check: नेटवर्क के पन्ने ताज़ा नहीं; generator चलाएँ।"); process.exit(1);
  }
  console.log("🏁 --check पास: नेटवर्क के " + nPages + " पन्ने और " + (Object.keys(OUT).length - nPages) + " data-फ़ाइलें ताज़ा हैं।"); process.exit(0);
}
for (const f of stale) {   /* सिर्फ़ इसी generator की बनाई फ़ाइल हटे */
  const s = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (f.endsWith(".json") || s.indexOf(GEN) > -1 || s.indexOf(SLIP_MARK) > -1) { fs.unlinkSync(path.join(ROOT, f)); console.log("🗑️ हटाई (data में अब नहीं): " + f); }
  else stop("अनजान फ़ाइल नेटवर्क-folder में (हाथ से बनी?): " + f);
}
for (const f of changed) { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), OUT[f], "utf8"); }
console.log("✅ नेटवर्क: " + nPages + " पन्ने, " + (Object.keys(OUT).length - nPages) + " data-फ़ाइलें · बदलीं/नई " + changed.length + " · हटीं " + stale.length);
console.log("🏁 build_network v1.8");
