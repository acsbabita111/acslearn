/* ============================================================
   lib_sambandh.js v1.0 (परत-4 का साझा टुकड़ा) · 06-Dec-2026
   काम: "इससे जुड़े और पन्ने" की कड़ी-पट्टी। यह पट्टी पन्ने के मुख्य हिस्से (<main>) के
   ठीक बाद और footer से ठीक पहले लगती है।
   क्यों (Google Search Console, 06-Dec-2026): 3,397 पन्ने "Discovered - currently not indexed"
   में थे। जाँच में मिला कि भाषा-कोर्स के उप-पन्नों, नेटवर्क के फ़र्म-पन्नों और उद्यम-पन्नों तक
   पूरी साइट से सिर्फ़ 1 या 2 कड़ी आती थी। जिस पन्ने तक कम कड़ियाँ आती हैं, Google उसे सबसे
   बाद में पढ़ता है। इस पट्टी से हर ऐसे पन्ने तक 7 से 9 कड़ियाँ आती हैं, और पढ़ने वाला भी
   एक पन्ने से उसी विषय के दूसरे पन्ने पर जा पाता है।
   कौन बुलाता है:
     build_seo_meta.js (अंतिम SEO-परत)  भाषा-कोर्स के 8 पेज-प्रकार और उद्यम-पन्ने
     build_network.js                    नेटवर्क के पन्ने (फ़र्म, ज़िला, सेक्टर)
   नियम:
     (क) पट्टी <main> के बाहर है। इसलिए sitemap की बदलाव-तारीख़ नहीं बदलती
         (build_sitemap.js पाठ की छाप <main> से लेता है; पट्टी मेन्यू जैसी चीज़ है, पाठ नहीं)।
     (ख) दोबारा चलाना सुरक्षित: पुरानी पट्टी हटती है, फिर वही पट्टी लगती है (वही बाइट)।
     (ग) कड़ी सिर्फ़ उसी पन्ने की बनती है, जो मौजूद है और पर्ची (redirect) नहीं है।
     (घ) अक्षर 16px से छोटे नहीं; बीच में; phone पर 2 प्रति पंक्ति, अकेला बचा बीच में। रूप /acs-universal.css के ".acs-sb" नियमों में।
     (ङ) छपाई में पट्टी नहीं छपती (वर्कबुक के पन्ने छपते हैं)।
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const START = "<!-- ACS-SB:START (generator/lib_sambandh.js) -->";   /* निशान में देवनागरी नहीं: English पन्नों पर भी यही लगता है */
const END = "<!-- ACS-SB:END -->";
const FOOT = '<footer class="acs-footer"';
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paren = (s) => String(s).replace(/\[/g, "(").replace(/\]/g, ")");
/* रूप (CSS) साझा फ़ाइल /acs-universal.css में है (हर पन्ने में दोहराने से साइट 6 MiB भारी होती; साइट GitHub Pages की 1 GB सीमा के पास है)।
   nav पर छोटा-सा अपना style इसलिए, कि पुरानी cache वाली CSS पर भी पट्टी हल्की पृष्ठभूमि पर पढ़ी जा सके। */
const NAV_STYLE = "background:#F5F7FA;text-align:center;padding:24px 14px 28px";
/* links: [[पता, नाम, {lang, hreflang}?], ...] */
function block(label, heading, links, lang) {
  if (!links.length) return "";
  const n = links.length;
  const li = links.map((l, i) => {
    const o = l[2] || {};
    return '<li' + (n % 2 === 1 && i === n - 1 ? ' class="one"' : "") + '><a href="' + esc(l[0]) + '"' + (o.hreflang ? ' hreflang="' + o.hreflang + '"' : "") + (o.lang ? ' lang="' + o.lang + '"' : "") + ">" + esc(l[1]) + "</a></li>";
  }).join("");
  return START + '<nav class="acs-sb" style="' + NAV_STYLE + '" aria-label="' + esc(label) + '">' + "<h2>" + esc(heading) + "</h2><ul>" + li + "</ul></nav>" + END;   /* एक ही पंक्ति: Windows की पंक्ति-समाप्ति (CRLF) में भी वही नतीजा */
}
function strip(html) {
  let i = html.indexOf(START);
  while (i > -1) {
    const j = html.indexOf(END, i);
    if (j < 0) throw new Error("lib_sambandh: पट्टी का अंत-निशान नहीं मिला");
    let k = j + END.length; if (html[k] === "\r") k++; if (html[k] === "\n") k++;
    html = html.slice(0, i) + html.slice(k);
    i = html.indexOf(START);
  }
  return html;
}
/* पट्टी लगाना (blk ख़ाली = सिर्फ़ पुरानी पट्टी हटाना)। footer ठीक एक बार न मिले, तो रुकना। */
function apply(html, blk) {
  const s = strip(html);
  if (!blk) return s;
  const i = s.indexOf(FOOT);
  if (i < 0 || s.indexOf(FOOT, i + 1) > -1) throw new Error("lib_sambandh: footer ठीक एक बार नहीं मिला");
  return s.slice(0, i) + blk + (s.indexOf("\r\n") > -1 ? "\r\n" : "\n") + s.slice(i);   /* पन्ने की अपनी पंक्ति-समाप्ति */
}
const has = (html) => html.indexOf(START) > -1;
const isStub = (f) => /http-equiv=["']refresh["']/i.test(fs.readFileSync(f, "utf8").slice(0, 20000));

/* ---------- 1) भाषा-कोर्स: एक भाषा के सब पन्ने (7 कदम की राह का क्रम + एक-पन्ना परिचय) ---------- */
const BH = [["lipi", "🔤 लिपि-परिचय"], ["chitra-pustak", "🖼️ चित्र-पुस्तक"], ["", "🗣️ 90 दिन का बोलचाल कोर्स"], ["bolo-workbook", "🎙️ बोलो-वर्कबुक"],
  ["workbook", "✍️ लिखो-वर्कबुक"], ["shabdkosh", "📚 शब्दकोश"], ["vyakaran", "🧩 पहला व्याकरण"], ["brief", "📄 एक-पन्ना परिचय"]];
const bhCache = {};
function bhashaPresent(slug) {
  if (bhCache[slug]) return bhCache[slug];
  const out = [];
  for (const [sub] of BH) {
    const f = path.join(ROOT, "courses/hi/bhasha", slug, sub, "index.html");
    if (fs.existsSync(f) && !isStub(f)) out.push(sub);
  }
  return (bhCache[slug] = out);
}
function bhasha(slug, sub, hi) {
  const P = bhashaPresent(slug), base = "/courses/hi/bhasha/" + slug + "/";
  const links = BH.filter((x) => x[0] !== sub && P.indexOf(x[0]) > -1).map((x) => [base + (x[0] ? x[0] + "/" : ""), x[1]]);
  links.push(["/bhasha.html", "🌐 सब भाषाएँ"]);
  return block("इस भाषा के और पन्ने", hi + " सीखने के सब पन्ने", links, "hi");
}

/* ---------- 2) उद्यम: उसी सेक्टर के और उद्यम (कार्ड-नंबर के क्रम में आगे के 4 और पीछे के 4) ---------- */
let UD = null;
function udyamLoad() {
  if (UD) return UD;
  const box = {};
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/udyam_data.js"), "utf8") + "\n;this.A=ALL_SECTORS;", box);
  const w = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/mg_names.js"), "utf8"))(w);   /* lib_sector.js की तरह */
  const mgBox = { M: w.MG_NAMES || {} };
  const byMg = {}, bySlug = {};
  for (const x of box.A) {
    const m = /^\/udyam\/([a-z0-9-]+)\.html$/.exec(x.intro || "");
    if (!m) continue;
    const f = path.join(ROOT, "udyam", m[1] + ".html");
    if (!fs.existsSync(f) || isStub(f)) continue;
    const e = { n: x.n, slug: m[1], name: paren(x.name), mg: x.mg };
    if (bySlug[e.slug]) continue;                 /* एक पन्ना, एक ही बार */
    bySlug[e.slug] = e; (byMg[e.mg] = byMg[e.mg] || []).push(e);
  }
  Object.keys(byMg).forEach((k) => byMg[k].sort((a, b) => a.n - b.n));
  return (UD = { byMg, bySlug, mg: mgBox.M });
}
function mgName(M, mg) {
  if (!M) return "";
  const x = Array.isArray(M) ? M.find((y) => y && (y.mg === mg || y.id === mg || y.k === mg)) || M[mg - 1] : M[mg];
  return x ? String(x.n || x.name || "") : "";
}
let NL = null;
function netLinks(n) {
  if (!NL) {
    NL = {};
    const TX = require("./data/network/taxonomy.js"), BT = require("./data/network/batches.js"), GEO = require("./data/network/geo.js").STATES;
    const seen = {};
    for (const b of Object.keys(BT)) {
      const c = BT[b], S = TX.SECTORS[c.sector], G = GEO[c.state];
      if (!S || !G || !(S.udyam > 0) || seen[c.sector + "/" + c.state]) continue;
      seen[c.sector + "/" + c.state] = 1;
      (NL[S.udyam] = NL[S.udyam] || []).push(["/network/" + G.slug + "/" + S.slug + "/", S.icon + " " + S.hiPlace + ": " + G.hi + " की सूची"]);
    }
  }
  return NL[n] || [];
}
function udyam(slug) {
  const D = udyamLoad(), e = D.bySlug[slug];
  if (!e) return "";
  const L = D.byMg[e.mg], i = L.indexOf(e), n = L.length, pick = [];
  if (n <= 9) L.forEach((x) => { if (x !== e) pick.push(x); });
  else for (const d of [1, 2, 3, 4, -4, -3, -2, -1]) pick.push(L[(i + d + n) % n]);
  const links = pick.map((x) => ["/udyam/" + x.slug + ".html", x.name]);
  /* 06-Dec-2026: इस कार्ड पर नेटवर्क की सूची हो (taxonomy का udyam = इस कार्ड का serial, और उस राज्य का batch दर्ज), तो उसकी कड़ी भी */
  for (const nl of netLinks(e.n)) links.push(nl);
  links.push(["/udyam/", "🌍 सब उद्यम"]);
  const nm = mgName(D.mg, e.mg);
  return block("इसी सेक्टर के और उद्यम", nm ? nm + ": इसी सेक्टर के और उद्यम" : "इसी सेक्टर के और उद्यम", links, "hi");
}

module.exports = { START, END, block, apply, strip, has, bhasha, bhashaPresent, udyam, udyamLoad, BH };
