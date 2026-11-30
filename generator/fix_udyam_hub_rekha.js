#!/usr/bin/env node
/* ============================================================
   fix_udyam_hub_rekha.js v1.0 (परत-4 का एक-बार वाला सुधार) · 30-Nov-2026 रात
   Founder ने /udyam/ का प्रिंट भेजा: शीर्षक में "950+" और पाठ में लंबी रेखा (—)।
   यह यंत्र दो पन्नों को एक बार साफ़ करता है:
     /udyam/index.html और /en/industries/index.html
   1. ऊपर का शीर्षक, description और "नीचे … उद्यमों में से" वाली पंक्ति: "950+" की जगह असली गिनती
      (आगे यह गिनती build_udyam_suchi.js v1.4 हर दौड़ में data से मिलाता है)।
   2. पढ़ने वाले पाठ से लंबी रेखा: HTML पर lib_nodash.js का noDashHtml;
      script के भीतर के दिखने वाले वाक्य (राज्य-आयोग के नाम, संदेश, दूतावास-पंक्ति) नीचे की सूची से, गिनकर।
   3. English पन्ने की STATE_PSC सूची की 5 बिगड़ी पंक्तियाँ ("लोक वा आयोग", "रल", "जम्मू and कश्मीर")
      हिंदी पन्ने की सही पंक्तियों से (इनके बिना केरल और जम्मू-कश्मीर चुनने पर कुछ नहीं दिखता था)।
   दोबारा चलाना सुरक्षित: पहले से साफ़ पन्ना = कुछ नहीं बदलता (exact-state; गिनती न मिले तो रुकता है)।
   चलाना: node generator/fix_udyam_hub_rekha.js   फिर   node generator/build_udyam_suchi.js
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const { noDashHtml } = require("./lib_nodash.js");
const stop = (m) => { console.error("⛔ fix_udyam_hub_rekha: " + m); process.exit(1); };
const N = new Function(fs.readFileSync(path.join(ROOT, "assets/udyam_data.js"), "utf8") + ";return ALL_SECTORS;")().length;
const NF = N.toLocaleString("en-IN");

/* एक बदलाव: ठीक cnt बार मिलना चाहिए; पहले से हो चुका हो (to मौजूद, from नहीं) तो छोड़ो */
function rep(s, from, to, cnt, nm) {
  const c = s.split(from).length - 1;
  if (c === 0 && s.includes(to)) return s;
  if (c !== cnt) stop(nm + ": «" + from.slice(0, 60) + "» " + c + " बार मिला, चाहिए " + cnt);
  return s.split(from).join(to);
}
function scripts(s, fn) {   /* script के भीतर के वाक्य: ये टुकड़े पूरे पन्ने में सिर्फ़ script में हैं, इसलिए पूरे पन्ने पर गिनती */
  return fn(s);
}

/* ---------- हिंदी पन्ना ---------- */
function hindi(s) {
  const P = "udyam/index.html";
  s = rep(s, "<title>उद्यम — 950+ उद्यम, स्वरोजगार से सरकारी नौकरी तक | Applied Computer School™</title>",
    "<title>उद्यम केंद्र: " + NF + " उद्यम, स्वरोजगार से सरकारी नौकरी तक | Applied Computer School™</title>", 1, P);
  s = rep(s, '<meta property="og:title" content="उद्यम — 950+ उद्यम, स्वरोजगार से सरकारी नौकरी तक | Applied Computer School™"/>',
    '<meta property="og:title" content="उद्यम केंद्र: ' + NF + ' उद्यम, स्वरोजगार से सरकारी नौकरी तक | Applied Computer School™"/>', 1, P);
  s = rep(s, 'content="ACS उद्यम केंद्र — 950+ उद्यम, 24 मास्टर-समूह। स्वरोजगार, सरकारी नौकरी, प्राइवेट नौकरी व स्थानीय नौकरी — हर रास्ता एक जगह।"',
    'content="ACS उद्यम केंद्र: ' + NF + ' उद्यम, 24 सेक्टर। स्वरोजगार, सरकारी नौकरी, प्राइवेट नौकरी, स्थानीय नौकरी और विदेश में नौकरी: हर रास्ता एक जगह।"', 2, P);
  s = rep(s, "नीचे 950+ उद्यमों में से अपना चुनें।", "नीचे " + NF + " उद्यमों में से अपना चुनें।", 1, P);
  s = scripts(s, (js) => {
    js = rep(js, "'<option value=\"\">— जिला चुनें (District) —</option>'", "'<option value=\"\">जिला चुनें (District)</option>'", 1, P);
    js = rep(js, "extra:'—'", "extra:'दर्ज नहीं'", 8, P);
    js = rep(js, "' भारतीय दूतावास — '", "' भारतीय दूतावास: '", 1, P);
    js = rep(js, "'Embassy of India / High Commission — '", "'Embassy of India / High Commission: '", 1, P);
    js = rep(js, '"पहले अपना ईमेल verify करें — verification link भेज दी गई।"', '"पहले अपना ईमेल verify करें। verification link भेज दी गई है।"', 1, P);
    js = rep(js, '"Login नहीं हो पाया — दोबारा कोशिश करें।"', '"Login नहीं हो पाया। दोबारा कोशिश करें।"', 1, P);
    js = rep(js, '"OTP ग़लत — "+d.attemptsLeft+" कोशिश बची।"', '"OTP ग़लत है। "+d.attemptsLeft+" कोशिश बची।"', 1, P);
    js = rep(js, '"3 ग़लत — "+(d.hoursLeft||12)+" घंटे बाद दोबारा।"', '"3 बार ग़लत। "+(d.hoursLeft||12)+" घंटे बाद दोबारा।"', 1, P);
    js = rep(js, '"OTP ख़त्म — दोबारा भेजें।"', '"OTP ख़त्म हो गया। दोबारा भेजें।"', 1, P);
    js = rep(js, '"थोड़ी देर रुकें — दोबारा "+fmt(d.secondsLeft)+" बाद।"', '"थोड़ी देर रुकें। दोबारा "+fmt(d.secondsLeft)+" बाद।"', 1, P);
    js = rep(js, '"OTP जाँच नहीं हो पाई — दोबारा कोशिश करें।"', '"OTP जाँच नहीं हो पाई। दोबारा कोशिश करें।"', 1, P);
    js = rep(js, '"आपने दूसरी जगह login किया — यह session बंद किया गया।"', '"आपने दूसरी जगह login किया। यह session बंद किया गया।"', 1, P);
    return pscNames(js, P);
  });
  return s;
}
/* राज्य-आयोग के नाम: "BPSC — बिहार लोक सेवा आयोग" → "BPSC: बिहार लोक सेवा आयोग" (सिर्फ़ STATE_PSC सूची में) */
function pscNames(js, P) {
  const a = js.indexOf("const STATE_PSC = {");
  if (a < 0) return js;
  const b = js.indexOf("};", a);
  const blk = js.slice(a, b), re = /name:'([^'—]*?) — ([^'—]*?)'/g;
  const n = (blk.match(re) || []).length;
  const all = (blk.match(/name:'/g) || []).length;
  if (all !== 30 || n > all) stop(P + ": STATE_PSC में नाम " + all + " (चाहिए 30), रेखा वाले " + n);
  return js.slice(0, a) + blk.replace(re, "name:'$1: $2'") + js.slice(b);
}

/* ---------- English पन्ना ---------- */
function english(s, hiFixed) {
  const P = "en/industries/index.html";
  s = rep(s, '<meta name="description" content="ACS Enterprises: 950+ enterprise opportunities, self-employment, government jobs, private jobs and local jobs."/>',
    '<meta name="description" content="ACS Enterprises: ' + NF + ' enterprise opportunities, self-employment, government jobs, private jobs and local jobs."/>', 1, P);
  s = rep(s, "<title>Enterprises: 950+ Enterprise Opportunities | Applied Computer School</title>",
    "<title>Enterprises: " + NF + " Enterprise Opportunities | Applied Computer School</title>", 1, P);
  s = rep(s, "Choose from 950+ enterprises below.", "Choose from " + NF + " enterprises below.", 1, P);
  /* STATE_PSC की 5 बिगड़ी पंक्तियाँ: हिंदी पन्ने की (रेखा-सुधार के बाद वाली) सही पंक्तियों से */
  const hiLine = (key) => { const m = hiFixed.match(new RegExp("^\\s*'" + key + "': \\{name:.*\\},$", "m")); if (!m) stop("हिंदी पन्ने में " + key + " की पंक्ति नहीं"); return m[0].trim(); };
  for (const [bad, key] of [["बिहार", "बिहार"], ["उत्तर प्रदेश", "उत्तर प्रदेश"], ["महाराष्ट्र", "महाराष्ट्र"], ["रल", "केरल"], ["जम्मू and कश्मीर", "जम्मू और कश्मीर"]]) {
    const re = new RegExp("^(\\s*)'" + bad + "': \\{name:.*\\},$", "m"), m = s.match(re), good = hiLine(key);
    if (!m) { if (!s.includes(good)) stop(P + ": STATE_PSC में «" + bad + "» की पंक्ति नहीं"); continue; }
    if (bad === key && !/लोक वा आयोग/.test(m[0])) continue;
    s = s.replace(re, (x, sp) => sp + good);
  }
  s = scripts(s, (js) => {
    js = rep(js, "'<option value=\"\">— Select District —</option>'", "'<option value=\"\">Select District</option>'", 1, P);
    js = rep(js, "extra:'—'", "extra:'not listed'", 8, P);
    js = rep(js, "' Indian Embassy — '", "' Indian Embassy: '", 1, P);
    js = rep(js, "'Embassy of India / High Commission — '", "'Embassy of India / High Commission: '", 1, P);
    return pscNames(js, P);
  });
  return s;
}

const PH = path.join(ROOT, "udyam", "index.html"), PE = path.join(ROOT, "en", "industries", "index.html");
const h0 = fs.readFileSync(PH, "utf8"), e0 = fs.readFileSync(PE, "utf8");
const h1 = noDashHtml(hindi(h0));
const e1 = noDashHtml(english(e0, h1));
for (const [P, a, b] of [[PH, h0, h1], [PE, e0, e1]]) {
  const nm = path.relative(ROOT, P);
  if (a === b) console.log("✅ पहले जैसा (पहले से साफ़): " + nm);
  else { fs.writeFileSync(P, b); console.log("✅ लिखा: " + nm + " (" + a.length + " → " + b.length + " अक्षर)"); }
}
console.log("🏁 fix_udyam_hub_rekha v1.0 (" + NF + " उद्यम). अब चलाएँ: node generator/build_udyam_suchi.js");
