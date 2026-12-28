/* generator/dev_apt_ui_check.js : v1.1 (24-Dec-2026: फ़ोटो जैसे 104 चित्र भी) · v1.0 (23-Dec-2026) करियर टेस्ट का साझा पर्दा और आवाज़ (assets/apt-ui.js) 14 भाषाओं में पूरा है या नहीं।
   जाँचता है: हर टेस्ट-पन्ने (और hi/salah.html) में apt-ui.js दोनों इंजनों से पहले ठीक एक बार; बोली जाने वाली 9 पंक्तियाँ हर भाषा में, अपनी भाषा की;
   आवाज़ का कोड हर भाषा का अपना; पर्दे की फ़ाइल server से कुछ नहीं माँगती। चलाना: node generator/dev_apt_ui_check.js */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, "..");
const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8"), LANGS = require("./lib_apt_langs.js").LIVE;
let ok = 0, bad = 0; const ck = (n, c, x) => { if (c) ok++; else { bad++; console.log("\u274C " + n + (x ? " : " + x : "")); } };
const KEYS = ["listen", "noVoice", "howHead", "howYes", "howNo", "howDk", "howEnd", "howGo", "warmEnd"], ui = rd("assets/apt-ui.js"), seen = {};
const pages = LANGS.map((l) => (l === "hi" ? "" : l + "/") + "aptitude-test.html").concat(["hi/salah.html"]);
pages.forEach((p) => { const h = rd(p), a = h.indexOf('src="/assets/apt-ui.js"'), t = h.indexOf('src="/assets/aptitude-test.js"'), s = h.indexOf('src="/assets/apt-session.js"');
  ck(p + ": apt-ui.js एक बार, दोनों इंजनों से पहले", a > 0 && a < t && t < s && h.split("/assets/apt-ui.js").length === 2); });
const w = { APT_STR: {} }; vm.createContext(w); w.window = w; vm.runInContext(rd("assets/apt_strings.js"), w);
LANGS.forEach((l) => { if (l !== "hi") vm.runInContext(rd("assets/apt_" + l + ".js"), w); const T = w.APT_STR[l] || {};
  KEYS.forEach((k) => { ck(l + "." + k, typeof T[k] === "string" && T[k].trim().length > 3 && T[k].indexOf("\u2014") < 0 && !/[<>]/.test(T[k]) && (l === "hi" || T[k] !== w.APT_STR.hi[k]), T[k]); });
  ck(l + ": तीन जवाब तीन अलग वाक्य", new Set([T.howYes, T.howNo, T.howDk]).size === 3);
  const m = new RegExp("[{ ]" + l + ': "([a-z]{2,3})-[A-Z]{2}"').exec(ui); ck(l + ": आवाज़ का कोड अपनी भाषा का", !!m && m[1] === (l === "tl" ? "fil" : l === "gom" ? "kok" : l) && !seen[m[0]]); if (m) seen[m[0]] = 1; });
ck("पर्दे की फ़ाइल server से कुछ नहीं माँगती और कुछ नहीं रखती", !/fetch\(|XMLHttpRequest|httpsCallable|localStorage|sessionStorage/.test(ui));
["assets/aptitude-test.js", "assets/apt-session.js"].forEach((f) => ck(f + ": साझा पर्दा लगा है", /UI\.question\(/.test(rd(f)) && /UI\.say\(/.test(rd(f)) && /UI\.howTo\(/.test(rd(f))));
/* v1.1: हर चित्र-id की फ़ोटो मौजूद, असली WebP, 90 KB से छोटी; फ़ालतू फ़ोटो नहीं; हर id के साथ रेखा-चित्र भी; वॉर्म-अप के सब चित्र-id जीवित */
vm.runInContext(rd("assets/aptitude_art.js"), w); vm.runInContext(rd("assets/aptitude_data.js"), w);
const ART = w.APT_ART, ids = Object.keys(ART), dir = path.join(ROOT, "assets/apt-photo"), files = fs.readdirSync(dir).sort();
ck("104 चित्र-id और उतनी ही फ़ोटो", ids.length === 104 && files.join() === ids.map((k) => k + ".webp").sort().join(), ids.length + " / " + files.length);
ids.forEach((k) => { const b = files.indexOf(k + ".webp") >= 0 ? fs.readFileSync(path.join(dir, k + ".webp")) : Buffer.alloc(0);
  ck("फ़ोटो " + k, b.length > 3000 && b.length < 90000 && b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP", b.length);
  ck("रेखा-चित्र और फ़ोटो " + k, /^<span class="aq-ph"><svg /.test(ART[k]) && ART[k].indexOf('src="/assets/apt-photo/' + k + '.webp"') > 0); });
w.APT_DATA.questions.forEach((q) => [q.img].concat((q.opts || []).map((o) => o.img)).forEach((k) => { if (k) ck(q.id + ": चित्र " + k, !!ART[k]); }));
ck("फ़ोटो न खुले तो पूरे पर्दे पर रेखा-चित्र", /addEventListener\("error"/.test(ui) && /photos\(box\)/.test(ui) && /\.aq-ph\.er>svg\{visibility:visible\}/.test(rd("assets/aptitude-test.css")));
if (bad || LANGS.length < 14) { console.log("\u26D4 dev_apt_ui_check: " + bad + " फेल (" + ok + " पास)"); process.exit(1); }
console.log("\uD83C\uDFC1 dev_apt_ui_check v1.1 : " + ok + " पास, 0 फेल \u00B7 " + LANGS.length + " भाषाएँ");
