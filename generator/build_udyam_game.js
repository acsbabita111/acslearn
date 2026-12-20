/* ============================================================
   generator/build_udyam_game.js v1.4 (15-Dec-2026, Founder: "गेम पेज को उद्यम वाले पते /udyam/ पर लाइव करो")
   «सफलता के 15 दरवाज़े» की उद्यम यात्रा /udyam/ के «स्वरोजगार» हिस्से में लगाता है।
   स्रोत (परत-3): generator/data/udyam_game_src.html (स्कोप #khel; साइट के मेन्यू, फ़ुटर, तीन अन्य टैब अछूते)।
   पुरानी खोज-पट्टी, सेक्टर-बटन और कार्ड-ग्रिड छिपी रहती हैं (generator उन्हें अब भी ताज़ा रखता है;
   सभी उद्यमों की पूरी सूची Google के लिए नीचे खुली रहती है)।
   जगह: udyam/index.html में UDYAM-GAME:START ... UDYAM-GAME:END।
   चलाना: node generator/build_udyam_game.js          (लिखता है)
          node generator/build_udyam_game.js --check  (सिर्फ़ जाँच)
   नियम: उद्यम का आँकड़ा खेल में /assets/udyam_data.js से आता है; यहाँ हाथ से कुछ न बदलें।
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const PAGE = path.join(ROOT, "udyam", "index.html");
const SRC = path.join(__dirname, "data", "udyam_game_src.html");
const CHECK = process.argv.includes("--check");
const S = "<!-- UDYAM-GAME:START (generator/build_udyam_game.js से बना; हाथ से न बदलें) -->";
const E = "<!-- UDYAM-GAME:END -->";
const stop = (m) => { console.error("⛔ build_udyam_game: " + m); process.exit(1); };
const once = (t, s) => { if (t.split(s).length !== 2) stop("ठीक एक बार नहीं मिला: " + s.trim().slice(0, 70)); };

const game = fs.readFileSync(SRC, "utf8").replace(/\s+$/, "") + "\n";
if (/\bfont(?:-size)?\s*:\s*(?:[0-9]|1[0-5])(?:\.\d+)?px/i.test(game)) stop("स्रोत में 16px से छोटा फ़ॉन्ट");
if (/[\[\]]/.test(game.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, ""))) stop("स्रोत के दिखने वाले हिस्से में चौकोर कोष्ठक");
if ((game.match(/<script/g) || []).length !== 1) stop("स्रोत में ठीक एक script होनी चाहिए");
/* v1.1 (15-Dec-2026, ऑडिट-सुधार 3): हर उद्यम का वस्तु/सेवा प्रकार और उप-समूह खेल में पहुँचना ज़रूरी
   (जिस सेक्टर के उप-समूह बने हैं, उसका हर उद्यम किसी उप-समूह में हो; बिना उप-समूह वाले सेक्टर सीधे चुने जाते हैं)।
   नया उद्यम सूची में जुड़े पर UDY_KIND या UDY_SUB में न हो, तो यह जाँच रुकती है। */
{
  const dataSrc = fs.readFileSync(path.join(ROOT, "assets", "udyam_data.js"), "utf8");
  const ALL = new Function(dataSrc + "\nreturn ALL_SECTORS;")();
  const grab = (nm) => { const m = game.match(new RegExp("window\\." + nm + "=(\\{[\\s\\S]*?\\});(?=\\s*(?:window\\.|var |\\}|\\n))")); if (!m) stop(nm + " स्रोत में नहीं मिला"); return new Function("return " + m[1])(); };
  const KIND = grab("UDY_KIND"), SUBS = grab("UDY_SUB");
  const inSub = new Set(); Object.values(SUBS).forEach((L) => L.forEach((g) => g[1].forEach((n) => inSub.add(n))));
  const noKind = ALL.filter((u) => !/^[svb]$/.test(KIND[u.n] || "")).map((u) => "U" + String(u.n).padStart(4, "0"));
  const ownSub = (u) => (SUBS[u.mg] || []).some((g) => g[1].indexOf(u.n) > -1);   /* v1.2: उद्यम अपने ही सेक्टर के उप-समूह में हो */
  const wrong = []; Object.keys(SUBS).forEach((mg) => SUBS[mg].forEach((g) => g[1].forEach((n) => { const u = ALL.find((x) => x.n === n); if (!u) wrong.push("U" + String(n).padStart(4, "0") + " (सूची में नहीं)"); else if (String(u.mg) !== String(mg)) wrong.push("U" + String(n).padStart(4, "0") + " (सेक्टर " + u.mg + ", रखा सेक्टर " + mg + " में)"); })));
  if (wrong.length) stop("उद्यम ग़लत सेक्टर के उप-समूह में: " + wrong.slice(0, 6).join(", ") + (wrong.length > 6 ? " ... कुल " + wrong.length : ""));
  const noSub = ALL.filter((u) => SUBS[u.mg] && !ownSub(u)).map((u) => "U" + String(u.n).padStart(4, "0"));
  if (noKind.length) stop("वस्तु/सेवा प्रकार (UDY_KIND) के बिना उद्यम: " + noKind.slice(0, 8).join(", ") + (noKind.length > 8 ? " ... कुल " + noKind.length : "") + ". generator/data/udyam_game_src.html में जोड़ें।");
  if (noSub.length) stop("उप-समूह (UDY_SUB) से छूटे उद्यम: " + noSub.slice(0, 8).join(", ") + (noSub.length > 8 ? " ... कुल " + noSub.length : "") + ". generator/data/udyam_game_src.html में जोड़ें।");
}
const block = S + "\n" + game + E + "\n";

let src = fs.readFileSync(PAGE, "utf8"), next;
if (src.includes(S)) {
  once(src, S); once(src, E);
  const a = src.indexOf(S), b = src.indexOf(E) + E.length + 1;
  next = src.slice(0, a) + block + src.slice(b);
} else {
  /* पहली बार: खेल लगाओ और पुरानी खोज-पट्टी/ग्रिड को छिपे डिब्बों में रखो (generator के anchor वैसे ही रहते हैं) */
  const SW = '    <div class="search-wrap">';
  const KS = "<!-- UDYAM-SUCHI-KADI:START";
  const CT = '    <div class="sector-count" id="sectorCount">';
  const US = "<!-- UDYAM-SUCHI:START";
  [SW, KS, CT, US].forEach((x) => once(src, x));
  next = src.replace(SW, block + '    <div style="display:none" aria-hidden="true">\n' + SW)
            .replace(KS, "    </div>\n" + KS)
            .replace(CT, '    <div style="display:none" aria-hidden="true">\n' + CT)
            .replace(US, "    </div>\n" + US);
}
/* v1.3 (15-Dec-2026, Founder: «जो जगह, ऑब्जेक्ट, कंटेंट नवनिर्मित पेज पर नहीं था, सब हटाओ»):
   पुराने हब का हीरो-डिब्बा (लोगो, «उद्यम केंद्र», गिनती-पट्टी) और «स्वरोजगार (Self-Employment)» शीर्षक व उपशीर्षक हटते हैं।
   पन्ने पर रहता है: साइट का हेडर, पाँच टैब, खेल, उद्यमों की पूरी सूची, फ़ुटर। (idempotent) */
{
  const H0 = '<div id="udyamApp">\n', H1 = '<div class="tab-bar">';
  if (next.includes('<div class="hero">') ) {
    const a = next.indexOf(H0), b = next.indexOf(H1);
    if (a < 0 || b < a) stop("हीरो-डिब्बे की जगह नहीं मिली");
    if (next.slice(a + H0.length, b).indexOf('class="hero"') < 0) stop("हीरो-डिब्बा अपनी जगह पर नहीं");
    next = next.slice(0, a + H0.length) + "\n" + next.slice(b);
  }
  next = next.replace(/ *<div class="sec-title">🏪 [^\n]*<\/div>\n/, "").replace(/ *<div class="sec-sub">₹0 से शुरू[^\n]*<\/div>\n/, "");
  if (/class="hero(-inner|-title|")|class="sec-title">🏪|class="sec-sub">₹0/.test(next)) stop("हीरो या पुराना शीर्षक बचा रहा");
}
/* v1.4 (15-Dec-2026, Founder): ऊपर की पट्टी तिरंगी (CSS खेल-स्रोत में), उसके नीचे की अलग तिरंगी «freebar» पट्टी हटी;
   «मूल भाषा» का निशान (v1.1 नियम) हेडर में नाम के नीचे सरकता है। सिर्फ़ इसी पन्ने पर (idempotent)। */
{
  const FB = /<div class="acs-freebar">[\s\S]*?<\/div>\n/;
  if (FB.test(next)) next = next.replace(FB, "");
  const NM = /(<span class="name" id="acsName">[^<]*<\/span>)/;
  if (next.indexOf('id="acsOrigLang"') < 0) {
    if (!NM.test(next)) stop("हेडर में नाम की जगह नहीं मिली");
    next = next.replace(NM, '<span class="acs-bn">$1<small id="acsOrigLang">मूल भाषा: हिंदी</small></span>');
  }
  if (next.includes('class="acs-freebar"')) stop("freebar बची रही");
  if (next.split('id="acsOrigLang"').length !== 2) stop("मूल-भाषा निशान ठीक एक बार नहीं");
}
if (CHECK) {
  if (next !== src) stop("--check: udyam/index.html में खेल बासी है (generator चलाएँ)");
  console.log("🏁 --check पास: खेल ताज़ा है");
} else if (next === src) console.log("✅ पहले जैसा: खेल");
else { fs.writeFileSync(PAGE, next); console.log("✅ लिखा: udyam/index.html में खेल (" + src.length + " → " + next.length + " अक्षर)"); }
