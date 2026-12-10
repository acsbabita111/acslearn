/* ============================================================
   sudhar_courses_saaf.js v1.0 (10-Dec-2026, पैनल-ऑडिट v1.1)
   Founder का आदेश (10-Dec-2026): "https://acslearn.com/courses/hi/ इस पेज को भी सही कर दो। सभी फालतू शब्द को
   खतम करो। ... सिर्फ 1 बटन रहना है : भाषा कोर्स, हुनर कोर्स | भाषा छूने पर भाषा का ग्रुप दिखे। हुनर छूने पर हुनर
   ग्रुप दिखे। सभी भाषण को खतम करो। नया पेज नहीं तैयार करना, इस पेज को ही एडिट करो। सिर्फ 2 बटन, कोई भाषण नहीं।
   बड़ा-बड़ा कार्ड - साफ सुथरा कार्ड।"

   यह यंत्र courses/hi/index.html (वही पन्ना, वही पता) के बीच का हिस्सा बदलता है; ऊपर की पट्टी, मेन्यू, नीचे का हिस्सा,
   <head> (title, description, hreflang) वही रहते हैं। नया बीच का हिस्सा तीन फ़ाइलों से (परत-3):
     generator/data/courses_saaf/main.html   : दो बड़े बटन + भाषा-खंड (खोज, समूह) + हुनर-खंड
     generator/data/courses_saaf/saaf.css    : नया रूप (पुराने <style> के अंत में जुड़ता है)
     generator/data/courses_saaf/script.html : नया script (भाषा-परत PG_EN समेत, ताकि /courses/en/ भी इसी से बने)
   हटा: ऊपर का बड़ा भाषण-खंड (415, दावे, सफलता-सूत्र), सात टैब की पट्टी, "आपको क्या सीखना है" के तीन बटन, लंबे वाक्य,
   ⭐ लोकप्रिय भाषाएँ, गलियारा-बटन, डिप्लोमा-वाक्य, एकेडमिक/स्वरोजगार/नौकरी के पाँच टैब और उनके data-script।
   meta description का "एकेडमिक व नौकरी के कोर्स" हटा (वे अब इस पन्ने पर नहीं)।
   fail-closed: हर जगह ठीक एक बार मिले, वरना कुछ नहीं लिखा जाता। दोबारा चलाने पर बदलाव शून्य (निशान "courses-saaf v1.0")।
   चलाएँ: node generator/sudhar_courses_saaf.js [--check]
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.join(__dirname, "..");
const F = path.join(ROOT, "courses/hi/index.html");
const D = path.join(__dirname, "data", "courses_saaf");
const CHECK = process.argv.includes("--check");
const MARK = "courses-saaf v1.0";

let s = fs.readFileSync(F, "utf8");
const crlf = /\r\n/.test(s); if (crlf) s = s.replace(/\r\n/g, "\n");
const MAIN = fs.readFileSync(path.join(D, "main.html"), "utf8");
const CSS = fs.readFileSync(path.join(D, "saaf.css"), "utf8");
const JS = fs.readFileSync(path.join(D, "script.html"), "utf8");
if (s.indexOf(MARK) > -1) {
  /* दोबारा: तीनों टुकड़े पन्ने में हूबहू हों (data बदली हो, तो पन्ना बासी) */
  const stale = [MAIN, CSS, JS].filter(x => s.indexOf(x.trim()) < 0).length;
  if (stale) { console.log("⛔ courses/hi/index.html नए रूप में है पर generator/data/courses_saaf/ से मेल नहीं (" + stale + " टुकड़े)"); process.exit(1); }
  console.log("पहले से: courses/hi/index.html साफ़ रूप में है (data से मेल)"); process.exit(0);
}
if (CHECK) { console.log("FAIL: courses/hi/index.html पुराने रूप में (यह यंत्र चलाएँ)"); process.exit(1); }

let bad = 0;
function cut(startStr, endStr, neu, name, keepEnd) {
  const a = s.indexOf(startStr), b = a < 0 ? -1 : s.indexOf(endStr, a);
  if (a < 0 || b < 0 || s.indexOf(startStr, a + 1) > -1) { console.log("FAIL " + name + ": सीमा नहीं मिली/दो बार"); bad++; return; }
  s = s.slice(0, a) + neu + s.slice(keepEnd ? b : b + endStr.length);
  console.log("✓ " + name);
}
function rep(a, b, name) {
  const c = s.split(a).length - 1;
  if (c !== 1) { console.log("FAIL " + name + ": ×" + c); bad++; return; }
  s = s.replace(a, () => b); console.log("✓ " + name);
}
/* 1) बीच का content: <div id="coursesApp"> से पहले <style> तक */
cut('<div id="coursesApp">', "\n<style>\n/* courses content-CSS", MAIN.replace(/\n$/, "") + "\n", "बीच का हिस्सा (दो बटन + दो खंड)", true);
/* 2) नया CSS: पुराने content-<style> के अंत में */
rep(".toast.show{transform:translateX(-50%) translateY(0);opacity:1}\n</style>", ".toast.show{transform:translateX(-50%) translateY(0);opacity:1}\n" + CSS.replace(/\n$/, "") + "\n</style>", "नया रूप (CSS)");
/* 3) data-script: सिर्फ़ भाषा/हुनर की तीन फ़ाइलें; पुराना inline script → नया */
cut("<!-- data + render (4-tab", "\n\n  </main>",
  "<!-- data: भाषा-समूह और हुनर (courses_data.js), भाषा-खोज (bhasha_khoj_data.js + bhasha-khoj.js) -->\n" +
  '<script src="/assets/courses_data.js"></script>\n<script src="/assets/bhasha_khoj_data.js"></script>\n<script src="/assets/bhasha-khoj.js"></script>\n' +
  JS.replace(/\n$/, ""), "data-script + नया script", true);
/* 4) meta description: हटे टैब का ज़िक्र नहीं */
rep("साथ में हुनर, एकेडमिक व नौकरी के कोर्स।", "साथ में हुनर के कोर्स।", "description");
if (bad) { console.log("कुछ नहीं लिखा।"); process.exit(1); }
/* जाँच: हर inline script की syntax; पुराने टैब/भाषण के निशान शून्य */
for (const sc of (s.match(/<script>[\s\S]*?<\/script>/g) || [])) {
  const r = cp.spawnSync(process.execPath, ["--check"], { input: sc.replace(/^<script>/, "").replace(/<\/script>$/, ""), encoding: "utf8" });
  if (r.status !== 0) { console.log("FAIL syntax: " + (r.stderr || "").split("\n").slice(0, 3).join(" | ")); process.exit(1); }
}
const gone = ["h130-num", "formula-strip", "tab-bar", "raah-row", 'id="sec5"', 'id="sec1"', "bhPopular", "bhCorridors", "khandA", "सफलता का सूत्र", "/assets/udyam_data.js"].filter(x => s.replace(/<style\b[\s\S]*?<\/style>/g, "").indexOf(x) > -1);   /* पुराना CSS (बेकार नियम) रह सकता है, markup/script नहीं */
if (gone.length) { console.log("FAIL पुराने निशान बचे: " + gone.join(", ")); process.exit(1); }
if (crlf) s = s.replace(/\n/g, "\r\n");
fs.writeFileSync(F, s); console.log("✅ लिखा: courses/hi/index.html (साफ़ रूप v1.0)");
