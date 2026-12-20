/* ============================================================
   generator/build_udyam_kind.js v1.0 (19-Dec-2026, नया डैशबोर्ड-रूप चरण-2)
   हर उद्यम "सेवा" है, "वस्तु" है, या "दोनों" (s / v / b) — यह जानकारी पैनल की
   "🛒 मेरी उद्यम सूची" को चाहिए।
   एकमात्र घर (स्रोत): generator/data/udyam_game_src.html का window.UDY_KIND (उद्यम यात्रा वाला)।
   यह generator उसी से /assets/udyam_kind.js बनाता है। assets/udyam_kind.js को हाथ से न बदलें।
   जाँच: assets/udyam_data.js के हर उद्यम (ALL_SECTORS) का प्रकार s, v या b हो; सूची से बाहर का कोई कूट न हो।
   चलाना: node generator/build_udyam_kind.js          (लिखता है)
          node generator/build_udyam_kind.js --check  (सिर्फ़ जाँच: फ़ाइल स्रोत जैसी है?)
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const SRC = path.join(__dirname, "data", "udyam_game_src.html");
const OUT = path.join(ROOT, "assets", "udyam_kind.js");
const CHECK = process.argv.includes("--check");
const stop = (m) => { console.error("⛔ build_udyam_kind: " + m); process.exit(1); };

const src = fs.readFileSync(SRC, "utf8");
const m = src.match(/window\.UDY_KIND=(\{[^{}]*\});/);
if (!m) stop("स्रोत में window.UDY_KIND नहीं मिला");
const KIND = JSON.parse(m[1]);
const ALL = new Function(fs.readFileSync(path.join(ROOT, "assets", "udyam_data.js"), "utf8") + "\nreturn ALL_SECTORS;")();
const ns = new Set(ALL.map((u) => String(u.n)));
const bad = ALL.filter((u) => !/^[svb]$/.test(KIND[u.n] || "")).map((u) => u.n);
if (bad.length) stop("प्रकार (s/v/b) के बिना उद्यम: " + bad.slice(0, 8).join(", ") + (bad.length > 8 ? " ... कुल " + bad.length : ""));
const extra = Object.keys(KIND).filter((k) => !ns.has(k));
if (extra.length) stop("सूची से बाहर के कूट: " + extra.slice(0, 8).join(", "));
const keys = Object.keys(KIND).map(Number).sort((a, b) => a - b);
const body = keys.map((k) => '"' + k + '":"' + KIND[k] + '"').join(",");
const out = "/* /assets/udyam_kind.js — generator/build_udyam_kind.js से बना; हाथ से न बदलें.\n" +
  "   स्रोत: generator/data/udyam_game_src.html (window.UDY_KIND). s = सेवा, v = वस्तु, b = दोनों. उद्यम: " + keys.length + " */\n" +
  "window.UDY_KIND={" + body + "};\n";
const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : null;
if (CHECK) {
  if (cur !== out) stop("assets/udyam_kind.js स्रोत से मेल नहीं खाती. चलाएँ: node generator/build_udyam_kind.js");
  console.log("✅ build_udyam_kind --check: " + keys.length + " उद्यम, फ़ाइल स्रोत जैसी");
} else {
  if (cur === out) console.log("✅ build_udyam_kind: पहले से ताज़ा (" + keys.length + " उद्यम)");
  else { fs.writeFileSync(OUT, out); console.log("✅ build_udyam_kind: लिखी (" + keys.length + " उद्यम, " + out.length + " bytes)"); }
}
