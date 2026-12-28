#!/usr/bin/env node
/* ================================================================
   dev_panel_i18n_check.js v1.9 (21-Nov-2026) : पैनल-1 का पहरेदार
   (17-Dec-2026, join-login-bhasha v1.2 के साथ): join में विद्यार्थी / नौकरी-इच्छुक / उद्यमी चुनते ही पन्ना Google वाला हो जाता है
     (Founder 06-Dec: इनका रजिस्ट्रेशन सिर्फ़ Google से)। इसलिए इन तीनों की ईमेल-फ़ॉर्म वाली दौड़ें (J[en]/J[hi]/JP) अब नहीं चलतीं;
     उनकी जगह नई जाँच JL: हर भाषा में इन तीनों में से कोई भी चुनो, तो Google वाला पन्ना लौटे, भूमिका ख़ाली रहे, नियम-फ़ाइल न लदे।
     बाक़ी सब भूमिकाओं की पूरी दौड़ पहले जैसी। भाषा-पट्टी अब dropdown (option[data-plang]); click() option पर change भेजता है।
   (05-Dec-2026, Google Join v1.1): नक़ली claimSession अब असली server की तरह sessionId लौटाता है (लॉगिन-पन्ना अब
     sessionId के बिना आगे नहीं बढ़ता, स्वतंत्र ऑडिट GJ-H03)।
   (05-Dec-2026, Google से जुड़ें): रजिस्ट्रेशन का पन्ना पहले Google वाला कार्ड दिखाता है; joinStep1 पहले "ईमेल वाले फ़ॉर्म" का बटन दबाता है (JG);
     लॉगिन के module में google-join.js का dynamic import भी नक़ली (window.__importGJ) से बदलता है।
   v2.0 (असमिया v1.0, 09-Dec-2026): LE जाँच का बासी उदाहरण सुधरा: te का अब अपना पैनल है, तो /te/ पर ?lang=te; /as/ पर ?lang=as;
     पैनल-रहित भाषा-घर का उदाहरण अब /zh/ (?lang=en)।
   v1.9 (खेप M-1): LE जाँच में भाषा-घर का "Login / Dashboard": पैनल वाली भाषा (kn) पर ?lang=kn, बाक़ी (te) पर ?lang=en,
   और /contact/en/ जैसे पते (भाषा दूसरे हिस्से में) पर ?lang=en (acs-universal.js v2.9)।
   v1.8 (कन्नड़ क-1 v1.3, ऑडिट की शर्त): English नियम-पत्र बासी या ग़ायब हो, तो हिंदी नियम पन्ने के भीतर नहीं दिखते (J6, J7, J7b):
     सूचना + हिंदी नियम-पत्र की अलग कड़ी + दोबारा कोशिश; सहमति नहीं ली जाती। पहले यहाँ हिंदी मूल पन्ने के भीतर दिखता था।
   v1.7 (कन्नड़ क-1 v1.2, Founder का आदेश 16-Nov-2026): हर ग़ैर-हिंदी भाषा में साफ़ लिखा हो कि क़ानूनन हिंदी नियम-पत्र ही मान्य है, और हिंदी
     नियम-पत्र की कड़ी हो: नियम-परदे (L6), रजिस्ट्रेशन के नियम-चरण (J) और गाइड (G8) की जाँचें।
   v1.5 (पैनल-6): रजिस्ट्रेशन की OTP-माँग में सिर्फ़ email और lang जाते हैं (पासवर्ड नहीं)।
   v1.6 (कन्नड़ क-1): openPage का expect अब हर पैनल-भाषा के लिए; रजिस्ट्रेशन के क़दम (joinStep1 ...) बाहर भी मिलते हैं
     (dev_panel_lang_check.js के लिए)। English की जाँचें वही; भाषा-पट्टी में अब तीसरा बटन (कन्नड़) भी है।
   v1.5 (पैनल-6): OTP माँगते समय पैनल की भाषा server को जाती है (lang: "en" या "hi"), ताकि OTP का email उसी भाषा में आए:
   login, दोबारा OTP, पासवर्ड भूले, रजिस्ट्रेशन (L11, LH3, JP)।
   v1.4 (पैनल-5): 26 भूमिकाओं के English नियम-पत्र आ गए: "दर्ज होल" बंद। अब हर भूमिका में नियम English फ़ाइल से,
   consent_language = en, दर्ज संस्करण = हिंदी मूल की संख्या; बासी English फ़ाइल = हिंदी मूल + सूचना (J7, G9)।
   v1.1 (पैनल-1ख): + रजिस्ट्रेशन गाइड (G) और सूचियों का English क्रम (JS)
   v1.2 (पैनल-2): S3 दायरा अब सब dashboard समेत; पैक-इंजन v1.2 (data-tr-*); fb-विकल्प (नक़ली Firebase);
   L0: भाषा-बटन पर नाम तीनों रूप में (देवनागरी · रोमन · अपनी लिपि)।
   v1.3 (पैनल-3): S3 दायरे में server के संदेश; पैक में T (साँचे)।
   dashboard का अपना पहरेदार: dev_panel_dash_check.js
   (लॉगिन पन्ना /dashboard/ + रजिस्ट्रेशन /join.html, भाषा-इंजन + English पैक)
   Founder-नियम (15-Nov): पहले पूरा पैनल English, फिर बांग्ला, कन्नड़, मराठी;
   उसके बाद ही किसी कोर्स का अनुवाद। 🏁 के बिना यह काम आगे नहीं जाता।

   असली पन्ने नक़ली browser (jsdom) में चलते हैं; server की जगह नक़ली जवाब।
   जाँचें:
     S  : स्थिर जाँच (पैक ताज़ा, इंजन acs_lang नहीं पढ़ता, rules-gate, universal)
     L  : लॉगिन English: हर चरण, हर भूमिका-कार्ड, हर ग़लती-संदेश, OTP, पासवर्ड भूलना,
          नियम-परदा, session-विफलता : दिखने वाला हर पाठ और हर attribute बिना हिंदी
     LH : हिंदी पहले जैसी (इंजन होने से हिंदी पन्ने का एक अक्षर नहीं बदला)
     LS : भाषा बदलना बिना पन्ना खोले (English → हिंदी = बिल्कुल ताज़ा हिंदी पन्ना)
     LB : browser की भाषा से कभी नहीं (acs_lang=en हो तब भी हिंदी)
     J  : रजिस्ट्रेशन English: हर भूमिका (कार्ड + टीम के हर पद) का पूरा सफ़र
          step-1 → OTP → step-2 → नियम → step-3 → दस्तावेज़ → step-4 → submit → PDF
     JP : server को जाने वाला data English में भी हूबहू वही जो हिंदी में (हर भूमिका)
     JS : English में देश/राज्य/जिला सूचियाँ A-Z (value वही); हिंदी में मूल क्रम
     G  : रजिस्ट्रेशन गाइड English: हर खंड, नियम-कड़ियाँ (अनुवाद तभी जब संस्करण मिले), होम-कड़ी; हिंदी हूबहू
   चलाना (repo-root से):  npm i jsdom@24 --no-save   फिर   node generator/dev_panel_i18n_check.js
   (jsdom कहीं और हो तो:  ACS_JSDOM=<पता>/node_modules/jsdom node generator/dev_panel_i18n_check.js)
   ================================================================ */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.join(__dirname, "..");
function loadJsdom() {
  const tries = [process.env.ACS_JSDOM, "jsdom", path.join(ROOT, "node_modules/jsdom")].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) {} }
  console.log("⛔ jsdom नहीं मिला। पहले चलाएँ:  npm i jsdom@24 --no-save   (या ACS_JSDOM=<jsdom का पता>)");
  process.exit(2);
}
const { JSDOM, ResourceLoader, VirtualConsole } = loadJsdom();

let pass = 0, fail = 0;
function ck(name, ok, extra) {
  if (ok) { pass++; return true; }
  fail++; console.log("❌ " + name + (extra ? "\n     " + String(extra).slice(0, 900) : "")); return false;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DEV = /[ऀ-ॿ]/;
const rd = p => fs.readFileSync(path.join(ROOT, p), "utf8");

/* ───────────── S: स्थिर जाँच ───────────── */
const ENG = rd("assets/panel_i18n.js");
const PACK_SRC = rd("assets/i18n/panel_en.js");
const GATE = rd("assets/rules-gate.js");
const UNI = rd("assets/acs-universal.js");
function staticSuite() {
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, "generator/build_panel_i18n.js"), "en", "--check"], { encoding: "utf8" });
  ck("S1 English पैक ताज़ा है (build_panel_i18n.js en --check)", r.status === 0, (r.stdout || "") + (r.stderr || ""));
  const m = PACK_SRC.match(/window\.ACS_PANEL_PACKS\["en"\]=(\{[\s\S]*\});\s*$/);
  let P = null; try { P = m && JSON.parse(m[1]); } catch (e) {}
  ck("S2 पैक पढ़ने-योग्य JSON", !!P);
  if (P) {
    const vals = Object.values(P.D);
    ck("S3 पैक का दायरा login + join + guide + सब dashboard + server के संदेश (पैनल-3); पूरा पैनल हाँ, क्योंकि English के काग़ज़ (DOC_EN) और 27 नियम-पत्र अपने हैं (v1.9 का A खाना)", JSON.stringify(P.scope) === '["login","join","guide","dash-ext","dash-team","server"]' && P.complete === true && JSON.stringify(P.A) === '{"canvas":"own","rules":"own"}' && Array.isArray(P.T) && P.T.length > 40, JSON.stringify(P.scope) + " " + P.complete + " " + JSON.stringify(P.A));
    ck("S4 पैक के English में हिंदी अक्षर शून्य", vals.every(v => !DEV.test(v)), vals.filter(v => DEV.test(v)).slice(0, 5).join(" | "));
    ck("S5 पैक में em dash (—) और टूटा अक्षर (U+FFFD) शून्य", vals.every(v => v.indexOf("—") < 0 && v.indexOf("�") < 0));
  }
  ck("S6 इंजन acs_lang नहीं पढ़ता (browser की भाषा उसमें आ जाती है)", ENG.indexOf('getItem("acs_lang")') < 0 && ENG.indexOf("getItem('acs_lang')") < 0);
  ck("S7 इंजन में चाबी acs_dash_lang और has()", /var LSK="acs_dash_lang"/.test(ENG) && /has:known/.test(ENG));
  ck("S8 नियम-परदा भाषा देखता है और अनुवाद-इंजन से बाहर है", /function gateLang\(\)/.test(GATE) && /data-i18n-skip/.test(GATE));
  ck("S9 universal: 🌐 से चुनी भाषा acs_dash_lang में + पैनल पर वहीं बदलती है", /localStorage\.setItem\("acs_dash_lang", c\)/.test(UNI) && /ACS_PANEL_I18N\.set\(c\)/.test(UNI));
  for (const f of ["dashboard/_LOGIN_TEMPLATE.html", "_JOIN_TEMPLATE.html", "dashboard/index.html", "join.html"]) {
    const h = rd(f);
    ck("S10 " + f + " में इंजन + भाषा-पट्टी की जगह", /<script src="\/assets\/panel_i18n\.js"><\/script>/.test(h) && /id="acsPanelLangSlot"/.test(h));
  }
  const lt = rd("dashboard/_LOGIN_TEMPLATE.html");
  ck("S11 लॉगिन में पुराना hi/en toggle नहीं बचा", !/data-en=/.test(lt) && !/switchLang\(/.test(lt) && !/applyLang\(/.test(lt));
  /* join/login generator से ताज़ा हैं या नहीं : यह dev_dash_gen_check.js देखता है */
}

/* ───────────── नक़ली browser ───────────── */
const FB_COMPAT = "window.firebase={apps:[],initializeApp:function(c){this.apps.push({options:c});return this.apps[0];}," +
  "functions:function(){return {httpsCallable:function(n,o){return function(d){return window.__CALL(n,d).then(function(r){return {data:r};});};}};}};";
class Loader extends ResourceLoader {
  fetch(url) {
    let u; try { u = new URL(url); } catch (e) { return Promise.resolve(Buffer.from("")); }
    if (u.hostname === "acslearn.com") {
      let p = decodeURIComponent(u.pathname); if (p.endsWith("/")) p += "index.html";
      const f = path.join(ROOT, p);
      if (fs.existsSync(f) && fs.statSync(f).isFile()) return Promise.resolve(fs.readFileSync(f));
      return Promise.reject(new Error("404 " + p));
    }
    if (/firebase-app-compat\.js$/.test(u.pathname)) return Promise.resolve(Buffer.from(FB_COMPAT));
    return Promise.resolve(Buffer.from(""));
  }
}
function loginTransform(html) {
  let n = 0, dyn = 0, gj = 0;
  const out = html.replace(/<script type="module">([\s\S]*?)<\/script>/, function (m, body) {
    n++;
    body = body.replace(/^import \{([^}]*)\} from "[^"]*";$/gm, function (x, names) { n++; return "const {" + names.replace(/(\w+) as (\w+)/g, "$1: $2") + "} = window.__FB;"   /* "a as b" (import) = "a: b" (destructuring) */; });
    body = body.replace('import("/assets/rules-gate.js")', function () { dyn++; return "window.__importGate()"; });
    body = body.replace('import("/assets/google-join.js")', function () { gj++; return "window.__importGJ()"; });   /* (05-Dec-2026) Google से लॉगिन */
    return "<script>(async function(){\n" + body + "\n})();</script>";
  });
  if (n !== 5 || dyn !== 1 || gj !== 1) throw new Error("लॉगिन का module-script बदला हुआ है (imports " + (n - 1) + ", dynamic " + dyn + ", google " + gj + ") : robot अद्यतन करें");
  return out;
}
const GATE_CLASSIC = GATE.replace("export function rulesGate", "function rulesGate") + "\n;window.__RG={rulesGate:rulesGate};";
/* (06-Dec-2026, लॉगिन सिर्फ़ Google से) असली /assets/google-join.js, robot के नक़ली Firebase के साथ (import → window.__FB, export हटे):
   लॉगिन का हर दृश्य अब Google वाले बटन से चलता है, इसलिए असली errKey, callEnter, wireInapp ही जाँचे जाते हैं। */
const GJ_CLASSIC = (function () {
  let n = 0, e = 0;
  const body = rd("assets/google-join.js").replace(/^import \{([^}]*)\} from "[^"]*";$/gm, function (x, names) { n++; return "const {" + names + "} = window.__FB;"; })
    .replace(/^export (async function|function|const) /gm, function (x, k) { e++; return k + " "; });
  if (n !== 3 || e < 10 || /^export /m.test(body)) throw new Error("google-join.js का ढाँचा बदला हुआ है (imports " + n + ", exports " + e + ") : robot अद्यतन करें");
  return "(function(){\n" + body + "\nwindow.__GJ={gjText:gjText,inAppBrowser:inAppBrowser,errKey:errKey,googleSignIn:googleSignIn,currentGoogleUser:currentGoogleUser,callEnter:callEnter,signOutQuiet:signOutQuiet,wireInapp:wireInapp};\n})();";
})();

async function openPage(file, opt) {
  opt = opt || {};
  let html = rd(file);
  if (opt.transform) html = opt.transform(html);
  const urlPath = opt.urlPath || ("/" + file.replace(/index\.html$/, ""));
  const ctx = { calls: [], dialogs: [], errors: [], fetched: [], outside: [], userVals: new Set(), confirmAnswer: true, handlers: opt.handlers || {} };
  const vc = new VirtualConsole();
  vc.on("jsdomError", e => { const m = String(e && (e.message || e)); if (!/Not implemented|Could not load (link|img|iframe)/.test(m)) ctx.errors.push(m.slice(0, 300)); });
  const dom = new JSDOM(html, {
    url: "https://acslearn.com" + urlPath + (opt.query || ""), runScripts: "dangerously", resources: new Loader(),
    pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      if (/^[0-9]{1,15}$/.test(String(process.env.ACS_PAY_START_MS || ""))) w.ACS_PAY_START_MS = Number(process.env.ACS_PAY_START_MS);   /* (18-Dec-2026, server zip v1.13) जाँच-robot: भुगतान कब से (dashboard.js v6.65.0 का PAY_FROM_MS) */
      const ls = opt.ls || {}; for (const k of Object.keys(ls)) w.localStorage.setItem(k, ls[k]);
      w.scrollTo = function () {}; w.Element.prototype.scrollIntoView = function () {};
      w.alert = m => { ctx.dialogs.push(String(m)); };
      w.confirm = m => { ctx.dialogs.push(String(m)); return ctx.confirmAnswer; };
      w.prompt = m => { ctx.dialogs.push(String(m)); return null; };
      w.open = function () { return null; };
      Object.defineProperty(w.HTMLElement.prototype, "offsetParent", { configurable: true, get() {
        let el = this; while (el && el.nodeType === 1) { if (el.hidden || w.getComputedStyle(el).display === "none") return null; el = el.parentElement; }
        return this.ownerDocument.body; } });
      w.Image = function () { const o = {}; Object.defineProperty(o, "src", { set() { setTimeout(function () { if (o.onerror) o.onerror(); }, 0); } }); return o; };
      w.fetch = function (u) {
        const abs = new w.URL(String(u), w.location.href);
        if (abs.hostname === "acslearn.com") {
          let p = decodeURIComponent(abs.pathname); if (p.endsWith("/")) p += "index.html";
          ctx.fetched.push(p); const f = path.join(ROOT, p);
          if ((opt.missing || []).indexOf(p) > -1) return Promise.resolve({ ok: false, status: 404, text: () => Promise.resolve("") });
          /* (v1.1) failOnce: पहली बार internet-गड़बड़ी (fetch ही विफल), फिर सामान्य */
          if ((opt.failOnce || []).indexOf(p) > -1) { opt._failed = opt._failed || {}; if (!opt._failed[p]) { opt._failed[p] = 1; return Promise.reject(new TypeError("Failed to fetch")); } }
          if (fs.existsSync(f) && fs.statSync(f).isFile()) { let t = fs.readFileSync(f, "utf8"); if (opt.rewrite && opt.rewrite[p]) t = opt.rewrite[p](t); return Promise.resolve({ ok: true, status: 200, text: () => Promise.resolve(t), json: () => Promise.resolve(JSON.parse(t)) }); }
          return Promise.resolve({ ok: false, status: 404, text: () => Promise.resolve("") });
        }
        ctx.outside.push(abs.hostname);   /* (पिन-घर v1.1) पन्ना किसी बाहरी site से कुछ नहीं माँगता; पिन भी अपने ही घर से */
        return Promise.reject(new Error("offline"));
      };
      w.__CALL = function (name, data) {
        ctx.calls.push({ name, data: JSON.parse(JSON.stringify(data || {})) });
        const h = ctx.handlers[name];
        try { return Promise.resolve(h ? h(data, ctx) : {}); } catch (e) { return Promise.reject(e); }
      };
      const AUTH = { currentUser: { uid: "u1" }, signOut: () => Promise.resolve() };
      w.__FB = {
        initializeApp: () => ({}), getApps: () => [1], getApp: () => ({}), getAuth: () => AUTH, signOut: () => Promise.resolve(),
        GoogleAuthProvider: function () { this.setCustomParameters = function () {}; },
        signInWithPopup: () => w.__CALL("__gSignIn", {}),   /* (06-Dec-2026) Google की खिड़की */
        getFirestore: () => ({}), doc: () => ({}), getDoc: () => w.__CALL("__getDoc", {}),
        getFunctions: () => ({}), httpsCallable: (f, name) => (d => w.__CALL(name, d).then(r => ({ data: r })))
      };
      w.__importGate = () => { if (!w.__RG) w.eval(GATE_CLASSIC); return Promise.resolve(w.__RG); };
      w.__importGJ = () => { if (opt.gj) return Promise.resolve(opt.gj(w, ctx)); if (!w.__GJ) w.eval(GJ_CLASSIC); return Promise.resolve(w.__GJ); };   /* (06-Dec-2026) असली फ़ाइल */
      if (opt.fb) w.__FB = opt.fb(w, ctx);   /* (v1.2) dashboard-robot अपना नक़ली Firebase देता है */
    }
  });
  ctx.dom = dom; ctx.w = dom.window; ctx.d = dom.window.document;
  await new Promise(r => { if (ctx.d.readyState === "complete") r(); else dom.window.addEventListener("load", () => r()); setTimeout(r, 8000); });
  if (opt.expect && opt.expect !== "hi") await waitFor(ctx, () => ctx.w.ACS_PANEL_I18N && ctx.w.ACS_PANEL_I18N.active, 4000);   /* (v1.6) हर पैनल-भाषा (पहले सिर्फ़ "en") */
  await settle(ctx);
  return ctx;
}
async function waitFor(ctx, cond, ms) { const t0 = Date.now(); while (Date.now() - t0 < (ms || 3000)) { try { if (cond()) return true; } catch (e) {} await sleep(10); } return false; }
async function settle(ctx) { await sleep(25); await sleep(25); }
function typeIn(ctx, el, v) { el.value = v; el.dispatchEvent(new ctx.w.Event("input", { bubbles: true })); el.dispatchEvent(new ctx.w.Event("change", { bubbles: true })); }
function pick(ctx, el, v) { el.value = v; el.dispatchEvent(new ctx.w.Event("change", { bubbles: true })); }
function click(ctx, el) { if (el && el.tagName === "OPTION") { const sl = el.parentNode; sl.value = el.value; sl.dispatchEvent(new ctx.w.Event("change", { bubbles: true })); return; } el.dispatchEvent(new ctx.w.MouseEvent("click", { bubbles: true, cancelable: true })); }
function rej(code, message, details) { const e = new Error(message || code || "err"); if (code) e.code = code; if (details) e.details = details; throw e; }

/* दिखने वाला हर पाठ + attribute जिसमें हिंदी बची हो */
const ATTRS = ["placeholder", "title", "aria-label", "alt", "label", "data-h"];
function hindiLeaks(ctx, opts) {
  opts = opts || {};
  const d = ctx.d, out = [];
  /* दर्ज होल (पैनल-6 तक): सिर्फ़ नियम-फ़ाइल के क़ानूनी हिस्से (part/rules) हिंदी में; "आपकी जानकारी" डिब्बा नहीं */
  const isHole = el => !!(opts.allowRulesHole && el.closest("#rulesContainer") && el.closest(".part,.rules"));
  const tw = d.createTreeWalker(d.body, 4); let n;
  while ((n = tw.nextNode())) {
    if (!DEV.test(n.nodeValue)) continue;
    const p = n.parentElement; if (!p) continue;
    if (p.closest("script,style,noscript,textarea,#acsPanelLangBar,#acsTranslatePanel")) continue;
    if (p.closest("[data-lname]")) continue;   /* भाषा का नाम (Founder-नियम 15-Nov: भाषा के बटन पर देवनागरी · रोमन · अपनी लिपि, हमेशा) */
    const sk = p.closest("[data-i18n-skip],[translate=no]");
    if (sk && !p.closest("#rulesGate")) {
      if (isHole(sk)) { ctx.holeSeen = true; continue; }
      if (ctx.userVals.has(n.nodeValue.trim())) continue;
      out.push("[skip-ज़ोन] " + n.nodeValue.trim().slice(0, 90)); continue;
    }
    out.push(n.nodeValue.replace(/\s+/g, " ").trim().slice(0, 110));
  }
  d.querySelectorAll("*").forEach(el => {
    if (el.closest("script,style,#acsPanelLangBar,#acsTranslatePanel")) return;
    const sk = el.closest("[data-i18n-skip]"); if (sk && !el.closest("#rulesGate") && isHole(sk)) return;
    for (const a of ATTRS) { const v = el.getAttribute(a); if (v && DEV.test(v)) out.push("@" + a + "=" + v.slice(0, 90)); }
    if (el.tagName === "INPUT" && /^(button|submit)$/i.test(el.type || "") && DEV.test(el.value || "")) out.push("@value=" + el.value);
  });
  if (DEV.test(d.title)) out.push("<title> " + d.title);
  for (const m of ctx.dialogs.splice(0)) if (DEV.test(m)) out.push("[संदेश-डिब्बा] " + m.slice(0, 110));
  return Array.from(new Set(out));
}
function clean(ctx, where, opts) { const L = hindiLeaks(ctx, opts); return ck(where + " : हिंदी शून्य", L.length === 0, L.length + " जगह: " + L.slice(0, 8).join("  ‖  ")); }
function noErr(ctx, where) { const e = ctx.errors.splice(0); return ck(where + " : पन्ने में JS-त्रुटि शून्य", e.length === 0, e.slice(0, 4).join(" ‖ ")); }
function bodyText(ctx) {
  const c = ctx.d.body.cloneNode(true);
  /* (06-Dec-2026, SEO-सफ़ाई v3.0 के बाद) साइट की भाषा-सूची (🌐, .acs-langs) अब पन्ना खुलते ही भरी रहती है (acs-universal.js v2.11)। उसमें हर भाषा का नाम
     तीन रूप में होता है (Founder का नियम, 15-Nov-2026: देवनागरी, रोमन, अपनी लिपि)। इसलिए वह सूची इस तुलना से बाहर है, पैनल की भाषा-पट्टी की तरह। */
  c.querySelectorAll("#acsPanelLangBar,#acsTranslatePanel .acs-langs,script,style").forEach(x => x.remove());
  return c.innerHTML.replace(/\s+/g, " ");
}

const MXCODE = rd("assets/designation_matrix.js"), RCODE = rd("assets/roles.js");
const MX = (() => { const w = {}; new Function("window", MXCODE)(w); return w.ACS_DESIGNATIONS; })();
const R = (() => { const w = { ACS_DESIGNATIONS: MX }; new Function("window", RCODE)(w); return w.ACS_ROLES; })();

/* ───────────── L: लॉगिन ───────────── */
async function loginSuite() {
  const OPEN = (o) => openPage("dashboard/index.html", Object.assign({ transform: loginTransform, urlPath: "/dashboard/" }, o));
  /* (06-Dec-2026, Founder: "लॉगिन की पुरानी व्यवस्था ख़त्म") लॉगिन का हर दृश्य अब Google वाले एक बटन से।
     __gSignIn = Google की खिड़की; googleEnter = server बताता है कि कौन-सा पैनल। */
  const GU = { user: { uid: "u1", email: "a@b.co", providerData: [{ providerId: "google.com" }] } };
  const H = {
    "__gSignIn": () => GU, "googleEnter": () => ({ ok: true, role: "student", roles: ["student"] }),
    "claimSession": () => ({ ok: true, sessionId: "s-robot" }), "gjLogin": (d) => ({ sessionId: "s-robot", otp: !!(d && d.code) }),
    "rulesStatus": () => ({ applies: true, need: true, current: "1.3" }), "rulesAccept": () => ({ ok: true }),
    "requestLoginOtp": () => ({ ok: true }), "verifyLoginOtp": () => ({ ok: true }),
    "__getDoc": () => ({ exists: () => true, data: () => ({ designation: "hq_admin" }) })
  };
  /* L1 पहला दृश्य */
  let c = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, H) });
  const $ = id => c.d.getElementById(id);
  ck("L0 English सक्रिय, html lang=en, body class en", c.w.ACS_PANEL_I18N.active && c.d.documentElement.getAttribute("lang") === "en" && c.d.body.classList.contains("en") && !c.d.body.classList.contains("hi"));
  ck("L0 भाषा-पट्टी में हिंदी + English, English दबा हुआ", !!c.d.querySelector('#acsPanelLangBar option[data-plang="en"][aria-pressed="true"]') && !!c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]'));
  { const bt = k => ((c.d.querySelector('#acsPanelLangBar option[data-plang="' + k + '"]') || {}).textContent || "").trim();
    ck("L0 भाषा-बटन पर नाम तीनों रूप में (Founder-नियम 15-Nov): हिन्दी · Hindi और अंग्रेज़ी · English", bt("hi") === "हिन्दी · Hindi" && bt("en") === "अंग्रेज़ी · English", bt("hi") + " | " + bt("en")); }
  clean(c, "L1 लॉगिन पहला दृश्य (सब चरण, छिपे भी)");
  /* L2 पुराना रास्ता कहीं नहीं */
  ck("L2 लॉगिन पर भूमिका के कार्ड, ईमेल-पासवर्ड का फ़ॉर्म और \"पासवर्ड भूल गए\" नहीं", !$("roleGrid") && !$("c1") && !$("c2") && !$("cFP") && !$("f-pass") && !$("gjEmailWay") && !c.d.querySelector('input[type="password"]')
    && typeof c.w.doLogin === "undefined" && typeof c.w.goForgot === "undefined" && typeof c.w.goStep === "undefined");
  ck("L2 पहला कार्ड: सिर्फ़ Google वाला एक बटन दिखता है", $("c0").classList.contains("show") && Array.from($("c0").querySelectorAll("button")).filter(b => b.style.display !== "none" && !b.closest("#gjInapp")).length === 1);
  { const c2 = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en", query: "?email=1", handlers: Object.assign({}, H) });
    ck("L2 ?email=1 से भी वही एक बटन (पुराना रास्ता नहीं खुलता)", c2.d.getElementById("c0").classList.contains("show") && !c2.d.getElementById("c1")); c2.dom.window.close(); }
  /* L5 Google वाले रास्ते की हर ग़लती: सिर्फ़ संदेश, उसी कार्ड पर */
  const SIGN_ERR = [["e_closed", "auth/popup-closed-by-user"], ["e_blocked", "auth/popup-blocked"], ["e_net", "auth/network-request-failed"], ["e_notReady", "auth/operation-not-allowed"],
    ["e_otherCred", "auth/account-exists-with-different-credential"], ["e_inapp", "auth/web-storage-unsupported"], ["e_generic", "auth/other"]];
  const ENTER_ERR = [["e_notReady", "notOpen"], ["e_other", "otherAccount"], ["e_emailNv", "emailNotVerified"], ["e_reauth", "reauth"], ["e_later", "busy"], ["e_regClosed", "regClosed"], ["e_regMismatch", "regMismatch"]];
  const shown = () => ($("a0").textContent || "").trim();
  const LOGIN_HI = rd("dashboard/index.html");
  const hiText = k => { const m = LOGIN_HI.match(new RegExp('<span data-k="' + k + '">([^<]*)</span>')); return m ? m[1] : ""; };
  for (const [k, code] of SIGN_ERR) {
    c.handlers.__gSignIn = () => rej(code); await c.w.doGoogleEnter(); await settle(c);
    ck("L5 Google की खिड़की की ग़लती " + code + " : संदेश दिखा, पहला कार्ड ही, बटन फिर चालू", $("c0").classList.contains("show") && !!shown() && shown() === c.w.ACS_PANEL_I18N.tr(hiText(k)) && !$("gjEnterBtn").disabled, k + " | " + shown());
    clean(c, "L5 ग़लती " + code);
  }
  c.handlers.__gSignIn = H.__gSignIn;
  for (const [k, reason] of ENTER_ERR) {
    c.handlers.googleEnter = () => rej("failed-precondition", reason, { reason: reason }); await c.w.doGoogleEnter(); await settle(c);
    ck("L5 server की ग़लती " + reason + " : संदेश दिखा, पहला कार्ड ही", $("c0").classList.contains("show") && !!shown() && shown() === c.w.ACS_PANEL_I18N.tr(hiText(k)), k + " | " + shown());
    clean(c, "L5 server-ग़लती " + reason);
  }
  /* L6 विद्यार्थी: session → नियम-परदा → dashboard */
  c.handlers.googleEnter = H.googleEnter;
  const loginP = c.w.doGoogleEnter(); await waitFor(c, () => $("rulesGate"), 3000); await settle(c);
  ck("L6 नियम-परदा खुला", !!$("rulesGate"));
  clean(c, "L6 नियम-परदा (English)");
  ck("L6 परदे में Continue बटन, क़ानूनी पंक्ति (सिर्फ़ हिंदी नियम-पत्र मान्य) और हिंदी नियम-पत्र की कड़ी", /Continue/.test($("rulesGate").textContent) && /Only the Hindi rules letter is legally valid\./.test($("rulesGate").textContent) && !!$("rulesGateHi") && $("rulesGateHi").getAttribute("href") === "/rules-consent-learner.html");
  await settle(c);
  ck("L6 English परदे की कड़ी English नियम-पत्र पर (/en/rules-consent-learner.html)", $("rulesGateLink").getAttribute("href") === "/en/rules-consent-learner.html" && /English version/.test($("rulesGateLink").textContent),
    $("rulesGateLink").getAttribute("href") + " | " + $("rulesGateLink").textContent);
  c.handlers.rulesAccept = () => rej("unavailable");
  $("rulesGateChk").checked = true; $("rulesGateChk").dispatchEvent(new c.w.Event("change")); click(c, $("rulesGateOk")); await settle(c); await settle(c);
  clean(c, "L6 सहमति दर्ज न हो पाई");
  c.handlers.rulesAccept = H.rulesAccept; click(c, $("rulesGateOk")); await loginP; await settle(c);
  const acc = c.calls.filter(x => x.name === "rulesAccept").pop();
  ck("L6 सहमति के साथ भाषा en और संस्करण भेजा", !!acc && acc.data.language === "en" && acc.data.version === "1.3", JSON.stringify(acc && acc.data));
  ck("L6 परदा हटा, सफलता-चरण", !$("rulesGate") && $("c5").classList.contains("show"));
  ck("L6 सफलता में भूमिका English", /^Role: /.test($("s-role").textContent), $("s-role").textContent);
  { const ge = c.calls.filter(x => x.name === "googleEnter").pop();
    ck("L6 server को सहमति की जगह (login) और पैनल की भाषा (en) गई", !!ge && ge.data.consent === true && ge.data.ui === "login" && ge.data.lang === "en", JSON.stringify(ge && ge.data)); }
  clean(c, "L6 सफलता-चरण");
  noErr(c, "L1-L6");
  c.dom.window.close();

  /* LG नियम-परदा: हिंदी में हिंदी कड़ी; English में अनुवाद न मिले या पुराना हो तो हिंदी मूल */
  const gateRun = async (o, tag, wantHref, wantLang, wantText) => {
    const g = await OPEN(Object.assign({ handlers: Object.assign({}, H) }, o));
    const lp = g.w.doGoogleEnter(); await waitFor(g, () => g.d.getElementById("rulesGate"), 3000); await settle(g); await settle(g);
    const a = g.d.getElementById("rulesGateLink");
    ck(tag + " : कड़ी " + wantHref, !!a && a.getAttribute("href") === wantHref && (!wantText || wantText.test(g.d.getElementById("rulesGate").textContent)), a && (a.getAttribute("href") + " | " + g.d.getElementById("rulesGate").textContent.replace(/\s+/g, " ").slice(0, 300)));
    if (o.expect === "en") clean(g, tag + " : परदा");
    const chk = g.d.getElementById("rulesGateChk"); chk.checked = true; chk.dispatchEvent(new g.w.Event("change")); click(g, g.d.getElementById("rulesGateOk")); await lp; await settle(g);
    const ac = g.calls.filter(x => x.name === "rulesAccept").pop();
    ck(tag + " : सहमति में भाषा " + wantLang, !!ac && ac.data.language === wantLang, JSON.stringify(ac && ac.data));
    noErr(g, tag); g.dom.window.close();
  };
  await gateRun({}, "LG1 हिंदी नियम-परदा", "/rules-consent-learner.html", "hi", /आगे बढ़ें/);
  await gateRun({ ls: { acs_dash_lang: "en" }, expect: "en", missing: ["/en/rules-consent-learner.html"] }, "LG2 English, पर English फ़ाइल नहीं मिली", "/rules-consent-learner.html", "hi", /not ready yet[\s\S]*legal original/);
  await gateRun({ ls: { acs_dash_lang: "en" }, expect: "en", rewrite: { "/en/rules-consent-learner.html": t => t.replace("<b>Version: 1.3</b>", "<b>Version: 1.2</b>") } }, "LG3 English, पर English फ़ाइल पुराने संस्करण की", "/rules-consent-learner.html", "hi", /in Hindi/);

  /* L7 नियम-जाँच नहीं हो पाई + session-विफलता */
  c = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, H, { rulesStatus: () => rej("unavailable") }) });
  c.w.doGoogleEnter(); await waitFor(c, () => c.d.getElementById("rulesGateRetry"), 3000); await settle(c);
  clean(c, "L7 नियम-स्थिति जाँच विफल परदा");
  c.dom.window.close();
  c = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, H, { gjLogin: () => rej("unavailable") }) });   /* (Google Join v1.1.3) लॉगिन का session server का gjLogin बनाता है */
  await c.w.doGoogleEnter(); await settle(c);
  ck("L7 session शुरू नहीं हुई: संदेश पहले कार्ड पर ही दिखा", c.d.getElementById("c0").classList.contains("show") && !!(c.d.getElementById("a0").textContent || "").trim(), c.d.getElementById("a0").textContent);
  clean(c, "L7 session शुरू नहीं हुई");
  c.dom.window.close();

  /* L8 OTP वाली भूमिका (शिक्षक, केंद्र, सलाहकार, टीम ...): Google के बाद Email-OTP */
  c = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, H, { googleEnter: () => ({ ok: true, role: "counselor", roles: ["counselor"] }) }) });
  await c.w.doGoogleEnter(); await sleep(1100); await settle(c);
  ck("L8 OTP-चरण खुला", c.d.getElementById("c3").classList.contains("show"));
  clean(c, "L8 OTP-चरण (घड़ी चलते हुए)");
  await c.w.verifyLoginOtp(); await settle(c); clean(c, "L8 OTP अधूरा");
  ["o1", "o2", "o3", "o4", "o5", "o6"].forEach((id, i) => { c.d.getElementById(id).value = String(i + 1); });
  c.handlers.gjLogin = () => rej("permission-denied", "wrong", { reason: "wrong", attemptsLeft: 2 }); await c.w.verifyLoginOtp(); await settle(c); clean(c, "L8 OTP ग़लत (server wrong)");
  c.handlers.gjLogin = () => rej("permission-denied", "locked", { reason: "locked", hoursLeft: 12 }); await c.w.verifyLoginOtp(); await settle(c); clean(c, "L8 OTP रोक (server locked)");
  c.handlers.gjLogin = (d) => ({ sessionId: "s-robot", otp: !!(d && d.code) });
  c.handlers.requestLoginOtp = () => ({ ok: true }); await c.w.resendLoginOtp(); await settle(c); clean(c, "L8 नया OTP भेजा");
  c.handlers.requestLoginOtp = () => { throw {}; }; await c.w.resendLoginOtp(); await settle(c); clean(c, "L8 दोबारा OTP अभी नहीं");
  noErr(c, "L7-L8");
  { const q = c.calls.filter(x => x.name === "requestLoginOtp");
    ck("L11 English login: OTP की हर माँग में lang = en (login + 2 बार दोबारा)", q.length === 3 && q.every(x => x.data && x.data.lang === "en" && x.data.email === "a@b.co" && Object.keys(x.data).sort().join() === "email,lang"), JSON.stringify(q.map(x => x.data))); }
  /* L9 OTP-कार्ड से वापसी: पहला कार्ड (पुराना ईमेल-पासवर्ड कार्ड नहीं) */
  click(c, c.d.getElementById("back3")); await settle(c); await settle(c);
  ck("L9 OTP-कार्ड से वापसी: पहला कार्ड, बटन चालू", c.d.getElementById("c0").classList.contains("show") && !c.d.getElementById("c3").classList.contains("show") && !c.d.getElementById("gjEnterBtn").disabled);
  clean(c, "L9 OTP से वापसी");
  /* L10 menu की कड़ियाँ English पन्नों पर */
  const mis = Array.from(c.d.querySelectorAll("#acsMenuList a,#acsFooterMenu a")).filter(a => /mission/.test(a.getAttribute("href")));
  ck("L10 English में menu की कड़ी English पन्ने पर", mis.length > 0 && mis.every(a => a.getAttribute("href") === "/en/mission.html"), mis.map(a => a.getAttribute("href")).join(","));
  c.dom.window.close();

  /* LH हिंदी पहले जैसी: इंजन वाला पन्ना बनाम इंजन हटाया पन्ना */
  const noEng = h => loginTransform(h).replace('<script src="/assets/panel_i18n.js"></script>', "");
  const hA = await OPEN({}); const hB = await openPage("dashboard/index.html", { transform: noEng, urlPath: "/dashboard/" });
  ck("LH1 हिंदी में इंजन निष्क्रिय, html lang=hi", !hA.w.ACS_PANEL_I18N.active && hA.d.documentElement.getAttribute("lang") === "hi" && hA.d.body.classList.contains("hi"));
  ck("LH2 हिंदी पन्ना हूबहू (इंजन होने न होने से कोई अंतर नहीं)", bodyText(hA) === bodyText(hB) && hA.d.title === hB.d.title);
  /* LH3 हिंदी में OTP की माँग: lang = hi (इंजन वाला पन्ना और इंजन हटाया पन्ना, दोनों) */
  for (const [nm, mk] of [["इंजन के साथ", () => OPEN({ handlers: Object.assign({}, H, { googleEnter: () => ({ ok: true, role: "counselor", roles: ["counselor"] }) }) })], ["इंजन के बिना", () => openPage("dashboard/index.html", { transform: noEng, urlPath: "/dashboard/", handlers: Object.assign({}, H, { googleEnter: () => ({ ok: true, role: "counselor", roles: ["counselor"] }) }) })]]) {
    const h = await mk();
    await h.w.doGoogleEnter(); await sleep(1100); await settle(h); await h.w.resendLoginOtp(); await settle(h);
    const q = h.calls.filter(x => x.name === "requestLoginOtp");
    ck("LH3 हिंदी login (" + nm + "): OTP की हर माँग में lang = hi", q.length === 2 && q.every(x => x.data && x.data.lang === "hi"), JSON.stringify(q.map(x => [x.name, x.data])));
    ck("LH3 हिंदी login (" + nm + "): OTP-कार्ड खुला", h.d.getElementById("c3").classList.contains("show"));
    h.dom.window.close();
  }
  /* LS भाषा बदलना: English → हिंदी = ताज़ा हिंदी */
  c = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en" });
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(c);
  ck("LS1 English → हिंदी: पन्ना बिल्कुल ताज़ा हिंदी जैसा", bodyText(c) === bodyText(hA) && c.d.title === hA.d.title, "");
  ck("LS2 हिंदी चुनना याद रहा", c.w.localStorage.getItem("acs_dash_lang") === "hi" && c.d.documentElement.getAttribute("lang") === "hi");
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="en"]')); await waitFor(c, () => c.w.ACS_PANEL_I18N.active); await settle(c);
  clean(c, "LS3 हिंदी → English दोबारा");
  c.dom.window.close(); hA.dom.window.close(); hB.dom.window.close();
  /* LB browser की भाषा से कभी नहीं */
  c = await OPEN({ ls: { acs_lang: "en" } }); await sleep(100);
  ck("LB1 acs_lang=en (browser से आ सकता है) पर भी लॉगिन हिंदी", !c.w.ACS_PANEL_I18N.active && c.d.documentElement.getAttribute("lang") === "hi");
  /* LU साइट का 🌐 बटन: पन्ना छोड़े बिना English */
  const href0 = c.w.location.href;
  c.w.acsLangGo("en"); await waitFor(c, () => c.w.ACS_PANEL_I18N.active); await settle(c);
  ck("LU1 साइट के 🌐 से English: पन्ना वहीं, भाषा बदली, याद रही", c.w.ACS_PANEL_I18N.active && c.w.location.href === href0 && c.w.localStorage.getItem("acs_dash_lang") === "en");
  clean(c, "LU1 🌐 से English");
  c.dom.window.close();
  c = await OPEN({ query: "?lang=en", expect: "en" });
  ck("LQ ?lang=en से English और याद", c.w.ACS_PANEL_I18N.active && c.w.localStorage.getItem("acs_dash_lang") === "en");
  c.dom.window.close();
  /* LE English साइट का "Login / Dashboard" → ?lang=en */
  const mini = '<!doctype html><html><head><meta charset="utf-8"></head><body><a id="acsLogin" href="/dashboard/">Login</a><div id="acsMenuList"></div><div id="acsFooterMenu"></div>' +
    '<script src="/assets/acs-config.js"></script><script src="/assets/links.js"></script><script src="/assets/acs-universal.js"></script></body></html>';
  /* v1.9 (21-Nov-2026, खेप M-1; Founder 16-Nov: "हिंदी के बाद कहीं हिंदी नहीं, दक्षिण भारत में English डिफ़ॉल्ट"):
     जिस भाषा-घर का पैनल है (kn, bn) वहाँ ?lang=<कोड>; बाक़ी भाषा-घर (जैसे te) से ?lang=en (पहले हिंदी पैनल खुल सकता था) */
  for (const [p, want] of [["/en/", "/dashboard/?lang=en"], ["/", "/dashboard/"], ["/te/", "/dashboard/?lang=te"], ["/as/", "/dashboard/?lang=as"], ["/zh/", "/dashboard/?lang=zh"], ["/es/", "/dashboard/?lang=es"], ["/ar/", "/dashboard/?lang=ar"], ["/fr/", "/dashboard/?lang=fr"], ["/pt/", "/dashboard/?lang=pt"], ["/ru/", "/dashboard/?lang=ru"], ["/id/", "/dashboard/?lang=id"], ["/de/", "/dashboard/?lang=de"], ["/ja/", "/dashboard/?lang=ja"], ["/ko/", "/dashboard/?lang=en"], ["/kn/", "/dashboard/?lang=kn"], ["/contact/en/", "/dashboard/?lang=en"]]) {
    const dom = new JSDOM(mini, { url: "https://acslearn.com" + p, runScripts: "dangerously", resources: new Loader(), virtualConsole: new VirtualConsole() });
    await new Promise(r => { dom.window.addEventListener("load", r); setTimeout(r, 3000); });
    ck("LE " + p + " पर Login-कड़ी = " + want, dom.window.document.getElementById("acsLogin").getAttribute("href") === want, dom.window.document.getElementById("acsLogin").getAttribute("href"));
    dom.window.close();
  }
}

/* ───────────── J: रजिस्ट्रेशन ───────────── */
function roleList() {
  const L = [];
  for (const c of MX.cards) {
    if (c.key === "team" || c.parent) continue;
    if (c.children && c.children.length) c.children.forEach(k => L.push({ key: k, parent: c.key }));
    else L.push({ key: c.key });
  }
  for (const t of MX.teams) { if (t.registrable === false) continue; L.push({ key: t.key, team: t.level }); }
  return L;
}
const HJ = {
  requestRegisterOtp: () => ({ ok: true }), verifyRegisterOtp: () => ({ ok: true }),
  checkExistingApplication: () => ({ exists: false }), cancelApplication: () => ({ ok: true }),
  submitRegistration: () => ({ regNo: "ACS-2026-123456", updated: false }),
  generateAgreementPdf: () => ({ pdfUrl: "https://example.com/a.pdf", mailNote: "sent" })
};
async function joinStep1(c, o) {
  const $ = id => c.d.getElementById(id);
  /* (06-Dec-2026) बिना ?role= के पन्ना "Google से आगे बढ़ें" कार्ड दिखाता है और फ़ॉर्म का कोई बटन नहीं (सीखने वाली भूमिकाएँ सिर्फ़ Google से)।
     शिक्षक-केंद्र जैसी भूमिकाओं का आवेदन-फ़ॉर्म वही है (join.html?role=…), इसलिए robot उसे ख़ुद खोलकर हर भाषा में जाँचता रहता है। */
  if (c.d.body.classList.contains("gj-mode")) {
    ck("JG Google कार्ड में ईमेल वाले फ़ॉर्म का कोई बटन नहीं", !c.d.querySelector("[data-gj-old]") && !c.d.getElementById("gjBackBtn"));
    c.d.body.classList.remove("gj-mode"); await settle(c);
  }
  if (!ck("JG आवेदन-फ़ॉर्म खुला (robot ने खोला)", !c.d.body.classList.contains("gj-mode"))) return;
  typeIn(c, $("nameLocal"), "राम कुमार"); c.userVals.add("राम कुमार");
  typeIn(c, $("nameRoman"), "RAM KUMAR"); typeIn(c, $("fatherNameRoman"), "RAM PRASAD");
  typeIn(c, $("mobile"), "9876543210"); typeIn(c, $("email"), "ram@example.com");
  typeIn(c, $("dob"), o.minor ? "2011-03-04" : "1990-03-04");
  if (o.minor) typeIn(c, $("guardianMobile"), "9123400000");
  typeIn(c, $("pwd"), "abcDEF123!@#x"); typeIn(c, $("pwd2"), "abcDEF123!@#x");
  await settle(c);
}
async function joinOtp(c) {
  const $ = id => c.d.getElementById(id);
  click(c, $("sendOtpBtn")); await waitFor(c, () => $("otpBoxWrap").classList.contains("show")); await settle(c);
  c.d.querySelectorAll(".otpDigits input").forEach((inp, i) => typeIn(c, inp, String(i + 1)));
  click(c, $("verifyOtpBtn")); await waitFor(c, () => $("panel2").classList.contains("active")); await settle(c);
}
async function joinRole(c, rl) {
  const $ = id => c.d.getElementById(id);
  const tops = MX.cards.filter(x => !x.parent);
  const tiles = () => Array.from(c.d.querySelectorAll("#roleGrid .role-card"));
  if (rl.team) {
    click(c, tiles()[tops.findIndex(x => x.key === "team")]); await settle(c);
    pick(c, $("teamLevelSel"), rl.team); await settle(c); pick(c, $("teamDesigSel"), rl.key);
  } else if (rl.parent) {
    click(c, tiles()[tops.findIndex(x => x.key === rl.parent)]); await settle(c);
    click(c, c.d.querySelector('#childChoiceGrid .role-card[data-key="' + rl.key + '"]'));
  } else click(c, tiles()[tops.findIndex(x => x.key === rl.key)]);
  await settle(c);
  const card = R.byKey(rl.key);
  if (card.needsGeo) {
    pick(c, $("countrySel"), rl.country || "in"); await waitFor(c, () => $("stateSel").options.length > 2 || $("stateTyped").style.display !== "none", 3000); await settle(c);
    pick(c, $("stateSel"), rl.state || "bihar"); await settle(c);
    if (card.needsRMOffice) { await waitFor(c, () => $("rmDist1").options.length > 2, 3000); await settle(c); const DL = c.w.ACS_GEO_DISTRICTS["in-" + (rl.state || "bihar")]; pick(c, $("rmDist1"), DL[0]); pick(c, $("rmDist2"), DL[1]); }
  }
  await waitFor(c, () => $("rulesContainer").querySelector(".rule,.part"), 4000); await settle(c);
}
async function joinRules(c) {
  const $ = id => c.d.getElementById(id);
  const bulk = $("bulkConsentChk");
  if (bulk) { bulk.checked = true; bulk.dispatchEvent(new c.w.Event("change")); }
  else c.d.querySelectorAll("#rulesContainer .rule input[type=checkbox]").forEach(b => { if (b.offsetParent !== null) { b.checked = true; b.dispatchEvent(new c.w.Event("change")); } });
  await settle(c);
  const fin = $("finalChk"); if (!fin.checked) { fin.checked = true; fin.dispatchEvent(new c.w.Event("change")); }
  await settle(c);
  const b3 = $("toStep3Btn"); const ok = !b3.disabled; click(c, b3); await settle(c);
  return ok;
}
const PIN_ADDR = "घर नं. 12, वार्ड 3, Vill: Chautham, GP: Chautham, Block: Chautham, PO: Chautham, Khagaria, Bihar, PIN: 851201";
async function joinStep3(c, rl, firstRole) {
  const $ = id => c.d.getElementById(id);
  const card = R.byKey(rl.key);
  let ec = 0;
  for (const f of card.fields) {
    if (f.id === "name_local" || f.id === "name_roman") continue;
    if (f.type === "pincode_address") {
      /* (पिन-घर v1.1) पिन → गाँव (डाकघर अपने-आप उसी नाम का) → घर/गली */
      typeIn(c, $("pin_" + f.id), "851201"); await waitFor(c, () => $("pinResult_" + f.id).style.display === "block"); await settle(c);
      const ps = $("pinPlace_" + f.id), vo = Array.from(ps.options).find(o => o.textContent === "Chautham");
      pick(c, ps, vo ? vo.value : ""); await settle(c);
      typeIn(c, $("pinDetail_" + f.id), "घर नं. 12, वार्ड 3"); c.userVals.add(PIN_ADDR); await settle(c);
      continue;
    }
    if (f.type === "emergency_contact") {
      typeIn(c, $("ecName_" + f.id), "सीता देवी"); typeIn(c, $("ecRel_" + f.id), "बहन"); typeIn(c, $("ecMobile_" + f.id), "91234567" + (10 + ec++));
      c.userVals.add("सीता देवी, बहन, 91234567" + (9 + ec)); continue;
    }
    const el = c.d.querySelector('#dynamicFields [data-fid="' + f.id + '"]'); if (!el) continue;
    const row = el.closest(".row"); if (row && row.style.display === "none") continue;
    if (el.readOnly) continue;
    if (f.type === "select") { pick(c, el, el.options[1].value); continue; }
    if (f.type === "number") { typeIn(c, el, String(f.min != null ? Math.max(f.min, Math.min(f.max != null ? f.max : 1e9, f.min + 1)) : 2)); continue; }
    if (f.roman) { typeIn(c, el, "TEST NAME"); continue; }
    typeIn(c, el, "परीक्षण पाठ"); c.userVals.add("परीक्षण पाठ");
  }
  await settle(c);
  if ($("desiredCountry")) {
    pick(c, $("desiredCountry"), "in"); await waitFor(c, () => $("desiredStateSel").options.length > 2); await settle(c);
    pick(c, $("desiredStateSel"), "bihar"); await waitFor(c, () => $("desiredDistSel").options.length > 2); await settle(c);
    pick(c, $("desiredDistSel"), c.w.ACS_GEO_DISTRICTS["in-bihar"][2]); await settle(c);
  }
  const boxes = Array.from(c.d.querySelectorAll("#documentsContainer .docBox")).filter(b => b.style.display !== "none");
  if (firstRole && boxes.length) {
    const inp = boxes[0].querySelector("input[type=file]");
    Object.defineProperty(inp, "files", { configurable: true, value: [new c.w.File(["x"], "a.txt", { type: "text/plain" })] }); inp.dispatchEvent(new c.w.Event("change")); await settle(c);
    Object.defineProperty(inp, "files", { configurable: true, value: [new c.w.File([new Uint8Array(2200000)], "big.pdf", { type: "application/pdf" })] }); inp.dispatchEvent(new c.w.Event("change")); await settle(c);
    clean(c, "J ग़लत फ़ाइल / बहुत बड़ी फ़ाइल संदेश", {});
  }
  for (const b of boxes) {
    const id = b.getAttribute("data-docid"), inp = b.querySelector("input[type=file]"); if (!inp) continue;
    const pdf = /\.pdf/.test(inp.accept);
    const name = pdf ? "दस्तावेज़-" + id + ".pdf" : "photo-" + id + ".jpg"; if (pdf) c.userVals.add(name);
    const file = new c.w.File([pdf ? "%PDF-1.4 " + id : "JPEGDATA" + id], name, { type: pdf ? "application/pdf" : "image/jpeg" });
    Object.defineProperty(inp, "files", { configurable: true, value: [file] }); inp.dispatchEvent(new c.w.Event("change"));
    await waitFor(c, () => b.classList.contains("filled"), 3000);
  }
  await settle(c);
  return !$("toStep4Btn").disabled;
}
async function joinFull(rl, mode, extra) {
  extra = extra || {};
  const c = await openPage("join.html", { ls: mode === "en" ? { acs_dash_lang: "en" } : {}, expect: mode, handlers: Object.assign({}, HJ) });
  const tag = "J[" + mode + "] " + rl.key + (extra.minor ? " (नाबालिग)" : "") + (rl.country && rl.country !== "in" ? " (" + rl.country + ")" : "");
  const res = { tag };
  const EN = mode === "en", RH = {};   /* (v1.4) नियमों में भी हिंदी की कोई छूट नहीं */
  if (EN && extra.first) clean(c, "J1 रजिस्ट्रेशन पहला दृश्य (सब चरण)");
  await joinStep1(c, extra);
  if (EN && extra.first) clean(c, "J2 चरण-1 भरा हुआ");
  await joinOtp(c);
  if (!ck(tag + " : OTP के बाद चरण-2", c.d.getElementById("panel2").classList.contains("active"))) { c.dom.window.close(); return res; }
  await joinRole(c, rl);
  const learner = /^(student|jobseeker|entrepreneur)$/.test(rl.key);
  if (EN) {
    clean(c, tag + " : चरण-2 भूमिका + नियम", RH);
    const enRules = c.fetched.some(p => p === "/en/" + R.ruleFileFor(rl.key));
    const rc = c.d.getElementById("rulesContainer"), nRules = rc.querySelectorAll(".rule input[type=checkbox]:not(#bulkConsentChk)").length;
    const hiSrc = fs.readFileSync(path.join(ROOT, R.ruleFileFor(rl.key)), "utf8"), nHi = (hiSrc.match(/<div class="rule[^"]*"><input type="checkbox">/g) || []).length;
    if (!ck(tag + " : नियम English फ़ाइल से (/en/...), देवनागरी 0, सूचना नहीं", enRules && !DEV.test(rc.textContent) && !/Hindi text is the legal original/.test(rc.textContent), c.fetched.join(","))) res.hole = true;
    ck(tag + " : English में नियमों की गिनती हिंदी मूल जितनी (" + nHi + ")", nRules === nHi && nHi > 20 || (learner && nRules > 15), nRules + " बनाम " + nHi);
    /* (v1.7, Founder का आदेश 16-Nov-2026) हर ग़ैर-हिंदी भाषा में: क़ानूनन हिंदी नियम-पत्र ही मान्य है + हिंदी पत्र खोलने और डाउनलोड की कड़ी */
    { const lg = c.d.getElementById("rulesLegalNote"), as = lg ? Array.from(lg.querySelectorAll("a")) : [], rf = R.ruleFileFor(rl.key);
      ck(tag + " : नियमों के ऊपर क़ानूनी पंक्ति (English में) + हिंदी नियम-पत्र खोलने और डाउनलोड की कड़ी", !!lg && /Only the Hindi rules letter is legally valid\./.test(lg.textContent) && !DEV.test(lg.textContent) && as.length === 2 && as.every(x => x.getAttribute("href") === rf) && as[0].getAttribute("target") === "_blank" && as[1].getAttribute("download") === rf, lg && lg.textContent); }
  }
  if (!ck(tag + " : सब नियम स्वीकार → चरण-3 खुला", await joinRules(c) && c.d.getElementById("panel3").classList.contains("active"))) { c.dom.window.close(); return res; }
  const ok4 = await joinStep3(c, rl, EN && extra.first);
  if (EN) clean(c, tag + " : चरण-3 फ़ॉर्म + दस्तावेज़", RH);
  if (!ck(tag + " : चरण-3 पूरा → चरण-4 बटन चालू", ok4)) { c.dom.window.close(); return res; }
  click(c, c.d.getElementById("toStep4Btn")); await settle(c);
  if (EN) clean(c, tag + " : चरण-4 पुष्टि", RH);
  if (EN && extra.first) {
    c.handlers.submitRegistration = () => rej("internal", "boom"); click(c, c.d.getElementById("submitBtn")); await settle(c); await settle(c);
    clean(c, "J submit विफल संदेश", RH);
    c.handlers.submitRegistration = () => rej("failed-precondition", "otpVerificationExpired"); click(c, c.d.getElementById("submitBtn")); await settle(c); await settle(c);
    clean(c, "J OTP-प्रमाण की मियाद निकली", RH);
    c.handlers.submitRegistration = HJ.submitRegistration;
  }
  click(c, c.d.getElementById("submitBtn")); await waitFor(c, () => c.d.getElementById("panelSuccess").classList.contains("active")); await settle(c); await settle(c);
  ck(tag + " : submit → सफलता", c.d.getElementById("panelSuccess").classList.contains("active"));
  if (EN) clean(c, tag + " : सफलता + PDF", RH);
  if (EN && extra.first) {
    c.handlers.generateAgreementPdf = () => ({ pdfUrl: "", mailNote: "no" }); c.w.document.getElementById("downloadPdfBtn").click(); await settle(c); clean(c, "J PDF बनी, email नहीं गई", RH);
  }
  const sub = c.calls.filter(x => x.name === "submitRegistration").pop();
  res.payload = sub ? sub.data : null;
  { const q = c.calls.filter(x => x.name === "requestRegisterOtp");
    ck(tag + " : OTP की माँग में lang = " + (EN ? "en" : "hi"), q.length >= 1 && q.every(x => x.data && x.data.lang === (EN ? "en" : "hi")), JSON.stringify(q.map(x => x.data && x.data.lang))); }
  { const q = c.calls.filter(x => x.name === "requestRegisterOtp");
    ck(tag + " : OTP की माँग में सिर्फ़ email और lang (पासवर्ड, नाम, मोबाइल, जन्मतिथि नहीं)", q.length >= 1 && q.every(x => x.data && Object.keys(x.data).sort().join() === "email,lang" && x.data.email === "ram@example.com") && JSON.stringify(q).indexOf("abcDEF123") < 0, JSON.stringify(q.map(x => Object.keys(x.data || {})))); }
  ck(tag + " : submitRegistration में lang नहीं जुड़ा (भाषा सिर्फ़ OTP की माँग में जाती है)", !!sub && !("lang" in sub.data));
  { const hasAddr = R.byKey(rl.key).fields.some(f => f.type === "pincode_address"), got = sub && sub.data.formFields && sub.data.formFields.address;
    ck(tag + " : पता पिन-घर से बना (गाँव, पंचायत, प्रखंड, डाकघर, ज़िला, राज्य, पिन)", !hasAddr || got === PIN_ADDR, String(got)); }
  ck(tag + " : पन्ने ने किसी बाहरी site से कुछ नहीं माँगा", c.outside.length === 0, c.outside.join(","));
  noErr(c, tag);
  c.dom.window.close();
  return res;
}
async function joinExtra() {
  /* OTP-ग़लतियाँ + पहले से मौजूद आवेदन */
  const c = await openPage("join.html", { ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, HJ) });
  await joinStep1(c, {});
  const $ = id => c.d.getElementById(id);
  for (const [code, msg] of [["resource-exhausted", ""], ["already-exists", ""], ["unavailable", ""], ["", ""]]) {
    c.handlers.requestRegisterOtp = () => rej(code, msg); click(c, $("sendOtpBtn")); await settle(c); await settle(c);
    clean(c, "J3 OTP भेजने में ग़लती " + (code || "(अनजान)"));
  }
  c.handlers.requestRegisterOtp = HJ.requestRegisterOtp; click(c, $("sendOtpBtn")); await waitFor(c, () => $("otpBoxWrap").classList.contains("show")); await sleep(1100); await settle(c);
  clean(c, "J3 OTP भेजा (घड़ी चलते हुए)");
  c.d.querySelectorAll(".otpDigits input").forEach((inp, i) => typeIn(c, inp, String(i + 1)));
  c.handlers.verifyRegisterOtp = () => rej("permission-denied", ""); click(c, $("verifyOtpBtn")); await settle(c); await settle(c); clean(c, "J4 OTP ग़लत");
  c.d.querySelectorAll(".otpDigits input").forEach((inp, i) => typeIn(c, inp, String(i + 1)));
  c.handlers.verifyRegisterOtp = HJ.verifyRegisterOtp;
  c.handlers.checkExistingApplication = () => ({ exists: true, status: "provisional", regNo: "ACS-2026-000111", role: "teacher", country: "in", state: "bihar", rm_districts: ["खगड़िया"] });
  click(c, $("verifyOtpBtn")); await waitFor(c, () => $("existAppCard")); await settle(c);
  clean(c, "J4 पहले से दर्ज आवेदन (जाँच में)");
  c.handlers.cancelApplication = () => rej("internal"); click(c, $("existCancelBtn")); await settle(c); await settle(c);
  clean(c, "J4 आवेदन निरस्त करने में ग़लती");
  c.handlers.cancelApplication = HJ.cancelApplication; click(c, $("existCancelBtn")); await settle(c); await settle(c);
  clean(c, "J4 आवेदन निरस्त");
  noErr(c, "J3-J4");
  c.dom.window.close();
  const c2 = await openPage("join.html", { ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, HJ, { checkExistingApplication: () => ({ exists: true, status: "approved", regNo: "ACS-2026-000222", role: "student" }) }) });
  await joinStep1(c2, {}); await joinOtp(c2).catch(() => {}); await waitFor(c2, () => c2.d.getElementById("existAppCard")); await settle(c2);
  clean(c2, "J4 आवेदन पहले से स्वीकृत");
  c2.dom.window.close();
  /* back-बटन वाली पंक्तियाँ */
  const c3 = await openPage("join.html", { ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, HJ) });
  await joinStep1(c3, {}); await joinOtp(c3); click(c3, c3.d.getElementById("back1Btn")); await settle(c3);
  clean(c3, "J5 चरण-2 से वापस चरण-1");
  noErr(c3, "J5");
  c3.dom.window.close();
  /* J6 (v1.8, ऑडिट की शर्त 16-Nov-2026) English नियम-पत्र बासी या ग़ायब हो, तो हिंदी नियम पन्ने के भीतर नहीं दिखते:
     English में सूचना + हिंदी नियम-पत्र (क़ानूनी मूल) की अलग कड़ी + "दोबारा कोशिश करें"; सहमति नहीं ली जाती, रजिस्ट्रेशन आगे नहीं बढ़ता। */
  const blocked = async (c, tag, hiFile) => {
    const $ = id => c.d.getElementById(id), rc = $("rulesContainer"), bx = $("rulesBlocked"), ha = $("rulesBlockedHi");
    ck(tag + " : नियम पन्ने के भीतर नहीं दिखे (हिंदी भी नहीं); English में सूचना", !!bx && rc.children.length === 1 && rc.querySelectorAll(".rule, .rules, .part, .idbox, input").length === 0 && !DEV.test(rc.textContent) &&
      /could not be opened in this language or in English/.test(bx.textContent) && /Registration cannot go ahead without reading the rules/.test(bx.textContent), rc.textContent.slice(0, 220));
    ck(tag + " : क़ानूनी पंक्ति + हिंदी नियम-पत्र की अलग कड़ी (नए tab में)", !!ha && /Only the Hindi rules letter is legally valid\./.test(bx.textContent) && ha.getAttribute("href") === hiFile && ha.getAttribute("target") === "_blank" && !DEV.test(ha.textContent), ha && (ha.getAttribute("href") + " | " + ha.textContent));
    ck(tag + " : सहमति बंद: अंतिम पुष्टि और आगे का बटन बंद, गिनती ख़ाली", $("finalChk").disabled && !$("finalChk").checked && $("toStep3Btn").disabled && $("toStep3Btn").className === "big btn-off" && $("rulesCount").textContent === "");
    const fin = $("finalChk"); fin.checked = true; fin.dispatchEvent(new c.w.Event("change")); click(c, $("toStep3Btn")); await settle(c);
    ck(tag + " : ज़बरदस्ती दबाने पर भी चरण-3 नहीं खुला, server को कुछ नहीं गया", $("panel2").classList.contains("active") && !$("panel3").classList.contains("active") && !c.calls.some(x => x.name === "submitRegistration"));
    click(c, $("submitBtn")); await settle(c);
    const eb = $("submitBtn").nextElementSibling;
    ck(tag + " : जमा-बटन सीधे दबाने पर भी server को कुछ नहीं गया; कारण English में लिखा आया", !c.calls.some(x => x.name === "submitRegistration") && !!eb && eb.style.display === "block" && /cannot be submitted without reading and accepting the rules/.test(eb.textContent) && !DEV.test(eb.textContent), eb && eb.textContent);
    clean(c, tag + " : पन्ना");
  };
  /* (17-Dec-2026) J6 रिटायर: विद्यार्थी का ईमेल-रास्ता 06-Dec से बंद, join में विद्यार्थी चुनते ही Google-पन्ना खुलता है। यही जाँच J7 (सलाहकार) में बची है। */
  if(false){
  let stale6 = true;
  const c4 = await openPage("join.html", { ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, HJ),
    rewrite: { "/en/rules-consent-learner.html": t => stale6 ? t.replace("<b>Version: 1.3</b>", "<b>Version: 1.2</b>") : t } });
  await joinStep1(c4, {}); await joinOtp(c4); await joinRole(c4, { key: "student" }); await settle(c4);
  await blocked(c4, "J6 English learner-नियम पुराने संस्करण के", "rules-consent-learner.html");
  stale6 = false; click(c4, c4.d.getElementById("rulesRetryBtn")); await waitFor(c4, () => c4.d.querySelectorAll("#rulesContainer .rule").length > 15); await settle(c4);
  ck("J6 दोबारा कोशिश (अब फ़ाइल ठीक): English नियम-पत्र दिखा, रुकावट का डिब्बा हटा", !c4.d.getElementById("rulesBlocked") && c4.d.querySelectorAll("#rulesContainer .rule").length > 15 && !!c4.d.getElementById("rulesLegalNote") && !DEV.test(c4.d.getElementById("rulesContainer").textContent));
  ck("J6 दोबारा कोशिश के बाद सब नियम स्वीकार → चरण-3", await joinRules(c4) && c4.d.getElementById("panel3").classList.contains("active"));
  await joinStep3(c4, { key: "student" }, false); click(c4, c4.d.getElementById("toStep4Btn")); await settle(c4);
  click(c4, c4.d.getElementById("submitBtn")); await waitFor(c4, () => c4.calls.some(x => x.name === "submitRegistration")); await settle(c4);
  const sp = c4.calls.filter(x => x.name === "submitRegistration").pop();
  ck("J6 तब consent_language = en और संस्करण 1.3 (जो पत्र सचमुच दिखा)", !!sp && sp.data.consent_language === "en" && sp.data.consent_rules_version === "1.3", JSON.stringify(sp && { l: sp.data.consent_language, v: sp.data.consent_rules_version }));
  noErr(c4, "J6");
  c4.dom.window.close();
  }
  /* J7 सलाहकार का English नियम-पत्र बासी (संस्करण अलग) या ग़ायब (404): वही रुकावट */
  {
    const c7 = await openPage("join.html", { ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, HJ),
      rewrite: { "/en/rules-consent-counselor.html": t => t.replace(/<b>Version: [0-9.]+/, "<b>Version: 0.9") } });
    await joinStep1(c7, {}); await joinOtp(c7); await joinRole(c7, { key: "counselor" }); await settle(c7);
    ck("J7 बासी English नियम-पत्र माँगा गया", c7.fetched.indexOf("/en/rules-consent-counselor.html") > -1);
    await blocked(c7, "J7 सलाहकार का बासी English नियम-पत्र", "rules-consent-counselor.html");
    noErr(c7, "J7"); c7.dom.window.close();
    const c8 = await openPage("join.html", { ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, HJ), missing: ["/en/rules-consent-counselor.html"] });
    await joinStep1(c8, {}); await joinOtp(c8); await joinRole(c8, { key: "counselor" }); await settle(c8);
    await blocked(c8, "J7b English नियम-पत्र ग़ायब (404)", "rules-consent-counselor.html");
    /* भाषा हिंदी कर दें: तब हिंदी नियम-पत्र सामान्य रूप से दिखता है */
    click(c8, c8.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await waitFor(c8, () => c8.d.querySelectorAll("#rulesContainer .rule").length > 20); await settle(c8);
    ck("J7b भाषा हिंदी करने पर हिंदी नियम सामान्य रूप से दिखे, रुकावट हटी", !c8.d.getElementById("rulesBlocked") && c8.d.querySelectorAll("#rulesContainer .rule").length > 20 && DEV.test(c8.d.querySelector("#rulesContainer .rules").textContent));
    noErr(c8, "J7b"); c8.dom.window.close();
  }
  /* J8 (v1.8) चरण-2 पर भाषा बदलना: हिंदी में लोड हुए नियम English पैनल में पन्ने के भीतर नहीं रहते; नियम English पत्र से दोबारा लोड, टिक हटते हैं */
  {
    const c9 = await openPage("join.html", { handlers: Object.assign({}, HJ) }), $ = id => c9.d.getElementById(id), RC = () => $("rulesContainer");
    await joinStep1(c9, {}); await joinOtp(c9); await joinRole(c9, { key: "counselor" }); await waitFor(c9, () => RC().querySelectorAll(".rule").length > 20); await settle(c9);
    const nHi = RC().querySelectorAll(".rule input[type=checkbox]:not(#bulkConsentChk)").length;
    RC().querySelectorAll(".rule input[type=checkbox]").forEach(b => { b.checked = true; b.dispatchEvent(new c9.w.Event("change")); }); await settle(c9);
    ck("J8 हिंदी में नियम लोड हुए और टिक लगे", DEV.test(RC().textContent) && nHi > 20 && !$("finalChk").disabled && !$("rulesLegalNote"));
    click(c9, c9.d.querySelector('#acsPanelLangBar option[data-plang="en"]')); await waitFor(c9, () => !!$("rulesLegalNote")); await settle(c9); await settle(c9);
    ck("J8 हिंदी → English (चरण-2 पर): नियम English पत्र से दोबारा लोड, हिंदी नियम हटे, गिनती वही", !DEV.test(RC().textContent) && RC().querySelectorAll(".rule input[type=checkbox]:not(#bulkConsentChk)").length === nHi && c9.fetched.indexOf("/en/rules-consent-counselor.html") > -1);
    ck("J8 दोबारा लोड पर टिक हटे: अंतिम पुष्टि और आगे का बटन बंद", Array.from(RC().querySelectorAll(".rule input[type=checkbox]")).every(b => !b.checked) && $("finalChk").disabled && !$("finalChk").checked && $("toStep3Btn").disabled);
    clean(c9, "J8 हिंदी → English के बाद पन्ना");
    ck("J8 नियम स्वीकार → चरण-3", await joinRules(c9) && $("panel3").classList.contains("active"));
    /* चरण-3 पर भाषा बदलना: दर्ज सहमति (en) वैसी ही; चरण-2 पर लौटें, तो नियम नई भाषा (हिंदी) में और सहमति दोबारा */
    click(c9, c9.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await waitFor(c9, () => !c9.w.ACS_PANEL_I18N.active); await settle(c9);
    ck("J8 चरण-3 पर भाषा हिंदी की: चरण-2 के नियम नहीं छुए गए (सहमति दर्ज रही)", $("finalChk").checked && !!$("rulesLegalNote") && $("panel3").classList.contains("active"));
    click(c9, $("back2Btn")); await waitFor(c9, () => !$("rulesLegalNote") && RC().querySelectorAll(".rule").length > 20); await settle(c9);
    ck("J8 चरण-2 पर लौटे: नियम हिंदी में दोबारा लोड, सहमति दोबारा चाहिए", DEV.test(RC().querySelector(".rules").textContent) && !$("rulesLegalNote") && $("finalChk").disabled && !$("finalChk").checked && $("toStep3Btn").disabled);
    noErr(c9, "J8"); c9.dom.window.close();
  }
}
/* JS: सूची का क्रम (value कभी नहीं बदलती) */
function optOrder(sel) { return Array.from(sel.options).map(o => o.value); }
function isSortedEn(opts) {
  const t = opts.filter(o => o.value !== "" && o.value.charAt(0) !== "_").map(o => o.textContent.replace(/^\s+/, ""));
  for (let i = 1; i < t.length; i++) if (t[i - 1].localeCompare(t[i], "en", { sensitivity: "base" }) > 0) return t[i - 1] + " > " + t[i];
  return "";
}
async function joinSortSuite() {
  const h = await openPage("join.html", { handlers: Object.assign({}, HJ) });
  const e = await openPage("join.html", { ls: { acs_dash_lang: "en" }, expect: "en", handlers: Object.assign({}, HJ) });
  const C = h.w.ACS_GEO_COUNTRIES;
  ck("JS1 हिंदी में देश-सूची मूल क्रम (countries.js जैसा)", optOrder(h.d.getElementById("countrySel")).slice(1).join(",") === [1, 2, 3, 4].map(g => C.filter(x => x.g === g).map(x => x.v)).flat().join(","));
  const og = Array.from(e.d.querySelectorAll("#countrySel optgroup"));
  const bad = og.map(g => isSortedEn(Array.from(g.children))).filter(Boolean);
  ck("JS2 English में हर देश-समूह A से Z (" + og.length + " समूह)", og.length === 4 && bad.length === 0, bad.join(" | "));
  ck("JS2 English में सूची का पहला विकल्प (ख़ाली) अपनी जगह, समूह अपनी जगह", e.d.getElementById("countrySel").options[0].value === "" && Array.from(e.d.getElementById("countrySel").children).map(x => x.tagName).join(",") === Array.from(h.d.getElementById("countrySel").children).map(x => x.tagName).join(","));
  ck("JS2 English और हिंदी में देशों के value एक-से (सिर्फ़ क्रम बदला)", optOrder(e.d.getElementById("countrySel")).slice().sort().join(",") === optOrder(h.d.getElementById("countrySel")).slice().sort().join(","));
  for (const c of [h, e]) { await joinStep1(c, {}); await joinOtp(c); await joinRole(c, { key: "rm", team: "rm" }); }
  const DL = h.w.ACS_GEO_DISTRICTS["in-bihar"];
  ck("JS3 हिंदी में जिला-सूची मूल क्रम", optOrder(h.d.getElementById("rmDist1")).filter(v => v).join(",") === DL.filter(d => d !== DL[1]).join(","), optOrder(h.d.getElementById("rmDist1")).slice(0, 5).join(","));
  const bd = isSortedEn(Array.from(e.d.getElementById("rmDist1").options)), bs = isSortedEn(Array.from(e.d.getElementById("stateSel").options));
  ck("JS3 English में राज्य-सूची और जिला-सूची A से Z", !bd && !bs, bd + " | " + bs);
  ck("JS3 चुना जिला English क्रम के बाद भी वही", e.d.getElementById("rmDist1").value === DL[0] && e.d.getElementById("rmDist2").value === DL[1]);
  click(e, e.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(e);
  ck("JS4 English → हिंदी: जिला-सूची फिर मूल क्रम, चुना जिला वही", optOrder(e.d.getElementById("rmDist1")).join(",") === optOrder(h.d.getElementById("rmDist1")).join(",") && e.d.getElementById("rmDist1").value === DL[0]);
  noErr(e, "JS"); [h, e].forEach(x => x.dom.window.close());
}
/* G: रजिस्ट्रेशन गाइड */
async function guideSuite() {
  const OPEN = o => openPage("registration-guide.html", Object.assign({ urlPath: "/registration-guide.html" }, o || {}));
  const ruleA = (c, key) => c.d.querySelector("#acc-" + key + " a.ruleLink[data-rule-file]");
  const note = a => a && a.nextElementSibling;
  let c = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en" });
  ck("G0 गाइड English सक्रिय, खंड " + c.d.querySelectorAll(".acc").length, c.w.ACS_PANEL_I18N.active && c.d.querySelectorAll(".acc").length === MX.cards.length);
  clean(c, "G1 रजिस्ट्रेशन गाइड English (सब खंड, बंद भी)");
  const home = c.d.querySelector(".exitbar a");
  ck("G1 होम-कड़ी English होम पर (/en/)", home.getAttribute("href") === "/en/", home.getAttribute("href"));
  for (const k of MX.cards.map(x => x.key)) { click(c, c.d.querySelector("#acc-" + k + " .acc-head")); await settle(c); await settle(c); }
  clean(c, "G1 हर खंड खोलने के बाद");
  click(c, c.d.querySelector("#acc-student .acc-head")); await settle(c); await settle(c);
  let a = ruleA(c, "student");
  ck("G2 विद्यार्थी के नियम: English नियम-पत्र (संस्करण मिलता है), सूचना छिपी", a.getAttribute("href") === "/en/rules-consent-learner.html" && note(a).hasAttribute("hidden"), a.getAttribute("href"));
  click(c, c.d.querySelector("#acc-teacher .acc-head")); await settle(c); await settle(c);
  a = ruleA(c, "teacher");
  ck("G2 शिक्षक के नियम: English नियम-पत्र (संस्करण की संख्या मिलती है), सूचना छिपी", a.getAttribute("href") === "/en/rules-consent-teacher.html" && note(a).hasAttribute("hidden"), a.getAttribute("href") + " | " + note(a).textContent);
  ck("G2 आवेदन-बटन की कड़ी वही (भाषा join में अपने-आप)", c.d.querySelector("#acc-teacher a.applyBtn").getAttribute("href") === "/join.html?role=teacher");
  ck("G2 <title> English", !DEV.test(c.d.title) && /Registration Guide/.test(c.d.title), c.d.title);
  noErr(c, "G1-G2"); c.dom.window.close();
  c = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en", rewrite: { "/en/rules-consent-learner.html": t => t.replace("<b>Version: 1.3</b>", "<b>Version: 1.2</b>") } });
  click(c, c.d.querySelector("#acc-student .acc-head")); await settle(c); await settle(c);
  a = ruleA(c, "student");
  ck("G3 English नियम-पत्र पुराने संस्करण का: हिंदी मूल + सूचना", a.getAttribute("href") === "/rules-consent-learner.html" && !note(a).hasAttribute("hidden"), a.getAttribute("href"));
  c.dom.window.close();
  const noEng = h => h.replace('<script src="/assets/panel_i18n.js"></script>', "");
  const hA = await OPEN({}), hB = await OPEN({ transform: noEng });
  ck("G4 हिंदी गाइड इंजन होने न होने पर हूबहू", !hA.w.ACS_PANEL_I18N.active && bodyText(hA) === bodyText(hB) && hA.d.title === hB.d.title);
  c = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en" });
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(c);
  ck("G5 गाइड English → हिंदी: बिल्कुल ताज़ा हिंदी जैसा (होम-कड़ी, सूचनाएँ भी)", bodyText(c) === bodyText(hA) && c.d.title === hA.d.title);
  /* खुला खंड (English नियम-पत्र वाली कड़ी समेत) हो तब हिंदी पर लौटना */
  const hO = await OPEN({}); click(hO, hO.d.querySelector("#acc-student .acc-head")); await settle(hO);
  const eO = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en" }); click(eO, eO.d.querySelector("#acc-student .acc-head")); await settle(eO); await settle(eO);
  ck("G6 खुले खंड में English नियम-पत्र की कड़ी", ruleA(eO, "student").getAttribute("href") === "/en/rules-consent-learner.html");
  click(eO, eO.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(eO); await settle(eO);
  a = ruleA(eO, "student");
  ck("G6 हिंदी पर लौटे: कड़ी हिंदी नियम-पत्र, सूचना छिपी, पन्ना ताज़ा हिंदी जैसा", a.getAttribute("href") === "/rules-consent-learner.html" && note(a).hasAttribute("hidden") && bodyText(eO) === bodyText(hO));
  noErr(eO, "G6");
  /* #hash से सीधा खुला खंड (join की नियम-कड़ी यही करती है) */
  const eH = await OPEN({ urlPath: "/registration-guide.html#student", ls: { acs_dash_lang: "en" }, expect: "en" }); await settle(eH); await settle(eH);
  ck("G7 #student से खुला खंड: English नियम-पत्र की कड़ी", eH.d.querySelector("#acc-student").classList.contains("open") && ruleA(eH, "student").getAttribute("href") === "/en/rules-consent-learner.html", ruleA(eH, "student").getAttribute("href"));
  noErr(eH, "G7"); eH.dom.window.close();
  /* internet की गड़बड़ी याद नहीं रहती (दोबारा खोलने पर फिर जाँच); पक्का उत्तर (404) याद रहता है */
  const eF = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en", failOnce: ["/en/rules-consent-learner.html"], missing: ["/en/rules-consent-teacher.html"] });
  const sh = () => eF.d.querySelector("#acc-student .acc-head"), th = () => eF.d.querySelector("#acc-teacher .acc-head");
  click(eF, sh()); await settle(eF); await settle(eF);
  a = ruleA(eF, "student");
  ck("G8 पहली जाँच में internet-गड़बड़ी: हिंदी मूल + सूचना", a.getAttribute("href") === "/rules-consent-learner.html" && !note(a).hasAttribute("hidden"));
  click(eF, sh()); await settle(eF); click(eF, sh()); await settle(eF); await settle(eF);
  ck("G8 खंड दोबारा खोला: फिर जाँच हुई, अब English नियम-पत्र", ruleA(eF, "student").getAttribute("href") === "/en/rules-consent-learner.html" && note(ruleA(eF, "student")).hasAttribute("hidden"), ruleA(eF, "student").getAttribute("href"));
  { const lg = note(ruleA(eF, "student")).nextElementSibling, la = lg && lg.querySelector("a");   /* (v1.7) क़ानूनी पंक्ति + हिंदी पत्र की कड़ी */
    ck("G8 English नियम-कड़ी के साथ क़ानूनी पंक्ति और हिंदी नियम-पत्र की कड़ी", !!lg && lg.classList.contains("ruleLegalNote") && !lg.hasAttribute("hidden") && /Only the Hindi rules letter is legally valid\./.test(lg.textContent) && !DEV.test(lg.textContent) && !!la && la.getAttribute("href") === "/rules-consent-learner.html", lg && lg.textContent); }
  click(eF, th()); await settle(eF); await settle(eF); click(eF, th()); await settle(eF); click(eF, th()); await settle(eF); await settle(eF);
  const tn = eF.fetched.filter(x => x === "/en/rules-consent-teacher.html").length;
  ck("G8 English नियम-पत्र न होना (404) याद रहता है: दोबारा खोलने पर फिर नहीं माँगा", tn === 1 && ruleA(eF, "teacher").getAttribute("href") === "/rules-consent-teacher.html", "माँगा " + tn + " बार");
  noErr(eF, "G8"); eF.dom.window.close();
  /* G9 (v1.4) शिक्षक का English नियम-पत्र बासी हो, तो कड़ी हिंदी मूल पर और सूचना दिखे */
  const eS = await OPEN({ ls: { acs_dash_lang: "en" }, expect: "en", rewrite: { "/en/rules-consent-teacher.html": t => t.replace(/<b>Version: [0-9.]+/, "<b>Version: 0.9") } });
  click(eS, eS.d.querySelector("#acc-teacher .acc-head")); await settle(eS); await settle(eS);
  a = ruleA(eS, "teacher");
  ck("G9 शिक्षक का बासी English नियम-पत्र: कड़ी हिंदी मूल पर + सूचना", a.getAttribute("href") === "/rules-consent-teacher.html" && !note(a).hasAttribute("hidden") && /legal original/.test(note(a).textContent), a.getAttribute("href"));
  noErr(eS, "G9"); eS.dom.window.close();
  [c, hA, hB, hO, eO].forEach(x => x.dom.window.close());
}
async function joinHindiSame() {
  /* JH: हिंदी रजिस्ट्रेशन पन्ना इंजन होने और न होने पर एक-जैसा */
  const noEng = h => h.replace('<script src="/assets/panel_i18n.js"></script>', "");
  const a = await openPage("join.html", {}), b = await openPage("join.html", { transform: noEng });
  ck("JH1 हिंदी रजिस्ट्रेशन में इंजन निष्क्रिय", !a.w.ACS_PANEL_I18N.active && a.d.documentElement.getAttribute("lang") === "hi");
  ck("JH2 हिंदी रजिस्ट्रेशन पन्ना हूबहू (इंजन होने न होने से कोई अंतर नहीं)", bodyText(a) === bodyText(b) && a.d.title === b.d.title);
  /* LS-J: English → हिंदी बिना पन्ना खोले */
  const c = await openPage("join.html", { ls: { acs_dash_lang: "en" }, expect: "en" });
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(c);
  ck("JH3 रजिस्ट्रेशन English → हिंदी: पन्ना बिल्कुल ताज़ा हिंदी जैसा", bodyText(c) === bodyText(a) && c.d.title === a.d.title);
  [a, b, c].forEach(x => x.dom.window.close());
}
/* ───────── JN: पिन-घर (26-Nov-2026) ─────────
   Founder: "जहां भी भारतीय पता की बात हो, वहाँ पर इस पिन कोड से ही अपने आप सभी सूचना ले लिया जाए" और "पता को कनफर्म करना का सब उपाय करो।"
   हर जाँच हिंदी और English दोनों में चलती है; data वही असली टुकड़े हैं जो साइट पर जाते हैं। */
function twoDistrictPin() {
  /* LGD का ऐसा पिन जिसके गाँव दो ज़िलों में हैं (data से ढूँढा जाता है; data बदले तो भी जाँच चले) */
  const dir = path.join(ROOT, "assets/geo/pinv");
  for (const f of fs.readdirSync(dir).sort()) {
    const j = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")); if (!j.p) continue;
    for (const k of Object.keys(j.p).sort()) { const g = j.p[k].g || [], ds = Array.from(new Set(g.map(x => x[0])));
      const n = g.reduce((t, x) => t + x[3].filter((_, i) => i % 2).join("|").split("|").length, 0);
      if (ds.length === 2 && n >= 4 && n <= 40 && !j.p[k].u) return f.replace(".json", "") + k; }
  }
  return "";
}
async function joinPinSuite() {
  const PIN2 = twoDistrictPin();
  ck("JN0 दो ज़िलों वाला पिन data में मिला", /^\d{6}$/.test(PIN2), PIN2);
  for (const mode of ["hi", "en"]) {
    const EN = mode === "en", T = "JN[" + mode + "] ";
    const c = await openPage("join.html", { ls: EN ? { acs_dash_lang: "en" } : {}, expect: mode, handlers: Object.assign({}, HJ), failOnce: ["/assets/geo/pin/400.json"] });
    const $ = id => c.d.getElementById(id), A = "address";
    await joinStep1(c, {}); await joinOtp(c); await joinRole(c, roleList().find(r => r.key === "teacher")); await joinRules(c);
    const pin = $("pin_" + A), hid = c.d.querySelector('#dynamicFields [data-fid="address"]'), res = $("pinResult_" + A), place = $("pinPlace_" + A), off = $("pinBlock_" + A),
      det = $("pinDetail_" + A), dist = $("pinDist_" + A), st = $("pinStatus_" + A), prev = $("pinPreview_" + A), todo = $("pinTodo_" + A), next = $("toStep4Btn");
    const texts = sel => Array.from(sel.options).map(o => o.textContent);
    const byText = (sel, t) => { const o = Array.from(sel.options).find(x => x.textContent === t); return o ? o.value : "\u0000"; };
    const shown = el => el.style.display !== "none";
    const setPin = async v => { typeIn(c, pin, ""); typeIn(c, pin, v); await waitFor(c, () => /^(✅|⚠)/.test(st.textContent), 4000); await settle(c); await settle(c); };
    const dArea = () => [$("desiredCountry").value, $("desiredStateSel").value, $("desiredDistSel").value].join("/");
    const say = () => { if (EN) clean(c, T + "पर्दा"); };
    c.userVals.add("House 5"); c.userVals.add("HOUSE 5");

    /* ── 1. एक ज़िले वाला पिन ── */
    await setPin("851201"); await waitFor(c, () => dArea() === "in/bihar/खगड़िया", 4000);
    ck(T + "1क 851201: सूची खुली, राज्य और ज़िला दिखे", res.style.display === "block" && $("pinStateDistrict_" + A).textContent.indexOf(EN ? "Khagaria" : "खगड़िया") > -1 && $("pinStateDistrict_" + A).textContent.indexOf(EN ? "Bihar" : "बिहार") > -1, $("pinStateDistrict_" + A).textContent);
    ck(T + "1ख गाँव की सूची (30 से ज़्यादा), एक नाम के गाँव पंचायत के साथ", place.options.length > 30 && ["Chautham", "Borne (GP: East Borne)", "Borne (GP: Middle Borne)", "Borne (GP: West Borne)"].every(x => texts(place).indexOf(x) > -1) && place.options[place.options.length - 1].value === "__none", place.options.length + "");
    ck(T + "1ग डाकघर की सूची; आख़िरी विकल्प «सूची में नहीं»", texts(off).indexOf("Chautham") > -1 && texts(off).indexOf("Borney") > -1 && off.options[off.options.length - 1].value === "__none" && off.value === "");
    ck(T + "1घ एक ही ज़िला: ज़िला चुनने का खाना नहीं दिखता", !shown($("pinDistRow_" + A)) && dist.value === "0");
    ck(T + "1ङ काम की जगह पिन से भरी (भारत / बिहार / खगड़िया) + सूचना", dArea() === "in/bihar/खगड़िया" && shown($("desiredPinHint")), dArea());
    ck(T + "1च अधूरा पता: सहेजा मान ख़ाली, आगे का बटन बंद, «अभी बाक़ी» दिखा", hid.value === "" && next.disabled && shown(todo) && !shown(prev), hid.value);
    say();
    typeIn(c, $("pinPlaceFind_" + A), "bor"); await settle(c);
    ck(T + "1छ खोज «bor»: सिर्फ़ Borne के तीन गाँव बचे", shown($("pinPlaceFind_" + A)) && place.options.length === 5, texts(place).join("|"));
    pick(c, place, byText(place, "Borne (GP: East Borne)")); await settle(c);
    ck(T + "1ज गाँव चुना: पंचायत और प्रखंड दिखे; Borne नाम का डाकघर नहीं, इसलिए डाकघर ख़ाली", /East Borne/.test($("pinPlaceInfo_" + A).textContent) && /Chautham/.test($("pinPlaceInfo_" + A).textContent) && off.value === "", $("pinPlaceInfo_" + A).textContent);
    pick(c, off, "Borney"); typeIn(c, det, "House 5"); await settle(c);
    const A1 = "HOUSE 5, Vill: Borne, GP: East Borne, Block: Chautham, PO: Borney, Khagaria, Bihar, PIN: 851201";
    ck(T + "1झ पूरा पता एक पंक्ति में + हरा डिब्बा वही दिखाता है", hid.value === A1 && shown(prev) && $("pinPreviewTxt_" + A).textContent === A1 && !shown(todo), hid.value);
    typeIn(c, $("pinPlaceFind_" + A), ""); await settle(c);
    pick(c, place, byText(place, "Chautham")); await settle(c);
    ck(T + "1ञ आवेदक का चुना डाकघर गाँव बदलने पर नहीं बदलता", off.value === "Borney" && /Vill: Chautham, GP: Chautham, Block: Chautham, PO: Borney/.test(hid.value), hid.value);
    pick(c, place, "__none"); await settle(c);
    ck(T + "1ट «मेरा गाँव सूची में नहीं»: नाम लिखने का खाना खुला; लिखे बिना पता अधूरा", shown($("pinPlaceTyped_" + A)) && hid.value === "");
    typeIn(c, $("pinPlaceTyped_" + A), "Naya Tola"); await settle(c);
    ck(T + "1ठ लिखा गाँव पते में", hid.value === "HOUSE 5, Vill/Town: NAYA TOLA, PO: Borney, Khagaria, Bihar, PIN: 851201", hid.value);
    say();

    /* ── 2. LGD का एक ज़िला, डाक का एक और ज़िला; शहर भी ── */
    await setPin("851204");
    const info4 = await c.w.ACS_PIN.get("851204");
    const offB = info4.offices.find(o => o.d >= 0 && info4.districts[o.d].district === "बेगूसराय");
    ck(T + "2क 851204: ज़िले दो (पहला LGD का खगड़िया); ज़िला-खाना दिखा, खगड़िया चुना हुआ", info4.districts.length === 2 && info4.districts[0].src === "lgd" && shown($("pinDistRow_" + A)) && dist.value === "0" && !!offB);
    ck(T + "2क2 पिन बदलने पर पिछले पिन का चुना गाँव और डाकघर नहीं रहता (पता अधूरा)", place.value === "" && off.value === "" && hid.value === "" && !shown($("pinPlaceInfo_" + A)), place.value + "|" + off.value + "|" + hid.value);
    ck(T + "2ख शहर और गाँव अलग समूह में", place.querySelectorAll("optgroup").length === 2 && texts(place).indexOf("Khagaria (Municipal Council)") > -1);
    pick(c, place, byText(place, "Khagaria (Municipal Council)")); await settle(c);
    pick(c, off, offB.n); await settle(c); await waitFor(c, () => dArea() === "in/bihar/बेगूसराय", 4000);
    ck(T + "2ग शहर चुना + बेगूसराय का डाकघर: ज़िला बेगूसराय; काम की जगह भी", dist.value === "1" && dArea() === "in/bihar/बेगूसराय" && /Town: Khagaria \(Municipal Council\), PO: .+, Begusarai, Bihar, PIN: 851204$/.test(hid.value), dist.value + " " + dArea() + " " + hid.value);
    pick(c, dist, "0"); await settle(c); await waitFor(c, () => dArea() === "in/bihar/खगड़िया", 4000);
    const offK = info4.offices.find(o => o.d === 0 && o.n !== offB.n);
    pick(c, off, offB.n); await settle(c);
    ck(T + "2घ आवेदक का ख़ुद चुना ज़िला डाकघर बदलने पर नहीं बदलता", dist.value === "0" && /Khagaria, Bihar, PIN: 851204$/.test(hid.value) && !!offK, dist.value + " " + hid.value);
    say();

    /* ── 3. दो ज़िलों वाला पिन: ज़िला गाँव से तय ── */
    if (PIN2) {
      await setPin(PIN2); const i2 = await c.w.ACS_PIN.get(PIN2), v2 = i2.places.findIndex(p => p.d === 1);
      ck(T + "3क " + PIN2 + ": ज़िला अभी तय नहीं; काम की जगह ख़ाली; पता अधूरा", !i2.sure && dist.value === "" && shown($("pinDistRow_" + A)) && $("desiredCountry").value === "" && hid.value === "", dist.value + " " + dArea());
      pick(c, place, "v" + v2); await settle(c);
      const d2 = i2.districts[1]; await waitFor(c, () => $("desiredDistSel").value === d2.district.replace(/&amp;/g, "&"), 4000);
      ck(T + "3ख दूसरे ज़िले का गाँव चुना: ज़िला वही; काम की जगह वही", dist.value === "1" && $("desiredStateSel").value === d2.state && $("desiredDistSel").value === d2.district.replace(/&amp;/g, "&"), dist.value + " " + dArea());
      say();
    }

    /* ── 4. पिन सूची में नहीं ── */
    await setPin("999999");
    ck(T + "4क 999999: नहीं मिला; टिक वाला खाना खुला; पता अधूरा; पिन से भरी काम की जगह ख़ाली हुई", /^⚠/.test(st.textContent) && shown($("pinSureRow_" + A)) && hid.value === "" && $("desiredCountry").value === "" && res.style.display === "none", dArea());
    say();
    const sure = $("pinSure_" + A); sure.checked = true; sure.dispatchEvent(new c.w.Event("change", { bubbles: true })); await settle(c);
    ck(T + "4ख टिक लगाने पर ही पता बनता है", hid.value === "HOUSE 5, PIN: 999999" && shown(prev), hid.value);
    say();

    /* ── 5. पिन का ज़िला दर्ज नहीं ── */
    await setPin("462116");
    ck(T + "5 462116: डाकघर मिला, ज़िला दर्ज नहीं; पता बिना ज़िले के; काम की जगह आवेदक चुनेगा", res.style.display === "block" && !shown($("pinDistRow_" + A)) && /^HOUSE 5, PO: .+, PIN: 462116$/.test(hid.value) && $("desiredCountry").value === "", hid.value);
    say();

    /* ── 6. network की गड़बड़ी ── */
    await setPin("400001");
    ck(T + "6क network न चले: «जाँच नहीं पाई»; पता फिर भी लिखा जा सकता है (रजिस्ट्रेशन नहीं रुकता)", /^⚠/.test(st.textContent) && hid.value === "HOUSE 5, PIN: 400001" && res.style.display === "none", st.textContent + " | " + hid.value);
    say();
    await setPin("400001");
    ck(T + "6ख दोबारा पिन भरने पर फिर कोशिश होती है और सूची आ जाती है", /^✅/.test(st.textContent) && res.style.display === "block" && off.options.length > 3, st.textContent);

    /* ── 7. भारत के बाहर का पता ── */
    const out = $("pinOut_" + A); out.checked = true; out.dispatchEvent(new c.w.Event("change", { bubbles: true })); await settle(c);
    typeIn(c, det, "Ward 4, Kathmandu, Nepal"); c.userVals.add("Ward 4, Kathmandu, Nepal"); await settle(c);
    ck(T + "7क भारत के बाहर: पिन का खाना बंद; पता «Outside India: …»", pin.disabled && pin.value === "" && hid.value === "Outside India: WARD 4, KATHMANDU, NEPAL" && res.style.display === "none", hid.value);
    say();
    out.checked = false; out.dispatchEvent(new c.w.Event("change", { bubbles: true })); await settle(c);
    ck(T + "7ख टिक हटाने पर पिन फिर ज़रूरी", !pin.disabled && hid.value === "");

    /* ── 8. आवेदक की ख़ुद चुनी काम की जगह पिन से नहीं बदलती ── */
    await setPin("851201"); await waitFor(c, () => dArea() === "in/bihar/खगड़िया", 4000);
    pick(c, $("desiredStateSel"), "delhi"); await waitFor(c, () => $("desiredDistSel").options.length > 2, 4000); await settle(c);
    await setPin("110001"); await settle(c);
    ck(T + "8 ख़ुद चुनी काम की जगह (दिल्ली) पिन बदलने पर भी वही; सूचना हटी", $("desiredStateSel").value === "delhi" && !shown($("desiredPinHint")), dArea());
    ck(T + "8ख दिल्ली की ज़िला-सूची अब लदती है (पहले नहीं लदती थी)", $("desiredDistSel").options.length > 10 && $("desiredDistTyped").style.display === "none", $("desiredDistSel").options.length + "");

    /* ── 9. सब कुछ अपने घर से ── */
    ck(T + "9 पिन की फ़ाइलें अपनी ही साइट से; कोई बाहरी site नहीं", c.outside.length === 0 && c.fetched.indexOf("/assets/geo/pin/851.json") > -1 && c.fetched.indexOf("/assets/geo/pinv/851.json") > -1, c.outside.join(",") + " | " + c.fetched.filter(x => /geo\/pin/.test(x)).join(","));
    noErr(c, T);
    c.dom.window.close();
  }
}
async function joinLearnerGoogleOnly(rl, mode) {
  /* (17-Dec-2026) ईमेल-फ़ॉर्म खोलकर (robot ख़ुद, जैसे joinStep1) सीखने वाली भूमिका चुनना: पन्ना Google वाला हो, भूमिका ख़ाली, नियम-फ़ाइल न लदे */
  const c = await openPage("join.html", { ls: mode === "en" ? { acs_dash_lang: "en" } : {}, expect: mode, handlers: Object.assign({}, HJ) });
  const tag = "JL[" + mode + "] " + rl.key;
  await joinStep1(c, {});
  await joinOtp(c);
  if (!ck(tag + " : OTP के बाद चरण-2", c.d.getElementById("panel2").classList.contains("active"))) { c.dom.window.close(); return; }
  const before = c.fetched.length;
  const tops = MX.cards.filter(x => !x.parent), tiles = Array.from(c.d.querySelectorAll("#roleGrid .role-card"));
  click(c, tiles[tops.findIndex(x => x.key === rl.key)]); await settle(c); await settle(c);
  const rulesFetched = c.fetched.slice(before).some(p => /rules-consent/.test(p));
  ck(tag + " : चुनते ही Google वाला पन्ना (gj-mode), भूमिका ख़ाली, नियम-फ़ाइल नहीं लदी",
    c.d.body.classList.contains("gj-mode") && c.d.getElementById("roleSel").value === "" && !rulesFetched,
    "gj-mode " + c.d.body.classList.contains("gj-mode") + ", role \"" + c.d.getElementById("roleSel").value + "\", rules " + rulesFetched);
  noErr(c, tag);
  c.dom.window.close();
}
async function joinSuite() {
  const ONLY = (process.env.ACS_ROLES || "").split(",").filter(Boolean);   /* जाँच तेज़ करने के लिए: ACS_ROLES=teacher,student */
  /* ACS_ROLES=- : भूमिका-दौड़ें छोड़कर सिर्फ़ अतिरिक्त जाँचें (J5 से J8); उल्टी जाँच तेज़ करने के लिए */
  if (!ONLY.length || ONLY[0] === "-") { await joinHindiSame(); await joinSortSuite(); await joinExtra(); await joinPinSuite(); }
  if (ONLY[0] === "pin") { await joinPinSuite(); return; }   /* ACS_ROLES=pin : सिर्फ़ पिन-घर की जाँच */
  let roles = roleList();
  if (ONLY.length) roles = roles.filter(r => ONLY.indexOf(r.key) > -1);
  /* (17-Dec-2026) विद्यार्थी / नौकरी-इच्छुक / उद्यमी: सिर्फ़ Google से (ईमेल-फ़ॉर्म पर चुनते ही Google वाला पन्ना) — JL जाँच */
  const LEARN = roles.filter(r => /^(student|jobseeker|entrepreneur)$/.test(r.key));
  roles = roles.filter(r => !/^(student|jobseeker|entrepreneur)$/.test(r.key));
  for (const lr of LEARN) for (const md of ["en", "hi"]) await joinLearnerGoogleOnly(lr, md);
  /* ZM देश-प्रमुख (भारत के बाहर) का एक अतिरिक्त रास्ता */
  if (roles.some(r => r.key === "zm")) roles.push({ key: "zm", team: "zm", country: "np", state: "_country" });
  const runs = roles.map(r => ({ rl: r, extra: {} }));
  let first = true, holes = 0, same = 0;
  for (const run of runs) {
    const en = await joinFull(run.rl, "en", Object.assign({ first }, run.extra)); first = false;
    if (en.hole) holes++;
    const hi = await joinFull(run.rl, "hi", run.extra);
    /* consent_language जान-बूझकर अलग: जिस भाषा के नियम सचमुच दिखे (English नियम-फ़ाइल सिर्फ़ विद्यार्थी-परिवार की है) */
    const learner = /^(student|jobseeker|entrepreneur)$/.test(run.rl.key);
    const tagP = en.tag.replace("J[en]", "JP");
    ck(tagP + " : consent_language = en (English) और hi (हिंदी)", !!en.payload && !!hi.payload &&
      en.payload.consent_language === "en" && hi.payload.consent_language === "hi",
      (en.payload || {}).consent_language + " / " + (hi.payload || {}).consent_language);
    /* (v1.4) दर्ज संस्करण = उसी भूमिका के हिंदी नियम-पत्र की संख्या (पहले हर ग़ैर-विद्यार्थी भूमिका में "1.1" जाता था) */
    const hv = (/<b>Version: ([0-9.]+)/.exec(fs.readFileSync(path.join(ROOT, R.ruleFileFor(run.rl.key)), "utf8")) || [])[1];
    ck(tagP + " : दर्ज संस्करण = हिंदी मूल का संस्करण (" + hv + ")", !!hv && !!en.payload && !!hi.payload && en.payload.consent_rules_version === hv && hi.payload.consent_rules_version === hv,
      (en.payload || {}).consent_rules_version + " / " + (hi.payload || {}).consent_rules_version);
    const strip = p => { if (!p) return p; const q = JSON.parse(JSON.stringify(p)); delete q.consent_language; return q; };
    const a = JSON.stringify(strip(en.payload)), b = JSON.stringify(strip(hi.payload));
    if (ck(tagP + " : server को data हिंदी जैसा ही", !!en.payload && a === b, firstDiff(strip(en.payload), strip(hi.payload)))) same++;
  }
  ck("JP सब भूमिकाओं में data एक-जैसा (" + same + "/" + runs.length + ")", same === runs.length);
  ck("JP English में हर भूमिका के नियम English में (दर्ज होल 0)", holes === 0, "होल " + holes);
}
function firstDiff(a, b, p) {
  p = p || "";
  if (JSON.stringify(a) === JSON.stringify(b)) return "";
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return p + ": " + JSON.stringify(a) + " ≠ " + JSON.stringify(b);
  for (const k of new Set(Object.keys(a).concat(Object.keys(b)))) { const r = firstDiff(a[k], b[k], p + "." + k); if (r) return r; }
  return p;
}

module.exports = { openPage, loginTransform, settle, waitFor, typeIn, pick, click, hindiLeaks, bodyText, MX, R, GATE_CLASSIC,
  /* (v1.6) दूसरी पैनल-भाषाओं का पहरेदार (dev_panel_lang_check.js) यही क़दम दोबारा इस्तेमाल करता है */
  roleList, HJ, joinStep1, joinOtp, joinRole, joinRules, joinStep3, rej, firstDiff };
if (require.main === module) (async function main() {
  const t0 = Date.now();
  const only = process.argv[2] || "";
  try {
    staticSuite();
    if (!only || only === "login") await loginSuite();
    if (!only || only === "guide") await guideSuite();
    if (!only || only === "join") await joinSuite();
  } catch (e) { ck("robot बीच में रुका", false, e && e.stack); }
  console.log("\nजाँचें: पास " + pass + " · FAIL " + fail + " · समय " + Math.round((Date.now() - t0) / 1000) + " सेकंड");
  console.log(fail ? "⛔ dev_panel_i18n_check रुका" : "🏁 dev_panel_i18n_check v1.9 : पैनल-1 (लॉगिन + रजिस्ट्रेशन + रजिस्ट्रेशन गाइड) English पास");
  process.exit(fail ? 1 : 0);
})();
