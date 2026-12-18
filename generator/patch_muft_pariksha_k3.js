/* generator/patch_muft_pariksha_k3.js : v1.0 (16-Dec-2026) : खेप 3
   Founder का नियम (16-Dec-2026): सभी कोर्स पढ़ना मुफ़्त। सभी परीक्षा के लिए ईमेल से रजिस्ट्रेशन ज़रूरी है, और परीक्षा मुफ़्त है।
   प्रमाणपत्र डाउनलोड करने के लिए गोल्डन बैज वाला सालाना सदस्यता ज़रूरी है; हर प्रमाणपत्र की फ़ीस ₹125, 5 साल मान्य।
   यह यंत्र कोर्स के हिंदी पन्नों और उनके स्रोत (generator और data-फ़ाइलें) के पुराने फ़ीस-वाक्य नए नियम से बदलता है।
   हर बदलाव दो जगह एक साथ होता है: स्रोत में और उससे बने पेज में, ताकि generator दोबारा चले तो पुराना वाक्य न लौटे।
   भाषा-कोर्स (courses/hi/bhasha) के 830 पन्ने इसमें नहीं: वे build_specials.js से बने (स्रोत वहीं बदला)।
   सटीक-हाल नियम (k2 जैसा): हर फ़ाइल में हर पुराने वाक्य की गिनती generator/data/muft_pariksha_k3_counts.json में दर्ज है
   (16-Dec-2026 को GitHub 4f0a2b24 पर मशीन से नापी गई)। गिनती मेल न खाए = कुछ नहीं लिखा जाता।
   नया वाक्य पहले से हो और पुराना न हो = वह वाक्य पहले से नए हाल में (दोबारा चलाना सुरक्षित)।
   आख़िर में पहरा: दायरे की किसी फ़ाइल में पुराना नियम (₹100 वाली परीक्षा) बचा हो, तो रुकता है।
   चलाना (repo की जड़ से): node generator/patch_muft_pariksha_k3.js */
"use strict";
var fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, "..");
function count(h, n) { return h.split(n).length - 1; }
var CERT = "इसके लिए सक्रिय गोल्डन बैज चाहिए, और प्रमाणपत्र 5 साल मान्य रहता है";
var UNITS = [
  ["पैसा तीन जगह लगता है: बिना बैज परीक्षा देने पर (₹100 प्रति परीक्षा), प्रमाणपत्र-PDF लेने पर (₹125), और केंद्र की सेवा लेने पर।",
   "पैसा दो जगह लगता है: प्रमाणपत्र-PDF लेने पर (₹125; " + CERT + "), और केंद्र की सेवा लेने पर। परीक्षा मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए।"],
  ["पैसा तीन जगह लगता है: वर्कशॉप की सेवा लेने पर, बिना बैज परीक्षा देने पर (₹100 प्रति परीक्षा), और प्रमाणपत्र-PDF लेने पर (₹125)।",
   "पैसा दो जगह लगता है: वर्कशॉप की सेवा लेने पर, और प्रमाणपत्र-PDF लेने पर (₹125; " + CERT + ")। परीक्षा मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए।"],
  ["📝 120-प्रश्न online परीक्षा: बैज में मुफ़्त, नहीं तो ₹100", "📝 120-प्रश्न online परीक्षा: मुफ़्त (ईमेल से रजिस्ट्रेशन)"],
  ["📜 प्रमाणपत्र ₹125: मर्ज़ी हो तो", "📜 प्रमाणपत्र ₹125: गोल्डन बैज के साथ"],
  ["<b>बैज हो तो ₹0</b> (विद्यार्थी का गोल्डन बैज या नौकरी-इच्छुक का हरा बैज)।<br><b>बैज न हो तो ₹100</b> प्रति परीक्षा।",
   "<b>₹0: सबके लिए मुफ़्त</b>। बस ईमेल से रजिस्ट्रेशन चाहिए।"],
  ["बैज हो तो ₹0 (विद्यार्थी का गोल्डन बैज या नौकरी-इच्छुक का हरा बैज)। बैज न हो तो ₹100 प्रति परीक्षा।",
   "₹0: सबके लिए मुफ़्त। बस ईमेल से रजिस्ट्रेशन चाहिए।"],
  ["<b>₹125</b>: मर्ज़ी हो तो लें। न लें, तो भी पढ़ाई मुफ़्त रहती है।",
   "<b>₹125</b>: मर्ज़ी हो तो लें। " + CERT + "। न लें, तो भी पढ़ाई मुफ़्त रहती है।"],
  ["ऑनलाइन परीक्षा बैज हो तो मुफ़्त है, बैज न हो तो ₹100 प्रति परीक्षा। प्रमाणपत्र-PDF ₹125 का है, मर्ज़ी हो तो लें।",
   "ऑनलाइन परीक्षा भी मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए। प्रमाणपत्र-PDF ₹125 का है, मर्ज़ी हो तो लें; " + CERT + "।"],
  ["पैसा दो जगह लगता है: अंतिम परीक्षा में (बैज हो तो मुफ़्त, नहीं तो ₹100 प्रति परीक्षा) और प्रमाणपत्र में (₹125, मर्ज़ी से)।",
   "अंतिम परीक्षा भी मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए। पैसा सिर्फ़ प्रमाणपत्र में लगता है (₹125, मर्ज़ी से): " + CERT + "।"],
  ["पैसा दो जगह लगता है: अंतिम परीक्षा में (बैज हो तो मुफ़्त, नहीं तो ₹100 प्रति परीक्षा), और उस काग़ज़ में जो",
   "अंतिम परीक्षा भी मुफ़्त है, बस ईमेल से रजिस्ट्रेशन चाहिए। पैसा सिर्फ़ उस काग़ज़ में लगता है जो"],
  ["यानी प्रमाणपत्र (₹125)। दोनों आपकी मर्ज़ी से हैं:",
   "यानी प्रमाणपत्र (₹125; " + CERT + ")। परीक्षा और प्रमाणपत्र, दोनों आपकी मर्ज़ी से हैं:"],
  ["परीक्षा बैज वालों के लिए मुफ़्त है; बैज न हो तो ₹100 प्रति परीक्षा लगते हैं।",
   "परीक्षा सबके लिए मुफ़्त है; बस ईमेल से रजिस्ट्रेशन चाहिए।"]
];
/* दायरा: कोर्स के हिंदी पन्ने (भाषा-कोर्स छोड़कर) + उनके generator + data-फ़ाइलें */
function walk(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (d) {
    var p = path.join(dir, d.name);
    if (d.isDirectory()) walk(p, out); else if (/\.(html|js)$/.test(d.name)) out.push(p);
  });
  return out;
}
var SCOPE = walk(path.join(ROOT, "courses", "hi"), []).filter(function (p) { return p.indexOf(path.join("courses", "hi", "bhasha") + path.sep) < 0; });
["build_course_pages.js", "build_dca_pages.js", "build_ecom_pages.js", "build_aidm_pages.js", "build_dmt_pages.js", "build_mushroom_pages.js",
 "build_silai_pages.js", "pl0_landing.js", "sudhar_twv_mitra.js"].forEach(function (f) { SCOPE.push(path.join(ROOT, "generator", f)); });
["pl0_lessons_data.js", "kaithi_lessons_data.js", "tirhuta_lessons_data.js"].forEach(function (f) { SCOPE.push(path.join(ROOT, "generator", "data", f)); });
var EXPECT = require("./data/muft_pariksha_k3_counts.json");   /* { "<पुराना वाक्य>": { "<फ़ाइल>": गिनती } } */
var plan = [], bad = [], done = 0, already = 0;
SCOPE.forEach(function (f) {
  if (!fs.existsSync(f)) { bad.push("फ़ाइल नहीं मिली: " + path.relative(ROOT, f)); return; }
  var s = fs.readFileSync(f, "utf8"), rel = path.relative(ROOT, f).split(path.sep).join("/"), n = 0;
  UNITS.forEach(function (u) {
    var nOld = count(s, u[0]), want = (EXPECT[u[0]] || {})[rel] || 0;
    if (nOld === 0 && want === 0) return;
    if (nOld === 0 && count(s, u[1]) >= want) { already++; return; }   /* पहले से नया */
    if (nOld !== want) { bad.push(rel + " : पुराना वाक्य " + nOld + " बार, अपेक्षा " + want + " : " + u[0].slice(0, 50)); return; }
    s = s.split(u[0]).join(u[1]); n += nOld;
  });
  if (n) plan.push([f, s, rel, n]);
});
Object.keys(EXPECT).forEach(function (k) { Object.keys(EXPECT[k]).forEach(function (rel) {
  if (SCOPE.map(function (f) { return path.relative(ROOT, f).split(path.sep).join("/"); }).indexOf(rel) < 0) bad.push("गिनती-सूची की फ़ाइल दायरे में नहीं: " + rel); }); });
if (bad.length) { console.log("[STOP] कुछ नहीं लिखा गया:\n  " + bad.slice(0, 12).join("\n  ")); process.exit(1); }
plan.forEach(function (p) { fs.writeFileSync(p[0], p[1]); done += p[3]; });
/* पहरा: पुराना नियम कहीं बचा? */
var OLD = ["नहीं तो ₹100", "बैज न हो तो ₹100", "बिना बैज परीक्षा देने पर", "बैज में मुफ़्त, नहीं तो"], left = [];
SCOPE.forEach(function (f) { var s = fs.readFileSync(f, "utf8");
  OLD.forEach(function (o) { if (s.indexOf(o) > -1) left.push(path.relative(ROOT, f) + " : " + o); }); });
if (left.length) { console.log("[STOP] पुराना नियम अब भी बचा:\n  " + left.slice(0, 12).join("\n  ")); process.exit(1); }
console.log("🏁 बदली फ़ाइलें " + plan.length + ", बदले वाक्य " + done + (already ? ", पहले से नए " + already : "") + "; दायरे में पुराना नियम (₹100 वाली परीक्षा) शून्य");
