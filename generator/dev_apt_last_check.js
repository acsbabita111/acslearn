/* ════════════════════════════════════════════════════════════
   generator/dev_apt_last_check.js v1.1 · 18-Dec-2026 (website v1.17, server zip v1.16; ChatGPT ऑडिट 18-Dec v3, S12): नए हिस्से F और G।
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
    const mine = JSON.stringify({ used: {}, attempts: [], prev: { sid: SID_A, at: Date.now() - 86400000, sec: [], udy: [{ nm: "मेरा उद्यम", n: 5, c: "/udyam/x.html" }] } });
    const P = await openPage("hi", { acs_apt_sess_v1: mine }); const d = P.w.document;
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
    const runGate = (R, loc) => {
      const got = [];
      const S = { showBuy: () => got.push(["buy"]), showLimit: function () { got.push(["limit"].concat([].slice.call(arguments))); }, showOpen: (o) => got.push(["open", o]), showError: (e) => got.push(["error", e]),
        unlock: (m, g) => got.push(["unlock", m, g]), localSid: () => loc || null };
      const c = { window: { ACS_APT_SESSION: S }, auth: { currentUser: { uid: "u1" } }, call: (n, d, cb) => cb(null, R), wireBuyButton() {}, setMsg() {}, L: (x) => x, got: got };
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
    ok(g4.length === 1 && g4[0][0] === "unlock" && g4[0][1] === "free" && g4[0][2].last === LAST, "an open gate: unlock with the answer (as before)"); }

  console.log(fail ? "⛔ dev_apt_last_check: " + fail + " जाँच फ़ेल (" + pass + " पास)" : "🏁 ALL PASS (" + pass + " checks) dev_apt_last_check v1.1" + (topCheck ? " (with the server's own report check)" : " (without the server file: the server check was skipped)"));
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("CRASH " + (e && e.stack || e)); process.exit(1); });
