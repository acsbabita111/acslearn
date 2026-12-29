/* ============================================================
   generator/lib_apt_ek.js v1.0 (28-Dec-2026, Founder 16:42 "पेज स्टूडेंट से बात करे", 16:55 "एक ही पेज रहे, पुराना मिट जाए")
   काम: करियर टेस्ट के पन्ने (/career.html, /<भाषा>/career.html) का आख़िरी रूप:
     ऊपर तिरंगा पट्टी (होम जैसी) · दीदी की बातचीत · "दुनिया के 10 टेस्ट" की तुलना · "और जानना है?"।
   राह: build_specials.js हिंदी का ढाँचा generator/data/apt_baat/mool.html में लिखता है; build_apt_lang.js और build_mirror_apt.js उसी को
     अपनी भाषा में बदलते हैं; तीनों आख़िर में ekPage() बुलाते हैं। पुराने पन्ने का कोई हिस्सा दिखता नहीं।
   पाठ: generator/data/apt_baat/src.json (हिंदी, अंग्रेज़ी) + tr/<भाषा>.json (AI-मसौदा, समिति-जाँच बाक़ी)
   पता (Founder 17:17): पन्ना /career.html और /<भाषा>/career.html पर रहता है (Google में यही पता चल रहा है); शीर्षक और विवरण भी करियर पन्ने वाले।
     /aptitude-test.html सिर्फ़ पर्ची है (पुरानी कड़ियाँ न टूटें): "?" और "#" वाला हिस्सा साथ ले जाती है।
   नीचे का टुकड़ा: generator/data/apt_baat/cr/<भाषा>.html (build_career_naya.py बनाता है; पहले वही चलाएँ)
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), cr = require("crypto");
const ROOT = path.resolve(__dirname, ".."), D = path.join(ROOT, "generator/data/apt_baat"), MOOL = path.join(D, "mool.html");
const SRC = JSON.parse(fs.readFileSync(path.join(D, "src.json"), "utf8")), KEYS = Object.keys(SRC);
const rd = p => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const ver = f => cr.createHash("md5").update(rd(path.join(ROOT, f))).digest("hex").slice(0, 8);
function strings(l) {
  const T = {}; if (l === "hi" || l === "en") { KEYS.forEach(k => { T[k] = SRC[k][l === "hi" ? 0 : 1]; }); return T; }
  const X = JSON.parse(rd(path.join(D, "tr", l + ".json")));
  KEYS.forEach(k => { const v = X[k], h = SRC[k][0];
    if (typeof v !== "string" || !v.trim()) throw new Error("apt_baat " + l + ": " + k + " नहीं");
    if (/[<>"—]/.test(v)) throw new Error("apt_baat " + l + "." + k + ": < > \" या लंबी रेखा नहीं चल सकती");
    if (/\{n\}/.test(h) !== /\{n\}/.test(v)) throw new Error("apt_baat " + l + "." + k + ": {n} नहीं");
    (h.replace("{n}", "").match(/\d+/g) || []).forEach(d => { if (v.indexOf(d) < 0) throw new Error("apt_baat " + l + "." + k + ": अंक " + d + " नहीं"); });
    T[k] = v; });
  if (Object.keys(X).length !== KEYS.length) throw new Error("apt_baat " + l + ": फ़ालतू कुंजी");
  return T;
}
function once(s, a, b, m) { const n = s.split(a).length - 1; if (n !== 1) throw new Error("lib_apt_ek: " + m + " " + n + " बार मिला"); return s.replace(a, () => b); }
/* (29-Dec-2026, Founder 07:23) भाषा और मेन्यू के बगल में छोटा लॉगिन बटन; लॉगिन होने पर वही "लॉगआउट"। शब्द पैनल के अपने अनुवाद से */
function logBtn(l) {
  let R = ["लॉगिन", "लॉगआउट"];
  if (l !== "hi") {
    const w = {}; w.window = w; require("vm").runInNewContext(rd(path.join(ROOT, "assets/i18n/panel_" + l + ".js")), w);
    const D = w.ACS_PANEL_PACKS[l].D; R = [D["लॉगिन"], D["बाहर निकलें (Logout)"]];
    const m = /^(.*?)\s*\((.+)\)$/.exec(R[1] || ""); if (m) R[1] = m[1].length > 9 ? m[2] : m[1];   /* छोटा बटन: लंबे वाक्य की जगह कोष्ठक वाला छोटा शब्द */
  }
  R.forEach(x => { if (!x || /[<>"]/.test(x)) throw new Error("lib_apt_ek " + l + ": लॉगिन बटन के शब्द नहीं"); });
  return '<a class="acs-navbtn" id="ekLog" href="/dashboard/" data-in="' + R[0] + '" data-out="' + R[1] + '"><span class="e">🔑</span><span>' + R[0] + '</span></a><script>try{if(localStorage.getItem("acs_apt_li")==="1"){var b=document.getElementById("ekLog");b.lastChild.textContent=b.getAttribute("data-out")}}catch(e){}</script>';
}
function ekPage(html, l) {
  const T = strings(l), S = "<!-- PAGE-CONTENT-START -->", E = "<!-- PAGE-CONTENT-END -->", i = html.indexOf(S), j = html.indexOf(E);
  if (i < 0 || j < i) throw new Error("lib_apt_ek: PAGE-CONTENT निशान नहीं (" + l + ")");
  const old = html.slice(i, j), note = (old.match(/<p class="apl-small" id="apt-ai-note"[\s\S]*?<\/p>/) || [""])[0], ear = "";
  const raw = rd(path.join(D, "cr", l + ".html")).trim(), M = JSON.parse(raw.match(/^<!--META (.*)-->/)[1]), crh = raw.replace(/^<!--META .*-->\n/, "");
  /* script चलने से पहले भी यही पर्दा दिखे (और खोज-इंजन इसे पढ़े); apt-baat.js इसी को ज़िंदा करता है */
  const gate = '<div class="bt"><div class="bt-ph"><img src="/assets/home-photo/ladki_computer.webp" width="800" height="450" alt=""></div><div class="bt-tx"><div class="bt-bub"><h1>' + T.b1a + " <em>" + T.b1b + "</em></h1><p>" + T.b1p +
    '</p></div><button type="button" class="bt-go">' + T.bGo + '</button><a class="bt-l" href="#tulna">' + T.bTul + " ↓</a></div></div>";
  /* login किया हुआ व्यक्ति: वही फ़ोटो और नमस्ते तुरंत; 10 टेस्ट वाला हिस्सा पल भर को भी न चमके (28-Dec-2026 18:17) */
  const li = '<script>try{if(localStorage.getItem("acs_apt_li")==="1")document.getElementById("apt-sess-box").innerHTML=' + JSON.stringify('<div class="bt"><div class="bt-ph"><img src="/assets/home-photo/ladki_computer.webp" width="800" height="450" alt=""></div><div class="bt-tx"><div class="bt-bub"><h2>' + T.f1 + "</h2></div></div></div>").replace(/<\//g, "<\\/") + "}catch(e){}</script>\n", li0 = '<script>try{if(localStorage.getItem("acs_apt_li")==="1")document.body.className+=" apt-in apt-li"}catch(e){}</script>\n';
  html = html.slice(0, i) + S + '\n<div class="apt-wrap">\n' + li0 + '<div id="apt-box">' + gate + '</div>\n<div id="apt-sess-box"></div>\n' + li + crh + (note ? "\n" + note : "") + "\n</div>\n" + html.slice(j);
  /* ऊपर एक ही तिरंगा पट्टी (होम वाली) */
  const fb = (html.match(/\n<div class="acs-freebar">[\s\S]*?<\/div>/) || [])[0]; if (!fb) throw new Error("lib_apt_ek: नारे की पट्टी नहीं");
  html = once(html, fb, "", "पट्टी"); html = once(html, '<header class="acs-nav">', '<header class="acs-nav ek-patti">', "header");
  html = once(html, '\n    <div class="acs-navbtns">', fb.replace(/\n/g, "\n    ") + '\n    <div class="acs-navbtns">\n      ' + logBtn(l), "acs-navbtns");
  html = once(html, '<link rel="stylesheet" href="/assets/aptitude-test.css">', ["home", "aptitude-test", "apt-cr", "apt-baat"].map(f => '<link rel="stylesheet" href="/assets/' + f + ".css?v=" + ver("assets/" + f + ".css") + '">').join("\n"), "css");
  const js = JSON.stringify(T).replace(/</g, "\\u003c");
  html = once(html, '<script src="/assets/aptitude-test.js" defer></script>', "<script>window.BT_S=" + js + ';window.BT_Q="' + (l === "hi" ? "" : "?lang=" + l) + '";</script>\n<script src="/assets/apt-baat.js" defer></script>\n<script src="/assets/aptitude-test.js" defer></script>', "engine");
  /* रजिस्ट्रेशन और पैनल की कड़ी में भाषा (हिंदी न खुल जाए) */
  if (l !== "hi") html = html.replace(/href="(\/registration-guide\.html|\/dashboard\/|\/join\.html)"/g, 'href="$1?lang=' + l + '"');
  /* पता, शीर्षक, विवरण */
  const q = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  html = html.split("/aptitude-test.html").join("/career.html");
  [[/<title>[\s\S]*?<\/title>/, "<title>" + q(M.title) + "</title>"], [/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + q(M.desc) + '">'],
   [/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + q(M.title) + '">'], [/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + q(M.desc) + '">']]
    .forEach(x => { if ((html.match(new RegExp(x[0].source, "g")) || []).length !== 1) throw new Error("lib_apt_ek " + l + ": " + x[0]); html = html.replace(x[0], () => x[1]); });
  return html;
}
/* पुराना पता: सिर्फ़ रास्ता */
function slip(l) {
  const u = (l === "hi" ? "" : "/" + l) + "/career.html", M = JSON.parse(rd(path.join(D, "cr", l + ".html")).match(/^<!--META (.*)-->/)[1]), t = M.title.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return '<!DOCTYPE html>\n<!-- ACS redirect-पर्ची v2 · lib_apt_ek.js · हाथ से न बदलें -->\n<html lang="' + l + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + t + '</title><link rel="canonical" href="https://acslearn.com' + u +
    '"><script>location.replace("' + u + '"+location.search+location.hash)</script><meta http-equiv="refresh" content="0; url=' + u + '"></head><body><p><a href="' + u + '">' + t + "</a></p></body></html>\n";
}
module.exports = { ekPage, slip, strings, MOOL, KEYS };
