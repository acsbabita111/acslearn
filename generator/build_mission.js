/* ============================================================
   generator/build_mission.js v1.1 (29-Dec-2026, Founder 11:30: मिशन = "ग्लोबल साउथ के नए युवा को इंट्री लेवल जॉब रेडी स्किल सिखाकर अपने उद्यम शुरू करने में मदद करना, स्वावलंबन": पहला परदा यही)
   v1.0 (29-Dec-2026, Founder 11:01: "इस पेज पर भी सिर्फ 3 काम का मिशन होगा, वो भी शानदार अंदाज में। बाकी भाषण ffgpmt वाली साइट पर।")
   काम: /hi/mission.html और /en/mission.html। पहला परदा मिशन, फिर तीन पूरे परदे, हर परदे पर एक काम: फ़ोटो, एक पंक्ति, बटन। बस।
   ऊपर-नीचे का हिस्सा (तिरंगा पट्टी, मेन्यू, footer) बने हुए होम-पेज से (index.html, en/index.html), इसलिए build_home.js के बाद चलाएँ।
   पुराना लेख git के इतिहास में है (commit d4b386ba)।   चलाना: node generator/build_mission.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, ".."), B = "https://acslearn.com";
const T = {
  hi: { src: "index.html", title: "हमारा मिशन: स्वावलंबन | हुनर सीखो, अपना उद्यम शुरू करो | ACS", desc: "Applied Computer School (ACS) का मिशन: ग्लोबल साउथ के नए युवाओं को काम शुरू करने लायक हुनर सिखाना और अपना उद्यम शुरू करने में मदद करना।", h1: "हमारा मिशन", big: "स्वावलंबन", p: "ग्लोबल साउथ के नए युवाओं को काम शुरू करने लायक हुनर सिखाना, और अपना उद्यम शुरू करने में मदद करना।", go: "▶ 3 काम से शुरू करो",
    k: [["अपना काम पहचानो", [["/career.html", "🧭 टेस्ट शुरू करो"]]], ["हुनर और भाषा सीखो", [["/hunar.html", "🛠️ हुनर सीखो"], ["/bhasha.html", "💬 भाषा सीखो"]]], ["अपना उद्यम शुरू करो", [["/udyam/", "🏭 उद्यम शुरू करो"]]]] },
  en: { src: "en/index.html", title: "Our Mission: Self-Reliance | Learn a Skill, Start Your Enterprise | ACS", desc: "The mission of Applied Computer School (ACS): to teach the new youth of the Global South entry-level, job-ready skills and help them start their own enterprise.", h1: "Our mission", big: "Self-reliance", p: "To teach the new youth of the Global South entry-level, job-ready skills, and help them start their own enterprise.", go: "▶ Start with 3 steps",
    k: [["Find the work you love", [["/en/career.html", "🧭 Start the test"]]], ["Learn a skill and a language", [["/courses/en/#hunar", "🛠️ Learn a skill"], ["/courses/en/", "💬 Learn a language"]]], ["Start your own enterprise", [["/en/industries/", "🏭 Start now"]]]] }
};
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
.acs-wa,.acs-fab,.udy-float{display:none!important}
@media(min-width:820px){.mi.kaam{min-height:calc(100vh - 86px)}.mi .bb{flex-direction:row;max-width:860px;justify-content:center}.mi .kb{flex:0 1 420px;min-height:80px}.mi .kt{padding-bottom:40px;gap:20px}.mi .no{width:70px;height:70px;line-height:70px;font-size:40px}}
@media(max-height:560px){.mi .no{display:none}.mi h2{font-size:32px}}
@media(prefers-reduced-motion:reduce){.mi>img{animation:none}.mi.js .no,.mi.js h2,.mi.js p,.mi.js .bb{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}
</style>`;
const JS = `<script>(function(){var s=document.querySelectorAll(".mi");if(!("IntersectionObserver" in window))return;var o=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){x.target.classList.add("on");o.unobserve(x.target)}})},{threshold:.3});s.forEach(function(x){x.classList.add("js");o.observe(x)})})()</script>`;
const e = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const one = (s, r, b) => { const n = (s.match(new RegExp(r.source, "g")) || []).length; if (n !== 1) throw new Error("एक बार नहीं (" + n + "): " + r); return s.replace(r, () => b); };
for (const l of ["hi", "en"]) {
  const t = T[l], url = B + "/" + l + "/mission.html"; let p = fs.readFileSync(path.join(ROOT, t.src), "utf8").replace(/\r\n/g, "\n");
  const main = `<main>\n<section class="mi mi0 kaam"><img src="/assets/mission-photo/0.webp" width="1400" height="788" alt=""><div class="kt"><h1>${t.h1}</h1><h2>${t.big}</h2><p>${t.p}</p><div class="bb"><a class="kb" href="#k1">${t.go}</a></div></div></section>\n` + t.k.map((k, i) => `<section class="mi mi${i + 1} kaam" id="k${i + 1}"><img src="/assets/mission-photo/${i + 1}.webp" width="1100" height="619" alt="" loading="lazy"><div class="kt"><span class="no" aria-hidden="true">${i + 1}</span><h2>${k[0]}</h2><div class="bb">${k[1].map(b => `<a class="kb" href="${b[0]}">${b[1]}</a>`).join("")}</div></div></section>`).join("\n") + "\n" + JS + "\n</main>";
  p = one(p, /<main>[\s\S]*?<\/main>/, main);
  p = p.replace(/[ \t]*<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, "").replace(/[ \t]*<link rel="alternate" hreflang="[^>]*>\n?/g, "");
  p = one(p, /<title>[\s\S]*?<\/title>/, "<title>" + e(t.title) + "</title>"); p = one(p, /<meta name="description" content="[^"]*"\s*\/?>/, '<meta name="description" content="' + e(t.desc) + '" />');
  p = one(p, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />\n<link rel="alternate" hreflang="hi" href="${B}/hi/mission.html" />\n<link rel="alternate" hreflang="en" href="${B}/en/mission.html" />\n<link rel="alternate" hreflang="x-default" href="${B}/hi/mission.html" />\n<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "AboutPage", name: t.title, description: t.desc, url, inLanguage: l })}</script>`);
  p = one(p, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${e(t.title)}" />`); p = one(p, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${e(t.desc)}" />`);
  p = one(p, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);
  p = p.replace("</head>", CSS + "\n</head>").replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- build_mission.js v1.1 से बना, हाथ से न बदलें -->");
  if (/[\[\]—]/.test(main.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, ""))) throw new Error("चौकोर कोष्ठक या लंबी रेखा");
  fs.writeFileSync(path.join(ROOT, l, "mission.html"), p); console.log("ok " + l + "/mission.html", p.length);
}
