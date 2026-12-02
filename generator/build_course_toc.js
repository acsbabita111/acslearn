#!/usr/bin/env node
/* ============================================================================
   build_course_toc.js v1.0 · 25-Nov-2026 · कोर्स की पाठ-सूची (TOC) का data (परत-4 → परत-3)
   Founder (25-Nov): "laptop पर कोर्स खोलें, तो बाईं ओर Claude-पैनल जैसी पट्टी में सब खंड;
   खंड छुएँ तो उसके सब पाठ; पाठ दाईं ओर।" पट्टी assets/course-toc.js बनाती है; उसका data यही फ़ाइल।
   ------------------------------------------------------------
   स्रोत: बने हुए पाठ-पन्ने ही (जो website पर हैं, वही सच):
     - फ़ाइल-नाम  → पाठ का पता
     - <h1>पाठ 1.1: शीर्षक</h1> → पाठ-संख्या और शीर्षक
     - lsn-crumb का आख़िरी हिस्सा "खंड-1: नाम" → खंड
   नतीजा: assets/toc/<कोर्स>.json  (हाथ से कभी नहीं)
   चलाना:  node generator/build_course_toc.js            (लिखे)
           node generator/build_course_toc.js --check    (सिर्फ़ जाँचे: फ़ाइल ताज़ा है? कुछ नहीं लिखता)
   जाँच (कुछ भी गड़बड़ = रुके, कुछ नहीं लिखे): हर पन्ने पर h1 और खंड · खंड-संख्या = पाठ-संख्या का पहला अंक ·
   हर खंड में पाठ 1,2,3… बिना छूटे · खंड 1,2,3… बिना छूटे · कुल पाठ = पन्नों की गिनती · पता दोहराया नहीं।
   v1.1 · 30-Nov-2026 (Founder: "डिजिटल मित्र जैसी पाठ-सूची पायथन में भी"): दूसरा कोर्स SE025 "पहला कोड: पायथन"।
   उसके पन्नों का रूप अलग है: <h1>पाठ-131: शीर्षक</h1> (पाठ-संख्या पूरे कोर्स में एक कतार) और crumb में
   "हिस्सा-16: नाम"। जाँच: पाठ 1 से 218 बिना छूटे · हर हिस्से के पाठ लगातार · हिस्से 1,2,3… बिना छूटे ·
   हर हिस्से का पहला-आख़िरी पाठ generator/data/pl0_parts.json से मिले। data में unit/units ("हिस्सा"/"हिस्से"),
   ताकि पट्टी "24 हिस्से" लिखे। SE026 की data का रूप वही (सिर्फ़ made_by का version बदला)।
   v1.2 · 30-Nov-2026 (Founder: "डिजिटल मित्र जैसा ही सभी हुनर कोर्स"): छह और कोर्स — ई-कॉमर्स (SE009),
   वेल्डिंग (SE021), टू-व्हीलर (SE022), मशरूम (SE023), चार-पहिया चालक (SE024), DCA (PJ016)।
   इनके पन्नों के रूप अलग-अलग हैं (टू-व्हीलर में "पाठ-9.5" और "अध्याय-14क" भी), इसलिए क्रम का
   स्रोत पन्नों की अपनी "अगला पाठ →" कड़ी है (chain): कोर्स-परिचय से पहला पाठ, फिर हर पन्ने का अगला।
   जाँच: कड़ी हर पाठ-पन्ने से ठीक एक बार गुज़रे (कोई छूटे नहीं, कोई दोहराए नहीं, कोई गोल चक्कर नहीं) ·
   हर पन्ने का "← पिछला" ठीक पिछला पाठ · कुल पाठ = तय गिनती · हर अध्याय/खंड लगातार, दोबारा नहीं लौटे ·
   h1 का अध्याय = crumb का अध्याय · कोर्स-नाम हर पन्ने पर एक · redirect-पर्ची कभी सूची में नहीं।
   SE026 और SE025 का रास्ता और data byte-वही।
   v1.3 · 02-Dec-2026 (Founder: "AI डिजिटल मास्टर को डिजिटल मित्र जैसा"): सातवाँ कड़ी-वाला कोर्स PJ017 "एआई डिजिटल मास्टर"
   (150 पाठ, 13 खंड, h1 "पाठ 12: शीर्षक")। बाक़ी आठ कोर्सों की data byte-वही रहे, इसलिए उनकी made_by-छाप v1.2 ही;
   नई पंक्ति की छाप v1.3 (कोर्स की अपनी ver)।
   v1.4 · 02-Dec-2026 (Founder: "सभी लाल क्रॉस को हरे टिक में बदलो", खेप-1): सिलाई के दोनों भाग, SE010 (245 पाठ) और
   SE027 (84 पाठ)। इनके crumb में खंड का सिर्फ़ नाम है, अंक नहीं ("सुरक्षा, मशीन और कार्यस्थल"), इसलिए named-रूप:
   खंड का अंक कड़ी में नाम के पहली बार आने के क्रम से (खंड-1, खंड-2 …); कोई नाम छूटकर दोबारा लौटे तो रुके।
   ऊपर से एक और जाँच: कोर्स-घर (index.html) की "सभी पाठ (खंड-वार)" सूची से हूबहू मिलान: खंड के नाम, हर खंड की
   पाठ-गिनती और पाठों का पूरा क्रम। बाक़ी नौ कोर्सों की data byte-वही (उनकी छाप v1.2/v1.3 ही)।
   ============================================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const VERSION = "build_course_toc.js v1.2";
const COURSES = {
  SE026: { dir: "courses/hi/digital-mitra-basic", file: /^dmt-(\d{1,2})-(\d{2})-[a-z0-9-]+\.html$/, expect: 109 },
  SE025: { dir: "courses/hi/first-code", file: /^pl0-(\d{3})-[a-z0-9-]+\.html$/, expect: 218, flat: true,
           h1: /^पाठ-(\d{1,3}): (.+)$/, part: /^हिस्सा-(\d{1,2}): (.+)$/, label: "हिस्सा", unit: "हिस्सा", units: "हिस्से",
           parts: "generator/data/pl0_parts.json" },
  /* v1.2: कड़ी (chain) वाले कोर्स। h1 → [अध्याय-कुंजी या null, पाठ-संख्या का दिखने वाला रूप, शीर्षक] */
  SE009: { dir: "courses/hi/digital/ecom", file: /^ecm-\d{3}-[a-z0-9-]+\.html$/, expect: 326, chain: true,
           h1: /^पाठ-(\d{1,3}): (.+)$/, unit: "खंड", units: "खंड", label: "खंड" },
  SE021: { dir: "courses/hi/welding", file: /^wld-\d{3}-[a-z0-9-]+\.html$/, expect: 630, chain: true,
           h1: /^पाठ-(\d{1,3}): (.+)$/, unit: "हिस्सा", units: "हिस्से", label: "हिस्सा" },
  SE022: { dir: "courses/hi/two-wheeler", file: /^twv-\d{2}[a-z]?-\d{2}(-\d)?-[a-z0-9-]+\.html$/, expect: 466, chain: true,
           h1: /^अध्याय-(\d{1,2}[क-ह]?) · पाठ-(\d{1,2}(?:\.\d)?): (.+)$/, unit: "अध्याय", units: "अध्याय", label: "अध्याय",
           lateOk: ["13"] },
  SE023: { dir: "courses/hi/mushroom-cultivation-marketing", file: /^msh-\d{3}-[a-z0-9-]+\.html$/, expect: 627, chain: true,
           h1: /^पाठ-(\d{1,3}): (.+)$/, unit: "खंड", units: "खंड", label: "खंड" },
  SE024: { dir: "courses/hi/four-wheeler-driver", file: /^fwd-\d{2}-\d{2}-[a-z0-9-]+\.html$/, expect: 440, chain: true,
           h1: /^पाठ-(\d{1,2})\.(\d{1,2}): (.+)$/, unit: "अध्याय", units: "अध्याय", label: "अध्याय" },
  PJ016: { dir: "courses/hi/digital/dca", file: /^dca-\d{3}-[a-z0-9-]+\.html$/, expect: 498, chain: true,
           h1: /^पाठ-(\d{1,3}): (.+)$/, unit: "खंड", units: "खंड", label: "खंड" },
  /* v1.3 */
  PJ017: { dir: "courses/hi/digital/ai-digital-master", file: /^aidm-\d{3}-[a-z0-9-]+\.html$/, expect: 150, chain: true,
           h1: /^पाठ (\d{1,3}): (.+)$/, unit: "खंड", units: "खंड", label: "खंड", ver: "build_course_toc.js v1.3" },
  /* v1.4: सिलाई के दोनों भाग (named-रूप: crumb में खंड का सिर्फ़ नाम) */
  SE010: { dir: "courses/hi/silai-katai-dress-making", file: /^tg-\d{3}-[a-z0-9-]+\.html$/, expect: 245, chain: true, named: true,
           h1: /^पाठ (\d{1,3}): (.+)$/, unit: "खंड", units: "खंड", label: "खंड", ver: "build_course_toc.js v1.4" },
  SE027: { dir: "courses/hi/silai-vyavsay-boutique", file: /^tg-\d{3}-[a-z0-9-]+\.html$/, expect: 84, chain: true, named: true,
           h1: /^पाठ (\d{1,3}): (.+)$/, unit: "खंड", units: "खंड", label: "खंड", ver: "build_course_toc.js v1.4" }
};

function stop(m) { console.error("❌ " + m); process.exit(1); }
function txt(s) { return s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim(); }

/* v1.1: पूरे कोर्स में एक कतार वाले पाठ (पायथन): पाठ-131, हिस्सा-16 */
function buildFlat(id) {
  const C = COURSES[id];
  const dir = path.join(ROOT, C.dir);
  const files = fs.readdirSync(dir).filter(f => C.file.test(f));
  if (files.length !== C.expect) stop(id + ": " + C.expect + " पाठ-पन्ने चाहिए, मिले " + files.length);
  let title = "";
  const rows = files.map(f => {
    const h = fs.readFileSync(path.join(dir, f), "utf8");
    const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(h), cr = /<p class="lsn-crumb">([\s\S]*?)<\/p>/.exec(h);
    if (!h1 || !cr) stop(f + ": h1 या lsn-crumb नहीं मिला");
    const m = C.h1.exec(txt(h1[1]));
    if (!m) stop(f + ": h1 \"पाठ-N: शीर्षक\" रूप में नहीं");
    const parts = txt(cr[1]).split("›").map(s => s.trim());
    const kh = C.part.exec(parts[parts.length - 1] || "");
    if (!kh) stop(f + ": crumb के आख़िर में \"" + C.label + "-N: नाम\" नहीं");
    if (+C.file.exec(f)[1] !== +m[1]) stop(f + ": फ़ाइल-नाम और h1 की पाठ-संख्या अलग");
    const t = parts.length >= 3 ? parts[parts.length - 2] : "";
    if (!title) title = t; else if (t !== title) stop(f + ": कोर्स-नाम दूसरे पन्नों से अलग");
    return { k: +kh[1], kn: kh[2], n: +m[1], t: m[2], u: "/" + C.dir + "/" + f };
  }).sort((a, b) => a.n - b.n);
  const chapters = [];
  rows.forEach((r, i) => {
    if (r.n !== i + 1) stop("पाठ " + (i + 1) + " छूटा या दोहराया");
    let c = chapters[chapters.length - 1];
    if (!c || c.k !== r.k) {
      if (r.k !== chapters.length + 1) stop(C.label + "-" + r.k + " ग़लत जगह (पाठ " + r.n + "): हिस्से 1,2,3… लगातार और हर हिस्से के पाठ लगातार चाहिए");
      c = { k: r.k, name: C.label + "-" + r.k + ": " + r.kn, from: r.n, lessons: [] }; chapters.push(c);
    } else if (c.name !== C.label + "-" + r.k + ": " + r.kn) stop(C.label + "-" + r.k + " के दो नाम");
    c.lessons.push({ n: String(r.n), t: r.t, u: r.u });
  });
  if (C.parts) {
    const P = JSON.parse(fs.readFileSync(path.join(ROOT, C.parts), "utf8"));
    if (P.length !== chapters.length) stop(C.parts + ": " + P.length + " हिस्से, पन्नों में " + chapters.length);
    chapters.forEach((c, i) => { const p = P[i], to = c.from + c.lessons.length - 1;
      if (p.n !== c.k || p.from !== c.from || p.to !== to || p.name !== c.name.slice(c.name.indexOf(": ") + 2))
        stop(C.label + "-" + c.k + ": पन्नों में पाठ " + c.from + "-" + to + " \"" + c.name + "\", " + C.parts + " में " + p.from + "-" + p.to + " \"" + p.name + "\""); });
  }
  const urls = new Set(rows.map(r => r.u));
  if (urls.size !== rows.length) stop("एक पता दो बार");
  return { course_id: id, made_by: VERSION, title: title, intro: "/" + C.dir + "/", unit: C.unit, units: C.units, total: rows.length,
           chapters: chapters.map(c => ({ name: c.name, lessons: c.lessons })) };
}

/* v1.2: क्रम पन्नों की अपनी "अगला पाठ →" कड़ी से (chain) */
function buildChain(id) {
  const C = COURSES[id];
  const dir = path.join(ROOT, C.dir);
  const names = fs.readdirSync(dir).filter(f => C.file.test(f));
  const pages = {};
  names.forEach(f => {
    const h = fs.readFileSync(path.join(dir, f), "utf8");
    if (h.indexOf("redirect-पर्ची") >= 0) return;           /* पुराने पते की पर्ची: पाठ नहीं */
    pages[f] = h;
  });
  if (Object.keys(pages).length !== C.expect) stop(id + ": " + C.expect + " पाठ-पन्ने चाहिए, मिले " + Object.keys(pages).length);
  const home = "/" + C.dir + "/";
  const isHome = href => href === "./" || href === home || href === home + "index.html";
  function nav(f) {
    const n = /<nav class="lsn-nav">([\s\S]*?)<\/nav>/.exec(pages[f]);
    if (!n) stop(f + ": lsn-nav नहीं मिला");
    const a = [];
    n[1].replace(/<a class="lsn-navbtn( lsn-next)?"[^>]*?href="([^"]+)"/g, (m, nx, href) => { a.push({ next: !!nx, href: href }); return m; });
    const prev = a.filter(x => !x.next), next = a.filter(x => x.next);
    const soon = /<span class="lsn-navbtn lsn-soon">/.test(n[1]);   /* "अगला पाठ: जल्द" = कड़ी का अंत */
    if (prev.length !== 1 || next.length + (soon ? 1 : 0) !== 1) stop(f + ": lsn-nav में ठीक एक पिछला और एक अगला चाहिए");
    return { prev: prev[0].href, next: next.length ? next[0].href : null };
  }
  const firsts = Object.keys(pages).filter(f => isHome(nav(f).prev));
  if (firsts.length !== 1) stop(id + ": पहला पाठ (जिसका पिछला = कोर्स-परिचय) ठीक एक चाहिए, मिले " + firsts.length);
  const order = [], seen = new Set();
  let f = firsts[0], prev = null;
  while (true) {
    if (seen.has(f)) stop(f + ": कड़ी में गोल चक्कर");
    seen.add(f); order.push(f);
    const nv = nav(f);
    if (prev === null ? !isHome(nv.prev) : nv.prev !== prev) stop(f + ": पिछला पाठ " + nv.prev + " है, कड़ी में " + (prev || "कोर्स-परिचय"));
    if (nv.next === null || isHome(nv.next)) break;
    if (!pages[nv.next]) stop(f + ": अगला पाठ " + nv.next + " पाठ-पन्ना नहीं");
    prev = f; f = nv.next;
  }
  if (order.length !== C.expect) stop(id + ": कड़ी में " + order.length + " पाठ, चाहिए " + C.expect + " (कोई पाठ कड़ी से बाहर)");
  const chRe = new RegExp("^" + C.label + "-(\\d{1,2}[क-ह]?): (.+)$");
  let title = "";
  const chapters = [], keys = new Set(), late = [], namedKey = {};
  order.forEach(f => {
    const h = pages[f];
    const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(h), cr = /<p class="lsn-crumb">([\s\S]*?)<\/p>/.exec(h);
    if (!h1 || !cr) stop(f + ": h1 या lsn-crumb नहीं मिला");
    const m = C.h1.exec(txt(h1[1]));
    if (!m) stop(f + ": h1 तय रूप में नहीं: " + txt(h1[1]).slice(0, 60));
    const parts = txt(cr[1]).split("›").map(s => s.trim());
    let kh;
    if (C.named) {                                              /* v1.4: crumb में सिर्फ़ खंड का नाम */
      const nm = (parts[parts.length - 1] || "").trim();
      if (!nm || parts.length < 3) stop(f + ": crumb के आख़िर में खंड का नाम नहीं");
      if (!namedKey[nm]) namedKey[nm] = String(Object.keys(namedKey).length + 1);
      kh = [null, namedKey[nm], nm];
    } else kh = chRe.exec(parts[parts.length - 1] || "");
    if (!kh) stop(f + ": crumb के आख़िर में \"" + C.label + "-N: नाम\" नहीं");
    const t = parts.length >= 3 ? parts[parts.length - 2] : "";
    if (!title) title = t; else if (t !== title) stop(f + ": कोर्स-नाम दूसरे पन्नों से अलग");
    let n, lt;
    if (m.length === 4) {                                       /* अध्याय-संख्या h1 में भी */
      if (m[1] !== kh[1]) stop(f + ": h1 में अध्याय " + m[1] + ", crumb में " + kh[1]);
      n = m[1] + "." + m[2]; lt = m[3];
    } else { n = m[1]; lt = m[2]; }
    const name = C.label + "-" + kh[1] + ": " + kh[2];
    let c = chapters[chapters.length - 1];
    if (!c || c.key !== kh[1]) {
      const old = chapters.filter(x => x.key === kh[1])[0];
      if (old) {
        /* टू-व्हीलर: अध्याय-13 के पाठ 26-30 कड़ी में कोर्स के अंत में जुड़े हैं (दर्ज होल)। सिर्फ़ उसी कोर्स में,
           सिर्फ़ तय अध्याय के लिए छूट: सूची में वे अपने अध्याय में ही दिखें, संख्या के क्रम से। */
        if (!C.lateOk || C.lateOk.indexOf(kh[1]) < 0) stop(f + ": " + C.label + "-" + kh[1] + " कड़ी में दोबारा लौटा");
        c = old; late.push(f);
      } else { keys.add(kh[1]); c = { key: kh[1], name: name, lessons: [] }; chapters.push(c); }
    }
    if (c.name !== name) stop(C.label + "-" + kh[1] + " के दो नाम");
    c.lessons.push({ n: n, t: lt, u: home + f });
  });
  /* हर अध्याय के भीतर पाठ-संख्या बढ़ते क्रम में (दोहराव नहीं) */
  const num = x => x.n.split(".").slice(x.n.split(".").length > 1 && C.h1.source.indexOf("अध्याय") >= 0 ? 1 : 0).map(Number);
  chapters.forEach(c => { for (let i = 1; i < c.lessons.length; i++) {
    const a = num(c.lessons[i - 1]), b = num(c.lessons[i]);
    const cmp = (a[0] - b[0]) || ((a[1] || 0) - (b[1] || 0));
    if (cmp >= 0) stop(c.name + ": पाठ " + c.lessons[i - 1].n + " के बाद " + c.lessons[i].n + " (क्रम उल्टा या दोहराव)");
  } });
  if (late.length) console.log("⚠️ " + id + ": " + late.length + " पाठ कड़ी में अपने अध्याय से दूर (सूची में अपनी जगह पर रखे): " + late.join(", "));
  if (C.named) {                                                /* v1.4: कोर्स-घर की खंड-वार सूची से हूबहू मिलान */
    const H = fs.readFileSync(path.join(dir, "index.html"), "utf8");
    const hp = [];
    H.replace(/<details class="ci-part">\s*<summary><span>([\s\S]*?)<\/span><span class="ci-rng">(\d+) पाठ[^<]*<\/span><\/summary>/g,
      (m, nm, cnt) => { hp.push({ name: txt(nm).trim(), cnt: +cnt }); return m; });
    if (hp.length !== chapters.length) stop(id + ": कोर्स-घर में " + hp.length + " खंड, कड़ी में " + chapters.length);
    chapters.forEach((c, i) => {
      const nm = c.name.slice(c.name.indexOf(": ") + 2);
      if (hp[i].name !== nm || hp[i].cnt !== c.lessons.length)
        stop(id + ": खंड-" + (i + 1) + " कोर्स-घर में \"" + hp[i].name + "\" (" + hp[i].cnt + "), कड़ी में \"" + nm + "\" (" + c.lessons.length + ")");
    });
    const homeOrder = [];
    H.replace(/<a class="crs-lsn" data-num="\d+" href="([^"]+)"/g, (m, h) => { homeOrder.push(home + h); return m; });
    const tocOrder = [].concat.apply([], chapters.map(c => c.lessons.map(l => l.u)));
    if (homeOrder.join("|") !== tocOrder.join("|")) stop(id + ": पाठों का क्रम कोर्स-घर की सूची से अलग");
  }
  return { course_id: id, made_by: C.ver || VERSION, title: title, intro: home, unit: C.unit, units: C.units, total: order.length,
           chapters: chapters.map(c => ({ name: c.name, lessons: c.lessons })) };
}

function build(id) {
  const C = COURSES[id];
  if (C.chain) return buildChain(id);
  if (C.flat) return buildFlat(id);
  const dir = path.join(ROOT, C.dir);
  const files = fs.readdirSync(dir).filter(f => C.file.test(f));
  if (files.length !== C.expect) stop(id + ": " + C.expect + " पाठ-पन्ने चाहिए, मिले " + files.length);
  let title = "";
  const rows = files.map(f => {
    const h = fs.readFileSync(path.join(dir, f), "utf8");
    const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(h), cr = /<p class="lsn-crumb">([\s\S]*?)<\/p>/.exec(h);
    if (!h1 || !cr) stop(f + ": h1 या lsn-crumb नहीं मिला");
    const m = /^पाठ (\d{1,2})\.(\d{1,2}): (.+)$/.exec(txt(h1[1]));
    if (!m) stop(f + ": h1 \"पाठ X.Y: शीर्षक\" रूप में नहीं");
    const parts = txt(cr[1]).split("›").map(s => s.trim());
    const kh = /^खंड-(\d{1,2}): (.+)$/.exec(parts[parts.length - 1] || "");
    if (!kh) stop(f + ": crumb के आख़िर में \"खंड-N: नाम\" नहीं");
    if (+kh[1] !== +m[1]) stop(f + ": खंड " + kh[1] + " पर पाठ " + m[1] + "." + m[2]);
    const fm = C.file.exec(f);
    if (+fm[1] !== +m[1] || +fm[2] !== +m[2]) stop(f + ": फ़ाइल-नाम और h1 की पाठ-संख्या अलग");
    const t = parts.length >= 3 ? parts[parts.length - 2] : "";
    if (!title) title = t; else if (t !== title) stop(f + ": कोर्स-नाम दूसरे पन्नों से अलग");
    return { k: +m[1], kn: kh[2], n: +m[2], t: m[3], u: "/" + C.dir + "/" + f };
  }).sort((a, b) => a.k - b.k || a.n - b.n);
  const chapters = [];
  rows.forEach(r => {
    let c = chapters[chapters.length - 1];
    if (!c || c.k !== r.k) {
      if (r.k !== chapters.length + 1) stop("खंड-" + r.k + " से पहले कोई खंड छूटा");
      c = { k: r.k, name: "खंड-" + r.k + ": " + r.kn, lessons: [] }; chapters.push(c);
    } else if (c.name !== "खंड-" + r.k + ": " + r.kn) stop("खंड-" + r.k + " के दो नाम");
    if (r.n !== c.lessons.length + 1) stop("खंड-" + r.k + " में पाठ " + r.k + "." + r.n + " से पहले कोई पाठ छूटा");
    c.lessons.push({ n: r.k + "." + r.n, t: r.t, u: r.u });
  });
  const urls = new Set(rows.map(r => r.u));
  if (urls.size !== rows.length) stop("एक पता दो बार");
  return { course_id: id, made_by: VERSION, title: title, intro: "/" + C.dir + "/", total: rows.length,
           chapters: chapters.map(c => ({ name: c.name, lessons: c.lessons })) };
}

const check = process.argv.indexOf("--check") >= 0;
let bad = 0;
Object.keys(COURSES).forEach(id => {
  const o = build(id), out = path.join(ROOT, "assets", "toc", id + ".json"), text = JSON.stringify(o, null, 1) + "\n";
  const old = fs.existsSync(out) ? fs.readFileSync(out, "utf8") : null;
  const sum = id + ": " + o.chapters.length + " " + (o.units || "खंड") + " · " + o.total + " पाठ (" + o.chapters.map(c => c.lessons.length).join("+") + ")";
  if (check) { if (old === text) console.log("✅ ताज़ा · " + sum); else { console.log("❌ बासी या ग़ायब: assets/toc/" + id + ".json · " + sum); bad++; } return; }
  if (old === text) { console.log("= बदलाव नहीं · " + sum); return; }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, text);
  console.log("✅ लिखा assets/toc/" + id + ".json · " + sum);
});
process.exit(bad ? 1 : 0);
