/* ============================================================
   lib_slip_guard.js v1.0 (13-Dec-2026, लावारिस-पन्ना सुधार) : साझा पहरा
   काम: कोई भी पन्ना-generator किसी redirect-पर्ची के ऊपर असली पन्ना न लिख दे।
   पर्ची = build_moved_stubs.js का बनाया पन्ना (उसमें "ACS redirect-पर्ची v2" का निशान होता है)।
   क्यों: कालालिसुत के छह पन्ने अब ग्रीनलैंडिक की पर्ची हैं। build_specials, build_lipi_pages,
   build_bolo_shabd और build_workbook दोबारा चलें, तो वे पर्ची मिटाकर पुराना जुड़वाँ पन्ना लौटा देते।
   अब हर generator लिखने से पहले isSlip() पूछता है; पर्ची हो तो वह पन्ना छोड़ देता है।
   पर्ची हटानी हो, तो पहले उसे generator/data/moved_pages.js से निकालें और फ़ाइल मिटाएँ।
   जाँच-यंत्र (dev_brief_check, dev_lipi_check, dev_workbook_check) twinSlip() से पर्ची वाली भाषा पहचानते हैं:
   वे पूरे पन्ने की जाँच छोड़कर सिर्फ़ यह जाँचते हैं कि पर्ची ठीक मुख्य भाषा के उसी पन्ने पर जाती है।
   ============================================================ */
"use strict";
const fs = require("fs");
const MARK = "ACS redirect-पर्ची v2";
function isSlip(file) {
  try { return fs.readFileSync(file, "utf8").slice(0, 400).indexOf(MARK) > -1; } catch (e) { return false; }
}
/* पर्ची किस पते पर भेजती है (meta-refresh का पता); पर्ची न हो तो null */
function slipTarget(file) {
  if (!isSlip(file)) return null;
  const m = /http-equiv="refresh" content="0; url=([^"]+)"/.exec(fs.readFileSync(file, "utf8"));
  return m ? m[1] : null;
}
/* जाँच-यंत्रों के लिए: जुड़वाँ भाषा (generator/data/seo_twins.js) का यह पन्ना पर्ची है और ठीक मुख्य भाषा के उसी पन्ने पर भेजता है?
   sub = "" (मुखपृष्ठ) या "brief/", "lipi/", "workbook/" आदि। लौटाता: null (पर्ची नहीं) · true (सही पर्ची) · false (ग़लत पर्ची) */
function twinSlip(root, slug, sub) {
  const path = require("path"), f = path.join(root, "courses/hi/bhasha", slug, sub, "index.html");
  if (!isSlip(f)) return null;
  const TW = require("./data/seo_twins.js");
  return !!TW[slug] && slipTarget(f) === "/courses/hi/bhasha/" + TW[slug] + "/" + sub;
}
module.exports = { isSlip, slipTarget, twinSlip, MARK };
