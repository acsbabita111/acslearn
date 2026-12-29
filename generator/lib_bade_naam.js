/* lib_bade_naam.js v1.0 · 29-Dec-2026: "बड़े नाम" और "बाज़ार" के नियम का एक घर (build_bade_naam.js, build_udyam_24.js, build_udyam_intro_pages.js, dev_bade_naam_check.js)
   सेक्टर की साझा सूची किसी उद्यम पर नहीं लगती। हर उद्यम पर या तो उसकी अपनी सूची, या कुछ नहीं। */
"use strict";
const fs = require("fs"), path = require("path"), ROOT = path.join(__dirname, "..");
const SUCHI = require("./data/udyam_bade_naam.js");
const A = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/udyam_data.js"), "utf8").match(/ALL_SECTORS\s*=\s*(\[[\s\S]*?\]);/)[1]);
const U = {}; for (let i = 1; i <= 24; i++) { const m = require("./data/udyam_intro_mg" + String(i).padStart(2, "0") + ".js"); Object.assign(U, m.UDYAM_INTRO || m); }
const MOOL = { 116: 1 };   /* इस्पात-ढाँचा वेल्डिंग: सेक्टर-3 की इस्पात वाली सूची असल में इसी उद्यम के लिए बनी थी */
const suchiOf = (n) => SUCHI.find((g) => g.udyam.indexOf(+n) >= 0) || null;
/* उद्यम के अपने लिखे हिस्से (किसी सेक्टर से उधार नहीं) */
const apna = (n, key) => { const u = U[n]; return !!(MOOL[n] || (u && u.parts && u.parts[key] && !u.saajha_srot)); };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const li = (a) => a.map((s) => '<li>' + s + "</li>").join("");
const srot = (g) => g.srot.map((s) => '<a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + "</a>").join(", ");
const htmlHi = (g) => "<p>" + g.hi + " के धंधे के कुछ जाने-माने नाम। यह रैंकिंग नहीं है।</p>\n" + '<ol class="udy-leadlist" style="padding-left:34px">' + li(g.naam.map((x) => "<b>" + esc(x[0]) + "</b> (" + esc(x[1]) + ")")) + "</ol>\n" + '<p class="udy-note">नाम यहाँ से लिए: ' + srot(g) + "। जाँच: " + g.janch + "।</p>";
const htmlEn = (g) => "<p>Some well-known names in " + g.en + ". This is not a ranking.</p>\n<ol>" + li(g.naam.map((x) => esc(x[1]))) + "</ol>\n<p class=\"u4small\">Names taken from: " + srot(g) + ". Checked: December 2026.</p>";
module.exports = { ROOT, A, U, SUCHI, MOOL, suchiOf, apna, htmlHi, htmlEn };
