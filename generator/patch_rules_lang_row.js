/* ============================================================
   patch_rules_lang_row.js v1.0 (परत-4, 13-Dec-2026, लावारिस-पन्ना सुधार)
   काम: हिंदी नियम-पत्र (rules-consent-learner.html : क़ानूनी मूल, हाथ-रखरखाव) में ऊपर एक पट्टी डालना:
   "यह नियम-पत्र दूसरी भाषाओं में भी पढ़ें", और नीचे हर उस भाषा की कड़ी जिसका नियम-पत्र साइट पर है।
   क्यों: 9 भाषाओं (ar de es fr id ja pt ru zh) के नियम-पत्र बने थे, पर उन तक कोई कड़ी नहीं जाती थी (लावारिस)।
   ये 9 भाषाएँ अभी पैनल में नहीं हैं; यह पट्टी पैनल पूरा होने का दावा नहीं करती, सिर्फ़ पत्र पढ़ने का रास्ता देती है।
   हिंदी पत्र join.html और पैनल से जुड़ा है, इसलिए अब हर भाषा का पत्र एक कदम दूर है।
   भाषाओं की सूची हाथ से नहीं: साइट पर मौजूद <कोड>/rules-consent-learner.html से; नाम और क्रम
   generator/data/lang_native_names.js से (एकमात्र घर)। नई भाषा का पत्र बने, तो यह यंत्र दोबारा चलाएँ।
   सुरक्षा: पट्टी दो निशानों के बीच रहती है (RC-LANGS-START / END); दोबारा चलाने पर वही पट्टी, एक भी byte नहीं बदलता।
   निशान न हों, तो पट्टी सिर्फ़ "head" खंड के ठीक बाद जाती है; वह जगह ठीक एक बार न मिले, तो यंत्र रुकता है।
   जिस भाषा का नाम lang_native_names.js में न हो, उस पर भी यंत्र रुकता है।
   चलाना: node generator/patch_rules_lang_row.js [--check]   (--check = सिर्फ़ जाँच, कुछ नहीं लिखता)
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const FILE = path.join(ROOT, "rules-consent-learner.html");
const NAMES = require("./data/lang_native_names.js");
const S = "<!-- RC-LANGS-START · patch_rules_lang_row.js · हाथ से न बदलें -->", E = "<!-- RC-LANGS-END -->";
const ANCHOR = '    <div class="sub">मूल भाषा: हिंदी · role: learner (Student · Job-seeker · Entrepreneur)</div>\n  </div>\n';
const CHECK = process.argv.includes("--check");

function langs() {
  const have = fs.readdirSync(ROOT).filter(d => /^[a-z]{2,3}$/.test(d) && fs.existsSync(path.join(ROOT, d, "rules-consent-learner.html")));
  const miss = have.filter(c => !NAMES[c]);
  if (miss.length) throw new Error("इन भाषाओं का अपना नाम lang_native_names.js में नहीं: " + miss.join(", "));
  const order = Object.keys(NAMES);
  return have.filter(c => c !== "hi").sort((a, b) => order.indexOf(a) - order.indexOf(b));
}
function row(L) {
  const a = L.map(c => '<a href="/' + c + '/rules-consent-learner.html" lang="' + c + '" style="color:#1565C0;font-weight:700;text-decoration:none;white-space:nowrap">' + NAMES[c] + "</a>").join('<span style="color:#8a94a3"> · </span>');
  return S + "\n" +
    '  <div class="rc-langs" style="text-align:center;background:#F5F7FA;border:1px solid #d7dde6;border-radius:10px;padding:10px 14px;margin:10px 0 14px;font-size:17px;line-height:1.9">' +
    '<div style="font-weight:800;color:#0B1F3A">🌐 यह नियम-पत्र दूसरी भाषाओं में भी पढ़ें।</div>' +
    '<div style="font-size:16px;color:#3a4656">क़ानूनी रूप से यही हिंदी पत्र मूल है।</div>' +
    "<div>" + a + "</div></div>\n" + E + "\n";
}

const L = langs();
const NEW = row(L);
let s = fs.readFileSync(FILE, "utf8"); const crlf = /\r\n/.test(s); if (crlf) s = s.replace(/\r\n/g, "\n");   /* Windows की CRLF-प्रति भी वही गिनी जाए */
const before = s;
const a = s.indexOf(S), b = s.indexOf(E);
if (a > -1 || b > -1) {
  if (a < 0 || b < a || s.indexOf(S, a + 1) > -1 || s.indexOf(E, b + 1) > -1) throw new Error("RC-LANGS निशान टूटे हैं (एक-एक बार, सही क्रम में होने चाहिए). कुछ नहीं लिखा।");
  let end = b + E.length; if (s[end] === "\n") end++;
  s = s.slice(0, a) + NEW + s.slice(end);
} else {
  const n = s.split(ANCHOR).length - 1;
  if (n !== 1) throw new Error("पट्टी की जगह (head खंड का अंत) ठीक एक बार नहीं मिली (मिली " + n + " बार). कुछ नहीं लिखा।");
  s = s.replace(ANCHOR, ANCHOR + "\n" + NEW);
}
if (CHECK) {
  if (s !== before) { console.log("❌ हिंदी नियम-पत्र की भाषा-पट्टी बासी या ग़ायब है : चलाएँ node generator/patch_rules_lang_row.js"); process.exit(1); }
  console.log("🏁 हिंदी नियम-पत्र की भाषा-पट्टी ताज़ा है: " + L.length + " भाषाएँ");
} else {
  if (s !== before) fs.writeFileSync(FILE, crlf ? s.replace(/\n/g, "\r\n") : s, "utf8");
  console.log((s !== before ? "✅ भाषा-पट्टी लिखी: " : "✅ भाषा-पट्टी पहले से ताज़ा: ") + L.length + " भाषाएँ (" + L.join(" ") + ")");
}
