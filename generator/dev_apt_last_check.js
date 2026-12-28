/* ════════════════════════════════════════════════════════════
   generator/dev_apt_last_check.js v1.2 · 18-Dec-2026 (website v1.18, server zip v1.16; ChatGPT ऑडिट 18-Dec v4, S14 साझा फ़ोन):
     सब पुरानी जाँचें अब खाते वाले डिब्बे ('acs_apt_sess_v1:' + uid, अंदर भी uid) पर; द्वार (GATE) में uid (apt-pay.js v2.17 देता है)।
     H. साझा फ़ोन (14 भाषाएँ): राम का रखा नतीजा, अंक, उद्यम, जन्म-साल और चलती परीक्षा श्याम को कभी नहीं दिखते (न "पिछला हिसाब",
        न resume, न सीमा-दिन पर); राम का डिब्बा अक्षर-अक्षर वैसा ही रहता है; राम लौटे तो अपना "पिछला हिसाब" और अपनी परीक्षा वहीं से।
        पुराना साझा डिब्बा (v1.17 तक, मालिक लिखा नहीं): जो हिस्सा server साबित करे (openSid या last.sid), वही उस खाते को मिलता है
        (चलती परीक्षा वहीं से जारी, नतीजे के उद्यम); बाक़ी किसी को नहीं दिखता। uid न हो (पुराना apt-pay.js) = फ़ोन का कुछ नहीं।
        दूसरे फ़ोन वाली परीक्षा छोड़ने पर सिर्फ़ अपना प्रश्न-डिब्बा हटता है। ऑडिटर की replay-privacy वाली जाँच, खाते वाले डिब्बे के साथ।
     G. (और) असली apt-pay.js का द्वार: इंजन को खाता (uid) मिलता है, localSid(uid, जवाब), "दूसरे फ़ोन" कार्ड को भी uid; जवाब आने तक
        खाता बदला = पन्ना दोबारा खुलता है।
     I. असली apt-pay.js का onAuthStateChanged: खुला पन्ना, फिर लॉगआउट या दूसरा खाता = पन्ना दोबारा खुलता है (पिछला नतीजा नहीं रहता);
        वही खाता दोबारा (token) = कुछ नहीं; पहले लॉगआउट, फिर login = सामान्य द्वार।
   पहले: v1.1 · 18-Dec-2026 (website v1.17, server zip v1.16; ChatGPT ऑडिट 18-Dec v3, S12): नए हिस्से F और G।
     F. आज की 2 परीक्षाएँ पूरी (द्वार showLimit(quota, जवाब)): जवाब में इसी खाते का "last" हो, तो "आपका पिछला नतीजा" कार्ड, रिपोर्ट सेव
        उसी परीक्षा (sid) पर, नीचे सीमा-संदेश; जन्म-साल और "शुरू करें" नहीं (तीसरी परीक्षा नहीं)। 14 भाषाओं में। last न हो, पुराना
        apt-pay.js (सिर्फ़ quota), या अनजान सेक्टर: पहले जैसा सीमा-कार्ड। इस फ़ोन में किसी और परीक्षा (और खाते) का रखा हिसाब कभी नहीं।
     G. असली assets/apt-pay.js का द्वार (gate) अलग चलाकर: आज की सीमा पर इंजन को quota के साथ aptGate का पूरा जवाब जाता है; बाक़ी क्रम
        (इसी फ़ोन की परीक्षा, दूसरे फ़ोन पर चलती परीक्षा, खुला द्वार) पहले जैसा।
   पहले: v1.0 · 18-Dec-2026 (website v1.16, server zip v1.15; ChatGPT संयुक्त ऑडिट 19-Dec v2, S10)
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
const UID = "u1", KS = "acs_apt_sess_v1:" + UID, KQ = "acs_apt_qs_v1:" + UID;   /* (v1.2, S14) इस खाते का डिब्बा */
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
function sessRecord(over, uid) {   /* (v1.2) uid = खाते वाला डिब्बा; uid === null = पुराना साझा डिब्बा (मालिक लिखा नहीं) */
  const o = { cur: Object.assign({ sid: SID_B, n: 1, band: 3, locked: true, fin: "err", lockedAt: Date.now() - 3600000, ans: ANS, exp: Date.now() - 1000, k: 3 }, over || {}), used: {}, attempts: [{ n: 1, band: 3, doneAt: "2026-12-18" }], birthYear: 2008 };
  if (uid !== null) o.uid = uid || UID;
  return JSON.stringify(o);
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
const GATE = (last, uid) => ({ ok: true, loggedIn: true, now: Date.now(), mode: "free", quota: { canStart: true }, rules: { minSetSec: 600, maxSetSec: 2400, pauseMinSec: 60, pauseMaxSec: 300 }, langs: ["hi"], last: last, uid: uid === undefined ? UID : uid });   /* uid: apt-pay.js v2.17 जोड़ता है */
const LAST = { sid: SID_A, top: [{ k: 1, score: 80 }, { k: 3, score: 72 }, { k: 7, score: 66 }, { k: 12, score: 60 }, { k: 20, score: 55 }], answered: 110, endAtMs: Date.now() - 86400000, finishDay: "2026-12-17", lang: "hi" };
const LANGS = ["hi", "en", "kn", "bn", "or", "ur", "gu", "ta", "ml", "te", "as", "mr", "pa", "ne", "zh", "es", "ar", "fr", "pt", "ru", "id", "de", "ja", "sd", "fa", "he", "ps", "si", "ms", "tr", "az", "kk", "uz", "vi", "tl", "sw", "ha", "so", "yo", "zu", "am", "ko", "th", "km", "my", "mai", "sa", "gom", "doi", "ks", "mni", "brx", "sat"];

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
  { const P = await openPage("hi", { [KS]: sessRecord({ locked: false, fin: undefined, lockedAt: undefined, exp: Date.now() + 3600000 }), [KQ]: JSON.stringify({ sid: SID_B, qs: QS }) });
    P.w.ACS_APT_SESSION.unlock("resume", GATE(LAST)); await wait(300);
    ok(!P.w.document.getElementById("apt-last") && !!P.w.document.getElementById("apt-resume"), "a test is still open on this phone: no card (the resume button)"); P.close(); }
  { const P = await openPage("hi", {}); P.w.ACS_APT_SESSION.unlock("free", GATE(null)); await wait(300);
    ok(!P.w.document.getElementById("apt-last") && !!P.w.document.getElementById("apt-go"), "no last result (old server, or nothing in 30 days): the start page as before"); P.close(); }

  console.log("B. जमा का जवाब खोया: पन्ना दोबारा खुलने पर वही जवाब फिर, नतीजा फिर, सेव उसी sid पर");
  for (const L of ["hi", "kn", "ur"]) for (const st of ["err", "wait"]) {
    const P = await openPage(L, { [KS]: sessRecord({ fin: st }), [KQ]: JSON.stringify({ sid: SID_B, qs: QS }) });
    const w = P.w, d = w.document;
    ok(w.ACS_APT_SESSION.localSid(UID, GATE(null)) === SID_B, L + "/" + st + ": the gate takes this locked attempt as this phone's, for THIS account (localSid(uid))");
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
    const S1 = JSON.parse(w.localStorage.getItem(KS));
    ok(S1.cur && S1.cur.fin === "done" && P.calls.save.length === 1 && P.calls.save[0].sid === SID_B, L + "/" + st + ": the server answers (again): done, and the save goes on, on the same test", JSON.stringify(P.calls.save[0] || {}).slice(0, 120));
    P.close();
  }

  console.log("C. पहले से 'done', या 7 दिन से पुराना: फेंका जाता है, कुछ नहीं भेजा जाता");
  for (const over of [{ fin: "done" }, { fin: "err", lockedAt: Date.now() - 8 * 86400000 }, { fin: "no" }]) {
    const P = await openPage("hi", { [KS]: sessRecord(over), [KQ]: JSON.stringify({ sid: SID_B, qs: QS }) });
    P.w.ACS_APT_SESSION.unlock("free", GATE(null)); await wait(300);
    const S1 = JSON.parse(P.w.localStorage.getItem(KS));
    ok(P.calls.finish.length === 0 && !S1.cur && !!P.w.document.getElementById("apt-go"), JSON.stringify(over).slice(0, 60) + ": dropped, the start page, nothing sent");
    P.close();
  }

  console.log("D. server कहे \"gone\": परीक्षा गिनी नहीं गई");
  { const P = await openPage("hi", { [KS]: sessRecord({ fin: "err" }), [KQ]: JSON.stringify({ sid: SID_B, qs: QS }) });
    P.answer((cb) => cb({ code: "gone", message: "gone" }));
    P.w.ACS_APT_SESSION.unlock("resume", GATE(null)); await wait(400);
    const btn = P.w.document.getElementById("apt-report-save-btn"); if (btn) btn.click(); await wait(100);
    const S1 = JSON.parse(P.w.localStorage.getItem(KS)), msg = P.w.document.getElementById("apt-report-msg");
    ok(S1.cur.fin === "no" && P.calls.save.length === 0 && msg && /पूरी नहीं मानी गई/.test(msg.textContent), "gone: not counted, no save, the clear message", msg ? msg.textContent : "");
    P.close(); }

  console.log("E. इस फ़ोन में प्रश्न नहीं बचे");
  { const P = await openPage("hi", { [KS]: sessRecord({ fin: "err" }) });
    let release = null; P.answer((cb) => { release = () => cb(null, { ok: true, done: true, again: true }); });
    P.w.ACS_APT_SESSION.unlock("resume", GATE(null)); await wait(300);
    const box = P.w.document.getElementById("apt-sess-box");
    ok(P.calls.finish.length === 1 && /server पर दर्ज हो रहा है/.test(box.textContent), "no questions left: the same answers are sent again, \"please wait\" shows", box.textContent.slice(0, 120));
    if (release) release(); await wait(300);
    const S1 = JSON.parse(P.w.localStorage.getItem(KS));
    ok(!S1.cur, "after the answer the old attempt is cleared (the page opens again with the card)");
    P.close(); }

  console.log("F. (S12) आज की 2 परीक्षाएँ पूरी: पिछला नतीजा + सीमा-संदेश, नई परीक्षा नहीं; 14 भाषाओं में");
  const QL = { canStart: false, today: 2, max: 2 };
  const GL = (last) => Object.assign(GATE(last), { quota: QL });
  const NOSTART = (d) => !d.getElementById("apt-go") && !d.getElementById("apt-yob") && !d.getElementById("apt-resume") && !d.getElementById("apt-fresh");
  const limNote = (d) => Array.prototype.filter.call(d.querySelectorAll("#apt-sess-box .apt-note"), (n) => n.textContent.indexOf("⛔") > -1);
  for (const L of LANGS) {
    const P = await openPage(L, {});
    const w = P.w, d = w.document;
    w.ACS_APT_SESSION.showLimit(QL, GL(LAST));
    await wait(300);
    const card = d.getElementById("apt-last"), rows = card ? card.querySelectorAll(".apt-row") : [];
    const chips = card ? Array.prototype.map.call(card.querySelectorAll(".apt-chip"), (c) => c.textContent) : [];
    const ln = limNote(d);
    ok(!!card && rows.length === 5 && chips.join(",") === "80,72,66,60,55" && !d.getElementById("apt-hisab") && card.textContent.indexOf("17.12.2026") > -1,
       L + ": limit day: the last-result card with the server's 5 sectors and scores", card ? card.textContent.slice(0, 160) : d.getElementById("apt-sess-box").textContent.slice(0, 200));
    ok(ln.length === 1 && NOSTART(d) && w.ACS_APT_FULL_ON === true, L + ": limit day: the day-limit message below, no birth year, no start button (no third test)", d.getElementById("apt-sess-box").textContent.slice(-220));
    ok(L === "hi" || L === "mr" || L === "ne" || !/[\u0900-\u0963\u0966-\u097F]/.test(ln.map((n) => n.textContent).join(" ")), L + ": limit day: the limit message is in the page language", ln.map((n) => n.textContent).join(" ").slice(0, 160));
    const btn = d.getElementById("apt-report-save-btn");
    if (btn) btn.click();
    await wait(200);
    const sv = P.calls.save[0];
    ok(!!sv && sv.sid === SID_A && P.calls.finish.length === 0, L + ": limit day: save = the report of THAT test (sid); nothing sent to aptFinish", JSON.stringify(sv || {}).slice(0, 160));
    if (sv && topCheck) ok((await topCheck("u1", SID_A, LAST.top, sv.text)) === "OK", L + ": limit day: the report text passes the server's own check");
    ok(P.calls.num === 1 && /ACS-CR-2026-ABC123/.test(card ? card.textContent : ""), L + ": limit day: after saving, the report number shows (Print and WhatsApp open)");
    P.close();
  }
  for (const [name, call] of [["no last result (nothing finished in 30 days, or server zip v1.14)", (S) => S.showLimit(QL, GL(null))],
                              ["the old apt-pay.js (quota only)", (S) => S.showLimit(QL)],
                              ["no last result in the count either (apt-pay.js v2.16, server without last)", (S) => S.showLimit(Object.assign({}, QL, { last: null }), GL(null))],
                              ["an unknown sector in last", (S) => S.showLimit(QL, GL(Object.assign({}, LAST, { top: LAST.top.slice(0, 4).concat([{ k: 99, score: 50 }]) })))],
                              ["last without sectors", (S) => S.showLimit(QL, GL(Object.assign({}, LAST, { top: [] })))]]) {
    const P = await openPage("hi", {}); const d = P.w.document;
    call(P.w.ACS_APT_SESSION); await wait(300);
    ok(!d.getElementById("apt-last") && limNote(d).length === 1 && NOSTART(d) && P.calls.save.length === 0, "limit day, " + name + ": the limit card as before (no card, no start)", d.getElementById("apt-sess-box").textContent.slice(0, 160));
    P.close();
  }
  { /* apt-pay.js v2.16 also puts last into the count (first argument): that alone opens the card too */
    const P = await openPage("hi", {}); const d = P.w.document;
    P.w.ACS_APT_SESSION.showLimit(Object.assign({}, QL, { last: LAST })); await wait(300);
    const b = d.getElementById("apt-report-save-btn"); if (b) b.click(); await wait(200);
    ok(!!d.getElementById("apt-last") && limNote(d).length === 1 && NOSTART(d) && P.calls.save.length === 1 && P.calls.save[0].sid === SID_A, "limit day, last only inside the count: the card, the limit message, save on that test");
    P.close(); }
  { /* this phone keeps the result of ANOTHER test (another account used this phone): never shown; only the server's last of THIS account */
    const other = JSON.stringify({ used: {}, attempts: [], prev: { sid: SID_B, at: Date.now() - 86400000, sec: [{ nm: "दूसरे खाते का सेक्टर", sc: 99 }], udy: [{ nm: "दूसरे खाते का उद्यम", n: 5, c: "/x" }] } });
    const P = await openPage("hi", { acs_apt_sess_v1: other }); const d = P.w.document;
    P.w.ACS_APT_SESSION.showLimit(QL, GL(LAST)); await wait(300);
    const box = d.getElementById("apt-sess-box").textContent + (d.getElementById("apt-hisab") ? "hisab" : "");
    ok(!!d.getElementById("apt-last") && box.indexOf("दूसरे खाते") < 0 && box.indexOf("hisab") < 0 && !d.getElementById("apt-last").querySelector("a"), "limit day: the phone's kept result of another test (another account) is never shown", box.slice(0, 200));
    P.close(); }
  { /* the same phone gave that test: its enterprise list shows too */
    const mine = JSON.stringify({ uid: UID, used: {}, attempts: [], prev: { sid: SID_A, at: Date.now() - 86400000, sec: [], udy: [{ nm: "मेरा उद्यम", n: 5, c: "/udyam/x.html" }] } });
    const P = await openPage("hi", { [KS]: mine }); const d = P.w.document;
    P.w.ACS_APT_SESSION.showLimit(QL, GL(LAST)); await wait(300);
    ok(!!d.getElementById("apt-last") && d.getElementById("apt-last").textContent.indexOf("मेरा उद्यम") > -1 && NOSTART(d), "limit day on the phone that gave the test: its enterprises too");
    P.close(); }
  { /* the engine already open (unlock first): a later showLimit changes nothing */
    const P = await openPage("hi", {}); const d = P.w.document;
    P.w.ACS_APT_SESSION.unlock("free", GATE(null)); await wait(200); P.w.ACS_APT_SESSION.showLimit(QL, GL(LAST)); await wait(200);
    ok(!!d.getElementById("apt-go") && !d.getElementById("apt-last"), "showLimit after the engine opened: ignored (as before)"); P.close(); }

  console.log("G. (S12) the real apt-pay.js gate: on the limit day the engine gets the whole aptGate answer");
  { const PAYSRC = fs.readFileSync(path.join(ROOT, "assets", "apt-pay.js"), "utf8");
    const i0 = PAYSRC.indexOf("  function gate(afterPay) {"), i1 = PAYSRC.indexOf("  function refreshStatus(");
    ok(i0 > 0 && i1 > i0, "apt-pay.js has gate() before refreshStatus()");
    const runGate = (R, loc, swap) => {   /* swap (v1.2, S14): जवाब आने से पहले खाता बदल जाए ("out" = लॉगआउट) */
      const got = []; got.ls = [];
      const S = { showBuy: () => got.push(["buy"]), showLimit: function () { got.push(["limit"].concat([].slice.call(arguments))); }, showOpen: (o) => got.push(["open", o]), showError: (e) => got.push(["error", e]),
        unlock: (m, g) => got.push(["unlock", m, g]), localSid: function (u, g) { got.ls.push([u, g]); return loc || null; } };
      const c = { window: { ACS_APT_SESSION: S }, auth: { currentUser: { uid: "u1" } }, wireBuyButton() {}, setMsg() {}, L: (x) => x, got: got, location: { reload: () => got.push(["reload"]) } };
      c.call = (n, d, cb) => { if (swap) c.auth.currentUser = swap === "out" ? null : { uid: swap }; cb(null, R); };
      vm.createContext(c); vm.runInContext("var checking=false;\n" + PAYSRC.slice(i0, i1) + "\ngate(false);", c);
      return got;
    };
    const R1 = { loggedIn: true, mode: "free", quota: QL, last: LAST, openSid: null };
    const g1 = runGate(R1);
    ok(g1.length === 1 && g1[0][0] === "limit" && g1[0][1].canStart === false && g1[0][1].today === 2 && g1[0][1].last === LAST && g1[0][2] === R1 && QL.last === undefined,
       "limit day: showLimit(the count with the last result, the whole aptGate answer); the server's quota object itself is not changed", JSON.stringify(g1).slice(0, 160));
    const g1b = runGate(Object.assign({}, R1, { last: null }));
    ok(g1b.length === 1 && g1b[0][0] === "limit" && g1b[0][1].last === null, "limit day without a last result: showLimit with last null (the page shows the old limit card)");
    const g2 = runGate(Object.assign({}, R1, { openSid: "zz" }));
    ok(g2.length === 1 && g2[0][0] === "open", "a test open on another phone: showOpen first (as before)");
    const g3 = runGate(R1, "zz9");
    ok(g3.length === 1 && g3[0][0] === "unlock" && g3[0][1] === "resume", "a test of this phone (not yet answered): resume first (as before)");
    const g4 = runGate(Object.assign({}, R1, { quota: { canStart: true } }));
    ok(g4.length === 1 && g4[0][0] === "unlock" && g4[0][1] === "free" && g4[0][2].last === LAST, "an open gate: unlock with the answer (as before)");
    /* (v1.2, S14) खाता */
    ok(g1.ls.length === 1 && g1.ls[0][0] === "u1" && g1.ls[0][1] === R1 && R1.uid === "u1", "S14: localSid is asked for THIS account (uid of the login that asked aptGate) with the answer", JSON.stringify(g1.ls.map((x) => x[0])));
    ok(g4[0][2].uid === "u1" && g1[0][2].uid === "u1", "S14: the engine gets the account (uid) with the answer (unlock and showLimit)");
    ok(g2[0][1].uid === "u1" && g2[0][1].sid === "zz", "S14: the \"test open on another phone\" card gets the account too (to drop only this account's question box)");
    const g5 = runGate(Object.assign({}, R1), null, "u2");
    ok(g5.length === 1 && g5[0][0] === "reload" && g5.ls.length === 0, "S14: the account changed while aptGate answered: the page opens again; nothing shown, nothing asked of this phone", JSON.stringify(g5));
    const g6 = runGate(Object.assign({}, R1), null, "out");
    ok(g6.length === 1 && g6[0][0] === "reload" && g6.ls.length === 0, "S14: logged out while aptGate answered: the page opens again", JSON.stringify(g6)); }


  console.log("H. (S14) साझा फ़ोन: राम का रखा नतीजा और परीक्षा श्याम को कभी नहीं; राम लौटे तो सब वहीं; 14 भाषाओं में");
  const RAM = "uram", SHY = "ushyam", KR = "acs_apt_sess_v1:" + RAM, KRQ = "acs_apt_qs_v1:" + RAM, KSH = "acs_apt_sess_v1:" + SHY, KSHQ = "acs_apt_qs_v1:" + SHY;
  const SID_R2 = "c1b2c3d4e5f6a7b8c9d0e1f2", SID_S = "d1b2c3d4e5f6a7b8c9d0e1f2";
  const RPREV = { sid: SID_A, at: Date.now() - 86400000, sec: [{ nm: "RAM_SECTOR_PRIVATE", sc: 88 }], mg: ["RAM_MG_PRIVATE"], udy: [{ nm: "RAM_UDYAM_PRIVATE", n: 5, c: "/udyam/ram-private.html" }] };
  const RAMBOX = JSON.stringify({ uid: RAM, used: { q1: 1, q2: 1 }, attempts: [{ n: 1, band: 3, doneAt: "2026-12-17" }], birthYear: 2001, prev: RPREV });
  const RAMRUN = JSON.stringify({ uid: RAM, used: { q1: 1 }, attempts: [], birthYear: 2001, prev: RPREV,
    cur: { sid: SID_R2, n: 2, band: 3, phase: 1, ids: { k1: QS.slice(0, 40).map((q) => q.id), k2: [], k3: [] }, begin: { 1: Date.now() - 60000 }, dl: { 1: Date.now() + 2000000 }, pos: 5, ans: answers(5), topMg: [], locked: false, exp: Date.now() + 3600000 } });
  const RAMQS = JSON.stringify({ sid: SID_R2, qs: QS.slice(0, 40) });
  const OLDRAM = JSON.stringify({ used: { q1: 1 }, attempts: [{ n: 1, band: 3, doneAt: "2026-12-17" }], birthYear: 2001, prev: RPREV });   /* v1.17 तक का साझा डिब्बा, मालिक लिखा नहीं */
  const leak = (d) => /RAM_|ram-private/.test(d.body.innerHTML) || /2001/.test((d.getElementById("apt-yob") || {}).value || "");
  const snapStore = (w) => { const o = {}; for (let i = 0; i < w.localStorage.length; i++) { const k = w.localStorage.key(i); o[k] = w.localStorage.getItem(k); } return o; };
  for (const L of LANGS) {
    /* the audit's case: Ram's result is on this phone (his own box, and the old shared box too); Shyam logs in, has no test of his own */
    const P = await openPage(L, { [KR]: RAMBOX, acs_apt_sess_v1: OLDRAM }); const w = P.w, d = w.document;
    const before = snapStore(w), g = GATE(null, SHY);
    ok(w.ACS_APT_SESSION.localSid(SHY, g) === null, L + ": Shyam: this phone has no test of HIS (localSid null)");
    w.ACS_APT_SESSION.unlock("free", g); await wait(300);
    ok(!d.getElementById("apt-hisab") && !d.getElementById("apt-last") && !leak(d) && !!d.getElementById("apt-go"),
       L + ": Shyam sees none of Ram's result: no \"previous\" card, no sectors, scores, enterprises, birth year; his own start page", (d.getElementById("apt-hisab") ? "hisab! " : "") + d.getElementById("apt-sess-box").textContent.slice(0, 160));
    ok(JSON.stringify(snapStore(w)) === JSON.stringify(before), L + ": Ram's boxes stay letter for letter (nothing deleted, nothing moved to Shyam)");
    P.close();
  }
  { /* Ram comes back on the same phone (no server result in 30 days): his own phone card, as before */
    const P = await openPage("hi", { [KR]: RAMBOX }); const d = P.w.document;
    P.w.ACS_APT_SESSION.unlock("free", GATE(null, RAM)); await wait(300);
    const hc = d.getElementById("apt-hisab");
    ok(!!hc && !/RAM_SECTOR_PRIVATE/.test(hc.textContent) && /RAM_UDYAM_PRIVATE/.test(hc.textContent) && d.getElementById("apt-yob").value === "2001", "Ram again: his own \"previous\" card (his enterprises; since v2.31 no sector scores when enterprises are there) and his birth year", hc ? hc.textContent.slice(0, 120) : "no card");
    P.close(); }
  { /* Ram's running test: Shyam cannot resume it; Ram resumes it where he left */
    const P = await openPage("hi", { [KR]: RAMRUN, [KRQ]: RAMQS }); const w = P.w, d = w.document;
    ok(w.ACS_APT_SESSION.localSid(SHY, GATE(null, SHY)) === null && w.ACS_APT_SESSION.localSid(RAM, GATE(null, RAM)) === SID_R2, "a running test of Ram: localSid null for Shyam, Ram's sid for Ram");
    w.ACS_APT_SESSION.unlock("free", GATE(null, SHY)); await wait(300);
    ok(!d.getElementById("apt-resume") && !leak(d) && !!d.getElementById("apt-go"), "Shyam: no resume button of Ram's test, nothing of Ram's");
    /* Shyam starts his own test: Ram's boxes stay; Ram's seen questions are not sent for Shyam */
    let startD = null;
    w.ACS_APT_PAY.start = (dd, cb) => { startD = dd; setTimeout(() => cb(null, { sid: SID_S, exp: Date.now() + 9000000, questions: QS.slice(40, 80), releaseAt: Date.now(), deadline: Date.now() + 2400000, now: Date.now() }), 5); };
    const ramBefore = w.localStorage.getItem(KR) + "|" + w.localStorage.getItem(KRQ);
    const yb = d.getElementById("apt-yob"); if (yb) yb.value = "2006";
    const go = d.getElementById("apt-go"); if (go) go.click(); await wait(300);
    const sh = JSON.parse(w.localStorage.getItem(KSH) || "{}"), shq = JSON.parse(w.localStorage.getItem(KSHQ) || "{}");
    ok(!!startD && startD.seen.indexOf("q1") < 0 && sh.uid === SHY && sh.cur && sh.cur.sid === SID_S && sh.birthYear === 2006 && shq.sid === SID_S,
       "Shyam's own test goes into HIS box (his sid, his birth year, his questions); Ram's seen questions are not sent", JSON.stringify(startD && startD.seen).slice(0, 80));
    ok(w.localStorage.getItem(KR) + "|" + w.localStorage.getItem(KRQ) === ramBefore, "Ram's running test and questions stay untouched while Shyam tests");
    P.close();
    const P2 = await openPage("hi", { [KR]: RAMRUN, [KRQ]: RAMQS, [KSH]: JSON.stringify(sh), [KSHQ]: JSON.stringify(shq) }); const d2 = P2.w.document;
    P2.w.ACS_APT_SESSION.unlock("resume", GATE(null, RAM)); await wait(300);
    const rs = d2.getElementById("apt-resume");
    ok(!!rs && /5 \/ 120/.test(d2.getElementById("apt-sess-box").textContent), "Ram again: \"continue where you left\" (5 / 120 answered) of HIS test", d2.getElementById("apt-sess-box").textContent.slice(0, 120));
    if (rs) rs.click(); await wait(300);
    ok(!!d2.querySelector(".apt-q") && !/apt-go/.test(d2.getElementById("apt-sess-box").innerHTML), "Ram's test resumes (the question screen opens)");
    P2.close(); }
  { /* the limit day: Shyam with no result of his own sees only the limit card; with his own server result only his card */
    const P = await openPage("hi", { [KR]: RAMBOX, acs_apt_sess_v1: OLDRAM }); const d = P.w.document;
    P.w.ACS_APT_SESSION.showLimit(QL, Object.assign(GATE(null, SHY), { quota: QL })); await wait(300);
    ok(!d.getElementById("apt-last") && !d.getElementById("apt-hisab") && !leak(d) && limNote(d).length === 1, "limit day, Shyam without a result: the limit card only, nothing of Ram's");
    P.close();
    const SLAST = Object.assign({}, LAST, { sid: SID_S });
    const P2 = await openPage("hi", { [KR]: RAMBOX, acs_apt_sess_v1: OLDRAM }); const d2 = P2.w.document;
    P2.w.ACS_APT_SESSION.showLimit(QL, Object.assign(GATE(SLAST, SHY), { quota: QL })); await wait(300);
    ok(!!d2.getElementById("apt-last") && !leak(d2) && !d2.getElementById("apt-last").querySelector("a"), "limit day, Shyam with his own server result: his card (server sectors), none of Ram's enterprises");
    P2.close(); }
  { /* a copied box whose inside names another account: never shown */
    const P = await openPage("hi", { [KSH]: RAMBOX }); const d = P.w.document;
    P.w.ACS_APT_SESSION.unlock("free", GATE(null, SHY)); await wait(300);
    ok(!d.getElementById("apt-hisab") && !leak(d), "a box under Shyam's key that says uid Ram inside: not shown"); P.close(); }
  { /* the old apt-pay.js (no uid): nothing of this phone is read */
    const P = await openPage("hi", { [KR]: RAMRUN, [KRQ]: RAMQS, acs_apt_sess_v1: OLDRAM }); const w = P.w, d = w.document;
    ok(w.ACS_APT_SESSION.localSid() === null, "no account given (old apt-pay.js): localSid null");
    w.ACS_APT_SESSION.unlock("free", GATE(null, null)); await wait(300);
    ok(!d.getElementById("apt-hisab") && !d.getElementById("apt-resume") && !leak(d) && !!d.getElementById("apt-go"), "no account given: no card, no resume, nothing of anyone's"); P.close(); }

  console.log("H2. (S14) पुराना साझा डिब्बा (v1.17 तक): server जो साबित करे, सिर्फ़ वही उस खाते को");
  { /* the update moment: a running test in the old box; the server says it is this account's open test */
    const P = await openPage("hi", { acs_apt_sess_v1: sessRecord({ locked: false, fin: undefined, lockedAt: undefined, exp: Date.now() + 3600000 }, null), acs_apt_qs_v1: JSON.stringify({ sid: SID_B, qs: QS }) });
    const w = P.w, d = w.document;
    ok(w.ACS_APT_SESSION.localSid(SHY, GATE(null, SHY)) === null && w.localStorage.getItem("acs_apt_sess_v1") !== null, "old box, a running test, no proof for Shyam: not his, the old box stays");
    const g = Object.assign(GATE(null), { openSid: SID_B });
    ok(w.ACS_APT_SESSION.localSid(UID, g) === SID_B, "old box, the server's openSid = that test: it is this account's (localSid)");
    const nb = JSON.parse(w.localStorage.getItem(KS) || "{}"), nq = JSON.parse(w.localStorage.getItem(KQ) || "{}");
    ok(nb.uid === UID && nb.cur && nb.cur.sid === SID_B && nb.birthYear === 2008 && nq.sid === SID_B && w.localStorage.getItem("acs_apt_sess_v1") === null && w.localStorage.getItem("acs_apt_qs_v1") === null,
       "the test, its birth year and its questions move into this account's box; the old shared box is gone");
    w.ACS_APT_SESSION.unlock("resume", g); await wait(300);
    ok(!!d.getElementById("apt-resume"), "the test goes on (the resume button), right after the update"); P.close(); }
  { /* the update moment, finish lost ('err'): the server already has the result (last.sid) */
    const P = await openPage("hi", { acs_apt_sess_v1: sessRecord({ fin: "err" }, null), acs_apt_qs_v1: JSON.stringify({ sid: SID_B, qs: QS }) });
    const w = P.w, g = GATE(Object.assign({}, LAST, { sid: SID_B }));
    ok(w.ACS_APT_SESSION.localSid(UID, g) === SID_B, "old box, a sent test whose answer was lost, the server's last = that test: this account's");
    let release = null; P.answer((cb) => { release = () => cb(null, { ok: true, done: true, again: true, top: LAST.top }); });
    w.ACS_APT_SESSION.unlock("resume", g); await wait(400);
    ok(P.calls.finish.length === 1 && P.calls.finish[0].sid === SID_B && !!w.document.getElementById("apt-report-save-btn"), "the same answers go again and the result page shows (S10 as before)");
    if (release) release(); await wait(200); P.close(); }
  { /* the old box mixed two accounts (v1.17 kept one box): Ram's result (prev) and Shyam's running test (cur) */
    const mixed = JSON.stringify({ used: { q9: 1 }, attempts: [], birthYear: 2006, prev: RPREV,
      cur: { sid: SID_S, n: 1, band: 3, phase: 1, ids: { k1: QS.slice(0, 40).map((q) => q.id), k2: [], k3: [] }, begin: { 1: Date.now() - 60000 }, dl: { 1: Date.now() + 2000000 }, pos: 2, ans: answers(2), topMg: [], locked: false, exp: Date.now() + 3600000 } });
    const P = await openPage("hi", { acs_apt_sess_v1: mixed, acs_apt_qs_v1: JSON.stringify({ sid: SID_S, qs: QS.slice(0, 40) }) }); const w = P.w, d = w.document;
    const gR = GATE(LAST, RAM);   /* Ram's server result = SID_A = the old prev */
    ok(w.ACS_APT_SESSION.localSid(RAM, gR) === null, "mixed old box, Ram (server last = the old result): no test of his (the running one is not his)");
    const rb = JSON.parse(w.localStorage.getItem(KR) || "{}"), ob = JSON.parse(w.localStorage.getItem("acs_apt_sess_v1") || "{}");
    ok(rb.uid === RAM && rb.prev && rb.prev.sid === SID_A && !rb.cur && !rb.birthYear && ob.cur && ob.cur.sid === SID_S && !ob.prev, "Ram gets only the proven result; the running test stays in the old box (not his)");
    w.ACS_APT_SESSION.unlock("free", gR); await wait(300);
    const lc = d.getElementById("apt-last");
    ok(!!lc && /RAM_UDYAM_PRIVATE/.test(lc.textContent) && !d.getElementById("apt-resume"), "Ram: his last-result card with his enterprises; no resume of the other test");
    P.close();
    const P2 = await openPage("hi", { acs_apt_sess_v1: JSON.stringify(ob), acs_apt_qs_v1: JSON.stringify({ sid: SID_S, qs: QS.slice(0, 40) }), [KR]: JSON.stringify(rb) }); const w2 = P2.w, d2 = w2.document;
    const gS = Object.assign(GATE(null, SHY), { openSid: SID_S });
    ok(w2.ACS_APT_SESSION.localSid(SHY, gS) === SID_S && w2.localStorage.getItem("acs_apt_sess_v1") === null && JSON.parse(w2.localStorage.getItem(KSH)).birthYear === 2006, "Shyam (server openSid = the running test): the test is his, with its birth year; the old box is empty now");
    w2.ACS_APT_SESSION.unlock("resume", gS); await wait(300);
    ok(!!d2.getElementById("apt-resume") && !leak(d2), "Shyam: resumes his test; nothing of Ram's shows");
    P2.close(); }
  { /* old box, nothing proven (last is another test): no card for anyone, the old box stays */
    const P = await openPage("hi", { acs_apt_sess_v1: OLDRAM }); const w = P.w, d = w.document;
    ok(w.ACS_APT_SESSION.localSid(RAM, GATE(null, RAM)) === null && w.localStorage.getItem("acs_apt_sess_v1") === OLDRAM, "old box without proof: nothing moves");
    w.ACS_APT_SESSION.unlock("free", GATE(null, RAM)); await wait(300);
    ok(!d.getElementById("apt-hisab") && !leak(d), "old box without proof: no phone card (the owner is not known), not even for the real owner"); P.close(); }
  { /* the card "a test open on another phone": dropping it removes only this account's question box */
    const P = await openPage("hi", { [KRQ]: RAMQS, [KSHQ]: JSON.stringify({ sid: "zz", qs: QS.slice(0, 3) }) }); const w = P.w, d = w.document;
    P.answer((cb) => cb(null, { ok: true }));
    w.ACS_APT_SESSION.showOpen({ sid: "zz", exp: Date.now() + 1000, uid: SHY }); await wait(100);
    const b = d.getElementById("apt-drop-open"); if (b) b.click(); await wait(200);
    ok(P.calls.finish.length === 1 && P.calls.finish[0].cancel === true && w.localStorage.getItem(KSHQ) === null && w.localStorage.getItem(KRQ) === RAMQS, "dropping Shyam's open test: only Shyam's question box goes; Ram's stays");
    P.close(); }
  { /* the auditor's replay-privacy probe (hideStaticNotices alone in a vm), with real keys: another account's box and the old box are never shown */
    const SRC = fs.readFileSync(path.join(ROOT, "assets", "apt-session.js"), "utf8");
    const code = SRC.slice(SRC.indexOf("  function hideStaticNotices()"), SRC.indexOf("  function limitOrLast("));
    const probe = (store, gate) => { const ins = [];
      const ctx = { window: {}, document: { getElementById: (id) => id === "apt-sess-box" ? { parentNode: { insertBefore: (hc) => ins.push(hc.innerHTML) } } : null, createElement: () => ({}) },
        localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem() {}, removeItem() {} }, GATE: gate, DLOC: "en-IN", L: (x) => x };
      vm.runInNewContext(code + "\nhideStaticNotices();", ctx); return ins; };
    const A = JSON.stringify({ uid: "A", prev: { sid: "A-test", at: Date.now(), sec: [{ nm: "ACCOUNT_A_PRIVATE_MARKER", sc: 88 }] } });
    const LEG = JSON.stringify({ prev: { sid: "A-test", at: Date.now(), sec: [{ nm: "ACCOUNT_A_PRIVATE_MARKER", sc: 88 }] } });
    const r1 = probe({ "acs_apt_sess_v1:A": A, acs_apt_sess_v1: LEG }, { last: null, loggedIn: true, mode: "free", uid: "B" });
    const r2 = probe({ "acs_apt_sess_v1:B": A }, { last: null, loggedIn: true, mode: "free", uid: "B" });
    const r3 = probe({ "acs_apt_sess_v1:A": A }, { last: null, loggedIn: true, mode: "free", uid: "A" });
    const r4 = probe({ "acs_apt_sess_v1:A": A }, { last: null, loggedIn: true, mode: "free" });
    ok(r1.length === 0 && r2.length === 0 && r4.length === 0 && r3.length === 1 && /ACCOUNT_A_PRIVATE_MARKER/.test(r3[0]),
       "replay-privacy with real keys: B never sees A (A's box, the old box, a copied box, no uid); A sees his own card", JSON.stringify([r1.length, r2.length, r3.length, r4.length])); }

  console.log("I. (S14) the real apt-pay.js onAuthStateChanged: logout or another account on an open page = the page opens again");
  { const PAYSRC = fs.readFileSync(path.join(ROOT, "assets", "apt-pay.js"), "utf8");
    const i0 = PAYSRC.indexOf("  var seenUid = null;"), i1 = PAYSRC.lastIndexOf("})();");
    if (ok(i0 > 0 && i1 > i0, "apt-pay.js has the seenUid watch before the end (v2.17)")) {
    const run = (seq) => {
      const ev = []; let h = null;
      const c = { onAuthStateChanged: (a, fn) => { h = fn; }, auth: {}, location: { reload: () => ev.push("reload") }, document: { getElementById: () => null },
        previewHide: () => {}, rulesFirst: (f) => f(), gate: () => ev.push("gate"), retryPending: () => {}, wireBuyButton: () => {}, window: { ACS_APT_SESSION: { showBuy: () => ev.push("buy") } } };
      vm.createContext(c); vm.runInContext(PAYSRC.slice(i0, i1), c);
      seq.forEach((u) => { if (ev[ev.length - 1] !== "reload") h(u); });
      return ev.join(",");
    };
    ok(run([{ uid: "A" }, null]) === "gate,reload", "A's page, then logout: the page opens again", run([{ uid: "A" }, null]));
    ok(run([{ uid: "A" }, { uid: "B" }]) === "gate,reload", "A's page, then B logs in (another tab): the page opens again", run([{ uid: "A" }, { uid: "B" }]));
    ok(run([{ uid: "A" }, { uid: "A" }]) === "gate,gate", "the same account again: no reload (the normal gate)", run([{ uid: "A" }, { uid: "A" }]));
    ok(run([null, { uid: "B" }]) === "buy,gate", "logged out first, then B logs in: the normal gate, no reload", run([null, { uid: "B" }])); } }

  console.log(fail ? "⛔ dev_apt_last_check: " + fail + " जाँच फ़ेल (" + pass + " पास)" : "🏁 ALL PASS (" + pass + " checks) dev_apt_last_check v1.2" + (topCheck ? " (with the server's own report check)" : " (without the server file: the server check was skipped)"));
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("CRASH " + (e && e.stack || e)); process.exit(1); });
