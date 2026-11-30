#!/usr/bin/env node
/* ============================================================
   generator/build_suchi.js v2.0 (29-Nov-2026, खेप S-3) : पूरी साइट की एक नंबर-कतार का छोटा रूप बनाना (परत-4)
   बनाता है: assets/suchi_data.js  (कतार के सब U-नंबर, हर एक का प्रकार V/S/D; दूसरे नाम; पक्के सरकारी नंबर)
   स्रोत और नियम: generator/lib_suchi.js के ऊपर लिखे हैं।
   चलाना:  node generator/build_suchi.js           (बनाओ; पहले पूरी जाँच, एक भी ग़लती = कुछ नहीं लिखा जाता)
           node generator/build_suchi.js --check   (सिर्फ़ जाँचो कि assets/suchi_data.js ताज़ा है)
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const S = require("./lib_suchi.js");
const ROOT = (function () { const i = process.argv.indexOf("--root"); return i > -1 ? path.resolve(process.argv[i + 1]) : path.join(__dirname, ".."); })();
const CHECK = process.argv.indexOf("--check") > -1;
const D = S.load(ROOT), bad = S.audit(D, null);
if (bad.length) { console.log("⛔ build_suchi: data में " + bad.length + " ग़लती:"); bad.slice(0, 30).forEach((m) => console.log("   • " + m)); process.exit(1); }
const want = S.outText(D), f = path.join(ROOT, S.F_OUT), X = S.derive(D);
let now = null; try { now = fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n"); } catch (e) {}
const say = X.ginti.kul + " नंबर (छपे " + X.ginti.chhape + ", पन्ना बाक़ी " + X.ginti.baki + "), दूसरे नाम " + X.ginti.upnaam + ", पक्के सरकारी नंबर " + X.ginti.kod;
if (CHECK) {
  if (now !== want) { console.log("❌ --check: " + S.F_OUT + " बासी है। चलाएँ: node generator/build_suchi.js"); process.exit(1); }
  console.log("🏁 --check पास: " + S.F_OUT + " ताज़ा है (" + say + ")"); process.exit(0);
}
if (now === want) console.log("= " + S.F_OUT + " पहले से ताज़ा (" + say + ")");
else { fs.writeFileSync(f, want, "utf8"); console.log("✅ " + S.F_OUT + " बनी (" + say + ", " + Buffer.byteLength(want) + " bytes)"); }
