#!/usr/bin/env node
/* dev_aidm_check.js v1.0 · 01-Dec-2026 — AI डिजिटल मास्टर पाठ-MD की अपनी जाँच (dev_dmt_check.js के ऊपर)।
   चलाओ: node generator/dev_aidm_check.js [--partial] <aidm-NNN.md ...>     उलटी-जाँच: --reverse
   जाँचें (हर पाठ):
   1. सूची से मिलान: lesson_id, h1_hi, slug, primary_search_intent_hi (एकमात्र घर aidm_path_suchi.js)।
   2. लंबी रेखा (— या –) कहीं नहीं (Founder-नियम: दिखने वाले लेख में लंबी रेखा नहीं)।
   3. बढ़ा-चढ़ाकर शब्द नहीं (जादुई, हॉलीवुड, मास्टरपीस, रातों-रात, पक्की कमाई...)।
   4. पहली पंक्ति "इस पाठ के बाद तुम बता पाओगे" · आख़िरी पंक्ति "अगला पाठ → पाठ N: <सूची का नाम>"।
   5. पाठ-चित्र: viewBox="0 0 800 800", सिर्फ़ ACS के 5 रंग (+ सफ़ेद), font-size 16 से कम नहीं।
   6. लिपि-नियम: कोष्ठक के बाहर Roman शब्द सिर्फ़ स्वीकृत सूची से (ब्रांड/संक्षेप)। बाक़ी Roman शब्द
      पहले देवनागरी, फिर कोष्ठक में: जैसे थंबनेल (thumbnail)।
   बिना --partial: ठीक 150 पाठ (aidm-001 … aidm-150) अनिवार्य। */
"use strict";
const fs = require("fs"), path = require("path");
const LIST = require("./data/aidm_path_suchi.js");
const HYPE = ["जादुई", "जादू", "चमत्कार", "हॉलीवुड", "मास्टरपीस", "साम्राज्य", "रातों-रात", "रातोंरात", "करोड़पति", "बेजोड़",
  "विश्वस्तरीय", "पक्की कमाई", "गारंटीड", "100% कमाई", "लाखों कमाएँ", "सम्मोहक", "धमाकेदार"];
const COLORS = new Set(["#0B1F3A", "#1565C0", "#F9A825", "#2E7D32", "#F5F7FA", "#FFFFFF", "#FFF", "NONE"]);
const ALLOW = new Set(("AI YouTube Shorts Short ChatGPT Gemini Instagram Reels Facebook WhatsApp Google Leonardo Runway ElevenLabs VN " +
  "PDF CTR SEO YPP CTA UPI OTP Wi-Fi ACS Studio Analytics ID URL Gmail Meta Android iPhone GB MB HD 4K FPS fps mm " +
  "A B Video Editor Business Live Premiere Pro Canva Pixabay Pexels Creative Commons Copyright Content ID Hindi " +
  "Partner Program Community Search Console Trends Keyword Planner Play Store App Store Bing ChatGPT's Pinterest X Threads Telegram " +
  "LinkedIn Moj Josh Sharechat ShareChat Snapchat Kinemaster KineMaster InShot CapCut Audacity DaVinci Resolve OBS " +
  "Microsoft Word Excel Docs Sheets Drive Photos Lens Calendar Keep Translate Pay PhonePe Paytm GPay Amazon Flipkart Meesho " +
  "Pixel Samsung Redmi Vivo Oppo Realme Jio Airtel MP3 MP4 JPG PNG WAV SRT CC TV Wi Fi RAM LED USB").split(/\s+/));
function fmval(fm, k) { const m = fm.match(new RegExp("^" + k + ":\\s*(.*)$", "m")); return m ? m[1].trim().replace(/^"|"$/g, "").trim() : ""; }
function checkOne(file, txt) {
  const fails = [];
  const base = path.basename(file);
  const m = base.match(/^aidm-(\d{3})\.md$/);
  if (!m) return ["फ़ाइल-नाम aidm-NNN.md नहीं: " + base];
  const n = parseInt(m[1], 10), E = LIST.LESSONS[n - 1];
  if (!E) return ["सूची में पाठ " + n + " नहीं"];
  const parts = txt.split("---"); const fm = parts[1] || ""; const body = parts.slice(2).join("---");
  if (fmval(fm, "lesson_id") !== "aidm-" + m[1]) fails.push("lesson_id बेमेल");
  if (fmval(fm, "h1_hi") !== E.t) fails.push("h1_hi सूची से बेमेल");
  if (fmval(fm, "title") !== E.t) fails.push("title सूची से बेमेल");
  if (fmval(fm, "slug") !== E.file.replace(/\.html$/, "")) fails.push("slug सूची से बेमेल");
  if (fmval(fm, "primary_search_intent_hi") !== E.q) fails.push("primary_search_intent_hi सूची से बेमेल");
  if (/[—–]/.test(txt)) fails.push("लंबी रेखा (— या –) मिली: " + (txt.match(/.{0,20}[—–].{0,20}/) || [""])[0]);
  HYPE.forEach(function (w) { if (txt.indexOf(w) > -1) fails.push("बढ़ा-चढ़ाकर शब्द: " + w); });
  const svgs = body.match(/<svg[\s\S]*?<\/svg>/g) || [];
  const plain = body.replace(/<svg[\s\S]*?<\/svg>/g, "");
  const firstPara = plain.replace(/^\s*#[^\n]*\n/, "").trim().split(/\n\s*\n/)[0] || "";
  if (firstPara.indexOf("**इस पाठ के बाद तुम बता पाओगे:**") !== 0) fails.push("पहली पंक्ति \"इस पाठ के बाद तुम बता पाओगे\" नहीं");
  const lastLine = plain.trim().split("\n").pop().trim();
  if (n < 150) {
    const want = "**अगला पाठ → पाठ " + (n + 1) + ": " + LIST.LESSONS[n].t + "**";
    if (lastLine !== want) fails.push("आख़िरी पंक्ति ग़लत (चाहिए: " + want + ")");
  } else if (lastLine.indexOf("**यह कोर्स का आख़िरी पाठ है") !== 0) fails.push("आख़िरी पाठ की आख़िरी पंक्ति ग़लत");
  svgs.forEach(function (sv) {
    if (sv.indexOf('viewBox="0 0 800 800"') < 0) fails.push("पाठ-चित्र 800x800 नहीं");
    (sv.match(/#[0-9A-Fa-f]{3,6}\b/g) || []).forEach(function (c) { if (!COLORS.has(c.toUpperCase())) fails.push("ACS-बाहर रंग: " + c); });
    (sv.match(/font-size="(\d+)"/g) || []).forEach(function (f) { if (parseInt(f.match(/\d+/)[0], 10) < 16) fails.push("चित्र में font < 16"); });
  });
  /* लिपि-नियम: कोष्ठक के बाहर Roman */
  const svgText = svgs.map(function (sv) { return (sv.match(/<text[^>]*>([^<]*)<\/text>/g) || []).map(function (t) { return t.replace(/<[^>]+>/g, " "); }).join(" "); }).join(" ");
  const scan = (plain + " " + svgText).replace(/\([^()]*\)/g, " ").replace(/`[^`]*`/g, " ");
  const bad = {};
  (scan.match(/[A-Za-z][A-Za-z0-9'’.\-]*/g) || []).forEach(function (w) {
    const ww = w.replace(/[.\-'’]+$/, "");
    if (!ALLOW.has(ww)) bad[ww] = (bad[ww] || 0) + 1;
  });
  const badList = Object.keys(bad);
  if (badList.length) fails.push("कोष्ठक के बाहर Roman शब्द (पहले देवनागरी लिखें): " + badList.slice(0, 12).join(", "));
  return fails;
}
function run(files, partial) {
  let failN = 0; const nums = [];
  files.forEach(function (f) {
    let txt; try { txt = fs.readFileSync(f, "utf8"); } catch (e) { console.log("FAIL पढ़ नहीं सका: " + f); failN++; return; }
    const r = checkOne(f, txt); const mm = path.basename(f).match(/(\d{3})/); if (mm) nums.push(+mm[1]);
    if (r.length) { failN++; console.log("FAIL " + path.basename(f) + ": " + r.join(" | ")); }
  });
  if (!partial) { for (let i = 1; i <= 150; i++) if (nums.indexOf(i) < 0) { console.log("FAIL पाठ " + i + " का MD नहीं"); failN++; } }
  return failN;
}
const argv = process.argv.slice(2);
if (argv[0] === "--reverse") {
  const good = fs.readFileSync(path.join(__dirname, "data", "aidm_lessons_md", "aidm-001.md"), "utf8");
  const f = "/x/aidm-001.md";
  const cases = [
    ["लंबी रेखा", good.replace("।", " — ।")],
    ["जादुई", good.replace("।", " जादुई।")],
    ["Roman शब्द", good.replace("**इस पाठ के बाद तुम बता पाओगे:**", "**इस पाठ के बाद तुम बता पाओगे:** thumbnail")],
    ["नाम बेमेल", good.replace(/^h1_hi: .*$/m, 'h1_hi: "कुछ और?"')],
    ["ग़लत रंग", good.replace('fill="#F5F7FA"', 'fill="#FF0000"')],
    ["आख़िरी पंक्ति", good.replace(/\*\*अगला पाठ → [^\n]*\*\*\s*$/, "**अगला पाठ → पाठ 9: ग़लत?**\n")]
  ];
  let ok = 0; if (checkOne(f, good).length) { console.log("❌ अच्छा पाठ ही FAIL: " + checkOne(f, good).join(" | ")); process.exit(1); }
  cases.forEach(function (c) { if (c[1] !== good && checkOne(f, c[1]).length) ok++; else console.log("❌ उलटी-जाँच नहीं पकड़ी: " + c[0]); });
  console.log((ok === cases.length ? "🏁" : "❌") + " उलटी-जाँच " + ok + "/" + cases.length);
  process.exit(ok === cases.length ? 0 : 1);
}
const partial = argv.indexOf("--partial") > -1;
const files = argv.filter(function (a) { return a !== "--partial"; });
if (!files.length) { console.log("FAIL कोई फ़ाइल नहीं"); process.exit(1); }
const fails = run(files, partial);
if (fails) { console.log("FAIL कुल " + fails); process.exit(1); }
console.log("PASS 🏁 dev_aidm_check: " + files.length + " पाठ" + (partial ? " (partial)" : ""));
