/* ============================================================
   generator/build_mission.js v1.3 (29-Dec-2026, Founder 14:02: 15वीं वर्षगाँठ की फ़ोटो (51) एल्बम में सबसे ऊपर; 14:03: कोई फ़ोटो दोबारा नहीं)
   v1.2 (29-Dec-2026, Founder 13:47: तीनों कामों के नीचे ACS की असली फ़ोटो का एल्बम, "हमारा 15 साल का सफ़र, 8 फरवरी 2011 से"; फ़ोटो /gallery/ की पुरानी फ़ाइलें, नई नहीं)
   v1.1 (29-Dec-2026, Founder 11:30: मिशन = "ग्लोबल साउथ के नए युवा को इंट्री लेवल जॉब रेडी स्किल सिखाकर अपने उद्यम शुरू करने में मदद करना, स्वावलंबन": पहला परदा यही)
   v1.0 (29-Dec-2026, Founder 11:01: "इस पेज पर भी सिर्फ 3 काम का मिशन होगा, वो भी शानदार अंदाज में। बाकी भाषण ffgpmt वाली साइट पर।")
   काम: /hi/mission.html और /en/mission.html। पहला परदा मिशन, फिर तीन पूरे परदे, हर परदे पर एक काम: फ़ोटो, एक पंक्ति, बटन। बस।
   ऊपर-नीचे का हिस्सा (तिरंगा पट्टी, मेन्यू, footer) बने हुए होम-पेज से (index.html, en/index.html), इसलिए build_home.js के बाद चलाएँ।
   पुराना लेख git के इतिहास में है (commit d4b386ba)।   चलाना: node generator/build_mission.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, ".."), B = "https://acslearn.com";
const T = {
  hi: { src: "index.html", title: "हमारा मिशन: स्वावलंबन | हुनर सीखो, अपना उद्यम शुरू करो | ACS", desc: "Applied Computer School (ACS) का मिशन: ग्लोबल साउथ के नए युवाओं को काम शुरू करने लायक हुनर सिखाना और अपना उद्यम शुरू करने में मदद करना।", h1: "हमारा मिशन", big: "स्वावलंबन", p: "ग्लोबल साउथ के नए युवाओं को काम शुरू करने लायक हुनर सिखाना, और अपना उद्यम शुरू करने में मदद करना।", go: "▶ 3 काम से शुरू करो", y: ["8 फरवरी 2011 से", "हमारा 15 साल का सफ़र", "बंद करो", "पिछली फ़ोटो", "अगली फ़ोटो"],
    k: [["अपना काम पहचानो", [["/career.html", "🧭 टेस्ट शुरू करो"]]], ["हुनर और भाषा सीखो", [["/hunar.html", "🛠️ हुनर सीखो"], ["/bhasha.html", "💬 भाषा सीखो"]]], ["अपना उद्यम शुरू करो", [["/udyam/", "🏭 उद्यम शुरू करो"]]]] },
  en: { src: "en/index.html", title: "Our Mission: Self-Reliance | Learn a Skill, Start Your Enterprise | ACS", desc: "The mission of Applied Computer School (ACS): to teach the new youth of the Global South entry-level, job-ready skills and help them start their own enterprise.", h1: "Our mission", big: "Self-reliance", p: "To teach the new youth of the Global South entry-level, job-ready skills, and help them start their own enterprise.", go: "▶ Start with 3 steps", y: ["Since 8 February 2011", "Our 15-year journey", "Close", "Previous photo", "Next photo"],
    k: [["Find the work you love", [["/en/career.html", "🧭 Start the test"]]], ["Learn a skill and a language", [["/courses/en/#hunar", "🛠️ Learn a skill"], ["/courses/en/", "💬 Learn a language"]]], ["Start your own enterprise", [["/en/industries/", "🏭 Start now"]]]] }
};
/* एल्बम: [gallery का नंबर, हिंदी, अंग्रेज़ी]। हर 5 में पहली बड़ी। पोस्टर (45 से 50), 6 (51 जैसी ही, उसी मौके की), 32 (सिर्फ़ बैनर) और 42 (24 की दूसरी प्रति) नहीं। */
const YAAD = [
  [51, "15वीं वर्षगाँठ, 8 फरवरी 2026", "15th anniversary, 8 February 2026"], [2, "लैब में पढ़ाई", "Learning in the lab"], [16, "क्लास में छात्राएँ", "Girls in class"], [23, "केक समारोह", "Cake celebration"], [15, "बगीचे में समूह", "Group in the garden"],
  [9, "कुशल युवा कार्यक्रम, बैच अक्टूबर 2021", "Kushal Yuva Program, October 2021 batch"], [11, "लैब में छात्राएँ", "Girls in the lab"], [26, "क्लास में लिखते हुए", "Writing in class"], [39, "दीक्षांत समारोह", "Convocation"], [22, "किताब वितरण", "Giving out books"],
  [38, "उद्घाटन", "Opening day"], [4, "हेडफ़ोन के साथ छात्रा", "Student with headphones"], [17, "मैदान में क़तार", "Line in the field"], [12, "लैब की लंबी क़तार", "The long row of the lab"], [5, "बिहार कौशल विकास मिशन की छात्रा", "Student of Bihar Skill Development Mission"],
  [30, "प्रमाण पत्र बैच", "Certificate batch"], [34, "लैब में पढ़ाई", "Learning in the lab"], [31, "किताब वितरण", "Giving out books"], [28, "समारोह और मंच", "Function and stage"], [36, "जन्मदिन का केक", "Birthday cake"],
  [27, "नया साल 2019 समारोह", "New Year 2019 celebration"], [1, "कंप्यूटर लैब", "Computer lab"], [19, "प्रशिक्षण की क़तार", "Training line"], [41, "दीक्षांत समारोह", "Convocation"], [8, "क्लास में शिक्षक", "Teacher in class"],
  [25, "बैच मई 2022", "May 2022 batch"], [3, "लैब में पढ़ाई", "Learning in the lab"], [33, "कौशल केंद्र", "Skill centre"], [18, "क्लास की सेल्फ़ी", "Class selfie"], [13, "Certiport परीक्षा केंद्र का प्रमाण पत्र", "Certiport testing centre certificate"],
  [7, "कुशल युवा कार्यक्रम बैच", "Kushal Yuva Program batch"], [37, "लैब में पढ़ाई", "Learning in the lab"], [29, "क्लास हॉल", "Class hall"], [35, "किताब वितरण", "Giving out books"], [14, "लैब में छात्राएँ", "Girls in the lab"],
  [10, "कुशल युवा कार्यक्रम बैच", "Kushal Yuva Program batch"], [20, "बैच सितंबर 2021", "September 2021 batch"], [21, "प्रशिक्षण की क़तार", "Training line"], [24, "कंप्यूटर पर काम", "Working on the computer"], [40, "बैच अगस्त 2025", "August 2025 batch"]
];
if (YAAD.length !== 40 || new Set(YAAD.map(x => x[0])).size !== 40) throw new Error("एल्बम की गिनती");
const gf = n => "/gallery/applied_computer_school_" + String(n).padStart(2, "0") + ".jpg";
YAAD.forEach(x => { if (!fs.existsSync(path.join(ROOT, gf(x[0])))) throw new Error("फ़ोटो नहीं: " + gf(x[0])); });
const CSS = `<style>
main{padding:0!important;margin:0!important;max-width:none!important}
.mi.kaam{position:relative;display:flex;flex-direction:row;align-items:flex-end;justify-content:center;border:0;border-radius:0;box-shadow:none;background:#0B1F3A;min-height:calc(100vh - 112px);min-height:calc(100svh - 112px);overflow:hidden}
.mi+.mi.kaam{border-top:6px solid #F9A825}
.mi>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:mz 16s ease-in-out infinite alternate}
.mi1>img{object-position:26% 50%}.mi2>img{object-position:33% 50%}.mi3>img{object-position:50% 72%}
@keyframes mz{to{transform:scale(1.08)}}
.mi:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,31,58,0) 28%,rgba(11,31,58,.72) 62%,rgba(11,31,58,.96) 100%)}
.mi .kt{flex:none;position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%;max-width:1000px;padding:20px 18px 26px;color:#fff;text-align:center}
.mi h1{margin:0;background:#F9A825;color:#0B1F3A;border-radius:999px;padding:6px 24px;font-size:clamp(22px,6vw,32px);font-weight:900;line-height:1.4}.mi.mi0.kaam .kt h2{font-size:clamp(46px,14vw,104px);line-height:1.2}html[lang="en"] .mi.mi0.kaam .kt h2{font-size:clamp(38px,11.4vw,104px)}.mi0 p{margin:0;max-width:860px;font-size:clamp(21px,5.8vw,32px);font-weight:700;line-height:1.5;text-align:center;text-shadow:0 2px 10px rgba(0,0,0,.7)}.mi0>img{object-position:33% 40%}.mi.kaam{scroll-margin-top:104px}
.mi .no{width:72px;height:72px;border-radius:50%;background:#F9A825;color:#0B1F3A;font-size:42px;font-weight:900;line-height:72px;box-shadow:0 0 0 5px #fff,0 10px 24px rgba(0,0,0,.45)}
.mi .kt h2{margin:0;color:#fff;font-size:clamp(32px,9.4vw,72px);font-weight:900;line-height:1.28;text-shadow:0 3px 14px rgba(0,0,0,.6)}
.mi .bb{display:flex;flex-direction:column;gap:18px;width:100%;max-width:560px}
.mi .kb{display:flex;align-items:center;justify-content:center;min-height:68px;border-radius:22px;font-size:clamp(23px,6.4vw,32px);font-weight:900;background:#2E7D32;box-shadow:0 7px 0 #1b5420,0 16px 26px rgba(0,0,0,.4)}
.mi .kb:active{transform:translateY(6px);box-shadow:0 1px 0 #1b5420}
.mi .suno{position:absolute;z-index:4;inset:auto;top:0;inset-inline-end:18px;width:56px;height:56px;font-size:26px}
.mi.js .no,.mi.js h2,.mi.js p,.mi.js .bb{opacity:0;transform:translateY(46px)}
.mi.js.on .no,.mi.js.on h2,.mi.js.on p,.mi.js.on .bb{opacity:1;transform:none;transition:opacity .6s,transform .7s cubic-bezier(.2,1.4,.4,1)}
.mi.js.on h2{transition-delay:.16s}.mi.js.on p{transition-delay:.28s}.mi.js.on .bb{transition-delay:.4s}html{scroll-behavior:smooth}
.kaam.yaad{display:block;border:0;border-top:6px solid #F9A825;border-radius:0;box-shadow:none;margin:0;padding:34px 12px 40px;background:#F5F7FA;color:#0B1F3A;min-height:0;overflow:visible}
.yaad .kt{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px;max-width:1000px;margin:0 auto 26px;padding:0;text-align:center}
.yaad .kt p{margin:0;background:#F9A825;color:#0B1F3A;border-radius:999px;padding:6px 24px;font-size:clamp(20px,5.6vw,30px);font-weight:900;line-height:1.4}
.yaad .kt h2{margin:0;color:#0B1F3A;font-size:clamp(34px,10vw,72px);font-weight:900;line-height:1.28}
.yaad .suno{position:static;inset:auto;width:56px;height:56px;font-size:26px}
.yaad .al{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:1300px;margin:0 auto}
.yaad .al button{display:block;margin:0;padding:7px;border:0;border-radius:12px;background:#fff;box-shadow:0 6px 16px rgba(11,31,58,.24);cursor:pointer;width:100%}
.yaad .al button:nth-child(5n+1){grid-column:span 2}
.yaad .al img{display:block;width:100%;height:100%;aspect-ratio:4/3;object-fit:cover;border-radius:7px}
.bd{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;background:rgba(6,17,34,.96)}
.bd.on{display:flex}.bd img{max-width:100vw;max-height:calc(100vh - 170px);width:min(100vw,1100px);object-fit:contain}
.bd button{position:absolute;width:68px;height:68px;border:0;border-radius:50%;background:#F9A825;color:#0B1F3A;font-size:34px;font-weight:900;line-height:1;cursor:pointer}
.bd .x{top:12px;inset-inline-end:12px;background:#fff}.bd .p{bottom:12px;left:18px}.bd .n{bottom:12px;right:18px}
@media(min-width:820px){.yaad .al{grid-template-columns:repeat(4,1fr);grid-auto-flow:dense;gap:18px}.yaad .al button:nth-child(5n+1){grid-row:span 2}.yaad .al button:nth-child(10n+6){grid-column:3/span 2}.yaad .al button{padding:10px}.kaam.yaad{padding:54px 28px 60px}.bd .p{bottom:calc(50% - 34px)}.bd .n{bottom:calc(50% - 34px)}.bd img{max-height:94vh;max-width:calc(100vw - 220px)}}
.acs-wa,.acs-fab,.udy-float{display:none!important}
@media(min-width:820px){.mi.kaam{min-height:calc(100vh - 86px)}.mi .bb{flex-direction:row;max-width:860px;justify-content:center}.mi .kb{flex:0 1 420px;min-height:80px}.mi .kt{padding-bottom:40px;gap:20px}.mi .no{width:70px;height:70px;line-height:70px;font-size:40px}}
@media(max-height:560px){.mi .no{display:none}.mi h2{font-size:32px}}
@media(prefers-reduced-motion:reduce){.mi>img{animation:none}.mi.js .no,.mi.js h2,.mi.js p,.mi.js .bb{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}
</style>`;
const JS = `<script>(function(){var s=document.querySelectorAll(".mi");if(!("IntersectionObserver" in window))return;var o=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){x.target.classList.add("on");o.unobserve(x.target)}})},{threshold:.3});s.forEach(function(x){x.classList.add("js");o.observe(x)})})();
(function(){var a=[].slice.call(document.querySelectorAll(".al button")),d=document.querySelector(".bd"),g=d.querySelector("img"),i=0,x0=null,last;
function show(n){i=(n+a.length)%a.length;var m=a[i].querySelector("img");g.src=m.getAttribute("src");g.alt=m.alt}
function shut(){if(!d.classList.contains("on"))return;d.classList.remove("on");document.documentElement.style.overflow="";if(last)last.focus({preventScroll:true})}
a.forEach(function(b,n){b.onclick=function(){last=b;show(n);d.classList.add("on");document.documentElement.style.overflow="hidden";d.querySelector(".x").focus()}});
d.querySelector(".x").onclick=shut;d.querySelector(".p").onclick=function(){show(i-1)};d.querySelector(".n").onclick=function(){show(i+1)};
d.onclick=function(v){if(v.target===d)shut()};
document.addEventListener("keydown",function(v){if(!d.classList.contains("on"))return;if(v.key==="Escape")shut();if(v.key==="ArrowLeft")show(i-1);if(v.key==="ArrowRight")show(i+1)});
d.addEventListener("touchstart",function(v){x0=v.changedTouches[0].clientX},{passive:true});
d.addEventListener("touchend",function(v){if(x0===null)return;var w=v.changedTouches[0].clientX-x0;x0=null;if(Math.abs(w)>45)show(i+(w<0?1:-1))},{passive:true})})()</script>`;
const e = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const one = (s, r, b) => { const n = (s.match(new RegExp(r.source, "g")) || []).length; if (n !== 1) throw new Error("एक बार नहीं (" + n + "): " + r); return s.replace(r, () => b); };
for (const l of ["hi", "en"]) {
  const t = T[l], url = B + "/" + l + "/mission.html"; let p = fs.readFileSync(path.join(ROOT, t.src), "utf8").replace(/\r\n/g, "\n");
  const main = `<main>\n<section class="mi mi0 kaam"><img src="/assets/mission-photo/0.webp" width="1400" height="788" alt=""><div class="kt"><h1>${t.h1}</h1><h2>${t.big}</h2><p>${t.p}</p><div class="bb"><a class="kb" href="#k1">${t.go}</a></div></div></section>\n` + t.k.map((k, i) => `<section class="mi mi${i + 1} kaam" id="k${i + 1}"><img src="/assets/mission-photo/${i + 1}.webp" width="1100" height="619" alt="" loading="lazy"><div class="kt"><span class="no" aria-hidden="true">${i + 1}</span><h2>${k[0]}</h2><div class="bb">${k[1].map(b => `<a class="kb" href="${b[0]}">${b[1]}</a>`).join("")}</div></div></section>`).join("\n") + `\n<section class="kaam yaad"><div class="kt"><p>${t.y[0]}</p><h2>${t.y[1]}</h2></div>\n<div class="al">\n` + YAAD.map(x => `<button type="button"><img src="${gf(x[0])}" width="800" height="600" alt="${e(x[l === "hi" ? 1 : 2])}" loading="lazy"></button>`).join("\n") + `\n</div></section>\n<div class="bd" role="dialog" aria-modal="true" aria-label="${t.y[1]}"><img alt=""><button type="button" class="p" aria-label="${t.y[3]}">‹</button><button type="button" class="n" aria-label="${t.y[4]}">›</button><button type="button" class="x" aria-label="${t.y[2]}">✕</button></div>\n` + JS + "\n</main>";
  p = one(p, /<main>[\s\S]*?<\/main>/, main);
  p = p.replace(/[ \t]*<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, "").replace(/[ \t]*<link rel="alternate" hreflang="[^>]*>\n?/g, "");
  p = one(p, /<title>[\s\S]*?<\/title>/, "<title>" + e(t.title) + "</title>"); p = one(p, /<meta name="description" content="[^"]*"\s*\/?>/, '<meta name="description" content="' + e(t.desc) + '" />');
  p = one(p, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />\n<link rel="alternate" hreflang="hi" href="${B}/hi/mission.html" />\n<link rel="alternate" hreflang="en" href="${B}/en/mission.html" />\n<link rel="alternate" hreflang="x-default" href="${B}/hi/mission.html" />\n<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "AboutPage", name: t.title, description: t.desc, url, inLanguage: l })}</script>`);
  p = one(p, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${e(t.title)}" />`); p = one(p, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${e(t.desc)}" />`);
  p = one(p, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);
  p = p.replace("</head>", CSS + "\n</head>").replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- build_mission.js v1.3 से बना, हाथ से न बदलें -->");
  if (/[\[\]—]/.test(main.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, ""))) throw new Error("चौकोर कोष्ठक या लंबी रेखा");
  fs.writeFileSync(path.join(ROOT, l, "mission.html"), p); console.log("ok " + l + "/mission.html", p.length);
}
