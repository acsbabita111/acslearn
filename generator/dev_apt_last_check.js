/* ════════════════════════════════════════════════════════════
   generator/dev_apt_last_check.js v1.0 · 18-Dec-2026 (website v1.16, server zip v1.15; ChatGPT संयुक्त ऑडिट 19-Dec v2, S10)
   असली करियर-पन्ना (हर भाषा का aptitude-test.html, उसकी अपनी स्क्रिप्टें, असली assets/apt-session.js v2.27) jsdom में खुलता है।
   भुगतान-फ़ाइल (apt-pay.js, Firebase) की जगह एक नक़ली ACS_APT_PAY: वह सिर्फ़ दर्ज करता है कि पन्ना server से क्या माँगता है।
   जाँचें:
     A. दूसरा फ़ोन (इस फ़ोन में कुछ नहीं): द्वार का "last" आए, तो "आपका पिछला नतीजा" कार्ड (5 सेक्टर और अंक), फ़ोन वाला "पिछला हिसाब"
        नहीं; "सेव" दबाने पर रिपोर्ट उसी परीक्षा (sid) पर; रिपोर्ट का पाठ server की असली जाँच (index.js reportTopCheck: अंक और
        सेक्टर-चिह्न) पास करता है। 14 भाषाओं में। अनजान सेक्टर वाला last = कार्ड नहीं। चलती परीक्षा हो = कार्ड नहीं।
     B. जमा का जवाब खोया ('err', 'wait'): पन्ना दोबारा खुलने पर वही जवाब फिर जाते हैं (उसी sid के, सिर्फ़ अंक-रूप), नतीजा-पन्ना
        दिखता है, जवाब आने पर सेव उसी sid पर; द्वार (localSid) ऐसा प्रयास इसी फ़ोन का मानता है।
     C. पहले से 'done' वाला जमा प्रयास, या 7 दिन से पुराना: फेंका जाता है (शुरुआत का पन्ना), कुछ नहीं भेजा जाता।
     D. server "gone" कहे: परीक्षा गिनी नहीं गई, सेव का पैसा/रास्ता नहीं खुलता (साफ़ संदेश)।
     E. इस फ़ोन में प्रश्न न बचे हों: वही जवाब फिर जाते हैं, "रुकिए" दिखता है, जवाब आने पर पुराना प्रयास हटता है।
   चलाना: ACS_JSDOM=<jsdom का पता> node generator/dev_apt_last_check.js [server index.js]
   ════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
let JSDOM, ResourceLoader, VirtualConsole;
try { ({ JSDOM, ResourceLoader, VirtualConsole } = require(process.env.ACS_JSDOM || "jsdom")); } catch (e) { console.log("⛔ jsdom नहीं मिला। ACS_JSDOM में उसका पता दें।"); process.exit(1); }
const SRV = process.argv[2] || "";
let pass = 0, fail = 0;
function ok(c, m, info) { if (c) pass++; else { fail++; console.log("❌ " + m + (info ? "\n     " + String(info).slice(0, 300) : "")); } return !!c; }

/* ---------- the server's own report check (index.js, v113 helpers), if the server file is given ---------- */
let topCheck = null;
if (SRV && fs.existsSync(SRV)) {
  const S = fs.readFileSync(SRV, "utf8");
  const H = (S.match(/\/\* <v113-helpers> \*\/[\s\S]*?\/\* <\/v113-helpers> \*\//g) || []).join("\n");
  const FR = /^const FEE_RULE_LIVE = "[^"]+";$/m.exec(S), FB = /^const FEE_BUILD_LIVE = "[^"]+";$/m.exec(S);
  class HttpsError extends Error { constructor(c, m, d) { super(m); this.code = c; this.details = d; } }
  const AD = {};
  const db = { collection: (c) => ({ doc: (id) => ({ get: async () => ({ exists: c === "aptDone" && !!AD[id], data: () => AD[id] }) }), where() { return this; }, get: async () => ({ empty: true, forEach() {}, docs: [] }) }) };
  const ctx = { HttpsError, db, admin: { firestore: { FieldValue: { serverTimestamp: () => 0 } } }, console: { error() {}, log() {} }, process: { env: {} }, Date, String, Number, Math, JSON, Object, Array, Promise, RegExp };
  vm.createContext(ctx);
  vm.runInContext((FR ? FR[0] + "\n" : "") + (FB ? FB[0] + "\n" : "") + H + "\nthis.__rtc = reportTopCheck;", ctx);
  topCheck = async function (uid, sid, top, text) { AD[sid] = { uid: uid, sid: sid, top: top }; try { await ctx.__rtc(uid, sid, text); return "OK"; } catch (e) { return (e.details && e.details.code) || e.message; } };
}

/* ---------- the page ---------- */
class Loader extends ResourceLoader {
  fetch(url, opt) {
    const u = new URL(url);
    if (u.hostname !== "acslearn.com") return Promise.resolve(Buffer.from(""));
    if (/\/assets\/apt-pay\.js$/.test(u.pathname)) return Promise.resolve(Buffer.from(""));   /* the payment file (Firebase): the stub below */
    const f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return Promise.resolve(Buffer.from(""));
    return Promise.resolve(fs.readFileSync(f));
  }
}
const SID_A = "a1b2c3d4e5f6a7b8c9d0e1f2", SID_B = "b1b2c3d4e5f6a7b8c9d0e1f2";
function mkQ(id, i, m) {   /* the four kinds of the real bank */
  const o = (n, d) => ({ t: "विकल्प " + n, mg: [1 + ((m + d) % 24)] });
  const kind = i % 4, q = { id: id, text: "प्रश्न " + id, t: "प्रश्न " + id, mg: [m], udy: [i], band: [1, 2, 3] };
  if (kind === 0) q.type = "scale";
  else if (kind === 1) { q.type = "pick"; q.opts = [o("क", 0), o("ख", 1), o("ग", 2), o("घ", 3)]; }
  else if (kind === 2) { q.type = "pair"; q.opts = [o("क", 0), o("ख", 5)]; }
  else { q.type = "story"; q.opts = [o("क", 0), o("ख", 7), o("ग", 9)]; }
  return q;
}
const QS = []; for (let i = 1; i <= 120; i++) QS.push(mkQ("q" + i, i, 1 + (i % 24)));
function answers(n) { const a = {}; QS.slice(0, n).forEach((q, i) => { a[q.id] = q.type === "scale" ? { v: i % 5 } : q.type === "pick" ? { first: i % 4, last: (i + 1) % 4 } : { v: i % 2 }; }); return a; }
const ANS = answers(110);
function sessRecord(over) {
  return JSON.stringify({ cur: Object.assign({ sid: SID_B, n: 1, band: 3, locked: true, fin: "err", lockedAt: Date.now() - 3600000, ans: ANS, exp: Date.now() - 1000, k: 3 }, over || {}), used: {}, attempts: [{ n: 1, band: 3, doneAt: "2026-12-18" }], birthYear: 2008 });
}
function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }
async function openPage(lang, store) {
  const file = lang === "hi" ? "aptitude-test.html" : lang + "/aptitude-test.html";
  const html = fs.readFileSync(path.join(ROOT, file), "utf8");
  const calls = { finish: [], save: [], num: 0 };
  let finishAnswer = null;
  const vc = new VirtualConsole(); vc.on("jsdomError", (e) => { if (!/Not implemented: navigation/.test(String(e && e.message))) console.log("   (page error) " + (e && e.message)); });   /* regate() reloads the page: jsdom cannot */
  const dom = new JSDOM(html, { url: "https://acslearn.com/" + file, runScripts: "dangerously", resources: new Loader(), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      Object.keys(store || {}).forEach((k) => w.localStorage.setItem(k, store[k]));
      w.ACS_PAY_START_MS = 4102444800000;   /* the free era (before 26-Jan-2027): the free save button */
      w.confirm = () => true; w.alert = () => {}; w.scrollTo = () => {};
      w.ACS_APT_PAY = {
        finish(d, cb) { calls.finish.push(JSON.parse(JSON.stringify(d))); if (finishAnswer) setTimeout(() => finishAnswer(cb), 5); },
        saveReport(text, cb, sid, opt) { calls.save.push({ text: text, sid: sid, opt: opt }); setTimeout(() => cb(null, { reportText: text, orderId: "order_T1" }), 5); },
        reportNumber(cb) { calls.num++; setTimeout(() => cb(null, { found: true, reportNo: "ACS-CR-2026-ABC123", validUntil: "2031-12-17", status: "valid" }), 5); }
      };
    } });
  const w = dom.window;
  for (let i = 0; i < 100 && !(w.ACS_APT_SESSION && w.document.readyState === "complete"); i++) await wait(50);
  await wait(200);
  return { w: w, calls: calls, answer(fn) { finishAnswer = fn; }, close() { w.close(); } };
}
const GATE = (last) => ({ ok: true, loggedIn: true, now: Date.now(), mode: "free", quota: { canStart: true }, rules: { minSetSec: 600, maxSetSec: 2400, pauseMinSec: 60, pauseMaxSec: 300 }, langs: ["hi"], last: last });
const LAST = { sid: SID_A, top: [{ k: 1, score: 80 }, { k: 3, score: 72 }, { k: 7, score: 66 }, { k: 12, score: 60 }, { k: 20, score: 55 }], answered: 110, endAtMs: Date.now() - 86400000, finishDay: "2026-12-17", lang: "hi" };
const LANGS = ["hi", "en", "kn", "bn", "or", "ur", "gu", "ta", "ml", "te", "as", "mr", "pa", "ne"];

(async function () {
  console.log("A. दूसरा फ़ोन: \"आपका पिछला नतीजा\" कार्ड, 14 भाषाओं में; रिपोर्ट server की असली जाँच से");
  for (const L of LANGS) {
    const P = await openPage(L, {});
    const w = P.w, d = w.document;
    w.ACS_APT_SESSION.unlock("free", GATE(LAST));
    await wait(300);
    const card = d.getElementById("apt-last"), rows = card ? card.querySelectorAll(".apt-row") : [];
    const chips = card ? Array.prototype.map.call(card.querySelectorAll(".apt-chip"), (c) => c.textContent) : [];
    ok(!!card && rows.length === 5 && chips.join(",") === "80,72,66,60,55" && !d.getElementById("apt-hisab") && card.textContent.indexOf("17.12.2026") > -1,
       L + ": the card with 5 sectors and the server's scores, the test day, no phone-only card", card ? card.textContent.slice(0, 200) : "no card");
    ok(L === "hi" || !/[\u0900-\u0963\u0966-\u097F]/.test((card ? card.textContent : "").replace(/आपका पिछला नतीजा/g, "")) || L === "mr" || L === "ne",
       L + ": the card text is in the page language (no Hindi left)", card ? card.textContent.slice(0, 160) : "");
    const btn = d.getElementById("apt-report-save-btn");
    if (btn) btn.click();
    await wait(200);
    const sv = P.calls.save[0];
    ok(!!sv && sv.sid === SID_A && P.calls.finish.length === 0, L + ": save = the report of THAT test (sid), nothing sent to aptFinish", JSON.stringify(sv || {}).slice(0, 200));
    if (sv && topCheck) {
      const r = await topCheck("u1", SID_A, LAST.top, sv.text);
      ok(r === "OK", L + ": the report text passes the server's own check (scores and sector signs)", r + " | " + sv.text.slice(0, 200));
      const bad = sv.text.replace(": 72", ": 73");
      ok((await topCheck("u1", SID_A, LAST.top, bad)) === "report-mismatch", L + ": a changed score is refused by the same check (the check is live)");
    }
    ok(P.calls.num === 1 && /ACS-CR-2026-ABC123/.test(d.getElementById("apt-last").textContent), L + ": after saving, the report number shows (Print and WhatsApp open)");
    P.close();
  }
  { const P = await openPage("hi", {}); P.w.ACS_APT_SESSION.unlock("free", GATE(Object.assign({}, LAST, { top: LAST.top.slice(0, 4).concat([{ k: 99, score: 50 }]) }))); await wait(300);
    ok(!P.w.document.getElementById("apt-last"), "an unknown sector in last: no card (its text would not match the server)"); P.close(); }
  { const P = await openPage("hi", { acs_apt_sess_v1: sessRecord({ locked: false, fin: undefined, lockedAt: undefined, exp: Date.now() + 3600000 }), acs_apt_qs_v1: JSON.stringify({ sid: SID_B, qs: QS }) });
    P.w.ACS_APT_SESSION.unlock("resume", GATE(LAST)); await wait(300);
    ok(!P.w.document.getElementById("apt-last") && !!P.w.document.getElementById("apt-resume"), "a test is still open on this phone: no card (the resume button)"); P.close(); }
  { const P = await openPage("hi", {}); P.w.ACS_APT_SESSION.unlock("free", GATE(null)); await wait(300);
    ok(!P.w.document.getElementById("apt-last") && !!P.w.document.getElementById("apt-go"), "no last result (old server, or nothing in 30 days): the start page as before"); P.close(); }

  console.log("B. जमा का जवाब खोया: पन्ना दोबारा खुलने पर वही जवाब फिर, नतीजा फिर, सेव उसी sid पर");
  for (const L of ["hi", "kn", "ur"]) for (const st of ["err", "wait"]) {
    const P = await openPage(L, { acs_apt_sess_v1: sessRecord({ fin: st }), acs_apt_qs_v1: JSON.stringify({ sid: SID_B, qs: QS }) });
    const w = P.w, d = w.document;
    ok(w.ACS_APT_SESSION.localSid() === SID_B, L + "/" + st + ": the gate takes this locked attempt as this phone's (localSid)");
    let release = null; P.answer((cb) => { release = () => cb(null, { ok: true, done: true, again: true, top: LAST.top }); });
    w.ACS_APT_SESSION.unlock("resume", GATE(null));
    await wait(400);
    const f = P.calls.finish[0] || {};
    const want = {}; Object.keys(ANS).forEach((id) => { const a = ANS[id], c = {}; ["v", "v11", "first", "last"].forEach((k) => { if (typeof a[k] === "number") c[k] = a[k]; }); want[id] = c; });
    ok(P.calls.finish.length === 1 && f.sid === SID_B && JSON.stringify(f.ans) === JSON.stringify(want) && f.cancel === undefined,
       L + "/" + st + ": the same answers of the same test are sent again (numbers only)", JSON.stringify(f).slice(0, 160));
    const btn = d.getElementById("apt-report-save-btn");
    ok(!!btn, L + "/" + st + ": the result page shows again (with the save button)");
    if (btn) btn.click();
    await wait(100);
    ok(P.calls.save.length === 0, L + "/" + st + ": while the server's answer is awaited, save waits");
    if (release) release();
    await wait(300);
    const S1 = JSON.parse(w.localStorage.getItem("acs_apt_sess_v1"));
    ok(S1.cur && S1.cur.fin === "done" && P.calls.save.length === 1 && P.calls.save[0].sid === SID_B, L + "/" + st + ": the server answers (again): done, and the save goes on, on the same test", JSON.stringify(P.calls.save[0] || {}).slice(0, 120));
    P.close();
  }

  console.log("C. पहले से 'done', या 7 दिन से पुराना: फेंका जाता है, कुछ नहीं भेजा जाता");
  for (const over of [{ fin: "done" }, { fin: "err", lockedAt: Date.now() - 8 * 86400000 }, { fin: "no" }]) {
    const P = await openPage("hi", { acs_apt_sess_v1: sessRecord(over), acs_apt_qs_v1: JSON.stringify({ sid: SID_B, qs: QS }) });
    P.w.ACS_APT_SESSION.unlock("free", GATE(null)); await wait(300);
    const S1 = JSON.parse(P.w.localStorage.getItem("acs_apt_sess_v1"));
    ok(P.calls.finish.length === 0 && !S1.cur && !!P.w.document.getElementById("apt-go"), JSON.stringify(over).slice(0, 60) + ": dropped, the start page, nothing sent");
    P.close();
  }

  console.log("D. server कहे \"gone\": परीक्षा गिनी नहीं गई");
  { const P = await openPage("hi", { acs_apt_sess_v1: sessRecord({ fin: "err" }), acs_apt_qs_v1: JSON.stringify({ sid: SID_B, qs: QS }) });
    P.answer((cb) => cb({ code: "gone", message: "gone" }));
    P.w.ACS_APT_SESSION.unlock("resume", GATE(null)); await wait(400);
    const btn = P.w.document.getElementById("apt-report-save-btn"); if (btn) btn.click(); await wait(100);
    const S1 = JSON.parse(P.w.localStorage.getItem("acs_apt_sess_v1")), msg = P.w.document.getElementById("apt-report-msg");
    ok(S1.cur.fin === "no" && P.calls.save.length === 0 && msg && /पूरी नहीं मानी गई/.test(msg.textContent), "gone: not counted, no save, the clear message", msg ? msg.textContent : "");
    P.close(); }

  console.log("E. इस फ़ोन में प्रश्न नहीं बचे");
  { const P = await openPage("hi", { acs_apt_sess_v1: sessRecord({ fin: "err" }) });
    let release = null; P.answer((cb) => { release = () => cb(null, { ok: true, done: true, again: true }); });
    P.w.ACS_APT_SESSION.unlock("resume", GATE(null)); await wait(300);
    const box = P.w.document.getElementById("apt-sess-box");
    ok(P.calls.finish.length === 1 && /server पर दर्ज हो रहा है/.test(box.textContent), "no questions left: the same answers are sent again, \"please wait\" shows", box.textContent.slice(0, 120));
    if (release) release(); await wait(300);
    const S1 = JSON.parse(P.w.localStorage.getItem("acs_apt_sess_v1"));
    ok(!S1.cur, "after the answer the old attempt is cleared (the page opens again with the card)");
    P.close(); }

  console.log(fail ? "⛔ dev_apt_last_check: " + fail + " जाँच फ़ेल (" + pass + " पास)" : "🏁 ALL PASS (" + pass + " checks) dev_apt_last_check v1.0" + (topCheck ? " (with the server's own report check)" : " (without the server file: the server check was skipped)"));
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("CRASH " + (e && e.stack || e)); process.exit(1); });
