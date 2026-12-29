/* build_udyam_card.js v2.2 · 29-Dec-2026 (Founder 22:08, 22:11): हर हिंदी उद्यम-परिचय = आवाज़ वाले कार्ड (25 से 45 शब्द)।
   पन्ने में सिर्फ़ कार्ड की जगह और पूरा पाठ; कार्ड assets/udyam-card-lib.js उसी पाठ से बनाती है। यह यंत्र हर पन्ने के कार्ड यहीं बनाकर गिनता है।
   build_bade_naam.js के बाद चलाओ। दोबारा चलाने पर वही नतीजा। --check = सिर्फ़ जाँच */
"use strict";
const fs = require("fs"), path = require("path"), B = require("./lib_bade_naam.js"), L = require("../assets/udyam-card-lib.js"), CHECK = process.argv.includes("--check");
const HERO = (() => { const w = {}; new Function("window", fs.readFileSync(path.join(B.ROOT, "assets/udyam_hero_data.js"), "utf8"))(w); return w.ACS_UDYAM_HERO || {}; })();
const HEAD = '<link rel="stylesheet" href="/assets/udyam-card.css">\n<script src="/assets/udyam-card-lib.js" defer></script>\n<script src="/assets/udyam-card.js" defer></script>\n', HEAD0 = '<link rel="stylesheet" href="/assets/udyam-card.css">\n<script src="/assets/udyam-card.js" defer></script>\n';
const A = "<!-- KARD-START (generator/build_udyam_card.js) -->", Z = "<!-- KARD-END -->", D1 = '<details class="uk-pura" open><summary>📖 पूरा पाठ पढ़ो</summary>\n', D0 = D1.replace(" open", ""), D2 = "</details><!-- PURA-END -->\n";
const SR = Object.assign({}, ...fs.readdirSync(path.join(__dirname, "data")).filter((f) => /^udyam_saral_\d+\.js$/.test(f)).map((f) => require("./data/" + f)));   /* हाथ से लिखे आसान कार्ड; खाना: रंग|चिह्न|शीर्षक|बात */
let bad = 0, haath = 0, chg = 0, tot = 0, mn = 99, mx = 0;
for (const x of B.A) {
  const f = path.join(B.ROOT, x.intro); let s = fs.readFileSync(f, "utf8"); const o = s;
  if (x.n === 951) continue;   /* मशरूम: कोर्स का पन्ना, इसका रूप अलग */
  const a0 = s.indexOf(A); if (a0 >= 0) s = s.slice(0, a0) + s.slice(s.indexOf(Z) + Z.length + 1);
  [D1, D0, D2, HEAD, HEAD0].forEach((k) => { s = s.split(k).join(""); });
  const h = s.indexOf('<header class="lsn-head">'), he = s.indexOf("</header>", h) + 10, dm = s.indexOf('<nav class="lsn-nav">', he);
  if (h < 0 || he < 10 || dm < he || s.split("</head>").length !== 2) { console.error("⛔ ढाँचा अलग: " + x.intro); process.exit(1); }
  const naam = x.name.replace(/\s*\[.*$/, "").replace(/"/g, ""), em = (HERO[x.n] || {}).e || "🛠️", r = L.deck(s.slice(he, dm), { n: x.n, naam, e: em, saral: SR[x.n] });
  if (SR[x.n]) { haath++; SR[x.n].trim().split("\n").forEach((l) => { const a = l.split("|"), k = L.wc(a[a.length - 1]); if (l !== "p" && (a.length !== (/^s\d$/.test(a[0]) ? 3 : 4) || k < 15 || k > 45 || /[\[\]<>]|आप |आपक|करें|रखें|प्रबंधन|गुणवत्ता|अनुपालन|वैश्विक/.test(l))) { console.error("⛔ " + x.n + " हाथ वाला कार्ड: " + l); process.exit(1); } }); }
  r.C.forEach((c) => { const k = L.wc(c.L.join(" ")); if (k > L.MAX) { console.error("⛔ " + x.n + " कार्ड " + k + " शब्द: " + c.t); process.exit(1); } });
  if (r.n < 15 || r.n > 36) { console.error("⛔ " + x.n + ": कार्ड " + r.n); process.exit(1); }
  tot += r.n; mn = Math.min(mn, r.n); mx = Math.max(mx, r.n);
  const box = A + `\n<div class="uk" lang="hi" data-n="${x.n}" data-naam="${naam}" data-e="${em}"></div>\n${SR[x.n] ? '<script type="text/plain" class="uk-saral">' + SR[x.n].trim() + "</script>\n" : ""}<p class="uk-en"><a href="/en${x.intro}" hreflang="en" lang="en">Read this page in English</a></p>\n` + Z + "\n";
  s = (s.slice(0, he) + box + D1 + s.slice(he, dm) + D2 + s.slice(dm)).replace("</head>", () => HEAD + "</head>");
  if (s !== o) { chg++; if (CHECK) bad++; else fs.writeFileSync(f, s); }
}
if (bad) { console.error("⛔ " + bad + " पन्ने बासी; node generator/build_udyam_card.js चलाओ"); process.exit(1); }
console.log("🏁 build_udyam_card: " + (B.A.length - 1) + " पन्ने, " + tot + " कार्ड (एक पन्ने पर " + mn + " से " + mx + "), हाथ से लिखे आसान पन्ने " + haath + ", इस बार बदले " + chg);
