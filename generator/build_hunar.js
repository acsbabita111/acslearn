/* ============================================================
   v2.1 (29-Dec-2026, Founder 10:06: "अब बिना फोटो का कोई कोर्स नहीं होगा"): हर कार्ड पर फ़ोटो, assets/hunar-photo/ से (640x480)। फ़ोटो न हो तो पन्ना नहीं बनता (सिर्फ़ --namuna में "फ़ोटो बाक़ी")।
   generator/build_hunar.js v2.0 (29-Dec-2026, Founder 10:03: "एक जरा भी फालतू शब्द नहीं। CTA सबसे ऊपर। करियर वाले पेज के अंदाज में।
     सबसे ऊपर मोटरसायकिल वाला, उसके नीचे जो अभी है वो।")
   काम: /hunar.html। ऊपर मोटर-सायकिल कोर्स का एक पर्दा और एक बटन; नीचे बाक़ी हुनर-कोर्स के कार्ड। बस।
   रूप: assets/home.css (तिरंगा पट्टी) + assets/apt-baat.css (करियर पन्ने का पर्दा)। सूची: assets/courses_data.js (परत-3)।
   पहले यह पन्ना build_landing4.js बनाता था; अब सिर्फ़ यही फ़ाइल। चलाना: node generator/build_hunar.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), cr = require("crypto");
const ROOT = path.join(__dirname, ".."), rd = p => fs.readFileSync(path.join(ROOT, p), "utf8").replace(/\r\n/g, "\n");
const ver = f => cr.createHash("md5").update(rd(f)).digest("hex").slice(0, 8);
const B = {}; new Function("window", rd("assets/courses_data.js") + ";window.A=[].concat(SELF_EMP_COURSES,PRIVATE_JOB_COURSES,GOVT_JOB_COURSES,GOVT_SCHOLAR_COURSES,ACADEMIC_COURSES)")(B);
const M = {}; new Function("window", rd("assets/links.js") + ";window.L=ACS_LINKS")(M);
const MOTO = "/courses/hi/two-wheeler/";
/* कार्ड पर छोटा नाम (पूरा नाम कोर्स के अपने पन्ने पर); क्रम Founder का (08-Nov, 02-Dec) */
const N = [["/digital-mitra-basic/", "डिजिटल मित्र"], ["/first-code/", "पायथन"], ["/digital/ecom/", "ई-कॉमर्स"], ["/digital/dca/", "कंप्यूटर (DCA)"], ["/digital/ai-digital-master/", "एआई डिजिटल मास्टर"], ["/vocational/printer/", "प्रिंटर मरम्मत"], ["/silai-katai-dress-making/", "सिलाई-कटाई"], ["/silai-vyavsay-boutique/", "बुटीक की दुकान"], ["/welding/", "वेल्डिंग"], ["/four-wheeler-driver/", "चार पहिया चालक"], ["/mushroom-cultivation-marketing/", "मशरूम की खेती"]];
const seen = {}, C = B.A.filter(c => c && c.url && c.url.indexOf("/courses/") === 0 && c.url.indexOf("/bhasha/") < 0 && !/\/(kaithi|tirhuta)-lipi\//.test(c.url) /* लिपि = भाषा का काम; Founder 10:08: हुनर कोर्स 12 */ && !seen[c.url] && (seen[c.url] = 1));
if (!seen[MOTO] || C.length !== N.length + 1) throw new Error("कोर्स " + C.length + ", नाम " + (N.length + 1) + ": नए कोर्स का छोटा नाम ऊपर N में जोड़ें");
const L = N.map(n => { const c = C.find(c => c.url === "/courses/hi" + n[0]); if (!c || !(c.lessons > 0)) throw new Error("नहीं मिला: " + n[0]); const f = "assets/hunar-photo/" + n[0].split("/").filter(Boolean).pop() + ".webp", ok = fs.existsSync(path.join(ROOT, f)); if (!ok && process.argv[2] !== "--namuna") throw new Error("फ़ोटो नहीं: " + f); return { u: c.url, f: ok ? "/" + f : "", n: n[1], k: c.lessons }; });
const e = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const title = "हुनर सीखो: मोटर-सायकिल मरम्मत और " + L.length + " मुफ़्त कोर्स | ACS", desc = "मोटर-सायकिल मरम्मत, सिलाई, वेल्डिंग, कंप्यूटर, मशरूम और दूसरे हुनर के मुफ़्त ऑनलाइन कोर्स, हिंदी में, अपने फ़ोन पर।", url = "https://acslearn.com/hunar.html";
const ld = { "@context": "https://schema.org", "@type": "ItemList", name: "ACS के हुनर-कोर्स", numberOfItems: L.length + 1, itemListElement: [{ n: "मोटर-सायकिल मरम्मत", u: MOTO }].concat(L).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.n, url: "https://acslearn.com" + c.u })) };
const body = `<div class="bt hn"><div class="bt-ph"><img src="/assets/hunar-photo/moto.webp" width="1100" height="619" alt="मोटर-सायकिल का इंजन ठीक करता मिस्त्री"></div><div class="bt-tx"><div class="bt-bub"><h1>मोटर-सायकिल <em>ठीक करना सीखो</em></h1><p>चित्र और आवाज़ में। पढ़ाई मुफ़्त।</p></div><a class="bt-go" href="${MOTO}">▶ सीखना शुरू करो</a><a class="bt-l" href="#aur">${L.length} और हुनर ↓</a></div></div>
<section class="hn-l" id="aur"><h2>${L.length} और हुनर</h2><div class="hn-g">
${L.map(c => `<a href="${c.u}">${c.f ? `<img src="${c.f}" width="640" height="480" alt="" loading="lazy">` : `<i>फ़ोटो बाक़ी</i>`}<b>${c.n}</b><small>${c.k} पाठ</small></a>`).join("\n")}
</div></section>
`;
const css = `<style>.hn .bt-bub:before{display:none}.hn .bt-ph img{object-position:32% 45%}@media(max-width:899px){.hn.bt{grid-template-rows:40vh 1fr}.hn h1 em{display:block}}.hn-l{background:#0B1F3A;padding:30px 14px 44px;scroll-margin-top:90px}.hn-l h2{margin:0 0 20px;text-align:center;color:#F9A825;font-size:clamp(28px,7vw,42px);font-weight:900;line-height:1.3}.hn-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 14px;max-width:920px;margin:0 auto}.hn-g a{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;overflow:hidden;padding:0 0 12px;border-radius:20px;background:#1565C0;color:#fff;text-decoration:none;text-align:center;box-shadow:0 7px 0 #0c3f7a}.hn-g a:nth-child(3n+2){background:#F9A825;color:#0B1F3A;box-shadow:0 7px 0 #b87509}.hn-g a:nth-child(3n){background:#2E7D32;box-shadow:0 7px 0 #1b5420}.hn-g a:active{transform:translateY(6px);box-shadow:0 1px 0 #0B1F3A}.hn-g a:last-child:nth-child(odd){grid-column:1/-1;justify-self:center;width:calc(50% - 7px)}.hn-g img,.hn-g i{width:100%;aspect-ratio:4/3;height:auto;object-fit:cover;display:block;margin-bottom:8px}.hn-g i{font-style:normal;background:#dfeaf8;color:#0B1F3A;font-size:18px;font-weight:700;display:flex;align-items:center;justify-content:center}.hn-g b{padding:0 6px}.hn-g b{font-size:clamp(20px,5.4vw,28px);font-weight:900;line-height:1.35}.hn-g small{font-size:18px;font-weight:700}@media(min-width:900px){.hn .bt-ph img{object-position:26% 40%}.hn-g{gap:24px 22px}.hn-g{max-width:1000px}}</style>`;
function once(s, a, b) { const n = s.split(a).length - 1; if (n !== 1) throw new Error("एक बार नहीं (" + n + "): " + a.slice(0, 60)); return s.replace(a, () => b); }
let p = rd("_TEMPLATE.html"); const S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->";
p = p.slice(0, p.indexOf(S) + S.length) + "\n" + body + p.slice(p.indexOf(E));
const fb = p.match(/\n<div class="acs-freebar">[\s\S]*?<\/div>/)[0];
p = once(p, fb, ""); p = once(p, '<header class="acs-nav">', '<header class="acs-nav ek-patti">');
p = once(p, '\n    <div class="acs-navbtns">', fb.replace(/\n/g, "\n    ") + '\n    <div class="acs-navbtns">');
p = once(p, '<link rel="stylesheet" href="/acs-style.css">', '<link rel="stylesheet" href="/acs-style.css">\n' + ["home", "apt-baat"].map(f => `<link rel="stylesheet" href="/assets/${f}.css?v=${ver("assets/" + f + ".css")}">`).join("\n") + "\n" + css);
p = p.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${e(title)}</title>\n<meta name="description" content="${e(desc)}">\n<meta name="robots" content="index, follow">\n<link rel="canonical" href="${url}">\n<meta property="og:type" content="website">\n<meta property="og:url" content="${url}">\n<meta property="og:title" content="${e(title)}">\n<meta property="og:description" content="${e(desc)}">\n<meta property="og:image" content="https://acslearn.com/assets/hunar-photo/moto.webp">\n<meta property="og:locale" content="hi_IN">\n<meta name="twitter:card" content="summary">\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
p = once(p, '<div id="acsMenuList"></div>', '<div id="acsMenuList">\n' + M.L.menu.map(m => `<a class="acs-mitem" href="${m.href}"><span class="e">${m.icon}</span> ${m.label}</a>`).join("\n") + "\n</div>");
p = once(p, "<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- build_hunar.js v2.0 से बना, हाथ से न बदलें -->");
if (/[\[\]—]/.test(body.replace(/<[^>]*>/g, ""))) throw new Error("चौकोर कोष्ठक या लंबी रेखा");
fs.writeFileSync(path.join(ROOT, "hunar.html"), p); console.log("ok hunar.html", L.length + 1, "कोर्स");
