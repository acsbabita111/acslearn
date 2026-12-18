#!/usr/bin/env node
/* dev_join_docremove_check.js v1.0 (18-Dec-2026) : रजिस्ट्रेशन चरण-3 में "हटाएँ" (दस्तावेज़ हटाना) के बाद उम्र वाले डिब्बे सही रहें।
   दूसरे ऑडिट (17-Dec) की पकड़: join-login-bhasha v1.2 ने "हटाएँ" में window._toggleMinor = null जोड़ा था। _toggleMinor सिर्फ़
   चरण-3 के खाने बनाते समय बनता है (buildStep3Fields), दस्तावेज़ बनाते समय नहीं; इसलिए एक फ़ाइल हटाते ही 18 से कम वाले डिब्बे
   (अभिभावक की सहमति, अभिभावक के साथ सेल्फ़ी) 18+ वाले को भी दिखने लगते थे, और उम्र-नियम भूमिका बदलने तक टूटा रहता था।
   live पन्ने (GitHub main 4f0a2b24) में भी यही होल था (वहाँ "हटाएँ" के बाद उम्र-नियम बुलाया ही नहीं जाता था)। सुधार: "हटाएँ" डिब्बे
   दोबारा बनाकर उम्र-नियम बुलाता है, उसे मिटाता नहीं। यह होल उस "हटाएँ" में है जो डिब्बे दोबारा बनने (भूमिका या स्तर बदलकर चरण-3
   फिर आने) के बाद चुनी फ़ाइल के साथ बनता है; robot वही रास्ता चलता है।
   यह robot असली join.html को jsdom में चलाता है (dev_panel_i18n_check.js के वही क़दम), Intern भूमिका (उम्र-खाना + 18 से कम वाले
   दो दस्तावेज़) के चरण-3 तक जाता है, एक दस्तावेज़ चुनकर "हटाएँ" दबाता है, और जाँचता है:
     D1 18+ (जन्मतिथि 1990): हटाने से पहले और बाद, अभिभावक वाले दोनों डिब्बे छिपे; उम्र-नियम (_toggleMinor) बना रहे;
     D2 18 से कम (जन्मतिथि 2011, Intern 14+): हटाने से पहले और बाद, अभिभावक वाले दोनों डिब्बे दिखें;
     D3 हटाई गई फ़ाइल सच में हटी (डिब्बा फिर ख़ाली), कोई JS त्रुटि नहीं।
   चलाना (repo-root से):  node generator/dev_join_docremove_check.js [दूसरी join.html का पथ]
   (दूसरा पथ देने पर वही जाँच उस फ़ाइल पर: पुरानी फ़ाइल पर robot FAIL देता है।) exit 0 = सब पास। */
"use strict";
const fs = require("fs"), path = require("path");
const P1 = require("./dev_panel_i18n_check.js");
const { openPage, settle, click, roleList, HJ, joinStep1, joinOtp, joinRole, joinRules, joinStep3 } = P1;
const ALT = process.argv[2] ? fs.readFileSync(path.resolve(process.argv[2]), "utf8") : null;
let pass = 0, fail = 0;
function ok(c, m) { if (c) pass++; else fail++; console.log((c ? "  ok   " : "  FAIL ") + m); return c; }
const GUARD = ["doc_guardian_consent", "doc_guardian_selfie"];
function boxes(c) { const o = {}; c.d.querySelectorAll("#documentsContainer .docBox").forEach((b) => { o[b.getAttribute("data-docid")] = b; }); return o; }
const shown = (b) => !!b && b.style.display !== "none";
async function runCase(minor) {
  const tag = minor ? "D2 18 से कम" : "D1 18+";
  const c = await openPage("join.html", Object.assign({ handlers: Object.assign({}, HJ) }, ALT ? { transform: () => ALT } : {}));
  const rl = roleList().find((r) => r.key === "hq_intern") || roleList().find((r) => /intern/.test(r.key));
  await joinStep1(c, minor ? { minor: true } : {}); await joinOtp(c); await joinRole(c, rl); await settle(c);
  ok(await joinRules(c) && c.d.getElementById("panel3").classList.contains("active"), tag + ": " + rl.key + " के चरण-3 तक पहुँचे");
  await joinStep3(c, rl, false); await settle(c);
  /* "हटाएँ" का वह बटन जिसमें होल था, तब बनता है जब चरण-3 के डिब्बे पहले से चुनी फ़ाइलों के साथ दोबारा बनते हैं: यहाँ वही रास्ता
     (← पिछला, दूसरे स्तर का Intern, नियम फिर से, चरण-3 फिर बना; चुनी फ़ाइलें बची रहती हैं) */
  const rl2 = roleList().find((r) => r.key === "zm_intern") || rl;
  click(c, c.d.getElementById("back2Btn")); await settle(c);
  await joinRole(c, rl2); await settle(c);
  ok(await joinRules(c) && c.d.getElementById("panel3").classList.contains("active"), tag + ": ← पिछला, " + rl2.key + " चुना, चरण-3 फिर बना");
  let B = boxes(c);
  ok(!!B.doc_photo && !!B.doc_photo.querySelector(".docRemoveBtn"), tag + ": पहले चुनी फ़ोटो दोबारा बने डिब्बे में बची है (\"हटाएँ\" के साथ)");
  ok(GUARD.every((id) => !!B[id]) && GUARD.every((id) => shown(B[id]) === minor), tag + ": हटाने से पहले अभिभावक वाले दोनों डिब्बे " + (minor ? "दिखते" : "छिपे") + " हैं");
  /* चरण-3 के क़दम (joinStep3) हर दिखते डिब्बे में फ़ाइल चुन चुके होते हैं; फ़ोटो वाला डिब्बा ख़ाली हो, तो यहाँ चुनी जाती है */
  const photo = B.doc_photo, inp = photo && photo.querySelector("input[type=file]");
  if (!ok(!!photo, tag + ": अपना फ़ोटो वाला डिब्बा मिला")) { c.dom.window.close(); return; }
  if (inp && !photo.querySelector(".docRemoveBtn")) {
    Object.defineProperty(inp, "files", { configurable: true, value: [new c.w.File([new Uint8Array(2000)], "me.jpg", { type: "image/jpeg" })] });
    inp.dispatchEvent(new c.w.Event("change")); await settle(c); await new Promise((r) => setTimeout(r, 150)); await settle(c);
  }
  B = boxes(c);
  const rm = B.doc_photo && B.doc_photo.querySelector(".docRemoveBtn");
  if (!ok(!!rm, tag + ": फ़ोटो चुनने के बाद \"हटाएँ\" बटन दिखा")) { c.dom.window.close(); return; }
  click(c, rm); await settle(c);
  B = boxes(c);
  ok(GUARD.every((id) => !!B[id] && shown(B[id]) === minor), tag + ": \"हटाएँ\" के बाद भी अभिभावक वाले दोनों डिब्बे " + (minor ? "दिखते" : "छिपे") + " हैं" +
    " [" + GUARD.map((id) => id + "=" + (B[id] ? (shown(B[id]) ? "दिखा" : "छिपा") : "नहीं")).join(", ") + "]");
  ok(typeof c.w._toggleMinor === "function", tag + ": उम्र-नियम (_toggleMinor) \"हटाएँ\" के बाद भी बना है");
  ok(!!B.doc_photo && !B.doc_photo.querySelector(".docRemoveBtn") && !B.doc_photo.classList.contains("filled"), "D3 " + tag + ": हटाई गई फ़ाइल सच में हटी (फ़ोटो वाला डिब्बा फिर ख़ाली)");
  ok(!c.errors.length, "D3 " + tag + ": कोई JS त्रुटि नहीं" + (c.errors.length ? " (" + c.errors.slice(0, 2).join(" | ") + ")" : ""));
  c.dom.window.close();
}
(async function () {
  const t0 = Date.now();
  console.log("dev_join_docremove_check v1.0 : " + (ALT ? "दी गई फ़ाइल " + process.argv[2] : "join.html"));
  try { await runCase(false); await runCase(true); } catch (e) { fail++; console.log("  FAIL robot रुका: " + (e && e.stack || e)); }
  console.log("\nजाँचें: पास " + pass + " · FAIL " + fail + " · समय " + Math.round((Date.now() - t0) / 1000) + " सेकंड");
  console.log(fail ? "⛔ dev_join_docremove_check v1.0 : FAIL" : "🏁 dev_join_docremove_check v1.0 : \"हटाएँ\" के बाद उम्र वाले डिब्बे सही पास");
  process.exit(fail ? 1 : 0);
})();
