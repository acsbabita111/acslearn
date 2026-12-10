/* sudhar_init_ek_baar.js v1.0 (10-Dec-2026, Panel Audit v1.1)
   होल: उद्यम-पन्ने (हिंदी /udyam/ और English /en/industries/) का शुरुआती काम दो बार चलता था।
   script पन्ने के अंत में है: पहले सीधे चलता, फिर DOMContentLoaded पर दोबारा।
   नतीजा: राज्य की सूची 36 की जगह 72, राज्य-आयोग 30 की जगह 60, दूतावास 65 की जगह 130 (हर नाम दो बार)।
   इलाज: शुरुआत एक ही बार (पहरा-चर), पन्ना पहले से तैयार हो तो सीधे, वरना DOMContentLoaded पर।
   एक बार लगता है (निशान देखकर), दोबारा चलाने पर कुछ नहीं बदलता।
   चलाओ: node generator/sudhar_init_ek_baar.js   |   जाँच: node generator/sudhar_init_ek_baar.js --check */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const CHECK = process.argv.includes("--check");
const MARK = "/* init-ek-baar v1.0 (generator/sudhar_init_ek_baar.js) */";
const PAGES = ["udyam/index.html", "en/industries/index.html"];
/* पुराना ढाँचा: DOMContentLoaded में 4 काम, फिर वही 4 काम सीधे (हिंदी में 2 space, English में 1 space) */
const OLD = /document\.addEventListener\('DOMContentLoaded',function\(\)\{\n( {1,2})initStateDropdowns\(\);\n\1initStateJobDropdown\(\);\n\1initEmbassyDropdown\(\);\n\1renderSectors\(\);\n\}\);\ninitStateDropdowns\(\);\ninitStateJobDropdown\(\);\ninitEmbassyDropdown\(\);\nrenderSectors\(\);\n/g;
const NEW = MARK + "\n" +
  "var __acsInitDone=false;\n" +
  "function __acsInitOnce(){ if(__acsInitDone) return; __acsInitDone=true; initStateDropdowns(); initStateJobDropdown(); initEmbassyDropdown(); renderSectors(); }\n" +
  "if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',__acsInitOnce); } else { __acsInitOnce(); }\n";
let fails = 0, wrote = 0, same = 0;
for (const rel of PAGES) {
  const F = path.join(ROOT, rel);
  let s = fs.readFileSync(F, "utf8");
  const crlf = /\r\n/.test(s); if (crlf) s = s.replace(/\r\n/g, "\n");
  if (s.indexOf(MARK) > -1) {
    const n = (s.match(/__acsInitDone=true/g) || []).length;
    if (n !== 1 || OLD.test(s)) { fails++; console.log("  ⛔ " + rel + ": निशान है पर ढाँचा अधूरा"); }
    OLD.lastIndex = 0; same++; continue;
  }
  if (CHECK) { fails++; console.log("  ⛔ --check: सुधार नहीं लगा: " + rel); continue; }
  const m = s.match(OLD) || [];
  OLD.lastIndex = 0;
  if (m.length !== 1) { fails++; console.log("  ⛔ " + rel + ": पुराना दो-बार ढाँचा " + m.length + " बार मिला (चाहिए 1)"); continue; }
  let t = s.replace(OLD, NEW);
  OLD.lastIndex = 0;
  if (crlf) t = t.replace(/\n/g, "\r\n");
  fs.writeFileSync(F, t); wrote++; console.log("  ✅ लिखा: " + rel);
}
if (fails) { console.log("⛔ sudhar_init_ek_baar: " + fails + " FAIL"); process.exit(1); }
console.log("🏁 sudhar_init_ek_baar v1.0: लिखे " + wrote + ", पहले से " + same);
