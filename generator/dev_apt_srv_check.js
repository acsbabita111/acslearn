#!/usr/bin/env node
/* ============================================================
   generator/dev_apt_srv_check.js : v1.0 (10-Dec-2026, पैनल-ऑडिट v1.1)
   काम: करियर टेस्ट के हर भाषा-पन्ने पर, server की त्रुटि और नियम-पत्र के परदे की असली दौड़ (नक़ली server के साथ)।
   पन्ना jsdom में अपनी scripts के साथ खुलता है; assets/apt-pay.js (module) को यह यंत्र नक़ली Firebase देकर चलाता है
   (firebase के तीन import की जगह नक़ली कार्य; rules-gate.js भी उसी तरह)। website पर कुछ नहीं बदलता।
   हर भाषा (hi और LIVE की बाक़ी 13) में ये हालतें:
     S1  server का पूरा वाक्य (सूची वाला)   → पन्ने पर उसी भाषा का अनुवाद, हिंदी शून्य
     S2  {0} वाला साँचा                   → अनुवाद, बीच का हिस्सा वही
     S3  सूची से बाहर का संदेश             → उसी भाषा का आम वाक्य, हिंदी शून्य
     S4  नियम-पत्र बदला (दोबारा सहमति)     → परदा उसी भाषा में, हिंदी शून्य
     S5  नियम-पत्र की जाँच ही न हो सकी      → परदा उसी भाषा में, हिंदी शून्य
     S6  rules-gate.js न लद सका           → apt-pay का परदा उसी भाषा में, हिंदी शून्य
   हिंदी पन्ने पर (नियंत्रण): server का हिंदी वाक्य जैसा आता है वैसा, परदे पहले जैसे हिंदी + English।
   चलाना: ACS_JSDOM=<jsdom का पता> node generator/dev_apt_srv_check.js [भाषा…]
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const APTL = require("./lib_apt_langs.js");
function loadJsdom() { for (const p of [process.env.ACS_JSDOM, "jsdom"].filter(Boolean)) { try { return require(p); } catch (e) {} } console.log("⛔ jsdom नहीं मिला। ACS_JSDOM में उसका पता दें।"); process.exit(1); }
const { JSDOM, ResourceLoader, VirtualConsole } = loadJsdom();
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const ARG = process.argv.slice(2);
const LANGS = ARG.length ? ARG : APTL.LIVE.slice();
let pass = 0, fail = 0;
function ck(name, ok, info) { if (ok) pass++; else { fail++; console.log("❌ " + name + (info ? "\n     " + String(info).slice(0, 500) : "")); } return !!ok; }
process.on("uncaughtException", e => { const st = String(e && e.stack || e); if (/reading '_location'/.test(st)) return; console.log("⛔ " + st.slice(0, 400)); process.exit(1); });
const wait = ms => new Promise(r => setTimeout(r, ms));
const DEV = /[ऀ-ॣ०-ॿ]/;
function hindiTest(lg) { return (APTL.HINDI_MARKS && APTL.HINDI_MARKS[lg]) ? (s => !!APTL.hindiMark(lg, s)) : (s => DEV.test(s)); }

/* apt-pay.js और rules-gate.js को सादी script बनाना (import की जगह नक़ली कार्य) */
const PAY = rd("assets/apt-pay.js")
  .replace(/^import \{[^}]*\} from "https:\/\/www\.gstatic\.com[^"]*";\s*$/mg, "")
  .replace('import("/assets/rules-gate.js" + (again ? "?r=" + Date.now() : ""))', "window.__imp(again)");
if ((PAY.match(/^import /mg) || []).length || PAY.indexOf("window.__imp(again)") < 0) { console.log("⛔ apt-pay.js का ढाँचा बदला: यंत्र अद्यतन करें"); process.exit(1); }
const GATE = rd("assets/rules-gate.js").replace("export function rulesGate(", "window.__rulesGate = function rulesGate(");
const SRVLIST = JSON.parse(rd("generator/data/panel_i18n/server_msgs.json")).msgs.map(x => x.hi);
const M_FULL = "परीक्षा के लिए सक्रिय बैज या ₹100 का चांस चाहिए।";
const M_TPL = "चांस दर्ज नहीं हुआ — {0}";
if (SRVLIST.indexOf(M_FULL) < 0 || SRVLIST.indexOf(M_TPL) < 0) { console.log("⛔ जाँच के नमूना-संदेश server की सूची में नहीं"); process.exit(1); }

class Loader extends ResourceLoader {
  fetch(url) {
    let u; try { u = new URL(url); } catch (e) { return Promise.resolve(Buffer.from("")); }
    if (u.hostname !== "acslearn.com" || !/\.js$/.test(u.pathname)) return Promise.resolve(Buffer.from(""));
    if (/\/apt-pay\.js$/.test(u.pathname)) return Promise.resolve(Buffer.from(""));   /* यंत्र ख़ुद चलाता है */
    const f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (!fs.existsSync(f)) return Promise.reject(new Error("404 " + u.pathname));
    return Promise.resolve(fs.readFileSync(f));
  }
}
/* sc = हालत: { gate: {reject|resolve}, status: {resolve|reject}, impFail } */
async function run(lg, sc) {
  const file = (lg === "hi" ? "" : lg + "/") + "aptitude-test.html";
  const vc = new VirtualConsole(), errs = [];
  vc.on("jsdomError", e => { const m = String(e && (e.message || e)); if (!/Not implemented|Could not load (link|img|iframe)|Could not parse CSS/.test(m)) errs.push(m.slice(0, 200)); });
  const dom = new JSDOM(rd(file), { url: "https://acslearn.com/" + file, runScripts: "dangerously", resources: new Loader(), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = () => {}; w.alert = () => {}; w.open = () => null;
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));
      w.speechSynthesis = { cancel() {}, speak() {}, getVoices() { return []; } };
      w.fetch = () => Promise.resolve({ ok: false, text: () => Promise.resolve("") });
    } });
  const w = dom.window;
  await new Promise(r => { if (w.document.readyState === "complete") r(); else w.addEventListener("load", r); setTimeout(r, 4000); });
  await wait(300);
  const user = { uid: "u1", email: "t@example.com" };
  const fe = (msg) => { const e = new Error(msg); e.code = "functions/failed-precondition"; e.details = {}; return e; };
  w.__fb = {
    initializeApp: () => ({}), getAuth: () => ({ currentUser: user, signOut: () => Promise.resolve() }),
    onAuthStateChanged: (a, cb) => setTimeout(() => cb(user), 10),
    getFunctions: () => ({}),
    httpsCallable: (f, name) => (data) => {
      if (name === "rulesStatus") return sc.status();
      if (name === "rulesAccept") return Promise.resolve({ data: { ok: true } });
      if (name === "aptGate") return sc.gate ? sc.gate(fe) : Promise.resolve({ data: { loggedIn: true } });
      return Promise.resolve({ data: {} });
    }
  };
  w.__imp = function () {
    if (sc.impFail) return Promise.reject(new Error("load fail"));
    if (!w.__rulesGate) w.eval(GATE);
    return Promise.resolve({ rulesGate: w.__rulesGate });
  };
  w.eval("var initializeApp=window.__fb.initializeApp,getAuth=window.__fb.getAuth,onAuthStateChanged=window.__fb.onAuthStateChanged,getFunctions=window.__fb.getFunctions,httpsCallable=window.__fb.httpsCallable;\n" + PAY);
  await wait(1500);
  const d = w.document, out = [];
  const tw = d.createTreeWalker(d.body, w.NodeFilter.SHOW_TEXT); let n;
  while ((n = tw.nextNode())) { const t = n.nodeValue.replace(/\s+/g, " ").trim(); if (!t) continue; const e = n.parentElement; if (!e || e.closest("script,style,noscript,template,#acsLangList,[data-lname],#acsAddr,#acsTranslatePanel")) continue;
    if (e.closest("[hidden]") || (e.closest("[style]") && /display:\s*none/.test(e.closest("[style]").getAttribute("style") || ""))) continue;
    out.push(t); }
  const gateEl = d.getElementById("rulesGate");
  const res = { all: out.join(" ¦ "), gate: gateEl ? gateEl.textContent.replace(/\s+/g, " ").trim() : "", errs, w, dom };
  return res;
}
(async function () {
  for (const lg of LANGS) {
    if (!fs.existsSync(path.join(ROOT, (lg === "hi" ? "" : lg + "/") + "aptitude-test.html"))) { ck(lg + " : करियर टेस्ट पन्ना है", false); continue; }
    const HI = lg === "hi", hindi = hindiTest(lg);
    let P = null;
    if (!HI) { const f = "assets/i18n/apt_srv_" + lg + ".js"; if (!ck(lg + " : " + f + " है", fs.existsSync(path.join(ROOT, f)))) continue;
      const sb = {}; new Function("window", rd(f))(sb); P = sb.ACS_APT_SRV && sb.ACS_APT_SRV[lg]; if (!ck(lg + " : पैक पढ़ा गया", !!(P && P.D && P.T))) continue; }
    const noRules = () => Promise.resolve({ data: { applies: false } });
    /* S1 */
    { const r = await run(lg, { status: noRules, gate: fe => Promise.reject(fe(M_FULL)) });
      const want = HI ? M_FULL : P.D[M_FULL];
      ck(lg + " S1 : server का पूरा वाक्य पन्ने पर " + (HI ? "हिंदी में ही" : "उसी भाषा में"), r.all.indexOf(want) > -1, r.all.slice(0, 300));
      if (!HI) ck(lg + " S1 : पन्ने पर हिंदी शून्य", !hindi(r.all), (r.all.match(/[ऀ-ॿ][^¦]{0,40}/g) || []).slice(0, 3).join(" | "));
      ck(lg + " S1 : script-त्रुटि नहीं", r.errs.length === 0, r.errs.join(" | ")); r.dom.window.close(); }
    /* S2 */
    { const r = await run(lg, { status: noRules, gate: fe => Promise.reject(fe(M_TPL.replace("{0}", "ZX-4417"))) });
      const tpl = HI ? M_TPL : (P.T.filter(x => x[0] === M_TPL)[0] || [])[1];
      const want = (tpl || "").replace("{0}", "ZX-4417");
      ck(lg + " S2 : {0} वाला साँचा, बीच का हिस्सा वही", !!tpl && r.all.indexOf(want) > -1, want + "  ||  " + r.all.slice(0, 200));
      if (!HI) ck(lg + " S2 : पन्ने पर हिंदी शून्य", !hindi(r.all.replace("ZX-4417", "")));
      r.dom.window.close(); }
    /* S3 */
    { const odd = "यह कोई नया संदेश है जो सूची में नहीं।";
      const r = await run(lg, { status: noRules, gate: fe => Promise.reject(fe(odd)) });
      if (HI) ck(lg + " S3 : हिंदी पन्ने पर संदेश जैसा आया वैसा", r.all.indexOf(odd) > -1);
      else { ck(lg + " S3 : सूची से बाहर का संदेश: उसी भाषा का आम वाक्य", r.all.indexOf(P.D.__generic) > -1, r.all.slice(0, 200)); ck(lg + " S3 : पन्ने पर हिंदी शून्य", !hindi(r.all)); }
      r.dom.window.close(); }
    /* S4 */
    { const r = await run(lg, { status: () => Promise.resolve({ data: { applies: true, need: true, current: "1.3" } }) });
      if (HI) ck(lg + " S4 : नियम-पत्र परदा पहले जैसा (हिंदी + English)", /नियम-पत्र बदल गया है/.test(r.gate) && /The rules letter has changed/.test(r.gate), r.gate.slice(0, 160));
      else { ck(lg + " S4 : नियम-पत्र परदा उसी भाषा में", r.gate.indexOf(P.D["📜 नियम-पत्र बदल गया है"]) > -1 && r.gate.indexOf(P.D["आगे बढ़ें"]) > -1, r.gate.slice(0, 200));
        ck(lg + " S4 : परदे में हिंदी शून्य", !!r.gate && !hindi(r.gate), r.gate.slice(0, 200)); }
      r.dom.window.close(); }
    /* S5 */
    { const r = await run(lg, { status: () => Promise.reject(new Error("offline")) });
      if (HI) ck(lg + " S5 : जाँच-विफल परदा पहले जैसा", /नियम-पत्र की स्थिति नहीं जाँची जा सकी/.test(r.gate));
      else { ck(lg + " S5 : जाँच-विफल परदा उसी भाषा में", r.gate.indexOf(P.D["📜 नियम-पत्र की स्थिति नहीं जाँची जा सकी"]) > -1, r.gate.slice(0, 200));
        ck(lg + " S5 : परदे में हिंदी शून्य", !!r.gate && !hindi(r.gate)); }
      r.dom.window.close(); }
    /* S6 */
    { const r = await run(lg, { status: noRules, impFail: true });
      if (HI) ck(lg + " S6 : apt-pay का परदा पहले जैसा", /नियम-पत्र की जाँच नहीं हो पाई/.test(r.gate));
      else { ck(lg + " S6 : apt-pay का परदा उसी भाषा में", r.gate.indexOf(P.D["दोबारा कोशिश करें"]) > -1, r.gate.slice(0, 200));
        ck(lg + " S6 : परदे में हिंदी शून्य", !!r.gate && !hindi(r.gate)); }
      r.dom.window.close(); }
  }
  await wait(100);
  console.log("\nजाँचें: पास " + pass + " · FAIL " + fail);
  if (fail) { console.log("⛔ dev_apt_srv_check v1.0 : FAIL"); process.exit(1); }
  console.log("🏁 dev_apt_srv_check v1.0 : करियर टेस्ट के " + LANGS.length + " पन्नों पर server-संदेश और नियम-पत्र परदा अपनी भाषा में");
  process.exit(0);
})().catch(e => { console.log("⛔ जाँच बीच में रुकी: " + (e && e.stack || e)); process.exit(1); });
