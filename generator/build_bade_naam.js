/* build_bade_naam.js v1.0 · 29-Dec-2026: 1172 हिंदी परिचय पन्नों से सेक्टर की साझा "बाज़ार" और "बड़े नाम" झलक हटाता है;
   जिस उद्यम की जाँची सूची data/udyam_bade_naam.js में है, वहाँ वही लगाता है। दोबारा चलाने पर वही नतीजा। --check = सिर्फ़ जाँच */
"use strict";
const fs = require("fs"), path = require("path"), L = require("./lib_bade_naam.js"), CHECK = process.argv.includes("--check");
const RX = (t) => new RegExp('<section class="udy-sec">\\s*<h2>' + t + "[^<]*</h2>[\\s\\S]*?</section>\\s*");
const RB = RX("बाज़ार-आँकड़े"), RL = RX("बड़े नाम"), RO = RX("2026 का नज़ारा");
const CTA = '<p class="udy-cta-wrap"><a class="udy-cta" href="/aptitude-test.html">🧭 अपना सही उद्यम पता करने के लिए अभी टेस्ट शुरू करें</a></p>\n';
let bad = 0, chg = 0, hata = 0, laga = 0;
for (const x of L.A) {
  const f = path.join(L.ROOT, x.intro); let s = fs.readFileSync(f, "utf8"); const o = s, g = L.suchiOf(x.n);
  if (!L.apna(x.n, "bazar")) s = s.replace(RB, "");
  if (!L.apna(x.n, "leaders") || g) {
    s = s.replace(RL, "");
    s = s.replace(/<section class="udy-sec udy-naam">[\s\S]*?<\/section>\s*/, "");
    s = s.replace(/\s*ऊपर लिखी हर बड़ी कंपनी भी कभी [^।<]*।/g, "");
    if (x.n === 951) {   /* मशरूम: कोर्स-रूप का पन्ना, इसमें नज़ारा वाला हिस्सा नहीं */
      const k = '<section class="lsn-sec">\n<h2>अभी शुरू कीजिए</h2>'; if (s.split(k).length !== 2) { console.error("⛔ मशरूम पन्ना बदला"); process.exit(1); }
      s = s.replace(k, () => '<section class="udy-sec udy-naam">\n<h2>इस धंधे के बड़े नाम</h2>\n' + L.htmlHi(g) + "\n</section>\n\n" + k); laga++;
      if (s !== o) { chg++; if (CHECK) bad++; else fs.writeFileSync(f, s); } continue;
    }
    const m = s.match(RO); if (!m) { console.error("⛔ नज़ारा वाला हिस्सा नहीं: " + x.intro); process.exit(1); }
    let sec = m[0]; if (!sec.includes('href="/aptitude-test.html"')) sec = sec.replace(/\s*<\/section>\s*$/, () => "\n" + CTA + "\n</section>\n\n");
    if (g) { sec += '<section class="udy-sec udy-naam">\n<h2>इस धंधे के बड़े नाम</h2>\n' + L.htmlHi(g) + "\n</section>\n\n"; laga++; } else hata++;
    s = s.replace(m[0], () => sec);
  }
  if (s !== o) { chg++; if (CHECK) bad++; else fs.writeFileSync(f, s); }
}
if (bad) { console.error("⛔ " + bad + " पन्ने बासी हैं; node generator/build_bade_naam.js चलाओ"); process.exit(1); }
console.log("🏁 build_bade_naam: बिना सूची " + hata + ", जाँची सूची " + laga + ", अपनी पुरानी " + (L.A.length - hata - laga) + ", इस बार बदले " + chg);
