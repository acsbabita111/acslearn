/* ============================================================
   generator/build_udyam_24.js v1.0 (29-Dec-2026, Founder 21:45: "उद्यम का 1172 इन्ट्रो पेज, 24 कार्ड के सहारे, ड्रॉप डाउन लगाकर";
     "उद्यम वाले पेज पर कोर्स को नहीं लगाओ"; "अंग्रेज़ी में ही खुलना चाहिए"; "कोई लिंक टूटना या छूटना नहीं चाहिये")
   बनाता है: /udyam/ (हिंदी, 24 कार्ड) · /en/industries/ (English, 24 कार्ड) · /en/udyam/(नाम).html (1172 English परिचय)।
   "उद्यम यात्रा" (खेल) और नौकरी के हिस्से: /udyam-yatra.html और /en/udyam-yatra.html (build_udyam_game.js, build_udyam_suchi.js)।
   परत-3: assets/udyam_data.js, assets/mg_names.js, generator/data/udyam_en/mgNN.txt (n|काम|पहला कदम), sector.js।
   चलाना: node generator/build_udyam_24.js     जाँच: --check
   ============================================================ */
"use strict";
const BN = require("./lib_bade_naam.js");
const fs = require("fs"), path = require("path"), cr = require("crypto");
const ROOT = path.join(__dirname, ".."), CHECK = process.argv.includes("--check"), rd = p => fs.readFileSync(path.join(ROOT, p), "utf8").replace(/\r\n/g, "\n");
const stop = m => { console.error("⛔ build_udyam_24: " + m); process.exit(1); };
const ver = f => cr.createHash("md5").update(rd(f)).digest("hex").slice(0, 8);
const e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const A = new Function(rd("assets/udyam_data.js") + "\nreturn ALL_SECTORS;")(), W = {}; new Function("window", rd("assets/mg_names.js"))(W); const MG = W.MG_NAMES;
const L = {}; new Function("window", rd("assets/links.js") + ";window.L=ACS_LINKS")(L);
const X = require("./data/udyam_en/sector.js");
const SUBS = eval("(" + rd("generator/data/udyam_game_src.html").match(/window\.UDY_SUB=(\{[\s\S]*?\});(?=\s*(?:window\.|var |\}|\n))/)[1] + ")");
/* परिचय */
const EN = {}; for (let i = 1; i < 25; i++) rd("generator/data/udyam_en/mg" + String(i).padStart(2, "0") + ".txt").split("\n").filter(Boolean).forEach(l => { const a = l.split("|"); if (a.length !== 3 || EN[a[0]]) stop("पंक्ति ग़लत: " + l); EN[a[0]] = { w: a[1], s: a[2], mg: i }; });
const U = A.map(x => { const m = x.name.match(/^(.*?)\s*[\[(]([^\[\]]+)[\])]\s*$/); if (!m) stop("नाम में English नहीं: " + x.name); const b = x.name.match(/^(.*?)\s*\[([^\]]+)\]\s*$/) || m;
  const slug = (x.intro || "").replace(/^\/udyam\//, ""); if (!/^[a-z0-9-]+\.html$/.test(slug) || !fs.existsSync(path.join(ROOT, "udyam", slug))) stop("हिंदी पन्ना नहीं: " + x.intro);
  if (/http-equiv="refresh"/.test(rd("udyam/" + slug).slice(0, 3000))) stop("हिंदी पता पुराना (redirect): " + slug);
  if (!EN[x.n] || EN[x.n].mg !== x.mg) stop("English परिचय नहीं / दूसरे सेक्टर में: " + x.n); return { n: x.n, mg: x.mg, h: b[1].trim(), en: b[2].trim(), f: slug }; });
if (U.length !== Object.keys(EN).length) stop("गिनती: " + U.length + " / " + Object.keys(EN).length);
if (new Set(U.map(u => u.f)).size !== U.length) stop("एक पता दो उद्यमों पर");
const by = {}; U.forEach(u => (by[u.mg] = by[u.mg] || []).push(u)); const N = U.length, NF = N.toLocaleString("en-IN");
const css = "/assets/udyam24.css?v=" + ver("assets/udyam24.css"), js = "/assets/udyam24.js?v=" + ver("assets/udyam24.js");
function groups(mg, en) {   /* उप-समूह (1)(2) जोड़कर एक */
  const G = SUBS[mg]; if (!G) return [["", by[mg]]];
  const M = new Map(); G.forEach(g => { const k = g[0].replace(/\s*\(\d\)$/, ""); if (!X.sub[k]) stop("उप-समूह का English नाम नहीं: " + k); M.set(k, (M.get(k) || []).concat(g[1])); });
  const out = [...M].map(([k, a]) => [en ? X.sub[k] : k.replace(/ · /g, ", "), a.map(n => U.find(u => u.n === n && u.mg === mg)).filter(Boolean)]);
  if (out.reduce((a, g) => a + g[1].length, 0) !== by[mg].length) stop("उप-समूह में उद्यम छूटे: सेक्टर " + mg); return out;
}
const url = (u, en) => (en ? "/en" : "") + "/udyam/" + u.f;
function hub(en) {
  const T = en ? { h: "Choose your work", p: "Pick a sector. Then pick an enterprise.", s: "Search " + NF + " enterprises", o: "Choose ▾", k: "enterprises", yt: "Jobs in government, private firms and abroad", yh: "/en/udyam-yatra.html", none: "Not found. Try a shorter word." }
    : { h: "अपना उद्यम चुनो", p: "पहले सेक्टर चुनो, फिर अपना उद्यम।", s: NF + " उद्यमों में खोजो", o: "उद्यम चुनो ▾", k: "उद्यम", yt: "उद्यम यात्रा खेल और नौकरी की जानकारी", yh: "/udyam-yatra.html", none: "नहीं मिला। छोटा शब्द लिखकर देखो।" };
  const nm = u => en ? u.en : u.h;
  const cards = Object.keys(X.S).map(m => { const S = MG[m], opt = groups(+m, en).map(g => { const o = g[1].map(u => `<option value="${u.f}">${e(nm(u))}</option>`).join(""); return g[0] ? `<optgroup label="${e(g[0])}">${o}</optgroup>` : o; }).join("");
    return `<div class="u4c"><img src="/assets/apt-photo/${X.S[m][0]}.webp" width="512" height="512" alt="" loading="lazy"><b>${e(en ? S.en : S.n)}</b><small>${by[m].length} ${T.k}</small><span class="u4s"><i aria-hidden="true">${T.o}</i><select aria-label="${e((en ? S.en : S.n) + ": " + T.o.replace(" ▾", ""))}"><option value="">${T.o.replace(" ▾", "")}</option>${opt}</select></span></div>`; }).join("\n");
  return `<div class="u4" data-base="${en ? "/en" : ""}/udyam/" data-none="${e(T.none)}">
<div class="u4t"><h1>${T.h}</h1><p>${T.p}</p><input id="u4q" type="search" placeholder="🔍 ${T.s}" aria-label="${T.s}" autocomplete="off"><div id="u4r" hidden></div></div>
<div class="u4g">
${cards}
</div>
<a class="u4y" href="${T.yh}">${en ? "💼" : "🎮"} ${T.yt} →</a>
</div>
<script src="${js}" defer></script>
`;
}
const once = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) stop("एक बार नहीं (" + n + "): " + a.slice(0, 60)); return s.replace(a, () => b); };
function hubPage(en) {
  const u = "https://acslearn.com" + (en ? "/en/industries/" : "/udyam/"), title = en ? NF + " enterprises in 24 sectors: choose your work | ACS" : NF + " उद्यम, 24 सेक्टर: अपना उद्यम चुनो | ACS";
  const desc = en ? "Pick a sector, then an enterprise. Free introduction to " + NF + " kinds of work: what it is, the first step and what to check." : "सेक्टर चुनो, फिर अपना उद्यम। " + NF + " उद्यमों की मुफ़्त जानकारी: काम क्या है, बाज़ार, लागत, सावधानी और पहला कदम।";
  let p = rd("_TEMPLATE.html"); const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->"; const body = hub(en);
  p = p.slice(0, p.indexOf(S) + S.length) + "\n" + body + p.slice(p.indexOf(E));
  const fb = p.match(/\n<div class="acs-freebar">[\s\S]*?<\/div>/)[0]; p = once(p, fb, "");
  p = once(p, '<link rel="stylesheet" href="/acs-style.css">', '<link rel="stylesheet" href="/acs-style.css">\n<link rel="stylesheet" href="' + css + '">');
  const alt = `<link rel="alternate" hreflang="hi" href="https://acslearn.com/udyam/">\n<link rel="alternate" hreflang="en" href="https://acslearn.com/en/industries/">\n<link rel="alternate" hreflang="x-default" href="https://acslearn.com/udyam/">`;
  const ld = { "@context": "https://schema.org", "@type": "CollectionPage", name: title.replace(" | ACS", ""), url: u, inLanguage: en ? "en" : "hi", isPartOf: { "@type": "WebSite", name: "Applied Computer School (ACS)", url: "https://acslearn.com/" } };
  p = p.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${e(title)}</title>\n<meta name="description" content="${e(desc)}">\n<meta name="robots" content="index, follow">\n<link rel="canonical" href="${u}">\n${alt}\n<meta property="og:type" content="website">\n<meta property="og:url" content="${u}">\n<meta property="og:title" content="${e(title)}">\n<meta property="og:description" content="${e(desc)}">\n<meta property="og:image" content="https://acslearn.com/logo.png">\n<meta property="og:locale" content="${en ? "en_US" : "hi_IN"}">\n<meta name="twitter:card" content="summary">\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  p = once(p, '<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + L.L.menu.map(m => `<a class="acs-mitem" href="${en ? (m.href_en || m.href) : m.href}"><span class="e">${m.icon}</span> ${en ? m.label_en : m.label}</a>`).join("\n") + "\n</div>");
  p = once(p, "<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- build_udyam_24.js से बना, हाथ से न बदलें -->");
  p = once(p, "<body>", '<body class="u4hub">');
  if (en) p = p.replace(/<html lang="hi"/, '<html lang="en"').replace(/(<a class="acs-brand"[^>]*?)href="\/"/, '$1href="/en/"').replace(/href="\/"/g, 'href="/en/"');
  if (/[\[\]—]/.test(body.replace(/<[^>]*>/g, ""))) stop("चौकोर कोष्ठक या लंबी रेखा");
  return p;
}
/* 29-Dec-2026 (Founder 22:00): सेक्टर की फ़ोटो और सेक्टर की सलाह एक-एक उद्यम के पन्ने पर नहीं; ये तीन बातें हर धंधे पर सच हैं */
const RULE = /licen[cs]|government|govern|approv|permi|legal|\blaw\b|illegal|authoris|registered|qualified/i;
/* English कार्ड: वही रूप जो हिंदी पन्नों का (assets/udyam-card.css, udyam-card.js); हर कार्ड 45 शब्द से कम */
function deck(x, u, closed, wa) {
  const g = BN.suchiOf(u.n), C = [["a", HERO(u.n), "What is this work?", [x.w]], ["h", "👣", "Your first step", [x.s]]];
  if (closed) C.push(["k", "🔐", "Permission comes first", ["One person cannot simply start this work. It is done by governments, licensed firms or research teams.", "Your way in is a skill, a job or an approved supply contract."]]);
  else C.push(["s", 1, "Start", ["Alone or with family.", "Cost: from almost nothing to about ₹3 lakh."]], ["s", 2, "Small unit", ["A shop, a team or a small unit.", "Cost: about ₹6 lakh to ₹1 crore."]], ["s", 4, "Your company", ["A big unit or many branches.", "Cost: ₹3 crore and above. These are rough levels, not a promise of income."]],
    ["k", "👂", "Ask first", ["Meet three people who already do this work.", "Ask them what goes wrong."]], ["k", "📝", "Count before you spend", ["Write your cost, price and monthly sales on one page.", "Start small. Borrow only after the first paying customers."]]);
  if (!closed && RULE.test(x.w + x.s)) C.push(["k", "🏛️", "Know the rules", ["Rules differ by country and state.", "Ask the local office before you begin."]]);
  if (g) C.push(["a", "🏆", "Big names in this field", [], BN.htmlEn(g)]);
  if (!closed) C.push(["y", "🤲", "Help to start", [], '<p>In India, register a small firm free on the <a href="https://udyamregistration.gov.in/" target="_blank" rel="noopener">Udyam portal</a> and ask your bank about <a href="https://www.mudra.org.in/" target="_blank" rel="noopener">Mudra</a> loans.</p><p>Never pay anyone who promises a sure loan.</p>']);
  C.push(["h", "🚀", "What next?", ["Find out if this work suits you."], '<p class="uk-a"><a class="b1" href="/en/career.html">Take the career test</a><a class="b2" href="' + wa + '" target="_blank" rel="noopener">💬 Ask on WhatsApp</a></p>']);
  const n = C.length, st = (k) => '<span class="uk-st" aria-hidden="true">' + [1, 2, 3, 4].map(j => `<i class="${j < k ? "h" : j === k ? "on" : ""}">${j === k ? "🧍" : ""}</i>`).join("") + "</span>";
  return '<div class="uk" lang="en"><p class="uk-top"><button type="button" class="uk-all">▶ Listen to all</button></p><div class="uk-d">\n' + C.map((c, i) => `<section class="uk-c ${c[0]}"><div class="uk-g">${typeof c[1] === "number" ? st(c[1]) : '<span class="uk-i">' + c[1] + "</span>"}</div><div class="uk-t"><h2>${e(c[2])}</h2>${c[3].map(t => `<p>${e(t)}</p>`).join("")}${c[4] || ""}</div><div class="uk-n"><button type="button" class="uk-s">🔊 Listen</button><span>${i + 1} / ${n}</span></div></section>`).join("\n") + `\n</div><p class="uk-nav"><button type="button" class="uk-p" aria-label="Previous card">◀</button><b>1 / ${n}</b><button type="button" class="uk-x" aria-label="Next card">▶</button></p></div>`;
}
const HERO = (() => { const w = {}; new Function("window", rd("assets/udyam_hero_data.js"))(w); return (n) => ((w.ACS_UDYAM_HERO || {})[n] || {}).e || "🛠️"; })();
function intro(u, i) {
  const x = EN[u.n], S = X.S[u.mg], M = MG[u.mg], closed = X.CLOSED.includes(u.n), sib = by[u.mg], k = sib.indexOf(u), rel = []; for (let j = 1; rel.length < 6 && j < sib.length; j++) rel.push(sib[(k + j) % sib.length]);
  const cu = "https://acslearn.com" + url(u, 1), hu = "https://acslearn.com" + url(u), title = u.en + ": how to start | ACS", desc = x.w + " First step: " + x.s;
  const wa = "https://wa.me/919431210092?text=" + encodeURIComponent("I want to know more about " + u.en + " (U" + String(u.n).padStart(4, "0") + ")");
  return `<!DOCTYPE html>
<!-- build_udyam_24.js से बना, हाथ से न बदलें · मूल: /udyam/${u.f} -->
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${cu}">
<link rel="alternate" hreflang="hi" href="${hu}">
<link rel="alternate" hreflang="en" href="${cu}">
<link rel="alternate" hreflang="x-default" href="${hu}">
<meta property="og:type" content="article">
<meta property="og:url" content="${cu}">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:image" content="https://acslearn.com/logo.png">
<meta property="og:locale" content="en_US">
<meta name="theme-color" content="#0B1F3A">
<link rel="stylesheet" href="/acs-universal.css">
<link rel="stylesheet" href="${css}">
<link rel="stylesheet" href="/assets/udyam-card.css">
<script src="/assets/udyam-card.js" defer></script>
</head>
<body class="u4p">
<main id="acs-content">
<p class="u4b"><a href="/en/industries/">Enterprises</a> › ${e(M.en)}</p>
<div class="u4h"><h1>${e(u.en)}</h1></div>
${deck(x, u, closed, wa)}
<nav aria-label="More in ${e(M.en)}"><h2>More in ${e(M.en)}</h2><ul class="u4m">${rel.map(r => `<li><a href="${url(r, 1)}">${e(r.en)}</a></li>`).join("")}</ul></nav>
<p class="sm">Short introduction, written with AI and still to be checked by experts. The longer page is in Hindi: <a href="${url(u)}" hreflang="hi" lang="hi">${e(u.h)}</a></p>
</main>
<script src="/assets/acs-patti.js" defer></script>
</body>
</html>
`;
}
const out = { "udyam/index.html": hubPage(false), "en/industries/index.html": hubPage(true) };
U.forEach((u, i) => { const h = intro(u, i), t = h.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]*>/g, ""); if (/[\[\]—–]/.test(t)) stop("चौकोर कोष्ठक या लंबी रेखा: " + u.f); out["en/udyam/" + u.f] = h; });
Object.keys(X.S).forEach(m => { if (!fs.existsSync(path.join(ROOT, "assets/apt-photo/" + X.S[m][0] + ".webp"))) stop("फ़ोटो नहीं: " + m); });
fs.mkdirSync(path.join(ROOT, "en/udyam"), { recursive: true });
let bad = 0; for (const f in out) { const p = path.join(ROOT, f); if (CHECK) { if (!fs.existsSync(p) || rd(f) !== out[f]) { bad++; if (bad < 4) console.error("बासी: " + f); } } else fs.writeFileSync(p, out[f]); }
const extra = fs.readdirSync(path.join(ROOT, "en/udyam")).filter(f => !out["en/udyam/" + f]); if (extra.length) stop("फालतू English पन्ने: " + extra.slice(0, 3));
if (bad) stop("--check: " + bad + " पन्ने बासी");
console.log("🏁 build_udyam_24" + (CHECK ? " --check" : "") + ": 2 मुख्य पन्ने, " + N + " English परिचय, 24 सेक्टर");
