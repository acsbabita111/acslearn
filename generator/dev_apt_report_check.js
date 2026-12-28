/* ════════════════════════════════════════════════════════════
   generator/dev_apt_report_check.js v2.3 · 23-Dec-2026 (dev-tool, browser पर कभी नहीं जाती)
   website zip V3.3 (apt-session.js v2.34) और server zip v1.20। v2.3: T1, T2, T3 (तीसरा ऑडिट, UDV4-01 से 03)। ChatGPT संयुक्त ऑडिट 22-Dec: UDV2-01, 02, 07, 08, 09; पुनः ऑडिट 23-Dec: UDV3-03, 04, 07।
   Founder 22-Dec-2026: "करियर रिपोर्ट में सेक्टर के नाम नहीं; 5 उद्यम के नाम, और हर उद्यम किस सेक्टर से है।"
   असली करियर-पन्ना (हर भाषा का aptitude-test.html, उसकी अपनी स्क्रिप्टें, असली assets/apt-session.js) jsdom में खुलता है।
   भुगतान-फ़ाइल (apt-pay.js, Firebase) की जगह एक नक़ली ACS_APT_PAY। उद्यम और सेक्टर असली सूची (assets/udyam_data.js) से।
   जाँचें (14 भाषाएँ):
     अ. पुराना server (जवाब में "rep" नहीं; zip v1.16, या पुरानी परीक्षा):
       R1  नतीजे में सबसे ऊपर "आपके लिए उद्यम", 5 पंक्तियाँ, रुचि के घटते क्रम में (फ़ोन के गिने)
       R2  हर पंक्ति में नाम, उसका ACS कोड ("U" और चार अंक), फिर "सेक्टर: (नाम)"; सेक्टर वही जो उद्यम-सूची में उस उद्यम का है
       R3  कोर्स वाला उद्यम अपने अंक की जगह पर ही; R4  कम अंक वाला और सूची के बाहर का नंबर नहीं दिखता
       R5  नतीजे के पन्ने पर सेक्टर के अंकों की कोई सूची नहीं
       R6  सेव होने वाला पाठ पुराने रूप में (उद्यम, फिर सेक्टर के अंक): पुराना server इन्हीं से जाँचता है
     ब. नया server (जवाब में "rv": 2 और "rep": server का पक्का रूप; zip v1.18):
       N1  नतीजे की पंक्तियाँ server के रूप से: नाम, ACS कोड और सेक्टर वही जो server ने भेजे (फ़ोन कुछ नहीं बनाता); क्रम server का
       N2  फ़ोन जो पाठ भेजता है, वह सिर्फ़ "मेल वाला पाठ" है: server के गिने सेक्टर-अंक, पुराने रूप में; उसमें फ़ोन का लिखा कोई
           उद्यम-नाम नहीं। पुराना server (zip v1.16, फ़ाइल दी जाए तो) इसे पास करता है (UDV2-09: पीछे जाने पर रिपोर्ट नहीं रुकती)।
       N3  सेव के बाद Print और WhatsApp में वही पाठ जो server ने लौटाया (फ़ोन का भेजा पाठ नहीं)
       N4  "पिछला नतीजा" कार्ड दूसरे फ़ोन पर (फ़ोन में कुछ नहीं रखा): server का वही रूप, कोड के साथ; सेक्टर के अंक नहीं
       N5  5 से कम उद्यम (3): उतनी ही पंक्तियाँ, और संख्या साफ़ लिखी; N6  कोई उद्यम नहीं: साफ़ वाक्य, सेव का बटन नहीं,
           server को कोई सेव-माँग नहीं; N7  बिगड़ा रूप (कोड ग़लत): पन्ना उसे नहीं मानता, कुछ नहीं गढ़ता
       N8  नई परीक्षा (rv 2) का कार्ड, पर रूप नहीं आया: "server से जवाब नहीं मिला", सेव का बटन नहीं
     स. R8 पुरानी परीक्षा का "पिछला नतीजा" कार्ड: इसी फ़ोन के उद्यम और पुराने रूप की रिपोर्ट;
        R9 पुराना रखा नतीजा (m के बिना): कोई ग़लती नहीं; R10 दूसरी भाषा के पन्ने पर हिंदी नहीं
   सीधी जाँचें (jsdom के बिना भी): S1 से S13।
   चलाना: ACS_JSDOM=<jsdom का पता> node generator/dev_apt_report_check.js [पुराने server (v1.16) की index.js]
          ACS_JSDOM न दिया जाए, तो सिर्फ़ सीधी जाँचें चलती हैं (यह साफ़ लिखा जाता है)।
          नए server (v1.18) की अपनी जाँचें server zip के रोबोट करते हैं (dev_apt_udyam_check, dev_apt_compat_check: असली इंजन के साथ)।
   ════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const SRV = process.argv[2] || "";
let pass = 0, fail = 0;
function ok(c, m, info) { if (c) pass++; else { fail++; console.log("❌ " + m + (info ? "\n     " + String(info).slice(0, 320) : "")); } return !!c; }
function rd(p) { return fs.readFileSync(path.join(ROOT, p), "utf8").replace(/\r\n/g, "\n"); }
const LANGS = ["hi", "en", "kn", "bn", "or", "ur", "gu", "ta", "ml", "te", "as", "mr", "pa", "ne", "zh", "es", "ar", "fr", "pt", "ru", "id", "de", "ja", "sd", "fa", "he", "ps", "si", "ms", "tr", "az", "kk", "uz", "vi", "tl", "sw", "ha", "so", "yo", "zu", "am", "ko", "th", "km", "my", "mai", "sa", "gom", "doi", "ks", "mni", "brx", "sat"];
const DEV0 = /[\u0900-\u0963\u0966-\u097F]/, APTL8 = require("./lib_apt_langs.js"); let DEVL = "";   /* DEVL: the language that is being opened; a language written in Devanagari is checked for Hindi words */
const DEV = { test: function (s) { return DEVL && APTL8.HINDI_MARKS[DEVL] && DEVL !== "mr" && DEVL !== "ne" ? !!APTL8.hindiMark(DEVL, s) : DEV0.test(s); } };
const CODEKEY = "ACS कोड ", NONEKEY = "इस परीक्षा में किसी उद्यम में साफ़ रुचि नहीं दिखी। आप परीक्षा दोबारा दे सकते हैं।", FEWKEY = "इस परीक्षा में इतने उद्यमों में साफ़ रुचि दिखी: ";
const NEWKEY = "सेक्टर: ", HEADKEY = '<p class="apt-q" style="font-size:19px">🏭 आपके लिए उद्यम:</p><div class="apt-opts" style="text-align:left">';

/* ---------- S. सीधी जाँचें ---------- */
const ENG = rd("assets/apt-session.js");
ok(/\/assets\/apt-session\.js : v2\.35 /.test(ENG), "S1 apt-session.js का अंक v2.35");
ok(ENG.indexOf("L('सुझाए कोर्स:')") < 0 && ENG.indexOf("📚 आपके लिए कोर्स (घटते क्रम):</p>')") < 0, "S2 पुराने वाक्य (\"सुझाए कोर्स:\", \"आपके लिए कोर्स (घटते क्रम)\") इंजन के code में नहीं");
ok(!/picks\.sort\(/.test(ENG) && !/u\.course \? 1 : 0/.test(ENG), "S3 उद्यमों का क्रम कोर्स के होने से नहीं बदलता (picks.sort नहीं)");
{
  const a = ENG.indexOf("function buildReportText"), b = ENG.indexOf("return lines.join", a), body = ENG.slice(a, b);
  const iC = body.indexOf("if (nw) return compatText("), iU = body.indexOf("lines.push(udyHead())"), iS = body.indexOf("L('सबसे मज़बूत सेक्टर (स्कोर 100 में से):')");
  ok(a > 0 && iC > 0 && iU > iC && iS > iU && /\(i \+ 1\) \+ '\) ' \+ UN\(/.test(body) && /nw = !!\(C && C\.repS\)/.test(body),
     "S4 रिपोर्ट का पाठ: server का रूप हो तो सिर्फ़ मेल वाला पाठ (compatText); वरना पुराना रूप (उद्यम, फिर सेक्टर के अंक)");
  const c0 = ENG.indexOf("function compatText(top)"), c1 = ENG.indexOf("return lines.join", c0), cb = ENG.slice(c0, c1);
  ok(c0 > 0 && cb.indexOf("UN(") < 0 && cb.indexOf("udyHead") < 0 && /\(i \+ 1\) \+ '\. ' \+ mgName\(x\.k\) \+ ': ' \+ x\.score/.test(cb),
     "S11 मेल वाले पाठ (compatText) में सिर्फ़ server के सेक्टर-अंक; फ़ोन का लिखा कोई उद्यम-नाम नहीं");
  ok(/x\.code === ucode\(n\)/.test(ENG) && /function ucode\(n\) \{ n = String\(n\); while \(n\.length < 4\) n = '0' \+ n; return 'U' \+ n; \}/.test(ENG) && /if \(!r \|\| r\.rv !== 2 \|\|/.test(ENG) && !/Number\((?:r|LS)\.rv\)/.test(ENG),
     "S12 server का रूप तभी माना जाता है, जब हर पंक्ति का कोड \"U\" + उद्यम का नंबर (चार अंक) हो, और rv 2 हो");
  ok(/no-test\|report-mismatch\|no-signal\|no-signal-paid\|report-data\)\$/.test(ENG) && ENG.indexOf("if (C && C.repS && C.repS.none && !paidWait(C)) {") > 0,
     "S13 server के नए जवाब (no-signal, report-data) साफ़ संदेश बनते हैं; कोई उद्यम न हो तो सेव-माँग जाती ही नहीं");
}
{
  const a = ENG.indexOf("function renderResult"), b = ENG.indexOf("function lastCard", a), body = ENG.slice(a, b);
  ok(body.indexOf("आपके सबसे मज़बूत सेक्टर") < 0 && body.indexOf(HEADKEY) > 0 && body.indexOf('id="apt-all24"') < 0 && body.indexOf("apt-chip") < 0 && ENG.indexOf("अनजान क्षेत्र: ") < 0,
     "S5 नतीजे के पन्ने पर सेक्टर के अंकों की कोई सूची नहीं (5 सेक्टर, 24 सेक्टर, अनजान क्षेत्र: तीनों नहीं)");
}
ok(ENG.indexOf("📱 यह नतीजा (5 सेक्टर और अंक)") < 0 && ENG.indexOf("📱 यह नतीजा (उद्यमों के नाम)") > 0 && /function finSet\(sid, st, r\)/.test(ENG) && /finSet\(sid, r && r\.done === true \? 'done' : 'no', r\)/.test(ENG),
   "S9 server के गिने उद्यम इंजन तक पहुँचते हैं (finSet); \"5 सेक्टर और अंक\" वाला वाक्य नहीं");
{
  /* S10: पंक्तियों के दोनों डिब्बे दो खानों वाली जाली (.apt-opts) के बच्चे हैं; grid-column:1/-1 के बिना पंक्तियाँ आधी चौड़ाई में सिमट जातीं
     (22-Dec को असली Chrome की तस्वीर में यही दिखा था)। जाली का नियम CSS में वही हो, तभी यह जाँच अर्थ रखती है। */
  const CSS = fs.readFileSync(path.join(ROOT, "assets", "aptitude-test.css"), "utf8");
  ok(/\.apt-opts\{display:grid;grid-template-columns:1fr 1fr/.test(CSS) && ENG.indexOf('<div id="apt-udy-rows" style="grid-column:1/-1">') > 0 && ENG.indexOf('<div id="apt-last-udy" style="grid-column:1/-1">') > 0
     && (ENG.match(/id="apt-udy-rows"/g) || []).length === 1 && (ENG.match(/id="apt-last-udy"/g) || []).length === 1,
     "S10 उद्यम-पंक्तियों के दोनों डिब्बे (नतीजा, पिछला नतीजा) जाली की पूरी चौड़ाई लेते हैं (grid-column:1/-1)");
}
LANGS.forEach(function (l) {
  if (l === "hi") return;
  const w = { APT_SX: {} };
  try { vm.runInNewContext(rd("assets/apt_session_" + l + ".js"), { window: w }); } catch (e) {}
  const T = (w.APT_SX || {})[l] || {}, v = T[NEWKEY];
  ok(typeof T[CODEKEY] === "string" && /\S $/.test(T[CODEKEY]) && typeof T[NONEKEY] === "string" && typeof T[FEWKEY] === "string" && /\S $/.test(T[FEWKEY]) && (["mr","ne","mai","sa","gom","doi","brx"].indexOf(l) > -1 || !DEV.test(T[CODEKEY] + T[NONEKEY] + T[FEWKEY])), "S6 " + l + ": भाषा-पैक में \"ACS कोड \", \"कोई उद्यम नहीं\" और \"इतने उद्यम\" के वाक्य", JSON.stringify(T[CODEKEY]));
  ok(typeof v === "string" && /\S\u00A0?[:\uFF1A\u1366\u17D6] $/.test(v) && (["mr","ne","mai","sa","gom","doi","brx"].indexOf(l) > -1 || !DEV.test(v)) && typeof T[HEADKEY] === "string" && T["सुझाए कोर्स:"] === undefined && T["इसका प्रश्न नहीं आया"] === undefined && !Object.keys(T).some(function (k) { return k.indexOf("सभी 24 सेक्टर") > -1 || k.indexOf("5 सेक्टर और अंक") > -1; }),
     "S6 " + l + ": भाषा-पैक में \"सेक्टर: \" का अनुवाद (अंत में ख़ाली जगह), शीर्षक का अनुवाद; हटे वाक्य नहीं", JSON.stringify(v));
});
ok(ENG.indexOf("wrap.style.flexWrap = 'wrap';") > 0 && /el\.id = 'apt-report-no'; el\.style\.cssText = '[^']*flex:1 1 100%[^']*overflow-wrap:anywhere/.test(ENG),
   "S8 रिपोर्ट नंबर की पंक्ति बटनों के नीचे अपनी पूरी पंक्ति में (छोटे फ़ोन पर कटती नहीं)");
const STATIC_N = pass + fail;

/* ---------- असली उद्यम-सूची और कोर्स-सूची ---------- */
function master() {
  const c = { window: {} }; vm.createContext(c);
  vm.runInContext(rd("assets/udyam_data.js") + ";this.__A=(typeof ALL_SECTORS!=='undefined')?ALL_SECTORS:window.ALL_SECTORS;", c);
  const A = JSON.parse(JSON.stringify(c.__A));
  try { const c2 = { window: {} }; c2.window.window = c2.window; vm.createContext(c2); vm.runInContext(rd("assets/suchi_index.js"), c2); if (c2.window.ACS_SUCHI && c2.window.ACS_SUCHI.lagao) c2.window.ACS_SUCHI.lagao(A); } catch (e) {}
  return A;
}
const A = master();
/* 7 उद्यम, 7 अलग सेक्टर से: चौथा वह जिसका कोर्स बना है; बाक़ी बिना कोर्स के */
const withCourse = A.find(function (u) { return u.course && u.mg >= 1 && u.mg <= 24; });
const PICK = [];
{
  const used = {}; if (withCourse) used[withCourse.mg] = 1;
  for (let m = 1; m <= 24 && PICK.length < 6; m++) { if (used[m]) continue; const u = A.find(function (x) { return x.mg === m && !x.course; }); if (u) { PICK.push(u); used[m] = 1; } }
}
ok(!!withCourse && PICK.length === 6, "S7 जाँच के लिए उद्यम-सूची से 7 उद्यम मिले (एक कोर्स वाला)", "course: " + !!withCourse + " · others: " + PICK.length);
const E = withCourse && PICK.length === 6 ? [PICK[0], PICK[1], PICK[2], withCourse, PICK[3], PICK[4], PICK[5]] : [];
/* अंक (हर उद्यम के 2 प्रश्न, −5 से +5): 5, 4, 3, 2 (कोर्स वाला), 1, फिर +2 और −1 (औसत 0.5), फिर −2 (नहीं दिखेगा) */
const PTS = [[5, 5], [4, 4], [3, 3], [2, 2], [1, 1], [2, -1], [-2, -2]];
const WANT_SEC = [100, 90, 80, 70, 60, 55, 30];
const GHOST = 99999;   /* सूची में न मिलने वाला नंबर: पहले उद्यम के सेक्टर में, पूरे अंक: फिर भी नहीं दिखेगा */
const QS = [], ANS = {};
E.forEach(function (u, i) { PTS[i].forEach(function (p, j) { const id = "q" + (i + 1) + "_" + j; QS.push({ id: id, type: "scale", text: "प्रश्न " + id, t: "प्रश्न " + id, mg: [u.mg], udy: [u.n], band: [1, 2, 3] }); ANS[id] = { v11: p }; }); });
if (E.length) [0, 1].forEach(function (j) { const id = "qg_" + j; QS.push({ id: id, type: "scale", text: "प्रश्न " + id, t: "प्रश्न " + id, mg: [E[0].mg], udy: [GHOST], band: [1, 2, 3] }); ANS[id] = { v11: 5 }; });

/* (UDV3-07) उद्यमों के डिब्बे के ठीक बाद वाली पंक्ति ("इनमें से किसी 1 से शुरुआत कीजिए") दिख रही है? */
function startOf(d) { const b = d.getElementById("apt-udy-rows"), p = b && b.parentNode ? b.parentNode.nextElementSibling : null; return p && p.tagName === "P" ? (p.style.display === "none" ? "off" : "on") : "none"; }
/* ---------- server का नियम: "1. नाम: अंक" वाली पहली सूची (index.js parseTopI जैसा) ---------- */
function parseTopLikeServer(text) {
  const out = [];
  String(text || "").split("\n").forEach(function (l) {
    if (out.length >= 5) return;
    const m = /^\s*([1-5])\.\s+(.+):\s*(\d{1,3})\s*$/.exec(l);
    if (m && Number(m[1]) === out.length + 1) out.push({ name: m[2].trim().slice(0, 80), score: Number(m[3]) });
  });
  return out;
}
let topCheck = null, SRV_NEW = false;   /* topCheck: पुराने server (zip v1.16) की अपनी जाँच reportTopCheck; नए server (v1.18) की फ़ाइल यहाँ नहीं चलती */
if (SRV && fs.existsSync(SRV)) {
  const S = fs.readFileSync(SRV, "utf8"); SRV_NEW = /apt_report/.test(S);
  if (SRV_NEW) { console.log("❌ दी गई server-फ़ाइल नई (v1.18) है: यहाँ पुराने server (v1.16) की index.js दें; नए server की जाँचें server zip के रोबोट करते हैं"); process.exit(1); }
  const H = (S.match(/\/\* <v113-helpers> \*\/[\s\S]*?\/\* <\/v113-helpers> \*\//g) || []).join("\n");
  const FR = /^const FEE_RULE_LIVE = "[^"]+";$/m.exec(S), FB = /^const FEE_BUILD_LIVE = "[^"]+";$/m.exec(S);
  class HttpsError extends Error { constructor(c, m, d) { super(m); this.code = c; this.details = d; } }
  const AD = {};
  const db = { collection: (c) => ({ doc: (id) => ({ get: async () => ({ exists: c === "aptDone" && !!AD[id], data: () => AD[id] }) }), where() { return this; }, get: async () => ({ empty: true, forEach() {}, docs: [] }) }) };
  const ctx = { HttpsError, db, admin: { firestore: { FieldValue: { serverTimestamp: () => 0 } } }, console: { error() {}, log() {} }, process: { env: {} }, Date, String, Number, Math, JSON, Object, Array, Promise, RegExp };
  vm.createContext(ctx);
  try {
    vm.runInContext((FR ? FR[0] + "\n" : "") + (FB ? FB[0] + "\n" : "") + H + "\nthis.__rtc = reportTopCheck;", ctx);
    topCheck = async function (uid, sid, top, text, udy) { AD[sid] = udy ? { uid: uid, sid: sid, top: top, udy: udy } : { uid: uid, sid: sid, top: top }; try { await ctx.__rtc(uid, sid, text); return "OK"; } catch (e) { return (e.details && e.details.code) || e.message; } };
  } catch (e) { console.log("   (server की फ़ाइल से reportTopCheck नहीं मिला: " + String(e.message).slice(0, 80) + ")"); }
}

/* ---------- पन्ना ---------- */
let JSDOM = null, ResourceLoader, VirtualConsole;
if (process.env.ACS_JSDOM) { try { ({ JSDOM, ResourceLoader, VirtualConsole } = require(process.env.ACS_JSDOM)); } catch (e) { JSDOM = null; } }
const MIN_STATIC = 38, MIN_FULL = 790;
function finishUp(full) {
  const need = full ? MIN_FULL : MIN_STATIC;
  if (pass + fail < need) { console.log("❌ जाँचें कम चलीं: " + (pass + fail) + " (कम से कम " + need + ")"); process.exit(1); }
  if (fail) { console.log("❌ dev_apt_report_check: " + fail + " फेल (" + pass + " पास)"); process.exit(1); }
  console.log("🏁 dev_apt_report_check v2.3 : " + pass + " पास, 0 फेल · " + (full ? "14 भाषाओं में पन्ना खोलकर: रिपोर्ट में उद्यम और हर उद्यम का सेक्टर; पुराने और नए server, दोनों के साथ" + (topCheck ? (SRV_NEW ? " (नए server zip v1.17 की अपनी जाँच के साथ)" : " (पुराने server zip v1.16 की अपनी जाँच के साथ)") : "") : "सिर्फ़ सीधी जाँचें"));
  process.exit(0);
}
if (!JSDOM) {
  console.log("dev_apt_report_check: ACS_JSDOM नहीं दिया गया (या jsdom नहीं खुला), इसलिए पन्ना खोलने वाली जाँचें (R1 से R10) यहाँ नहीं चलीं; code की सीधी जाँचें चलीं।");
  finishUp(false);
}
const BLOCK = new Set();   /* (v2.3) इन फ़ाइलों का पता "नहीं मिलता" (सूची न उतरने की नक़ल) */
class Loader extends ResourceLoader {
  fetch(url) {
    const u = new URL(url);
    if (u.hostname !== "acslearn.com") return Promise.resolve(Buffer.from(""));
    if (/\/assets\/apt-pay\.js$/.test(u.pathname)) return Promise.resolve(Buffer.from(""));
    if (BLOCK.has(u.pathname)) return Promise.reject(new Error("blocked " + u.pathname));
    const f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return Promise.resolve(Buffer.from(""));
    return Promise.resolve(fs.readFileSync(f));
  }
}
const SID = "c1b2c3d4e5f6a7b8c9d0e1f2", UID = "u1", KS = "acs_apt_sess_v1:" + UID, KQ = "acs_apt_qs_v1:" + UID;
function sessRecord(prev) {
  const o = { uid: UID, cur: { sid: SID, n: 1, band: 3, locked: true, fin: "err", lockedAt: Date.now() - 3600000, ans: ANS, exp: Date.now() - 1000, k: 3 }, used: {}, attempts: [{ n: 1, band: 3, doneAt: "2026-12-21" }], birthYear: 2000 };
  if (prev) { o.prev = prev; o.cur = null; }
  return JSON.stringify(o);
}
function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }
async function openPage(lang, store) {
  const file = lang === "hi" ? "aptitude-test.html" : lang + "/aptitude-test.html";
  const html = fs.readFileSync(path.join(ROOT, file), "utf8");
  const calls = { finish: [], save: [] }, errs = [];
  let finishAnswer = null, srvText = null;
  const vc = new VirtualConsole(); vc.on("jsdomError", (e) => { if (!/Not implemented: navigation/.test(String(e && e.message))) errs.push(String(e && e.message).slice(0, 160)); });
  const dom = new JSDOM(html, { url: "https://acslearn.com/" + file, runScripts: "dangerously", resources: new Loader(), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      Object.keys(store || {}).forEach((k) => w.localStorage.setItem(k, store[k]));
      w.ACS_PAY_START_MS = 4102444800000;
      w.confirm = () => true; w.alert = () => {}; w.scrollTo = () => {};
      w.ACS_APT_PAY = {
        finish(d, cb) { calls.finish.push(JSON.parse(JSON.stringify(d))); if (finishAnswer) setTimeout(() => finishAnswer(cb), 5); },
        saveReport(text, cb, sid, opt) { calls.save.push({ text: text, sid: sid, opt: opt }); setTimeout(() => cb(null, { reportText: srvText || text, orderId: "order_T1" }), 5); },   /* srvText: नया server अपना बनाया पाठ लौटाता है */
        reportNumber(cb) { setTimeout(() => cb(null, { found: true, reportNo: "ACS-CR-2026-ABC123", validUntil: "2031-12-21", status: "valid" }), 5); }
      };
    } });
  const w = dom.window;
  for (let i = 0; i < 100 && !(w.ACS_APT_SESSION && w.document.readyState === "complete"); i++) await wait(50);
  await wait(200);
  return { w: w, calls: calls, errs: errs, answer(fn) { finishAnswer = fn; }, serverText(t) { srvText = t; }, close() { w.close(); } };
}
const GATE = (last) => ({ ok: true, loggedIn: true, now: Date.now(), mode: "free", quota: { canStart: true }, rules: { minSetSec: 600, maxSetSec: 2400, pauseMinSec: 60, pauseMaxSec: 300 }, langs: ["hi"], last: last, uid: UID });
const tx1 = (t) => String(t).replace(/\s+/g, " ").trim();   /* फ़्रेंच में ":" से पहले न टूटने वाली ख़ाली जगह होती है */
const tx = (el) => (el ? el.textContent : "").replace(/\s+/g, " ").trim();

(async function () {
  if (!E.length) finishUp(true);
  const cardOf = (d) => { const b = d.getElementById("apt-report-save-btn"); return b ? b.closest(".apt-card") : (d.getElementById("apt-udy-rows") ? d.getElementById("apt-udy-rows").closest(".apt-card") : null); };
  const rowsOf = (card) => card ? Array.prototype.slice.call(card.querySelectorAll(".apt-udy")) : [];
  const nameOf = (r) => tx(r.querySelector(".nm")).replace(/^\d+\.\s*/, "");
  const ucode = (n) => { n = String(n); while (n.length < 4) n = "0" + n; return "U" + n; };
  const SRV = E.length ? [E[1], E[0], E[2], E[3], E[4]] : [];   /* server की सूची: पहले दो की जगह बदली हुई (पता चले कि पन्ना server की सूची लेता है) */
  /* server का पक्का रूप: नाम और सेक्टर जान-बूझकर ऐसे, जो फ़ोन की किसी सूची में नहीं हैं (पता चले कि पन्ना server के ही शब्द दिखाता है) */
  /* (v2.1) असली server का मेल: ACS_REP_MODULE=<server zip v1.18 की apt_report.js> दिया हो, तो "rep" और सेव का पाठ उसी असली फ़ाइल से बनते हैं
     (संयुक्त जाँच: वेबसाइट V3 × server v1.18)। न दिया हो, तो जान-बूझकर बनावटी नाम ("SrvName"), ताकि दिखे कि पन्ना server की सूची लेता है। */
  let RM = null, CURL = "hi";
  try { if (process.env.ACS_REP_MODULE) RM = require(path.resolve(process.env.ACS_REP_MODULE)); } catch (eRM) { console.log("ACS_REP_MODULE नहीं खुला: " + String(eRM && eRM.message).slice(0, 120)); process.exit(1); }
  const repOf = (list) => RM ? JSON.parse(JSON.stringify(RM.buildRep({ rv: 2, lang: CURL, udy: list.map((u) => ({ n: u.n })) }))) : ({ rv: 2, lang: "xx", mv: "u-test", rows: list.map((u, i) => ({ n: u.n, code: ucode(u.n), name: "SrvName " + (i + 1) + " #" + u.n, m: u.mg, e: "◆", sec: "SrvSec " + u.mg })), none: list.length === 0 });
  let SRVTEXT = "SERVER-TEXT line 1\nSERVER-TEXT line 2 U0001";
  for (const L of LANGS) {
    const notHi = L !== "hi" && L !== "mr" && L !== "ne"; DEVL = L;
    /* ===== अ. पुराना server: जवाब में "rep" नहीं ===== */
    const P = await openPage(L, { [KS]: sessRecord(null), [KQ]: JSON.stringify({ sid: SID, qs: QS }) });
    const w = P.w, d = w.document;
    const SX = (w.APT_SX && w.APT_SX[L]) || {};
    const label = L === "hi" ? NEWKEY : SX[NEWKEY], clabel = L === "hi" ? CODEKEY : SX[CODEKEY], noneS = L === "hi" ? NONEKEY : SX[NONEKEY], fewS = L === "hi" ? FEWKEY : SX[FEWKEY];
    const top5 = E.slice(0, 5).map((u, i) => ({ k: u.mg, score: WANT_SEC[i] }));
    P.answer((cb) => cb(null, { ok: true, done: true, again: true, top: top5 }));
    w.ACS_APT_SESSION.unlock("resume", GATE(null));
    for (let i = 0; i < 80 && !d.getElementById("apt-report-save-btn"); i++) await wait(50);
    await wait(200);
    const card = cardOf(d), rows = rowsOf(card);
    ok(!!card && rows.length === 5, L + " R1: नतीजे के पन्ने पर उद्यमों की 5 पंक्तियाँ", "rows " + rows.length + " · " + tx(card).slice(0, 160));
    const S1 = JSON.parse(w.localStorage.getItem(KS) || "{}"), PV = (S1.prev && S1.prev.udy) || [];
    ok(PV.length === 5 && PV.map((u) => u.n).join(",") === E.slice(0, 5).map((u) => u.n).join(","), L + " R1: उद्यम रुचि के घटते क्रम में, 5 ही", PV.map((u) => u.n + ":" + u.s).join(" "));
    ok(!!card && card.querySelectorAll(".apt-chip").length === 0 && !d.getElementById("apt-all24") && tx(card).indexOf("100") < 0 && !d.getElementById("apt-udy-count"),
       L + " R5: नतीजे के पन्ने पर सेक्टर के अंकों की कोई सूची नहीं", card ? "chips " + card.querySelectorAll(".apt-chip").length : "no card");
    const r4 = rows[3], btn4 = r4 ? r4.querySelector("a.apt-btn.apt-mini") : null;
    ok(!!btn4 && btn4.getAttribute("href") === E[3].course && rows.slice(0, 3).every((r) => !r.querySelector("a.apt-btn.apt-mini")),
       L + " R3: कोर्स वाला उद्यम चौथी जगह पर ही, कोर्स-बटन के साथ", btn4 ? btn4.getAttribute("href") : "no button in row 4");
    ok(PV.map((u) => u.n).indexOf(E[5].n) < 0 && PV.map((u) => u.n).indexOf(E[6].n) < 0 && PV.map((u) => u.n).indexOf(GHOST) < 0, L + " R4: छठा, कम अंक वाला और सूची के बाहर का नंबर नहीं दिखता");
    if (notHi) ok(!DEV.test(tx(card)), L + " R10: नतीजे के पन्ने पर हिंदी नहीं", (tx(card).match(/[\u0900-\u097F]+[^.]{0,30}/) || [""])[0]);
    ok(P.errs.length === 0, L + " : पन्ने पर कोई JS-ग़लती नहीं (पुराना server)", P.errs.join(" | "));
    let sb = d.getElementById("apt-report-save-btn"); if (sb) sb.click();
    for (let i = 0; i < 40 && !P.calls.save.length; i++) await wait(50);
    const textA = String((P.calls.save[0] || {}).text || ""), linesA = textA.split("\n");
    const uA = linesA.filter((l) => /^[1-5]\) /.test(l)), sA = linesA.filter((l) => /^[1-5]\. .+: \d{1,3}$/.test(l));
    const gotA = parseTopLikeServer(textA), secName = {};
    gotA.forEach((g, i) => { if (E[i]) secName[E[i].mg] = g.name; });
    ok((P.calls.save[0] || {}).sid === SID && uA.length === 5 && sA.length === 5 && linesA.indexOf(uA[4]) < linesA.indexOf(sA[0]) && gotA.length === 5 && gotA.every((g, i) => g.score === WANT_SEC[i]),
       L + " R6: पुराना रूप: 5 उद्यम, फिर 5 सेक्टर के अंक (पुराना server इन्हीं से जाँचता है)", textA.slice(0, 260));
    ok(!!label && uA.every((l, i) => l === (i + 1) + ") " + PV[i].nm + " \u00B7 " + clabel + ucode(E[i].n) + " (" + label + secName[E[i].mg] + ")"), L + " R6: हर उद्यम-पंक्ति: \"N) नाम · ACS कोड U…… (सेक्टर: …)\" (UDV3-04)", uA.join(" | ").slice(0, 300));
    rows.forEach(function (r, i) {
      const nm = r.querySelector(".nm"), sec = r.querySelector(".apt-sec"), cod = r.querySelector(".apt-code"), pv = PV[i] || {};
      ok(!!nm && nameOf(r) === String(pv.nm || "") && nameOf(r).length > (L === "ja" || L === "zh" || L === "ko" ? 0 : 1), L + " R2: पंक्ति " + (i + 1) + ": उद्यम का नाम", nameOf(r) + " | " + pv.nm);
      ok(!!cod && !!clabel && tx(cod) === (clabel + ucode(E[i].n)).trim() && pv.cd === ucode(E[i].n) && !!(nm.compareDocumentPosition(cod) & 4), L + " R2: पंक्ति " + (i + 1) + ": नाम के बाद ACS कोड (U और चार अंक)", tx(cod) + " | " + pv.cd);
      ok(!!sec && !!label && !!secName[E[i].mg] && tx(sec) === tx1(label + secName[E[i].mg]) && !!(cod.compareDocumentPosition(sec) & 4) && pv.m === E[i].mg,
         L + " R2: पंक्ति " + (i + 1) + ": कोड के बाद \"सेक्टर: \" और उसी उद्यम का सेक्टर", tx(sec) + " | चाहिए: " + label + secName[E[i].mg]);
      const f2 = sec ? parseFloat((sec.getAttribute("style") || "").replace(/^.*font-size:\s*([\d.]+)px.*$/, "$1")) : 0, f3 = cod ? parseFloat((cod.getAttribute("style") || "").replace(/^.*font-size:\s*([\d.]+)px.*$/, "$1")) : 0;
      ok(f2 >= 16 && f3 >= 16, L + " R2: पंक्ति " + (i + 1) + ": कोड और सेक्टर की पंक्ति के अक्षर 16px या बड़े", f2 + " " + f3);
    });
    if (topCheck) {
      ok((await topCheck(UID, SID, top5, textA)) === "OK", L + " R6: पुराने रूप का पाठ: पुराने server की जाँच पास", textA.slice(0, 160));
      ok((await topCheck(UID, SID, top5, textA.replace(": 90", ": 91"))) !== "OK", L + " R6: अंक बदला हुआ पाठ फेल (जाँच सचमुच चलती है)");
    }
    const prevA = S1.prev;
    await wait(300); P.close();

    /* ===== ब. नया server: जवाब में "rv": 2 और "rep" ===== */
    CURL = L;
    const REP5 = repOf(SRV);
    if (RM) { SRVTEXT = RM.repText(REP5, Date.now()); ok(REP5.lang === L && REP5.rows.length === 5 && REP5.rows.every((r, i) => r.m === SRV[i].mg && r.code === ucode(r.n)), L + " J1: असली server-फ़ाइल का रिकॉर्ड: भाषा, 5 उद्यम, सेक्टर और कोड वेबसाइट की सूची से मेल", JSON.stringify(REP5).slice(0, 200)); }
    const Q = await openPage(L, { [KS]: sessRecord(null), [KQ]: JSON.stringify({ sid: SID, qs: QS }) });
    const w2 = Q.w, d2 = w2.document;
    Q.serverText(SRVTEXT);
    Q.answer((cb) => cb(null, { ok: true, done: true, again: true, top: top5, rv: 2, rep: REP5, cap: { rep: 2 } }));
    w2.ACS_APT_SESSION.unlock("resume", GATE(null));
    for (let i = 0; i < 80 && !d2.getElementById("apt-report-save-btn"); i++) await wait(50);
    for (let i = 0; i < 60; i++) { const s0 = JSON.parse(w2.localStorage.getItem(KS) || "{}"); if (s0.cur && s0.cur.fin === "done" && s0.cur.repS) break; await wait(50); }
    await wait(200);
    const card2 = cardOf(d2), rows2 = rowsOf(card2);
    const S2 = JSON.parse(w2.localStorage.getItem(KS) || "{}"), PV2 = (S2.prev && S2.prev.udy) || [];
    ok(rows2.length === 5 && PV2.map((u) => u.n).join(",") === SRV.map((u) => u.n).join(",") && PV2.every((u, i) => u.m === SRV[i].mg && u.srv === 1 && u.cd === REP5.rows[i].code && u.nm === REP5.rows[i].name && u.sn === REP5.rows[i].e + " " + REP5.rows[i].sec),
       L + " N1: नतीजा server के रूप से (क्रम server का); फ़ोन में रखा नतीजा भी वही (नाम, कोड, सेक्टर server के)", JSON.stringify(PV2).slice(0, 260));
    ok(rows2.every((r, i) => nameOf(r) === REP5.rows[i].name && tx(r.querySelector(".apt-code")) === (clabel + REP5.rows[i].code).trim() && tx(r.querySelector(".apt-sec")) === tx1(label + REP5.rows[i].e + " " + REP5.rows[i].sec)),
       L + " N1: हर पंक्ति: server का नाम, server का कोड, server का सेक्टर (फ़ोन की सूची के शब्द नहीं)", rows2.map((r) => nameOf(r) + " / " + tx(r.querySelector(".apt-code")) + " / " + tx(r.querySelector(".apt-sec"))).join(" | ").slice(0, 300));
    ok(!!card2 && card2.querySelectorAll(".apt-chip").length === 0 && !d2.getElementById("apt-all24") && !d2.getElementById("apt-udy-count"), L + " N1: सेक्टर के अंकों की कोई सूची नहीं; 5 उद्यम हों तो संख्या की पंक्ति नहीं");
    const b4 = rows2[3] ? rows2[3].querySelector("a.apt-btn.apt-mini") : null;
    ok(!!b4 && b4.getAttribute("href") === E[3].course, L + " N1: कोर्स की कड़ी उद्यम-सूची से (server के रूप में भी)", b4 ? b4.getAttribute("href") : "no button");
    sb = d2.getElementById("apt-report-save-btn"); if (sb) sb.click();
    for (let i = 0; i < 40 && !Q.calls.save.length; i++) await wait(50);
    const textB = String((Q.calls.save[0] || {}).text || ""), linesB = textB.split("\n");
    if (process.env.ACS_SHOW) console.log("---- " + L + " : फ़ोन का भेजा पाठ (मेल वाला) ----\n" + textB);
    const gotB = parseTopLikeServer(textB);
    ok((Q.calls.save[0] || {}).sid === SID && gotB.length === 5 && gotB.every((g, i) => g.score === WANT_SEC[i] && g.name === secName[E[i].mg]) && linesB.length === 8 && !linesB.some((l) => /^[1-5]\) /.test(l)),
       L + " N2: फ़ोन का भेजा पाठ = server के सेक्टर-अंक, पुराने रूप में (8 पंक्तियाँ); उद्यम की कोई पंक्ति नहीं", textB.slice(0, 300));
    ok((RM || textB.indexOf("SrvName") < 0) && PV.every((u) => textB.indexOf(u.nm) < 0) && textB.indexOf("U0") < 0, L + " N2: उस पाठ में कोई उद्यम-नाम या कोड नहीं (फ़ोन उद्यम के नाम server को नहीं लिखता)");
    if (topCheck) {
      ok((await topCheck(UID, SID, top5, textB)) === "OK", L + " N2: पुराना server (zip v1.16) इस पाठ को पास करता है (पीछे जाने पर भी रिपोर्ट सेव होती है)", textB.slice(0, 200));
      ok((await topCheck(UID, SID, top5, textB.replace(": 90", ": 91"))) !== "OK", L + " N2: अंक बदला हो तो पुराना server मना करता है");
    }
    for (let i = 0; i < 60 && !(d2.getElementById("apt-report-wa") && /SERVER-TEXT/.test(decodeURIComponent(d2.getElementById("apt-report-wa").getAttribute("href") || ""))); i++) await wait(50);
    const wa2 = d2.getElementById("apt-report-wa"), waT = wa2 ? decodeURIComponent(wa2.getAttribute("href") || "") : "";
    ok(!!wa2 && waT.indexOf(SRVTEXT) > 0 && waT.indexOf(gotB[0].name + ": " + gotB[0].score) < 0, L + " N3: सेव के बाद WhatsApp का पाठ वही जो server ने लौटाया (फ़ोन का भेजा पाठ नहीं)", waT.slice(0, 200));
    if (notHi) ok(!DEV.test(textB) && !DEV.test(tx(card2)), L + " R10: भेजे पाठ और पन्ने पर हिंदी नहीं", (textB.match(/[\u0900-\u097F]+/) || [""])[0] + " " + (tx(card2).match(/[\u0900-\u097F]+[^.]{0,30}/) || [""])[0]);
    ok(Q.errs.length === 0, L + " : पन्ने पर कोई JS-ग़लती नहीं (नया server)", Q.errs.join(" | "));
    await wait(300); Q.close();

    /* ===== N4. "पिछला नतीजा" कार्ड दूसरे फ़ोन पर: फ़ोन में कुछ नहीं रखा, server का रूप ===== */
    const LASTN = { sid: SID, top: top5, rv: 2, rep: REP5, answered: 16, endAtMs: Date.now() - 86400000, finishDay: "2026-12-21", lang: L };
    const P4 = await openPage(L, {});
    P4.serverText(SRVTEXT);
    P4.w.ACS_APT_SESSION.unlock("free", GATE(LASTN));
    for (let i = 0; i < 80 && !(P4.w.document.querySelectorAll("#apt-last .apt-sec").length === 5); i++) await wait(50);
    await wait(300);
    const c4 = P4.w.document.getElementById("apt-last");
    const secs4 = c4 ? Array.prototype.slice.call(c4.querySelectorAll(".apt-sec")) : [], cods4 = c4 ? Array.prototype.slice.call(c4.querySelectorAll(".apt-code")) : [];
    const names4 = cods4.map((x) => tx(x.previousElementSibling).replace(/^\d+\.\s*/, ""));
    ok(!!c4 && secs4.length === 5 && cods4.length === 5 && c4.querySelectorAll(".apt-chip").length === 0 && secs4.every((x, i) => tx(x) === tx1(label + REP5.rows[i].e + " " + REP5.rows[i].sec)) && cods4.every((x, i) => tx(x) === (clabel + REP5.rows[i].code).trim()) && names4.join("|") === REP5.rows.map((u) => u.name).join("|"),
       L + " N4: दूसरे फ़ोन पर: server के 5 उद्यम, हर एक का कोड और सेक्टर; सेक्टर के अंक नहीं", c4 ? tx(c4).slice(0, 260) : "no card");
    sb = P4.w.document.getElementById("apt-report-save-btn"); if (sb) sb.click();
    for (let i = 0; i < 40 && !P4.calls.save.length; i++) await wait(50);
    const text4 = String((P4.calls.save[0] || {}).text || "");
    ok(text4.split("\n").slice(1).join("\n") === textB.split("\n").slice(1).join("\n") && (P4.calls.save[0] || {}).sid === SID, L + " N4: दूसरे फ़ोन से भी वही मेल वाला पाठ जाता है", text4.slice(0, 200));
    if (notHi) ok(!!c4 && !DEV.test(tx(c4)), L + " R10: कार्ड पर हिंदी नहीं", c4 ? (tx(c4).match(/[\u0900-\u097F]+[^.]{0,30}/) || [""])[0] : "");
    ok(P4.errs.length === 0, L + " : कार्ड पर कोई JS-ग़लती नहीं (दूसरा फ़ोन)", P4.errs.join(" | "));
    await wait(200); P4.close();

    /* ===== N5. 5 से कम उद्यम (3): उतनी ही पंक्तियाँ, संख्या साफ़ ===== */
    {
      const REP3 = repOf(SRV.slice(0, 3));
      const X = await openPage(L, { [KS]: sessRecord(null), [KQ]: JSON.stringify({ sid: SID, qs: QS }) });
      X.answer((cb) => cb(null, { ok: true, done: true, again: true, top: top5, rv: 2, rep: REP3, cap: { rep: 2 } }));
      X.w.ACS_APT_SESSION.unlock("resume", GATE(null));
      for (let i = 0; i < 80 && !X.w.document.getElementById("apt-udy-count"); i++) await wait(50);
      const cx = cardOf(X.w.document), rx = rowsOf(cx), cn = X.w.document.getElementById("apt-udy-count");
      ok(startOf(X.w.document) === "on", L + " N5: सूची है: \"इनमें से किसी 1 से शुरुआत\" दिखता है");
      ok(rx.length === 3 && !!cn && tx(cn) === tx1(fewS + "3") && rx.every((r, i) => nameOf(r) === REP3.rows[i].name) && !!X.w.document.getElementById("apt-report-save-btn") && X.errs.length === 0,
         L + " N5: server ने 3 उद्यम गिने: 3 ही पंक्तियाँ (कोई गढ़ी नहीं), और संख्या साफ़ लिखी", "rows " + rx.length + " · " + (cn ? tx(cn) : "no count") + " " + X.errs.join("|"));
      X.close();
      const X2 = await openPage(L, {});
      X2.w.ACS_APT_SESSION.unlock("free", GATE({ sid: SID, top: top5, rv: 2, rep: REP3, answered: 16, endAtMs: Date.now() - 86400000, finishDay: "2026-12-21", lang: L }));
      await wait(400);
      const c5 = X2.w.document.getElementById("apt-last");
      ok(!!c5 && c5.querySelectorAll(".apt-code").length === 3 && tx(c5).indexOf(tx1(fewS + "3")) > 0 && X2.errs.length === 0, L + " N5: कार्ड पर भी 3 ही, संख्या के साथ", c5 ? tx(c5).slice(0, 200) : "no card");
      X2.close();
    }
    /* ===== N6. कोई उद्यम नहीं: साफ़ वाक्य, सेव का बटन नहीं, कोई सेव-माँग नहीं ===== */
    {
      const REP0 = repOf([]);
      const X = await openPage(L, { [KS]: sessRecord(null), [KQ]: JSON.stringify({ sid: SID, qs: QS }) });
      X.answer((cb) => cb(null, { ok: true, done: true, again: true, top: top5, rv: 2, rep: REP0, cap: { rep: 2 } }));
      X.w.ACS_APT_SESSION.unlock("resume", GATE(null));
      for (let i = 0; i < 80; i++) { const s0 = JSON.parse(X.w.localStorage.getItem(KS) || "{}"); if (s0.cur && s0.cur.fin === "done" && s0.cur.repS) break; await wait(50); }
      await wait(300);
      const dx = X.w.document, bx = dx.getElementById("apt-udy-rows"), sbx = dx.getElementById("apt-report-save-btn");
      if (sbx) sbx.click();
      await wait(200);
      ok(startOf(dx) === "off", L + " N6: सूची ख़ाली: \"इनमें से किसी 1 से शुरुआत\" नहीं दिखता (UDV3-07)", startOf(dx));
      ok(!!bx && rowsOf(bx.closest(".apt-card")).length === 0 && tx(bx) === String(noneS).trim() && (!sbx || (sbx.disabled && sbx.style.display === "none")) && X.calls.save.length === 0 && X.errs.length === 0,
         L + " N6: कोई उद्यम नहीं: साफ़ वाक्य, सेव का बटन बंद और छिपा, server को कोई सेव-माँग नहीं", (bx ? tx(bx).slice(0, 120) : "no box") + " · saves " + X.calls.save.length + " " + X.errs.join("|"));
      if (notHi) ok(!!bx && !DEV.test(tx(bx)), L + " R10: \"कोई उद्यम नहीं\" का वाक्य इसी भाषा में", bx ? tx(bx).slice(0, 60) : "");
      X.close();
      const X2 = await openPage(L, {});
      X2.w.ACS_APT_SESSION.unlock("free", GATE({ sid: SID, top: top5, rv: 2, rep: REP0, answered: 16, endAtMs: Date.now() - 86400000, finishDay: "2026-12-21", lang: L }));
      await wait(400);
      const c6 = X2.w.document.getElementById("apt-last");
      ok(!!c6 && tx(c6).indexOf(String(noneS).trim()) > 0 && !X2.w.document.getElementById("apt-report-save-btn") && c6.querySelectorAll(".apt-chip").length === 0 && X2.errs.length === 0,
         L + " N6: कार्ड पर भी साफ़ वाक्य, सेव का बटन नहीं, सेक्टर के अंक नहीं", c6 ? tx(c6).slice(0, 200) : "no card");
      X2.close();
    }
    /* ===== N7. बिगड़ा रूप (एक कोड ग़लत): पन्ना उसे नहीं मानता; N8. नई परीक्षा का कार्ड बिना रूप के ===== */
    {
      /* (UDV3-03) नई परीक्षा (rv है), पर रूप न आए या टूटा हो: न server के शब्द, न फ़ोन की अपनी सूची, न सेव, न "शुरुआत कीजिए" */
      const mkBad = function (f) { const r = repOf(SRV); f(r); return r; };
      const KINDS = [["कोड ग़लत", 2, mkBad((r) => { r.rows[2].code = "U9999"; })]].concat((L === "hi" || L === "en") ? [["रूप आया ही नहीं", 2, undefined], ["रूप null", 2, null], ["एक उद्यम दो बार", 2, mkBad((r) => { r.rows[1] = r.rows[0]; })], ["6 पंक्तियाँ", 2, mkBad((r) => { r.rows.push(Object.assign({}, r.rows[0], { n: 7, code: "U0007" })); })],
        ["नाम ख़ाली", 2, mkBad((r) => { r.rows[0].name = ""; })], ["अनजान rv 3", 3, repOf(SRV)], ["रूप के भीतर rv 3", 2, mkBad((r) => { r.rv = 3; })]] : []);
      for (const kd of KINDS) {
        const X = await openPage(L, { [KS]: sessRecord(null), [KQ]: JSON.stringify({ sid: SID, qs: QS }) });
        X.answer((cb) => cb(null, { ok: true, done: true, again: true, top: top5, rv: kd[1], rep: kd[2], cap: { rep: 2 } }));
        X.w.ACS_APT_SESSION.unlock("resume", GATE(null));
        for (let i = 0; i < 80; i++) { const s0 = JSON.parse(X.w.localStorage.getItem(KS) || "{}"); if (s0.cur && s0.cur.fin === "done") break; await wait(50); }
        await wait(300);
        const s7 = JSON.parse(X.w.localStorage.getItem(KS) || "{}"), dz = X.w.document, r7 = rowsOf(cardOf(dz)), sz = dz.getElementById("apt-report-save-btn");
        if (sz) sz.click(); await wait(100);
        ok(s7.cur && !s7.cur.repS && r7.length === 0 && !!dz.querySelector("#apt-udy-rows .apt-state") && startOf(dz) === "off" && (!sz || (sz.disabled && sz.style.display === "none")) && X.calls.save.length === 0 && s7.prev && s7.prev.bad === 1 && s7.prev.udy.length === 0 && X.errs.length === 0,
           L + " N7: " + kd[0] + ": कोई सूची नहीं, सेव नहीं, फ़ोन में भी नतीजे की तरह नहीं रखा जाता", "rows " + r7.length + " saves " + X.calls.save.length + " " + X.errs.join("|"));
        if (notHi) ok(!DEV.test(tx(cardOf(dz))), L + " R10: उस पन्ने पर हिंदी नहीं");
        X.close();
      }
      const X2 = await openPage(L, {});
      X2.w.ACS_APT_SESSION.unlock("free", GATE({ sid: SID, top: top5, rv: 2, answered: 16, endAtMs: Date.now() - 86400000, finishDay: "2026-12-21", lang: L }));
      await wait(400);
      const c8 = X2.w.document.getElementById("apt-last");
      ok(!!c8 && c8.querySelectorAll(".apt-code").length === 0 && c8.querySelectorAll(".apt-chip").length === 0 && !X2.w.document.getElementById("apt-report-save-btn") && X2.errs.length === 0,
         L + " N8: नई परीक्षा का कार्ड, रूप नहीं आया: न उद्यम गढ़े, न सेक्टर के अंक, न सेव का बटन", c8 ? tx(c8).slice(0, 200) : "no card");
      if (notHi) ok(!!c8 && !DEV.test(tx(c8)), L + " R10: उस कार्ड पर हिंदी नहीं", c8 ? (tx(c8).match(/[\u0900-\u097F]+[^.]{0,30}/) || [""])[0] : "");
      X2.close();
    }

    /* ===== R8. पुरानी परीक्षा का कार्ड (server के पास उद्यम नहीं), इसी फ़ोन पर ===== */
    const LASTO = { sid: SID, top: top5, answered: 16, endAtMs: Date.now() - 86400000, finishDay: "2026-12-21", lang: L };
    const P2 = await openPage(L, { [KS]: sessRecord(prevA) });
    P2.w.ACS_APT_SESSION.unlock("free", GATE(LASTO));
    await wait(300);
    const c2 = P2.w.document.getElementById("apt-last");
    const secsO = c2 ? Array.prototype.slice.call(c2.querySelectorAll(".apt-sec")) : [], chipsO = c2 ? Array.prototype.slice.call(c2.querySelectorAll(".apt-chip")) : [];
    ok(!!c2 && secsO.length === 5 && chipsO.length === 5 && secsO.every((x, i) => tx(x) === tx1(label + secName[E[i].mg])) && !!(secsO[4].compareDocumentPosition(chipsO[0]) & 4),
       L + " R8: पुरानी परीक्षा का कार्ड: इसी फ़ोन के 5 उद्यम (सेक्टर के साथ), फिर server के 5 सेक्टर (पुराना रूप)", c2 ? tx(c2).slice(0, 260) : "no card");
    const codO = c2 ? Array.prototype.slice.call(c2.querySelectorAll(".apt-code")) : [];
    ok(codO.length === 5 && codO.every((x, i) => tx(x) === (clabel + ucode(E[i].n)).trim()), L + " R8: पुराने कार्ड के हर उद्यम के साथ उसका ACS कोड (UDV3-04)", codO.map(tx).join(" | "));
    sb = P2.w.document.getElementById("apt-report-save-btn"); if (sb) sb.click();
    for (let i = 0; i < 40 && !P2.calls.save.length; i++) await wait(50);
    const textO = String((P2.calls.save[0] || {}).text || "");
    ok(parseTopLikeServer(textO).length === 5 && textO.split("\n").filter((l) => /^[1-5]\) /.test(l)).length === 5 && E.slice(0, 5).every((u) => textO.indexOf(" \u00B7 " + clabel + ucode(u.n)) > 0), L + " R8: उसकी रिपोर्ट पुराने रूप में (उद्यम और सेक्टर के अंक)", textO.slice(0, 200));
    if (topCheck) ok((await topCheck(UID, SID, top5, textO)) === "OK", L + " R8: उसका पाठ: पुराने server की जाँच पास");
    ok(P2.errs.length === 0, L + " : कार्ड पर कोई JS-ग़लती नहीं (पुरानी परीक्षा)", P2.errs.join(" | "));
    await wait(200); P2.close();

    /* ===== "पिछला हिसाब" कार्ड (server का कोई पिछला नतीजा नहीं; सिर्फ़ इसी फ़ोन में रखा): उद्यम, कोड, सेक्टर; सेक्टर के अंक नहीं ===== */
    {
      const P5 = await openPage(L, { [KS]: sessRecord(prevA) });
      P5.w.ACS_APT_SESSION.unlock("free", GATE(null));
      await wait(300);
      const hc = P5.w.document.getElementById("apt-hisab"), hs = hc ? Array.prototype.slice.call(hc.querySelectorAll(".apt-sec")) : [];
      ok(!!hc && hs.length === 5 && hc.querySelectorAll(".apt-chip").length === 0 && hs.every((x, i) => tx(x) === tx1(label + secName[E[i].mg])) && E.slice(0, 5).every((u) => tx(hc).indexOf(ucode(u.n)) > 0) && P5.errs.length === 0,
         L + " \"पिछला हिसाब\" कार्ड: 5 उद्यम, हर एक का कोड और सेक्टर; सेक्टर के अंक नहीं", hc ? tx(hc).slice(0, 220) : "no card " + P5.errs.join("|"));
      P5.close();
    }
    /* ===== T1 (v2.3, UDV4-02, 03) फ़ोन में रखा ग़लत कोड और ग़लत कड़ी: दोनों कार्ड ("पिछला हिसाब", पुराना "पिछला नतीजा") ===== */
    {
      const bad = JSON.parse(JSON.stringify(prevA)), W4 = "/courses/hi/four-wheeler-driver/"; bad.udy.forEach((u) => { u.c = W4; u.cd = "U1215"; u.srv = 1; });
      bad.udy[0].n = 116; bad.udy[1].n = 21; bad.udy[2].n = GHOST; bad.udy[3].n = 116.5; delete bad.udy[4].n;
      const links = (c) => Array.prototype.slice.call(c.querySelectorAll("a[href*='/courses/']")).map((a) => a.getAttribute("href")), cods = (c) => Array.prototype.slice.call(c.querySelectorAll(".apt-code")).map((x) => (tx(x).match(/U\d+/) || [""])[0]);
      for (const cid of ["apt-hisab", "apt-last"]) for (const blk of [[], ["/assets/suchi_index.js"], ["/assets/udyam_data.js"]]) {
        BLOCK.clear(); blk.forEach((b) => BLOCK.add(b));
        const P6 = await openPage(L, { [KS]: sessRecord(bad) }); P6.w.ACS_APT_SESSION.unlock("free", GATE(cid === "apt-hisab" ? null : LASTO)); await wait(350);
        const c6 = P6.w.document.getElementById(cid), lk = c6 ? links(c6) : ["?"], cd6 = c6 ? cods(c6) : ["?"], noM = blk[0] === "/assets/udyam_data.js";
        ok(!!c6 && lk.join() === (blk.length ? "" : "/courses/hi/welding/") && cd6.join() === (noM ? "" : "U0116,U0021"), L + " T1 " + cid + (blk.length ? ", " + blk[0] + " नहीं उतरी" : "") + ": कोड और कड़ी सिर्फ़ मास्टर-सूची से", lk.join() + " | " + cd6.join());
        P6.close();
      }
      BLOCK.clear();
    }
    /* ===== T2 (v2.3, UDV4-01) 0 उद्यम वाली नई परीक्षा: सेव नहीं; पर पैसा कट चुका हो तो बटन रहता है (server साफ़ बताता है) ===== */
    for (const pd of [null, { o: "order_1", t: "x", u: UID, rk: SID, p: "pay_1", s: "sig" }, { o: "order_1", t: "x", u: UID, rk: SID }, { o: "order_1", t: "x", u: "other", rk: SID, p: "pay_1", s: "sig" }, { o: "order_1", t: "x", u: UID, rk: "zz", p: "pay_1", s: "sig" }]) {
      const P7 = await openPage(L, pd ? { acs_apt_rep_pend_v2: JSON.stringify([pd]) } : {}), want7 = !!(pd && pd.p && pd.u === UID && pd.rk === SID);
      P7.w.ACS_APT_SESSION.unlock("free", GATE({ sid: SID, top: top5, rv: 2, rep: { rv: 2, lang: L, mv: "t", rows: [], none: true }, answered: 118, endAtMs: Date.now() - 86400000, finishDay: "2026-12-21", lang: L })); await wait(300);
      const b7 = P7.w.document.getElementById("apt-report-save-btn"); if (b7) b7.click(); await wait(60);
      ok(!!P7.w.document.getElementById("apt-last") && !!b7 === want7 && P7.calls.save.length === (want7 ? 1 : 0) && P7.errs.length === 0, L + " T2 0 उद्यम, " + (pd ? JSON.stringify(pd) : "कोई भुगतान नहीं") + ": बटन " + (want7 ? "है" : "नहीं"), !!b7 + " " + P7.errs.join("|"));
      P7.close();
    }
    /* ===== T3 (v2.3) rv ठीक 2 ===== */
    for (const o3 of [{ rv: "2" }, { rv: null }, {}]) {
      const P8 = await openPage(L, { [KS]: sessRecord(prevA) }), rp8 = { rv: 2, lang: L, mv: "t", rows: [{ n: 116, code: "U0116", name: "X1", m: 3, e: "", sec: "X2" }] };
      P8.w.ACS_APT_SESSION.unlock("free", GATE(Object.assign({ sid: SID, top: top5, rep: rp8, answered: 118, endAtMs: Date.now() - 86400000, finishDay: "2026-12-21", lang: L }, o3))); await wait(300);
      const c8 = P8.w.document.getElementById("apt-last"); ok(!!c8 && !c8.querySelector(".apt-code") && !c8.querySelector(".apt-chip") && !P8.w.document.getElementById("apt-report-save-btn") && tx(c8).indexOf("X1") < 0, L + " T3 rv " + JSON.stringify(o3) + " पर रूप है: टूटा माना, पुराना रास्ता नहीं", c8 ? tx(c8).slice(0, 160) : "no card");
      P8.close();
    }
    /* ===== R9. पुराना रखा नतीजा (m, cd, sn के बिना) ===== */
    const old = JSON.parse(JSON.stringify(prevA)); old.udy.forEach((u) => { delete u.m; delete u.cd; delete u.sn; delete u.srv; });
    old.udy[0].n = 21; old.udy[1].n = 1215; delete old.udy[2].n; old.udy[3].n = GHOST;   /* (UDV3-04) जाने हुए दो नंबर, एक बिना नंबर, एक सूची से बाहर */
    const P3 = await openPage(L, { [KS]: sessRecord(old) });
    P3.w.ACS_APT_SESSION.unlock("free", GATE(LASTO));
    await wait(300);
    const c3 = P3.w.document.getElementById("apt-last");
    ok(!!c3 && c3.querySelectorAll(".apt-sec").length === 0 && c3.querySelectorAll(".apt-row").length === 10 && P3.errs.length === 0,
       L + " R9: पुराना रखा नतीजा (m के बिना): 5 उद्यम और 5 सेक्टर, कोई ग़लती नहीं", c3 ? "rows " + c3.querySelectorAll(".apt-row").length + " · " + P3.errs.join("|") : "no card");
    const cod3 = c3 ? Array.prototype.slice.call(c3.querySelectorAll(".apt-code")).map(tx) : [];
    ok(cod3.length === 3 && cod3[0] === (clabel + "U0021").trim() && cod3[1] === (clabel + "U1215").trim() && cod3[2] === (clabel + ucode(E[4].n)).trim() && tx(c3).indexOf("99999") < 0, L + " R9: कोड सिर्फ़ जाने हुए उद्यम के साथ (U0021, U1215); नंबर न हो या सूची में न हो, तो कोड नहीं गढ़ा जाता", cod3.join(" | "));
    P3.close();
  }
  finishUp(true);
})().catch(function (e) { console.log("❌ रोबोट रुक गया: " + (e && e.stack || e)); process.exit(1); });
