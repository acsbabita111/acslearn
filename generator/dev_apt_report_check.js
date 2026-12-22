/* ════════════════════════════════════════════════════════════
   generator/dev_apt_report_check.js v1.2 · 22-Dec-2026 (dev-tool, browser पर कभी नहीं जाती)
   Founder 22-Dec-2026 04:14, 04:35, 05:02: "करियर रिपोर्ट में सेक्टर के नाम नहीं; 5 उद्यम के नाम, और हर उद्यम किस सेक्टर से है।
   सभी होल एक साथ बंद।" (apt-session.js v2.31, server zip v1.17)
   असली करियर-पन्ना (हर भाषा का aptitude-test.html, उसकी अपनी स्क्रिप्टें, असली assets/apt-session.js) jsdom में खुलता है।
   भुगतान-फ़ाइल (apt-pay.js, Firebase) की जगह एक नक़ली ACS_APT_PAY। उद्यम और सेक्टर असली सूची (assets/udyam_data.js) से।
   जाँचें (14 भाषाएँ):
     अ. पुराना server (जवाब में "udy" नहीं; zip v1.16):
       R1  नतीजे में सबसे ऊपर "आपके लिए उद्यम", 5 पंक्तियाँ, रुचि के घटते क्रम में (फ़ोन के गिने)
       R2  हर पंक्ति में पहले नाम, उसके बाद "सेक्टर: (नाम)"; सेक्टर वही जो उद्यम-सूची में उस उद्यम का है; नाम इसी भाषा में
       R3  कोर्स वाला उद्यम अपने अंक की जगह पर ही; R4  कम अंक वाला और सूची के बाहर का नंबर नहीं दिखता
       R5  नतीजे के पन्ने पर सेक्टर के अंकों की कोई सूची नहीं (न 5 सेक्टर, न 24 सेक्टर, न "अनजान क्षेत्र")
       R6  सेव होने वाला पाठ पुराने रूप में (उद्यम, फिर सेक्टर के अंक): पुराना server इन्हीं से जाँचता है; उसकी जाँच पास
     ब. नया server (जवाब में "udy": server के गिने उद्यम; zip v1.17):
       N1  नतीजे की पंक्तियाँ server की सूची से (क्रम server का), हर एक के नीचे सेक्टर; फ़ोन में रखा नतीजा भी वही
       N2  सेव होने वाला पाठ नए रूप में: सिर्फ़ उद्यम ("1) नाम (सेक्टर: …)"), सेक्टर के अंकों की कोई पंक्ति नहीं
       N3  server की अपनी जाँच (reportTopCheck, server की फ़ाइल दी जाए तो): सही पाठ पास; क्रम बदला, पंक्ति घटी, या
           बिना "udy" वाली (पुरानी) परीक्षा पर नया रूप: फेल
       N4  "पिछला नतीजा" कार्ड दूसरे फ़ोन पर (फ़ोन में कुछ नहीं रखा): server के उद्यम, सेक्टर के साथ; सेक्टर के अंक नहीं; रिपोर्ट नए रूप में
     स. R8 पुरानी परीक्षा का "पिछला नतीजा" कार्ड (server के पास उद्यम नहीं): इसी फ़ोन के उद्यम और पुराने रूप की रिपोर्ट
        R9 पुराना रखा नतीजा (m के बिना): कोई ग़लती नहीं; R10 दूसरी भाषा के पन्ने पर हिंदी नहीं
   सीधी जाँचें (jsdom के बिना भी): S1 से S10।
   चलाना: ACS_JSDOM=<jsdom का पता> node generator/dev_apt_report_check.js [server index.js]
          ACS_JSDOM न दिया जाए, तो सिर्फ़ सीधी जाँचें चलती हैं (यह साफ़ लिखा जाता है)।
          ACS_SHOW=1 भी दें, तो हर भाषा का सेव होने वाला पाठ (नया रूप) छपता है।
   ════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const SRV = process.argv[2] || "";
let pass = 0, fail = 0;
function ok(c, m, info) { if (c) pass++; else { fail++; console.log("❌ " + m + (info ? "\n     " + String(info).slice(0, 320) : "")); } return !!c; }
function rd(p) { return fs.readFileSync(path.join(ROOT, p), "utf8").replace(/\r\n/g, "\n"); }
const LANGS = ["hi", "en", "kn", "bn", "or", "ur", "gu", "ta", "ml", "te", "as", "mr", "pa", "ne"];
const DEV = /[\u0900-\u0963\u0966-\u097F]/;
const NEWKEY = "सेक्टर: ", HEADKEY = '<p class="apt-q" style="font-size:19px">🏭 आपके लिए उद्यम:</p><div class="apt-opts" style="text-align:left">';

/* ---------- S. सीधी जाँचें ---------- */
const ENG = rd("assets/apt-session.js");
ok(/\/assets\/apt-session\.js : v2\.31 /.test(ENG), "S1 apt-session.js का अंक v2.31");
ok(ENG.indexOf("L('सुझाए कोर्स:')") < 0 && ENG.indexOf("📚 आपके लिए कोर्स (घटते क्रम):</p>')") < 0, "S2 पुराने वाक्य (\"सुझाए कोर्स:\", \"आपके लिए कोर्स (घटते क्रम)\") इंजन के code में नहीं");
ok(!/picks\.sort\(/.test(ENG) && !/u\.course \? 1 : 0/.test(ENG), "S3 उद्यमों का क्रम कोर्स के होने से नहीं बदलता (picks.sort नहीं)");
{
  const a = ENG.indexOf("function buildReportText"), b = ENG.indexOf("return lines.join", a), body = ENG.slice(a, b);
  const iU = body.indexOf("lines.push(udyHead())"), iN = body.indexOf("if (!nw) {"), iS = body.indexOf("L('सबसे मज़बूत सेक्टर (स्कोर 100 में से):')");
  ok(a > 0 && iU > 0 && iN > iU && iS > iN && /\(i \+ 1\) \+ '\) ' \+ UN\(/.test(body) && /nw = !!\(C && Array\.isArray\(C\.udyS\)\)/.test(body),
     "S4 रिपोर्ट के पाठ में पहले उद्यम (\"1) नाम\"); सेक्टर के अंक सिर्फ़ पुराने रूप में (जब server ने उद्यम नहीं गिने)");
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
  ok(typeof v === "string" && /\S: $/.test(v) && (l === "mr" || l === "ne" || !DEV.test(v)) && typeof T[HEADKEY] === "string" && T["सुझाए कोर्स:"] === undefined && T["इसका प्रश्न नहीं आया"] === undefined && !Object.keys(T).some(function (k) { return k.indexOf("सभी 24 सेक्टर") > -1 || k.indexOf("5 सेक्टर और अंक") > -1; }),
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
let topCheck = null, SRV_NEW = false;   /* SRV_NEW: दी गई server-फ़ाइल zip v1.17 या नई है (नया रूप समझती है) */
if (SRV && fs.existsSync(SRV)) {
  const S = fs.readFileSync(SRV, "utf8"); SRV_NEW = /function parseUdyI\(/.test(S);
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
const MIN_STATIC = 21, MIN_FULL = 560;
function finishUp(full) {
  const need = full ? MIN_FULL : MIN_STATIC;
  if (pass + fail < need) { console.log("❌ जाँचें कम चलीं: " + (pass + fail) + " (कम से कम " + need + ")"); process.exit(1); }
  if (fail) { console.log("❌ dev_apt_report_check: " + fail + " फेल (" + pass + " पास)"); process.exit(1); }
  console.log("🏁 dev_apt_report_check v1.2 : " + pass + " पास, 0 फेल · " + (full ? "14 भाषाओं में पन्ना खोलकर: रिपोर्ट में उद्यम और हर उद्यम का सेक्टर; पुराने और नए server, दोनों के साथ" + (topCheck ? (SRV_NEW ? " (नए server zip v1.17 की अपनी जाँच के साथ)" : " (पुराने server zip v1.16 की अपनी जाँच के साथ)") : "") : "सिर्फ़ सीधी जाँचें"));
  process.exit(0);
}
if (!JSDOM) {
  console.log("dev_apt_report_check: ACS_JSDOM नहीं दिया गया (या jsdom नहीं खुला), इसलिए पन्ना खोलने वाली जाँचें (R1 से R10) यहाँ नहीं चलीं; code की सीधी जाँचें चलीं।");
  finishUp(false);
}
class Loader extends ResourceLoader {
  fetch(url) {
    const u = new URL(url);
    if (u.hostname !== "acslearn.com") return Promise.resolve(Buffer.from(""));
    if (/\/assets\/apt-pay\.js$/.test(u.pathname)) return Promise.resolve(Buffer.from(""));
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
  let finishAnswer = null;
  const vc = new VirtualConsole(); vc.on("jsdomError", (e) => { if (!/Not implemented: navigation/.test(String(e && e.message))) errs.push(String(e && e.message).slice(0, 160)); });
  const dom = new JSDOM(html, { url: "https://acslearn.com/" + file, runScripts: "dangerously", resources: new Loader(), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      Object.keys(store || {}).forEach((k) => w.localStorage.setItem(k, store[k]));
      w.ACS_PAY_START_MS = 4102444800000;
      w.confirm = () => true; w.alert = () => {}; w.scrollTo = () => {};
      w.ACS_APT_PAY = {
        finish(d, cb) { calls.finish.push(JSON.parse(JSON.stringify(d))); if (finishAnswer) setTimeout(() => finishAnswer(cb), 5); },
        saveReport(text, cb, sid, opt) { calls.save.push({ text: text, sid: sid, opt: opt }); setTimeout(() => cb(null, { reportText: text, orderId: "order_T1" }), 5); },
        reportNumber(cb) { setTimeout(() => cb(null, { found: true, reportNo: "ACS-CR-2026-ABC123", validUntil: "2031-12-21", status: "valid" }), 5); }
      };
    } });
  const w = dom.window;
  for (let i = 0; i < 100 && !(w.ACS_APT_SESSION && w.document.readyState === "complete"); i++) await wait(50);
  await wait(200);
  return { w: w, calls: calls, errs: errs, answer(fn) { finishAnswer = fn; }, close() { w.close(); } };
}
const GATE = (last) => ({ ok: true, loggedIn: true, now: Date.now(), mode: "free", quota: { canStart: true }, rules: { minSetSec: 600, maxSetSec: 2400, pauseMinSec: 60, pauseMaxSec: 300 }, langs: ["hi"], last: last, uid: UID });
const tx = (el) => (el ? el.textContent : "").replace(/\s+/g, " ").trim();

(async function () {
  if (!E.length) finishUp(true);
  const cardOf = (d) => { const b = d.getElementById("apt-report-save-btn"); return b ? b.closest(".apt-card") : null; };
  const rowsOf = (card) => card ? Array.prototype.slice.call(card.querySelectorAll(".apt-udy")) : [];
  const nameOf = (r) => tx(r.querySelector(".nm")).replace(/^\d+\.\s*/, "");
  const SRV = E.length ? [E[1], E[0], E[2], E[3], E[4]] : [];   /* server की सूची: पहले दो की जगह बदली हुई (पता चले कि पन्ना server की सूची लेता है) */
  const SRV_UDY = SRV.map((u, i) => ({ n: u.n, m: u.mg, s: [4.5, 4.4, 3, 2, 1][i] }));
  for (const L of LANGS) {
    const notHi = L !== "hi" && L !== "mr" && L !== "ne";
    /* ===== अ. पुराना server: जवाब में "udy" नहीं ===== */
    const P = await openPage(L, { [KS]: sessRecord(null), [KQ]: JSON.stringify({ sid: SID, qs: QS }) });
    const w = P.w, d = w.document;
    const SX = (w.APT_SX && w.APT_SX[L]) || {};
    const label = L === "hi" ? NEWKEY : SX[NEWKEY];
    const top5 = E.slice(0, 5).map((u, i) => ({ k: u.mg, score: WANT_SEC[i] }));
    P.answer((cb) => cb(null, { ok: true, done: true, again: true, top: top5 }));
    w.ACS_APT_SESSION.unlock("resume", GATE(null));
    for (let i = 0; i < 80 && !d.getElementById("apt-report-save-btn"); i++) await wait(50);
    await wait(200);
    const card = cardOf(d), rows = rowsOf(card);
    ok(!!card && rows.length === 5, L + " R1: नतीजे के पन्ने पर उद्यमों की 5 पंक्तियाँ", "rows " + rows.length + " · " + tx(card).slice(0, 160));
    const S1 = JSON.parse(w.localStorage.getItem(KS) || "{}"), PV = (S1.prev && S1.prev.udy) || [];
    ok(PV.length === 5 && PV.map((u) => u.n).join(",") === E.slice(0, 5).map((u) => u.n).join(","), L + " R1: उद्यम रुचि के घटते क्रम में, 5 ही", PV.map((u) => u.n + ":" + u.s).join(" "));
    ok(!!card && card.querySelectorAll(".apt-chip").length === 0 && !d.getElementById("apt-all24") && tx(card).indexOf("100") < 0,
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
    ok(!!label && uA.every((l, i) => l === (i + 1) + ") " + PV[i].nm + " (" + label + secName[E[i].mg] + ")"), L + " R6: हर उद्यम-पंक्ति: \"N) नाम (सेक्टर: …)\"", uA.join(" | ").slice(0, 300));
    rows.forEach(function (r, i) {
      const nm = r.querySelector(".nm"), sec = r.querySelector(".apt-sec"), pv = PV[i] || {};
      ok(!!nm && nameOf(r) === String(pv.nm || "") && nameOf(r).length > 1, L + " R2: पंक्ति " + (i + 1) + ": उद्यम का नाम", nameOf(r) + " | " + pv.nm);
      ok(!!sec && !!label && !!secName[E[i].mg] && tx(sec) === (label + secName[E[i].mg]).trim() && !!(nm.compareDocumentPosition(sec) & 4) && pv.m === E[i].mg,
         L + " R2: पंक्ति " + (i + 1) + ": नाम के बाद \"सेक्टर: \" और उसी उद्यम का सेक्टर", tx(sec) + " | चाहिए: " + label + secName[E[i].mg]);
      const f2 = sec ? parseFloat((sec.getAttribute("style") || "").replace(/^.*font-size:\s*([\d.]+)px.*$/, "$1")) : 0;
      ok(f2 >= 16, L + " R2: पंक्ति " + (i + 1) + ": सेक्टर की पंक्ति के अक्षर 16px या बड़े", String(f2));
    });
    if (topCheck) {
      ok((await topCheck(UID, SID, top5, textA)) === "OK", L + " R6: पुराने रूप का पाठ: server की जाँच पास (पुरानी परीक्षा)", textA.slice(0, 160));
      if (SRV_NEW) ok((await topCheck(UID, SID, top5, textA, SRV_UDY)) === "OK", L + " R6: पुराने रूप का पाठ नए server पर भी पास (पुराना पन्ना खुला रह गया हो)");
      ok((await topCheck(UID, SID, top5, textA.replace(": 90", ": 91"))) !== "OK", L + " R6: अंक बदला हुआ पाठ फेल (जाँच सचमुच चलती है)");
    }
    const prevA = S1.prev;
    await wait(300); P.close();

    /* ===== ब. नया server: जवाब में "udy" ===== */
    const Q = await openPage(L, { [KS]: sessRecord(null), [KQ]: JSON.stringify({ sid: SID, qs: QS }) });
    const w2 = Q.w, d2 = w2.document;
    Q.answer((cb) => cb(null, { ok: true, done: true, again: true, top: top5, udy: SRV_UDY }));
    w2.ACS_APT_SESSION.unlock("resume", GATE(null));
    for (let i = 0; i < 80 && !d2.getElementById("apt-report-save-btn"); i++) await wait(50);
    for (let i = 0; i < 60; i++) { const s0 = JSON.parse(w2.localStorage.getItem(KS) || "{}"); if (s0.cur && s0.cur.fin === "done" && Array.isArray(s0.cur.udyS)) break; await wait(50); }
    await wait(200);
    const card2 = cardOf(d2), rows2 = rowsOf(card2);
    const S2 = JSON.parse(w2.localStorage.getItem(KS) || "{}"), PV2 = (S2.prev && S2.prev.udy) || [];
    ok(rows2.length === 5 && PV2.map((u) => u.n).join(",") === SRV.map((u) => u.n).join(",") && PV2.every((u, i) => u.m === SRV[i].mg),
       L + " N1: नतीजा server की सूची से (क्रम server का); फ़ोन में रखा नतीजा भी वही", PV2.map((u) => u.n).join(",") + " / " + SRV.map((u) => u.n).join(","));
    ok(rows2.every((r, i) => nameOf(r) === String((PV2[i] || {}).nm || "") && tx(r.querySelector(".apt-sec")) === (label + secName[SRV[i].mg]).trim()) && nameOf(rows2[0]) === String(PV[1].nm) && nameOf(rows2[1]) === String(PV[0].nm),
       L + " N1: हर पंक्ति में नाम, उसके नीचे उसी उद्यम का सेक्टर (server के क्रम में)", rows2.map((r) => nameOf(r) + " / " + tx(r.querySelector(".apt-sec"))).join(" | ").slice(0, 300));
    ok(!!card2 && card2.querySelectorAll(".apt-chip").length === 0 && !d2.getElementById("apt-all24"), L + " N1: सेक्टर के अंकों की कोई सूची नहीं");
    const b4 = rows2[3] ? rows2[3].querySelector("a.apt-btn.apt-mini") : null;
    ok(!!b4 && b4.getAttribute("href") === E[3].course, L + " N1: कोर्स की कड़ी उद्यम-सूची से (server की सूची में भी)", b4 ? b4.getAttribute("href") : "no button");
    sb = d2.getElementById("apt-report-save-btn"); if (sb) sb.click();
    for (let i = 0; i < 40 && !Q.calls.save.length; i++) await wait(50);
    const textB = String((Q.calls.save[0] || {}).text || ""), linesB = textB.split("\n");
    if (process.env.ACS_SHOW) console.log("---- " + L + " : सेव होने वाला पाठ (नया रूप) ----\n" + textB);
    const uB = linesB.filter((l) => /^[1-5]\) /.test(l));
    ok(uB.length === 5 && parseTopLikeServer(textB).length === 0 && !/: \d{1,3}\s*$/m.test(textB.split("\n").slice(1).join("\n")) && linesB.length === 8,
       L + " N2: नया रूप: सिर्फ़ 5 उद्यम; सेक्टर के अंकों की कोई पंक्ति नहीं", textB.slice(0, 300));
    ok(uB.every((l, i) => l === (i + 1) + ") " + PV2[i].nm + " (" + label + secName[SRV[i].mg] + ")"), L + " N2: हर पंक्ति: \"N) नाम (सेक्टर: …)\", server के क्रम में", uB.join(" | ").slice(0, 300));
    if (notHi) ok(!DEV.test(textB) && !DEV.test(tx(card2)), L + " R10: नए रूप के पाठ और पन्ने पर हिंदी नहीं", (textB.match(/[\u0900-\u097F]+/) || [""])[0]);
    if (topCheck && !SRV_NEW) ok((await topCheck(UID, SID, top5, textB)) !== "OK", L + " N3: पुराना server (zip v1.16) नए रूप का पाठ नहीं मानता (इसीलिए पन्ना उसे तभी भेजता है, जब server ने उद्यम गिने हों)");
    if (topCheck && SRV_NEW) {
      ok((await topCheck(UID, SID, top5, textB, SRV_UDY)) === "OK", L + " N3: नए रूप का पाठ: server की जाँच पास", textB.slice(0, 200));
      const sw = linesB.slice(); const i1 = sw.indexOf(uB[0]), i2 = sw.indexOf(uB[1]); sw[i1] = "1) " + uB[1].slice(3); sw[i2] = "2) " + uB[0].slice(3);
      ok((await topCheck(UID, SID, top5, sw.join("\n"), SRV_UDY)) !== "OK", L + " N3: दो उद्यमों की जगह बदली: फेल");
      ok((await topCheck(UID, SID, top5, linesB.filter((l) => l !== uB[4]).join("\n"), SRV_UDY)) !== "OK", L + " N3: एक पंक्ति घटी: फेल");
      ok((await topCheck(UID, SID, top5, textB)) !== "OK", L + " N3: पुरानी परीक्षा (server के पास उद्यम नहीं) पर नया रूप: फेल");
    }
    ok(Q.errs.length === 0, L + " : पन्ने पर कोई JS-ग़लती नहीं (नया server)", Q.errs.join(" | "));
    await wait(300); Q.close();

    /* ===== N4. "पिछला नतीजा" कार्ड दूसरे फ़ोन पर: फ़ोन में कुछ नहीं रखा, server के उद्यम ===== */
    const LASTN = { sid: SID, top: top5, udy: SRV_UDY, answered: 16, endAtMs: Date.now() - 86400000, finishDay: "2026-12-21", lang: L };
    const P4 = await openPage(L, {});
    P4.w.ACS_APT_SESSION.unlock("free", GATE(LASTN));
    for (let i = 0; i < 80 && !(P4.w.document.querySelectorAll("#apt-last .apt-sec").length === 5); i++) await wait(50);
    const c4 = P4.w.document.getElementById("apt-last");
    const secs4 = c4 ? Array.prototype.slice.call(c4.querySelectorAll(".apt-sec")) : [];
    const names4 = secs4.map((x) => tx(x.previousElementSibling).replace(/^\d+\.\s*/, ""));
    ok(!!c4 && secs4.length === 5 && c4.querySelectorAll(".apt-chip").length === 0 && secs4.every((x, i) => tx(x) === (label + secName[SRV[i].mg]).trim()) && names4.join("|") === PV2.map((u) => u.nm).join("|"),
       L + " N4: दूसरे फ़ोन पर: server के 5 उद्यम (नाम इसी भाषा में), हर एक के नीचे सेक्टर; सेक्टर के अंक नहीं", c4 ? tx(c4).slice(0, 260) : "no card");
    sb = P4.w.document.getElementById("apt-report-save-btn"); if (sb) sb.click();
    for (let i = 0; i < 40 && !P4.calls.save.length; i++) await wait(50);
    const text4 = String((P4.calls.save[0] || {}).text || "");
    ok(text4.split("\n").slice(1).join("\n") === textB.split("\n").slice(1).join("\n") && (P4.calls.save[0] || {}).sid === SID, L + " N4: दूसरे फ़ोन से सेव होने वाला पाठ वही नया रूप", text4.slice(0, 200));
    if (topCheck && SRV_NEW) ok((await topCheck(UID, SID, top5, text4, SRV_UDY)) === "OK", L + " N4: उसका पाठ: server की जाँच पास");
    if (notHi) ok(!!c4 && !DEV.test(tx(c4)), L + " R10: कार्ड पर हिंदी नहीं", c4 ? (tx(c4).match(/[\u0900-\u097F]+[^.]{0,30}/) || [""])[0] : "");
    ok(P4.errs.length === 0, L + " : कार्ड पर कोई JS-ग़लती नहीं (दूसरा फ़ोन)", P4.errs.join(" | "));
    await wait(200); P4.close();

    /* ===== R8. पुरानी परीक्षा का कार्ड (server के पास उद्यम नहीं), इसी फ़ोन पर ===== */
    const LASTO = { sid: SID, top: top5, answered: 16, endAtMs: Date.now() - 86400000, finishDay: "2026-12-21", lang: L };
    const P2 = await openPage(L, { [KS]: sessRecord(prevA) });
    P2.w.ACS_APT_SESSION.unlock("free", GATE(LASTO));
    await wait(300);
    const c2 = P2.w.document.getElementById("apt-last");
    const secsO = c2 ? Array.prototype.slice.call(c2.querySelectorAll(".apt-sec")) : [], chipsO = c2 ? Array.prototype.slice.call(c2.querySelectorAll(".apt-chip")) : [];
    ok(!!c2 && secsO.length === 5 && chipsO.length === 5 && secsO.every((x, i) => tx(x) === (label + secName[E[i].mg]).trim()) && !!(secsO[4].compareDocumentPosition(chipsO[0]) & 4),
       L + " R8: पुरानी परीक्षा का कार्ड: इसी फ़ोन के 5 उद्यम (सेक्टर के साथ), फिर server के 5 सेक्टर (पुराना रूप)", c2 ? tx(c2).slice(0, 260) : "no card");
    sb = P2.w.document.getElementById("apt-report-save-btn"); if (sb) sb.click();
    for (let i = 0; i < 40 && !P2.calls.save.length; i++) await wait(50);
    const textO = String((P2.calls.save[0] || {}).text || "");
    ok(parseTopLikeServer(textO).length === 5, L + " R8: उसकी रिपोर्ट पुराने रूप में (सेक्टर के अंक के साथ)", textO.slice(0, 200));
    if (topCheck) ok((await topCheck(UID, SID, top5, textO)) === "OK", L + " R8: उसका पाठ: server की जाँच पास");
    ok(P2.errs.length === 0, L + " : कार्ड पर कोई JS-ग़लती नहीं (पुरानी परीक्षा)", P2.errs.join(" | "));
    await wait(200); P2.close();

    /* ===== "पिछला हिसाब" कार्ड (server का कोई पिछला नतीजा नहीं; सिर्फ़ इसी फ़ोन में रखा): उद्यम, हर एक के नीचे सेक्टर; सेक्टर के अंक नहीं ===== */
    {
      const P5 = await openPage(L, { [KS]: sessRecord(prevA) });
      P5.w.ACS_APT_SESSION.unlock("free", GATE(null));
      await wait(300);
      const hc = P5.w.document.getElementById("apt-hisab"), hs = hc ? Array.prototype.slice.call(hc.querySelectorAll(".apt-sec")) : [];
      ok(!!hc && hs.length === 5 && hc.querySelectorAll(".apt-chip").length === 0 && hs.every((x, i) => tx(x) === (label + secName[E[i].mg]).trim()) && P5.errs.length === 0,
         L + " \"पिछला हिसाब\" कार्ड: 5 उद्यम, हर एक के नीचे सेक्टर; सेक्टर के अंक नहीं", hc ? tx(hc).slice(0, 220) : "no card " + P5.errs.join("|"));
      P5.close();
    }
    /* ===== R9. पुराना रखा नतीजा (m के बिना) ===== */
    const old = JSON.parse(JSON.stringify(prevA)); old.udy.forEach((u) => { delete u.m; });
    const P3 = await openPage(L, { [KS]: sessRecord(old) });
    P3.w.ACS_APT_SESSION.unlock("free", GATE(LASTO));
    await wait(300);
    const c3 = P3.w.document.getElementById("apt-last");
    ok(!!c3 && c3.querySelectorAll(".apt-sec").length === 0 && c3.querySelectorAll(".apt-row").length === 10 && P3.errs.length === 0,
       L + " R9: पुराना रखा नतीजा (m के बिना): 5 उद्यम और 5 सेक्टर, कोई ग़लती नहीं", c3 ? "rows " + c3.querySelectorAll(".apt-row").length + " · " + P3.errs.join("|") : "no card");
    P3.close();
  }
  finishUp(true);
})().catch(function (e) { console.log("❌ रोबोट रुक गया: " + (e && e.stack || e)); process.exit(1); });
