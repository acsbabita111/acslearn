#!/usr/bin/env node
/* ============================================================
   (17-Dec-2026, join-login-bhasha v1.2 के साथ): join में विद्यार्थी / नौकरी-इच्छुक / उद्यमी चुनते ही पन्ना Google वाला हो जाता है
     (Founder 06-Dec: इनका रजिस्ट्रेशन सिर्फ़ Google से)। इसलिए इन तीनों की ईमेल-फ़ॉर्म वाली दौड़ें नहीं चलतीं; नई जाँच JL
     (इस भाषा और English में: चुनते ही Google वाला पन्ना, भूमिका ख़ाली, नियम-फ़ाइल नहीं)। JF (ख) और (घ) अब विद्यार्थी की
     जगह शिक्षक से; JF (ख-2) (विद्यार्थी का अपनी-भाषा वाला नियम-पत्र join में) अब join में हो ही नहीं सकता, इसलिए बंद।
   (09-Dec-2026, नेपाली ने-5): देवनागरी भाषा में "हिंदी नाम बचा?" का निशान पूरा हिंदी नाम "धान/चावल" है, अकेला "धान" नहीं
     (नेपाली में "धान" अपना शब्द है: उद्यम 1 = "धान/चामल")। बाक़ी भाषाओं में अक्षर-अक्षर पहले जैसा।
   (09-Dec-2026, मराठी म-6): पहली देवनागरी लिपि वाली पैनल-भाषा (मराठी)। उसमें "देवनागरी बची?" की हर जाँच का अर्थ "हिंदी बची?"
     (lib_apt_langs.hindiMark: हिंदी के शब्द, नुक़्ता, "।")। बाक़ी भाषाओं की हर जाँच अक्षर-अक्षर पहले जैसी।
   (07-Dec-2026, ओड़िया): S8 अब "पूरा पैनल हाँ" माँगता है, और पैक का A खाना (काग़ज़, नियम-पत्र: own या en) repo के सच से मिलाता है (build_panel_i18n.js v1.9)।
   (05-Dec-2026, Google Join v1.1): नक़ली claimSession अब असली server की तरह sessionId लौटाता है (लॉगिन-पन्ना अब
     sessionId के बिना आगे नहीं बढ़ता, स्वतंत्र ऑडिट GJ-H03)।
   v2.5 (20-Nov-2026, E-5b): वेबसाइट की परीक्षा में पहले चेहरे की जाँच, इसलिए परीक्षा-जाँच नक़ली कैमरे से उस पन्ने से गुज़रती है (dev_panel_dash_check.js का startExamWithFace), और वह पन्ना भी इसी भाषा में जाँचा जाता है।
   dev_panel_lang_check.js v1.9 (17-Nov-2026) · English के अलावा हर पैनल-भाषा का पहरेदार (पहली भाषा: कन्नड़, खेप क-1)
   Founder का आदेश (15-Nov-2026): "कोई यूजर एक बार अपने पैनल को ... ले तो उसको देवनागरी में कुछ भी नहीं दिखना चाहिए।"
   यह robot असली पन्ने (लॉगिन, रजिस्ट्रेशन, रजिस्ट्रेशन गाइड, सब dashboard) jsdom में उस भाषा में खोलकर हर बटन दबाता है और देखता है:
     • दिखने वाले पाठ, attribute, <title> और संदेश-डिब्बों में देवनागरी शून्य;
     • server को जाने वाला data वही जो English पन्ने से जाता है (भाषा सिर्फ़ दिखावट है);
     • भाषा बदलकर हिंदी पर लौटना = बिल्कुल ताज़ा हिंदी पन्ना; English और इस भाषा के बीच आना-जाना;
     • भाषा-पट्टी के नीचे उसी भाषा में "AI-मसौदा" की सूचना।
   Founder के आदेश (16-Nov-2026): (1) हिंदी के अलावा किसी भाषा में हिंदी कहीं न दिखे; जो चीज़ इस भाषा में अभी नहीं बनी, वह English में।
   (2) जो इस भाषा में मौजूद है या बन सकता है, वह इसी भाषा में (English में नहीं): करियर टेस्ट और होम की कड़ी इस भाषा के पन्ने पर, नियम-परदा,
   WhatsApp के पहले से लिखे संदेश। (3) हर जगह साफ़ लिखा हो कि क़ानूनन हिंदी नियम-पत्र ही मान्य है, और हिंदी नियम-पत्र की कड़ी हो।
   v1.9 (बांग्ला ब-2क): रजिस्ट्रेशन में, नियम के भीतर दिखने वाला पद का नाम (#ruleDesig) इसी भाषा में हो (Content Creator के पत्र में वह English में आता था;
     "सहेजे मान" वाली छूट के कारण पुरानी जाँच उसे नहीं गिनती थी)। और
   v1.9 (बांग्ला ब-2क; ऑडिट की शर्त: "English नियम-पत्र की अस्थायी छूट ब-2 में खत्म हो"): SR9: जिस भाषा के सब नियम-पत्र बन चुके हैं,
     उसके पैनल में सामान्य रास्ते पर English नियम-पत्र एक बार भी न दिखे (E1 = 0 और E2 = 0)। v1.8 की छूट अब सिर्फ़ उस भाषा में काम आती है
     जिसके भूमिका-पत्र अभी बने नहीं, और जान-बूझकर की गई "पत्र नहीं खुला" वाली जाँचों में।
   v1.8 (बांग्ला ब-1): (1) "।" जिन लिपियों का अपना पूर्ण-विराम है (बांग्ला ...), उनमें वह "देवनागरी बची" नहीं गिना जाता (lib_panel_langs.js: devRe);
     पैक में "dn" का निशान lib से मेल खाए, और इंजन v1.9 उसे पढ़े। (2) SR1: तीसरी मान्य हालत: सिर्फ़ विद्यार्थी का नियम-पत्र उस भाषा में
     (वह करियर टेस्ट के साथ पहले से बना होता है); बाक़ी 26 भूमिकाओं के पत्र तब तक English (गिनती E1 में छपती है)।
   v1.7 (क-3; Founder: "कन्नड को फूल & फाइनल" · "कन्नड मे सब कुछ कन्नड मे ही हो"): जिस भाषा का शब्द-नियम है (<भाषा>_terms.json),
     उसमें हर पन्ने पर, हर बटन के बाद: छूट-सूची (brand के नाम, छोटे रूप, पते) के बाहर English शब्द शून्य; नियम-पत्रों के पाठ में भी;
     कोर्स, भाषा, समूह और उद्यम के नाम उसी भाषा में (पैक की नाम-तालिका); प्रमाणपत्र के वाक्य में कोर्स का नाम उसी भाषा में;
     देश और राज्य के कूट की जगह नाम।
   v1.6 (क-2ख): OTP की माँग में पैनल अपनी भाषा का कोड भेजता है (पहले "en"; अब server उस भाषा का email भेज सकता है);
     रजिस्ट्रेशन के बाद server PDF न बना पाए, तो उसका संदेश इसी भाषा में।
   v1.5 (क-2क-2): जिस भाषा के पैक में काग़ज़ों के साँचे हैं ("C" खाना), उसमें प्रमाणपत्र उसी भाषा + English में अपेक्षित है (हर पक्की पंक्ति पैक वाली,
   वाक्य साँचे से भरा, नीचे English पंक्तियाँ, देवनागरी शून्य), और करियर रिपोर्ट की जाँच-पंक्ति पन्ने पर, छपाई में और WhatsApp के संदेश में उसी भाषा में।
   "C" न हो, तो पहले जैसा: काग़ज़ ठीक वही जो English पैनल में।
   v1.4 (क-2क): जिस भाषा के अपने नियम-पत्र बन गए (repo में <भाषा>/rules-consent-*.html), उसमें हर जगह वही अपेक्षित हैं: रजिस्ट्रेशन में नियम उसी भाषा में
   और सहमति की भाषा उसी का कोड; गाइड, नियम-परदे और dashboard की नियम-कड़ी उसी भाषा के पत्र पर। अपना पत्र न मिले या बासी हो, तब English; वह भी नहीं, तब रुकावट।
   यह robot गिनकर दिखाता है कि अभी क्या English में है (इस भाषा के अपने रूप बनने तक):
     E1 नियम-पत्र English में (ऊपर इसी भाषा में सूचना + क़ानूनी पंक्ति + हिंदी पत्र की कड़ी); सहमति की भाषा "en" दर्ज; गाइड की नियम-कड़ी English पत्र पर।
     E2 नियम-परदा इसी भाषा में, पर उसकी नियम-पत्र वाली कड़ी English पत्र पर।
     E3 प्रमाणपत्र ठीक वही जो English पैनल में; OTP की माँग में lang = "en"; जिन मेनू-पन्नों का इस भाषा में रूप नहीं, वे English पर।
     server को गया रजिस्ट्रेशन का data English पन्ने वाले से अक्षर-अक्षर मिलाया जाता है (server इस भाषा को English रजिस्ट्रेशन की तरह देखता है)।
   चलाना (repo-root से): ACS_JSDOM=<jsdom का पता> node generator/dev_panel_lang_check.js <भाषा-कोड> [static|login|guide|join|dash]
     ACS_ROLES=teacher,student  : रजिस्ट्रेशन की जाँच सिर्फ़ इन भूमिकाओं पर (तेज़ जाँच)
     ACS_INV=<फ़ाइल>            : बचे देवनागरी टुकड़ों की पूरी सूची उस फ़ाइल में
   ============================================================ */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.resolve(__dirname, "..");
const LG = (process.argv[2] || "").trim(), ONLY = process.argv[3] || "";
const PL = require("./lib_panel_langs.js"), LI = PL.info(LG);
if (!LI || LG === "en") { console.log("उपयोग: node generator/dev_panel_lang_check.js <भाषा-कोड> [static|login|guide|join|dash]   (English का पहरेदार: dev_panel_i18n_check.js और dev_panel_dash_check.js)"); process.exit(2); }
const P1 = require("./dev_panel_i18n_check.js"), P2 = require("./dev_panel_dash_check.js");
const { openPage, loginTransform, settle, waitFor, typeIn, click, hindiLeaks, bodyText, MX, R, roleList, HJ, joinStep1, joinOtp, joinRole, joinRules, joinStep3, rej, firstDiff } = P1;
const { openDash, openAll, NAME_HI, openDoc, openH, certClick, docLinks, decText, HU, HQ, visText, countOf } = P2;
const rd = p => fs.readFileSync(path.join(ROOT, p), "utf8");
const DVL = LI.script === "Deva", APTL = require("./lib_apt_langs.js");   /* (09-Dec-2026, मराठी म-6) देवनागरी लिपि वाली भाषा: "देवनागरी बची?" = "हिंदी बची?" (lib_apt_langs.hindiMark) */
const DEV = DVL ? { test: s => !!APTL.hindiMark(LG, String(s)) } : PL.devRe(LG);   /* (v1.9, बांग्ला ब-1) "देवनागरी बची?": जिन लिपियों का अपना पूर्ण-विराम "।" है (बांग्ला ...), उनमें "।" और "॥" नहीं गिने जाते; बाक़ी में पहले जैसा (lib_panel_langs.js: devRe) */
/* (v1.4) इस भाषा का अपना नियम-पत्र repo में है? हो, तो वही अपेक्षित; न हो, तो English का */
const OWNR = f => fs.existsSync(path.join(ROOT, LG, f));
const RLG = f => OWNR(f) ? LG : "en";
const RMISS = f => (OWNR(f) ? ["/" + LG + "/" + f] : []).concat(["/en/" + f]);   /* अनुवाद वाले सब पत्रों के पते (रुकावट की जाँच में इन्हें ग़ायब या बासी किया जाता है) */
const LF = "rules-consent-learner.html", STALE = t => t.replace("<b>Version: 1.3</b>", "<b>Version: 1.2</b>");
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const t0 = Date.now(), INV = new Map(), HOLES = { E1: 0, E2: 0, E3: 0, certEn: false };
function ck(name, ok, info) { if (ok) pass++; else { fail++; console.log("❌ " + name + (info ? "\n     " + String(info).slice(0, 900) : "")); } return !!ok; }
/* jsdom की एक जानी हुई दौड़: बंद की जा चुकी खिड़की का animation-frame वाला timer कभी-कभी एक बार और चल जाता है और jsdom के अपने code में टूटता है
   (पन्ने का code उस समय नहीं चलता)। सिर्फ़ ठीक इसी त्रुटि को गिनकर छोड़ा जाता है (गिनती अंत में छपती है); कोई और त्रुटि robot को पहले की तरह रोकती है। */
let JSDOM_RACE = 0;
process.on("uncaughtException", function (e) {
  const st = String(e && e.stack || e);
  if (e instanceof TypeError && /reading '_location'/.test(st) && /runAnimationFrameCallbacks/.test(st) && /jsdom/.test(st)) { JSDOM_RACE++; return; }
  console.error(st); process.exit(1);
});
const LS = () => ({ acs_dash_lang: LG });
function leaks(c, opts) {
  const UV = Array.from(c.userVals || []);
  /* (09-Dec-2026, मराठी) देवनागरी भाषा में उपयोगकर्ता का मान सिर्फ़ पूरे शब्द के रूप में हटता है: अक्षर-भर का मान ("र") बीच से हटे,
     तो "अरब" → "अब" जैसा नक़ली हिंदी शब्द बन जाता है */
  const cut = (y, v) => DVL ? (v.length < 2 ? y : y.replace(new RegExp("(^|[^\\u0900-\\u097F])" + v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\u0900-\\u097F])", "g"), "$1 ")) : y.split(v).join("");
  return hindiLeaks(c, opts).filter(x => { let y = x.replace(/^\[skip-ज़ोन\] /, ""); UV.forEach(v => { y = cut(y, v); });
    /* (09-Dec-2026, मराठी) hindiLeaks टुकड़े को 90/110 अक्षर पर काटता है; देवनागरी भाषा में कटा आख़िरी शब्द ("केले" → "के") हिंदी का शब्द दिख सकता है: उसे छोड़कर जाँचो */
    if (DVL && y.length >= 85) y = y.replace(/\s*\S+$/, "");
    return DEV.test(y); });
}
/* (v1.7, क-3; Founder: "कन्नड मे सब कुछ कन्नड मे ही हो। अंग्रेजी कहे को रहेगा।") जिस भाषा का शब्द-नियम है (<भाषा>_terms.json), उसके पन्ने पर
   छूट-सूची (brand के नाम, छोटे रूप, पते) के बाहर कोई English शब्द नहीं। नहीं गिने जाते: भाषा-पट्टी और भाषा के नाम वाले बटन (Founder का नियम:
   तीनों नाम), उपयोगकर्ता का लिखा या सहेजा data (नाम, जगह, email), संस्करण की पट्टी, और "(English)" वाला कोष्ठक जो उस भाषा के शब्द के ठीक बाद हो। */
const LTM = require("./lib_lang_terms.js"), TERMS = LTM.has(LG) ? LTM.load(LG) : null, FIXS = new Set();
function fixStrings() {
  if (FIXS.size || !TERMS) return;
  const walk = x => { if (typeof x === "string") { if (/[A-Za-z]{2}/.test(x) && x.length < 200) FIXS.add(x.trim()); } else if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === "object" && !(x instanceof Date) && typeof x.toDate !== "function") Object.keys(x).forEach(k => walk(x[k])); };
  for (const f of pages()) for (const sc of ["base", "data", "docs", "prov"]) { try { walk(P2.fixture(P2.pageInfo(f), sc)); } catch (e) {} }
  ["Mohan", "Sita Devi", "Ram Kumar", "u1", "undefined to undefined", "undefined", "Bihar", "Khagaria", "boom", "RAJESH KUMAR", "SURESH KUMAR", "Steel Structures/Welding", "Malpa", "Chautham"].forEach(v => FIXS.add(v));   /* आख़िरी: इस robot का गढ़ा उद्यम-नाम (असली सूची में नहीं) */   /* "undefined": इस robot के नक़ली data में ख़ाली छूटा खाना */
}
const ATTRS_E = ["placeholder", "title", "aria-label", "alt", "label", "data-h"];
function latinLeaks(c) {
  if (!TERMS) return [];
  let lang = ""; try { lang = c.w.ACS_PANEL_I18N.lang(); } catch (e) {}
  if (lang !== LG) return [];   /* पन्ना इस भाषा में नहीं चल रहा (जैसे टीम के dashboard: English में): यह जाँच उस पर नहीं */
  fixStrings();
  /* उपयोगकर्ता के मान: robot का लिखा, नक़ली data, खानों में अभी भरा पाठ; और जगह की सूचियों (राज्य, जिला) के वे नाम जो data में सिर्फ़ रोमन में हैं
     (विदेश के राज्य, कुछ राज्यों के जिले): ये गिने जाते हैं (PLACES), ग़लती नहीं माने जाते */
  const typed = Array.from(c.d.querySelectorAll("input,textarea")).map(x => String(x.value || "").trim()).filter(Boolean);
  const places = []; c.d.querySelectorAll("#stateSel option,#desiredStateSel option,#desiredDistSel option,#rmDist1 option,#rmDist2 option,#rmDist3 option,select[id^=pinBlock] option,select[id^=pinPlace] option,select[id^=pinDist] option,[id^=pinPlaceInfo] b,[id^=pinStateDistrict] b").forEach(o => { const t = o.textContent.trim(); if (t && /^[A-Za-z]/.test(t) && !/[^\x00-\x7F]/.test(t)) { places.push(t); PLACES.add(t); } });
  const UV = Array.from(new Set(Array.from(c.userVals || []).concat(Array.from(FIXS), typed, places))).filter(v => /[A-Za-z]/.test(v) && v.length > 1).sort((a, b) => b.length - a.length);
  /* पाठ के English शब्द; जो शब्द उपयोगकर्ता के लिखे या सहेजे किसी मान का हिस्सा है (और वह मान इसी पाठ में है), वह नहीं गिना जाता */
  const scanU = t => { const tt = t.replace(/\s+/g, " ").trim(); if (tt.length > 3 && UV.some(v => v.indexOf(tt) > -1)) return [];   /* पूरा पाठ ही किसी सहेजे मान का टुकड़ा है */
    return LTM.scan(t, TERMS, null).filter(w => !UV.some(v => v.indexOf(w) > -1 && t.indexOf(v) > -1)); };
  const SKIP = "script,style,noscript,textarea,#acsPanelLangBar,#acsTranslatePanel,#dashVer,#v-lang,#v-clang,[data-lname],[data-i18n-skip],[translate=no]";   /* #v-lang, #v-clang: वाणी की भाषा-सूचियाँ (हर भाषा अपने नाम में) */
  const out = [], d = c.d, tw = d.createTreeWalker(d.body, 4); let n;
  /* (v1.8) रजिस्ट्रेशन में English नियम-पत्र जान-बूझकर दिख रहा हो (इस भूमिका का पत्र इस भाषा में अभी नहीं; ऊपर इसी भाषा में सूचना EN_NOTE; गिनती E1):
     तब उस पत्र का अपना English पाठ नहीं गिना जाता। ऊपर की सूचना और क़ानूनी पंक्ति (#rulesLegalNote) पहले की तरह गिनी जाती हैं। */
  let enZone = null; try { const rc = d.getElementById("rulesContainer"), f0 = rc && rc.firstElementChild; if (f0 && f0.textContent === c.w.ACS_PANEL_I18N.tr(EN_NOTE)) enZone = rc; } catch (e) {}
  const inEn = el => !!enZone && enZone.contains(el) && el !== enZone && !enZone.firstElementChild.contains(el) && !el.closest("#rulesLegalNote");
  while ((n = tw.nextNode())) {
    const t = n.nodeValue; if (!/[A-Za-z]{2}/.test(t)) continue;
    const p = n.parentElement; if (!p || p.closest(SKIP) || inEn(p)) continue;
    const bad = scanU(t); if (bad.length) out.push(bad.join(",") + " ← " + t.replace(/\s+/g, " ").trim().slice(0, 90));
  }
  d.querySelectorAll("*").forEach(el => {
    if (el.closest(SKIP) || inEn(el)) return;
    for (const a of ATTRS_E) { const v = el.getAttribute(a); if (!v || !/[A-Za-z]{2}/.test(v)) continue; const bad = scanU(v); if (bad.length) out.push("@" + a + " " + bad.join(",") + " ← " + v.slice(0, 80)); }
  });
  return out;
}
const EINV = new Map(), PLACES = new Set();
function clean(c, where, opts) {
  const L = leaks(c, opts); L.forEach(x => INV.set(x, (INV.get(x) || []).concat(where)));
  const a = ck(where + " : देवनागरी शून्य", L.length === 0, L.length + " जगह: " + L.slice(0, 8).join("  ‖  "));
  if (!TERMS) return a;
  const E = latinLeaks(c); E.forEach(x => EINV.set(x, (EINV.get(x) || []).concat(where)));
  const b = ck(where + " : English शब्द शून्य (छूट-सूची के बाहर)", E.length === 0, E.length + " जगह: " + E.slice(0, 8).join("  ‖  "));
  return a && b;
}
function noErr(c, where) { const e = c.errors.splice(0); return ck(where + " : पन्ने में JS-त्रुटि शून्य", e.length === 0, e.slice(0, 4).join(" ‖ ")); }
/* (09-Dec-2026, मराठी) ownL = "इसी भाषा का पाठ?"। देवनागरी भाषा में हिंदी भी उसी लिपि में है, इसलिए "हिंदी पर लौटे" वाली जाँचें
   मराठी के आम शब्दों (हिंदी में नहीं आते) से पहचानती हैं। बाक़ी भाषाओं में यह own() ही है। */
const MRK = /(^|[^\u0900-\u097F])(आहे|आहेत|आणि|नाही|करा|तुमचा|तुमची|तुमचे|तुमच्या|अहवाल|क्रमांक|येते|केले|झाले|पर्यंत|मध्ये)(?![\u0900-\u097F])/;
const LATN = LI.script === "Latn";   /* (24-Dec-2026, स्पेनिश) English भी Latin में है: "इसी भाषा का पाठ?" इस भाषा के अपने चिह्नों से (¿ ¡ á ñ ...) */
const ownL = t => DVL ? MRK.test(String(t)) : LATN ? (LG === "fr" ? /[àâçéèêëîïôùûœ\u00A0]/i : /[¿¡áéíóúñ]/i).test(String(t)) : own(t);
const ownX = t => LATN ? ownL(t) : own(t);
const own = t => { for (let i = 0; i < t.length; i++) { const sc = require("./lib_apt_langs.js").scriptOf(t.codePointAt(i), LI.script); if (sc === LI.script) return true; } return false; };

/* ───────────── S: स्थिर जाँच ───────────── */
function staticSuite() {
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, "generator/build_panel_i18n.js"), LG, "--check"], { encoding: "utf8" });
  ck("S1 पैक ताज़ा है (build_panel_i18n.js " + LG + " --check)", r.status === 0, (r.stdout || "") + (r.stderr || ""));
  const src = rd("assets/i18n/panel_" + LG + ".js"), m = src.match(new RegExp('window\\.ACS_PANEL_PACKS\\["' + LG + '"\\]=(\\{[\\s\\S]*\\});\\s*$'));
  let P = null; try { P = m && JSON.parse(m[1]); } catch (e) {}
  if (!ck("S2 पैक पढ़ने-योग्य JSON, भाषा-कोड सही", !!P && P.lang === LG)) return;
  { /* SR (v2.4, Founder का आदेश 18-Nov-2026) एकरूपता: भारतीय भाषा में हर भूमिका के नाम के साथ English भी, कोष्ठक में */
    const badR = ((MX && MX.cards) || []).map(c => c.public_label || c.label).filter(k => { const v = (P.D || {})[k]; return !(typeof v === "string" && (/\S\s\([A-Za-z][A-Za-z -]*\)\s*$/.test(v) || ((LI.script === "Hans" || LI.script === "Jpan") && /\S（[A-Za-z][A-Za-z -]*）\s*$/.test(v)))); });
    ck("SR हर भूमिका के नाम में स्थानीय नाम के साथ English भी (कोष्ठक में)", ((MX && MX.cards) || []).length >= 14 && badR.length === 0, badR.join(" ‖ "));
    ck("SR लॉगिन का माथा इस भाषा में है", typeof (P.D || {})["सुंदर भविष्य के लिए मुफ़्त ऑनलाइन कोर्स से हुनर और भाषा सीखें!"] === "string" && !/अप्लाइड कंप्यूटर स्कूल से जुड़ें/.test(rd("dashboard/index.html"))); }
  if (TERMS) { /* SL (v1.7) शब्द-नियम: नियम-पत्रों के पाठ में और पैक के हर मान में छूट-सूची के बाहर English शब्द नहीं */
    const badL = [];
    fs.readdirSync(path.join(ROOT, LG)).filter(f => /^rules-consent-[a-z-]+\.html$/.test(f)).sort().forEach(f => {
      const h = rd(LG + "/" + f).replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<!--[\s\S]*?-->/g, " ").replace(/<head[\s\S]*?<\/head>/, " ");
      const left = LTM.scan(h, TERMS, null); if (left.length) badL.push(f + ": " + Array.from(new Set(left)).slice(0, 6).join(",")); });
    ck("SL1 इस भाषा के नियम-पत्रों के पाठ में English शब्द शून्य (छूट-सूची के बाहर)", badL.length === 0, badL.slice(0, 5).join(" ‖ "));
    const badP = []; Object.keys(P.D).forEach(h => { const left = LTM.scan(P.D[h], TERMS, h); if (left.length) badP.push(left.join(",") + " ← " + h.slice(0, 50)); });
    (P.T || []).forEach(t => { const left = LTM.scan(String(t[1]), TERMS, t[0]); if (left.length) badP.push(left.join(",") + " ← " + String(t[0]).slice(0, 50)); });
    ck("SL2 पैक के हर मान में English शब्द शून्य (" + Object.keys(P.D).length + " मान)", badP.length === 0, badP.length + ": " + badP.slice(0, 5).join(" ‖ "));
    ck("SL3 पैक में नाम-तालिका (N), साँचे (NT) और शब्द-तालिका (L, LK, LS) हैं", !!P.N && Object.keys(P.N).length > 900 && Array.isArray(P.NT) && P.NT.length > 5 && !!P.L && Object.keys(P.L).length === Object.keys(TERMS.terms).length && Array.isArray(P.LK) && typeof P.LS === "string", (P.N ? Object.keys(P.N).length : 0) + " नाम");
    const eng = rd("assets/panel_i18n.js");
    ck("SL5 \"।\" का नियम: पैक का निशान (dn) भाषा की लिपि से मेल खाता है; इंजन उसे पढ़ता है (DEVC = dn ? DEVL : DEVA)", (!!P.dn) === PL.dandaOwn(LG) && /DEVC=pk\.dn\?DEVL:DEVA;/.test(eng) && /DEVC=DEVA; compileL\(null\)/.test(eng), "dn=" + P.dn);
    ck("SL4 इंजन v1.9 या नया (v2.0: दाएँ से बाएँ वाली भाषा): नाम-तालिका और शब्द-तालिका पढ़ता है; नाम का रास्ता (name) देता है", /var VER="(1\.9|2\.\d+)"/.test(eng) && /function nameFind\(/.test(eng) && /function latinFix\(/.test(eng) && /name:function\(en\)/.test(eng));
  }
  { /* SR (v1.4, क-2क) इस भाषा के अपने नियम-पत्र: या तो एक भी नहीं, या सब के सब; हर पत्र ताज़ा, हिंदी मूल के संस्करण का, देवनागरी शून्य, हिंदी मूल की कड़ी के साथ; पैक उन्हें जानता है */
    const HIF = fs.readdirSync(ROOT).filter(f => /^rules-consent-[a-z-]+\.html$/.test(f)).sort(), OWF = HIF.filter(OWNR);
    const LONLY = OWF.length === 1 && OWF[0] === LF;   /* (v1.8) सिर्फ़ विद्यार्थी का पत्र: मान्य बीच की हालत */
    ck("SR1 इस भाषा के नियम-पत्र: एक भी नहीं, या सिर्फ़ विद्यार्थी का, या सब (" + OWF.length + " / " + HIF.length + ")", OWF.length === 0 || LONLY || OWF.length === HIF.length, HIF.filter(f => !OWNR(f)).slice(0, 5).join(","));
    if (OWF.length) {
      const rr = LONLY ? { status: 0 } : cp.spawnSync(process.execPath, [path.join(ROOT, "generator/build_rules_consent_en.js"), LG, "--check"], { encoding: "utf8" });
      ck("SR2 भूमिकाओं के नियम-पत्र ताज़ा हैं (build_rules_consent_en.js " + LG + " --check)" + (LONLY ? " : लागू नहीं (भूमिकाओं के पत्र अभी English)" : ""), rr.status === 0, ((rr.stdout || "") + (rr.stderr || "")).slice(-300));
      const ver = h => (/<b>Version: ([0-9.]+)/.exec(h) || [])[1] || "", vis = h => h.replace(/<!--[\s\S]*?-->/g, "").replace(/\/\*[\s\S]*?\*\//g, "");
      const bad = [];
      for (const f of OWF) { const h = rd(LG + "/" + f), hi = rd(f);
        if (!ver(hi) || ver(h) !== ver(hi)) bad.push(f + ": संस्करण " + ver(h) + " ≠ हिंदी " + ver(hi));
        if (DEV.test(vis(h))) bad.push(f + ": देवनागरी");
        if (/[\u2014\u2013\uFFFD]/.test(vis(h).replace(/<style[\s\S]*?<\/style>/g, ""))) bad.push(f + ": लंबी रेखा या टूटा अक्षर");
        if (h.indexOf('<html lang="' + LG + '"') < 0) bad.push(f + ": lang");
        if (h.indexOf('<link rel="canonical" href="https://acslearn.com/' + LG + "/" + f + '"') < 0) bad.push(f + ": canonical");
        if (h.indexOf('href="/' + f + '"') < 0) bad.push(f + ": हिंदी मूल की कड़ी नहीं");
        if ((h.match(/<div class="rule(?:"| [^"]*")[^>]*>\s*<input type="checkbox"/g) || []).length !== (hi.match(/<div class="rule(?:"| [^"]*")[^>]*>\s*<input type="checkbox"/g) || []).length) bad.push(f + ": नियमों की गिनती हिंदी से अलग");
        if (!P.P || P.P["/en/" + f] !== "/" + LG + "/" + f) bad.push(f + ": पैक की अपने-पन्नों की तालिका में नहीं"); }
      ck("SR3 हर नियम-पत्र (" + OWF.length + "): हिंदी मूल का संस्करण, देवनागरी शून्य, lang और canonical सही, हिंदी मूल की कड़ी, नियमों की गिनती वही, पैक में दर्ज", bad.length === 0, bad.length + ": " + bad.slice(0, 6).join(" ‖ "));
    }
  }
  const EP = JSON.parse(rd("assets/i18n/panel_en.js").match(/window\.ACS_PANEL_PACKS\["en"\]=(\{[\s\S]*\});\s*$/)[1]);
  /* (09-Dec-2026, मराठी म-6) देवनागरी भाषा के पैक का FS (frag_skip: "या", "अंक", "उद्यम" जैसे दोनों भाषाओं के आम शब्द, जो वाक्य के भीतर नहीं बदलते)।
     उनके कारण पूरा वाक्य अलग कुंजी बनकर जुड़ता है ("🌍 950+ उद्यम")। ऐसी अतिरिक्त कुंजी तभी मान्य: पैक dv हो, कुंजी में FS का शब्द हो, English में वह कुंजी न हो, गिनती 5 तक। */
  const FSL = (P.dv && Array.isArray(P.FS)) ? P.FS : [];
  const FSX = (k, E) => FSL.length > 0 && !Object.prototype.hasOwnProperty.call(E, k) && FSL.some(w => k.indexOf(w) >= 0);
  ck("S3a FS की वजह से जुड़ी अतिरिक्त कुंजियाँ 5 तक (" + Object.keys(P.D).filter(k => FSX(k, EP.D)).join(" | ") + ")", Object.keys(P.D).filter(k => FSX(k, EP.D)).length <= 5);
  const vals = Object.values(P.D).concat(P.T.map(x => x[1]));
  ck("S3 पैक की कुंजियाँ English पैक जितनी ही (हर हिंदी टुकड़ा दोनों में): D " + Object.keys(EP.D).length + ", T " + EP.T.length + ", G " + EP.G.length,
    JSON.stringify(Object.keys(P.D).filter(k => !FSX(k, EP.D))) === JSON.stringify(Object.keys(EP.D)) && JSON.stringify(P.T.map(x => x[0])) === JSON.stringify(EP.T.map(x => x[0])) && JSON.stringify(P.G) === JSON.stringify(EP.G),
    "D " + Object.keys(P.D).length + " / " + Object.keys(EP.D).length + " · T " + P.T.length + " / " + EP.T.length + " · G " + P.G.length + " / " + EP.G.length);
  ck("S4 पैक के हर मान में देवनागरी, लंबी रेखा और टूटा अक्षर शून्य", vals.every(v => !DEV.test(v) && !/[\u2014\u2013\uFFFD]/.test(v)), vals.filter(v => DEV.test(v) || /[\u2014\u2013\uFFFD]/.test(v)).slice(0, 5).join(" | "));
  ck("S5 पैक के हर मान में अपनी लिपि (" + LI.script + ") का अक्षर (सिर्फ़ brand का नाम हो तो रोमन ही)", vals.every(v => own(v) || !/\p{L}/u.test(PL.noBrand(v))), vals.filter(v => !own(v) && /\p{L}/u.test(PL.noBrand(v))).slice(0, 8).join(" | "));
  /* (24-Dec-2026, चीनी) भारत के बाहर की भाषा में भारतीय पते, सरकारी नाम और brand रोमन में रहते हैं: वही सूची जो पैक का generator मानता है (latin_ok) */
  const LOKR = (LI.script === "Hans" || LI.script === "Jpan" || LI.script === "Cyrl" || LI.script === "Latn" || ["ar", "sd", "fa", "he", "ps", "si", "am", "ko", "th", "km", "my", "mai", "sa", "gom", "doi", "ks", "mni", "brx", "sat"].indexOf(LG) >= 0) ? ["AI"].concat(JSON.parse(rd("generator/data/panel_i18n/" + LG + ".json")).latin_ok || []) : ["AI"];
  { const bad = []; for (const [h, v] of Object.entries(P.D).concat(P.T)) for (const x of PL.parity(LG, h, v, LOKR, TERMS)) bad.push(x + ": " + h);
    ck("S6 हर अनुवाद हिंदी मूल से मिलता है (अंक, {n}, चिह्न, emoji, रोमन शब्द, विराम)", bad.length === 0, bad.length + ": " + bad.slice(0, 5).join(" ‖ ")); }
  { const sp = Object.keys(P.D).filter(h => { const a = EP.D[h], b = P.D[h]; return /^\s*/.exec(a)[0] !== /^\s*/.exec(b)[0] || /\s*$/.exec(a)[0] !== /\s*$/.exec(b)[0]; });
    ck("S7 अनुवाद के आगे-पीछे की ख़ाली जगह English पैक जैसी (टुकड़े उसी तरह जुड़ें)", sp.length === 0, sp.slice(0, 5).join(" | ")); }
  { const bad = Object.keys(P.D).filter(h => PL.BRAND.some(b => h.indexOf(b[0]) > -1 && P.D[h].indexOf(b[1]) < 0));
    ck("S7b brand का नाम हर जगह रोमन में (Applied Computer School, ACS): अपनी लिपि में लिखा रूप नहीं", bad.length === 0 && P.D["अप्लाइड कंप्यूटर स्कूल®"] === "Applied Computer School®", bad.slice(0, 4).join(" | ")); }
  { /* (v2.6, ओड़िया) पूरा पैनल: काग़ज़ अपने ("C" खाना) और नियम-पत्र अपने, या Founder के 16-Nov-2026 फ़ैसले से English (जब तक अपने न बनें) */
    const ownRules = fs.readdirSync(ROOT).filter(f => /^rules-consent-[a-z0-9-]+\.html$/.test(f)).every(f => fs.existsSync(path.join(ROOT, LG, f)));
    const wantA = JSON.stringify({ canvas: P.C ? "own" : "en", rules: ownRules ? "own" : "en" });
    ck("S8 पैक का दायरा वही जो English का; पूरा पैनल हाँ, और A खाना repo के सच जैसा (" + wantA + "); AI-मसौदा की सूचना पैक में", JSON.stringify(P.scope) === JSON.stringify(EP.scope) && P.complete === true && JSON.stringify(P.A) === wantA && typeof P.draft === "string" && own(P.draft) && !DEV.test(P.draft), JSON.stringify(P.scope) + " " + P.complete + " " + JSON.stringify(P.A) + " " + P.draft); }
  /* इंजन की भाषा-सूची और साइट के 🌐 बटन की तालिकाएँ: नाम तीनों रूप में हूबहू */
  const ENG = rd("assets/panel_i18n.js"), UNI = rd("assets/acs-universal.js");
  const row = new RegExp('\\["' + LG + '","([^"]+)","([^"]+)","([^"]+)"\\]').exec(ENG);
  const tab = n => { const mm = new RegExp("var " + n + " = (\\{[^\\n]*?\\});").exec(UNI); return mm ? JSON.parse(mm[1]) : {}; };
  ck("S9 इंजन की भाषा-सूची में " + LG + ", नाम साइट की तालिकाओं जैसे (देवनागरी · रोमन · अपनी लिपि), और पैक का पता दर्ज",
    !!row && row[1] === tab("ACS_LANG_DEVA")[LG] && row[2] === tab("ACS_LANG_ROMAN")[LG] && row[3] === tab("ACS_LANG_NAMES")[LG] && ENG.indexOf(LG + ':"/assets/i18n/panel_' + LG + '.js"') > -1, row ? row.slice(1).join(" · ") : "पंक्ति नहीं मिली");
  /* dashboard.js: कोर्स-सूची हर ग़ैर-हिंदी पैनल में मँगाई जाए (सिर्फ़ English में नहीं), ताकि देर से आई सूची के बाद भी सहेजे कोर्स-नाम ठीक हों।
     यह दौड़ (नाम पहले छपा, सूची बाद में आई) नक़ली browser में नहीं बनती, इसलिए यहाँ कोड से जाँच */
  { const DJ = rd("assets/dashboard.js");
    ck("S11 dashboard.js: कोर्स के नाम का English सहारा हर ग़ैर-हिंदी पैनल में (cnWant और भाषा-बदल, दोनों panelOther से)",
      DJ.indexOf('function panelOther(){ try{ const P=window.ACS_PANEL_I18N; return !!(P && P.active && P.lang()!=="hi"); }catch(e){ return false; } }') > -1
      && DJ.indexOf("function cnWant(){ if(CN_ASKED || cnLoaded() || !panelOther()) return;") > -1
      && DJ.indexOf('document.addEventListener("acs-panel-lang", function(){ if(!panelOther()) return;') > -1); }
  /* काग़ज़ों के पक्के वाक्य (dashboard.js की DOC_EN तालिका: परिचय-पत्र, WhatsApp के संदेश): हर वाक्य इस भाषा के पैक में, ताकि DT() और ownMsgHref() उसी भाषा में दें */
  { const DJ = rd("assets/dashboard.js"), a = DJ.indexOf("const DOC_EN = {"), b = DJ.indexOf("};", a); let T = null; try { T = new Function("return " + DJ.slice(a + 15, b + 1))(); } catch (e) {}
    const bad = T ? Object.keys(T).filter(k => { const v = P.D[k.trim()]; return typeof v !== "string" || DEV.test(v) || !(own(v) || !/\p{L}/u.test(PL.noBrand(v))); }) : ["तालिका नहीं पढ़ी गई"];
    ck("S12 काग़ज़ों के पक्के वाक्य (DOC_EN, " + (T ? Object.keys(T).length : 0) + ") इस भाषा के पैक में, अपनी लिपि में", !!T && Object.keys(T).length >= 11 && bad.length === 0, bad.slice(0, 4).join(" ‖ ")); }
  /* शब्दकोश-फ़ाइल: चारों खंड, कोई ख़ाली नहीं */
  const J = JSON.parse(rd("generator/data/panel_i18n/" + LG + ".json")), EJ = JSON.parse(rd("generator/data/panel_i18n/en.json"));
  ck("S10 " + LG + ".json: ui और geo और server की कुंजियाँ en.json जितनी ही; data खंड भरा",
    ["ui", "geo", "server"].every(s => JSON.stringify(Object.keys(J[s]).filter(k => !(Array.isArray(J.frag_skip) && J.frag_skip.some(w => k.indexOf(w) >= 0) && !Object.prototype.hasOwnProperty.call(EJ[s], k))).sort()) === JSON.stringify(Object.keys(EJ[s]).sort())) && Object.keys(J.data || {}).length > 250,
    ["ui", "geo", "server"].map(s => s + " " + Object.keys(J[s] || {}).length + "/" + Object.keys(EJ[s]).length).join(" · ") + " · data " + Object.keys(J.data || {}).length);
}

/* ───────────── L: लॉगिन ───────────── */
async function loginSuite() {
  const OPEN = o => openPage("dashboard/index.html", Object.assign({ transform: loginTransform, urlPath: "/dashboard/" }, o));
  const H = {
    /* (06-Dec-2026, Founder: "लॉगिन की पुरानी व्यवस्था ख़त्म") लॉगिन का हर दृश्य Google वाले एक बटन से:
       __gSignIn = Google की खिड़की; googleEnter = server बताता है कि कौन-सा पैनल (असली google-join.js, harness dev_panel_i18n_check.js में) */
    "__gSignIn": () => ({ user: { uid: "u1", email: "a@b.co", providerData: [{ providerId: "google.com" }] } }), "googleEnter": () => ({ ok: true, role: "student", roles: ["student"] }),
    "claimSession": () => ({ ok: true, sessionId: "s-robot" }), "gjLogin": (d) => ({ sessionId: "s-robot", otp: !!(d && d.code) }),
    "rulesStatus": () => ({ applies: true, need: true, current: "1.3" }), "rulesAccept": () => ({ ok: true }),
    "requestLoginOtp": () => ({ ok: true }), "verifyLoginOtp": () => ({ ok: true }),
    "__getDoc": () => ({ exists: () => true, data: () => ({ designation: "hq_admin" }) })
  };
  let c = await OPEN({ ls: LS(), expect: LG, handlers: Object.assign({}, H) });
  const $ = id => c.d.getElementById(id);
  ck("L0 " + LG + " सक्रिय, html lang=" + LG + ", body class " + LG, c.w.ACS_PANEL_I18N.active && c.w.ACS_PANEL_I18N.lang() === LG && c.d.documentElement.getAttribute("lang") === LG && c.d.body.classList.contains(LG) && !c.d.body.classList.contains("hi"));
  { const bt = k => ((c.d.querySelector('#acsPanelLangBar option[data-plang="' + k + '"]') || {}).textContent || "").trim();
    const nm = c.w.ACS_PANEL_I18N.langs.find(x => x[0] === LG);
    ck("L0 भाषा-पट्टी: हिंदी, English और " + LG + " के बटन; " + LG + " दबा हुआ; नाम तीनों रूप में", !!c.d.querySelector('#acsPanelLangBar option[data-plang="' + LG + '"][aria-pressed="true"]') && bt("hi") === "हिन्दी · Hindi" && bt("en") === "अंग्रेज़ी · English" && bt(LG) === nm.slice(1).filter((x, i, A) => A.indexOf(x) === i).join(" · "), bt("hi") + " | " + bt("en") + " | " + bt(LG));
    const dn = c.d.getElementById("acsPanelDraft");
    ck("L0 भाषा-पट्टी के नीचे AI-मसौदा की सूचना, उसी भाषा में", !!dn && own(dn.textContent) && !DEV.test(dn.textContent), dn && dn.textContent); }
  clean(c, "L1 लॉगिन पहला दृश्य (सब चरण, छिपे भी)");
  ck("L1 <title> में देवनागरी नहीं", !DEV.test(c.d.title), c.d.title);
  /* L2 पुराना रास्ता कहीं नहीं */
  ck("L2 लॉगिन पर भूमिका के कार्ड, ईमेल-पासवर्ड का फ़ॉर्म और \"पासवर्ड भूल गए\" नहीं", !$("roleGrid") && !$("c1") && !$("c2") && !$("cFP") && !$("f-pass") && !$("gjEmailWay") && !c.d.querySelector('input[type="password"]')
    && typeof c.w.doLogin === "undefined" && typeof c.w.goForgot === "undefined" && typeof c.w.goStep === "undefined");
  ck("L2 पहला कार्ड: सिर्फ़ Google वाला एक बटन दिखता है", $("c0").classList.contains("show") && Array.from($("c0").querySelectorAll("button")).filter(b => b.style.display !== "none" && !b.closest("#gjInapp")).length === 1);
  /* L5 Google वाले रास्ते की हर ग़लती: सिर्फ़ संदेश (इसी भाषा में), उसी कार्ड पर */
  const LOGIN_HI = rd("dashboard/index.html");
  const hiText = k => { const m = LOGIN_HI.match(new RegExp('<span data-k="' + k + '">([^<]*)</span>')); return m ? m[1] : ""; };
  const shown = () => ($("a0").textContent || "").trim();
  for (const [k, code] of [["e_closed", "auth/popup-closed-by-user"], ["e_blocked", "auth/popup-blocked"], ["e_net", "auth/network-request-failed"], ["e_notReady", "auth/operation-not-allowed"],
    ["e_otherCred", "auth/account-exists-with-different-credential"], ["e_inapp", "auth/web-storage-unsupported"], ["e_generic", "auth/other"]]) {
    c.handlers.__gSignIn = () => rej(code); await c.w.doGoogleEnter(); await settle(c);
    ck("L5 Google की खिड़की की ग़लती " + code + " : संदेश इसी भाषा में, पहला कार्ड ही, बटन फिर चालू", $("c0").classList.contains("show") && !!shown() && shown() === c.w.ACS_PANEL_I18N.tr(hiText(k)) && own(shown()) && !DEV.test(shown()) && !$("gjEnterBtn").disabled, k + " | " + shown());
    clean(c, "L5 ग़लती " + code);
  }
  c.handlers.__gSignIn = H.__gSignIn;
  for (const [k, reason] of [["e_notReady", "notOpen"], ["e_other", "otherAccount"], ["e_emailNv", "emailNotVerified"], ["e_reauth", "reauth"], ["e_later", "busy"], ["e_regClosed", "regClosed"], ["e_regMismatch", "regMismatch"]]) {
    c.handlers.googleEnter = () => rej("failed-precondition", reason, { reason: reason }); await c.w.doGoogleEnter(); await settle(c);
    ck("L5 server की ग़लती " + reason + " : संदेश इसी भाषा में, पहला कार्ड ही", $("c0").classList.contains("show") && !!shown() && shown() === c.w.ACS_PANEL_I18N.tr(hiText(k)) && own(shown()) && !DEV.test(shown()), k + " | " + shown());
    clean(c, "L5 server-ग़लती " + reason);
  }
  c.handlers.googleEnter = H.googleEnter;
  /* L6 विद्यार्थी: session → नियम-परदा (इसी भाषा में; नियम-पत्र की कड़ी English पत्र पर) → सफलता */
  const loginP = c.w.doGoogleEnter(); await waitFor(c, () => $("rulesGate"), 3000); await settle(c); await settle(c);
  if (ck("L6 नियम-परदा खुला", !!$("rulesGate"))) {
    const gt = $("rulesGate").textContent;
const gh = $("rulesGateHi"), gl = $("rulesGateLink");
    ck("L6 नियम-परदा इसी भाषा में: देवनागरी शून्य, English का वाक्य नहीं, अपनी लिपि में", !DEV.test(gt) && own(gt) && !/The rules letter has changed|Continue\b|I have read/.test(gt) && own($("rulesGateOk").textContent) && own(gl.textContent), gt.slice(0, 160));
    ck("L6 परदे पर क़ानूनी पंक्ति (इसी भाषा में) और हिंदी नियम-पत्र की कड़ी", !!gh && gh.getAttribute("href") === "/rules-consent-learner.html" && own(gh.textContent) && $("rulesGateNote").textContent.indexOf(c.w.ACS_PANEL_I18N.tr("क़ानूनी रूप से हिंदी नियम-पत्र ही मान्य है।")) === 0, gh && (gh.getAttribute("href") + " | " + $("rulesGateNote").textContent));
    await waitFor(c, () => gl.getAttribute("href") === "/" + RLG(LF) + "/" + LF, 3000);
    if (OWNR(LF)) ck("L6 परदे की नियम-पत्र वाली कड़ी इसी भाषा के नियम-पत्र पर", gl.getAttribute("href") === "/" + LG + "/" + LF && gl.textContent === c.w.ACS_PANEL_I18N.tr("नियम-पत्र पढ़ें ↗") && own(gl.textContent) && c.fetched.indexOf("/" + LG + "/" + LF) > -1, gl.getAttribute("href") + " | " + gl.textContent);
    else if (ck("L6 (E2) परदे की नियम-पत्र वाली कड़ी English पत्र पर (इस भाषा का पत्र अभी नहीं)", gl.getAttribute("href") === "/en/rules-consent-learner.html" && gl.textContent === c.w.ACS_PANEL_I18N.tr("नियम-पत्र पढ़ें (English में) ↗"), gl.getAttribute("href") + " | " + gl.textContent)) HOLES.E2++;
    $("rulesGateChk").checked = true; $("rulesGateChk").dispatchEvent(new c.w.Event("change")); click(c, $("rulesGateOk")); await loginP; await settle(c);
    const acc = c.calls.filter(x => x.name === "rulesAccept").pop();
    ck("L6 सहमति के साथ भाषा " + RLG(LF) + " और संस्करण (जिस पत्र की कड़ी दी गई, वही)", !!acc && acc.data.language === RLG(LF) && acc.data.version === "1.3", JSON.stringify(acc && acc.data));
    ck("L6 परदा हटा, सफलता-चरण", !$("rulesGate") && $("c5").classList.contains("show"));
    clean(c, "L6 सफलता-चरण");
  }
  noErr(c, "L1-L6"); c.dom.window.close();
  /* LGF (v1.3, ऑडिट की शर्त) नियम-परदा: इस भाषा का और English का पत्र न मिले, तो कड़ी हिंदी नियम-पत्र पर; परदे का सारा पाठ इसी भाषा में (हिंदी शून्य, English का वाक्य नहीं) */
  if (OWNR(LF)) {   /* LGE (v1.4) इस भाषा का पत्र न मिले या बासी हो, पर English का ठीक हो: कड़ी English पत्र पर, सहमति में भाषा en */
    for (const [tg, o] of [["इस भाषा का पत्र ग़ायब (404)", { missing: ["/" + LG + "/" + LF] }], ["इस भाषा का पत्र पुराने संस्करण का", { rewrite: { ["/" + LG + "/" + LF]: STALE } }]]) {
      const g = await OPEN(Object.assign({ ls: LS(), expect: LG, handlers: Object.assign({}, H) }, o)), G = id => g.d.getElementById(id), TR = t => g.w.ACS_PANEL_I18N.tr(t);
      const lp = g.w.doGoogleEnter(); await waitFor(g, () => G("rulesGate"), 3000); await waitFor(g, () => g.fetched.indexOf("/en/" + LF) > -1, 3000); await settle(g); await settle(g);
      const gl = G("rulesGateLink"), gt = G("rulesGate") ? G("rulesGate").textContent : "";
      ck("LGE " + tg + " : कड़ी English नियम-पत्र पर, कड़ी का पाठ इसी भाषा में", !!gl && gl.getAttribute("href") === "/en/" + LF && gl.textContent === TR("नियम-पत्र पढ़ें (English में) ↗") && own(gl.textContent) && !DEV.test(gt), gl && (gl.getAttribute("href") + " | " + gl.textContent));
      G("rulesGateChk").checked = true; G("rulesGateChk").dispatchEvent(new g.w.Event("change")); click(g, G("rulesGateOk")); await lp; await settle(g);
      const ac = g.calls.filter(x => x.name === "rulesAccept").pop();
      ck("LGE " + tg + " : सहमति में भाषा en दर्ज", !!ac && ac.data.language === "en" && ac.data.version === "1.3", JSON.stringify(ac && ac.data));
      noErr(g, "LGE " + tg); g.dom.window.close();
    }
  }
  for (const [tg, o] of [["अनुवाद वाले पत्र ग़ायब (404)", { missing: RMISS(LF) }], ["अनुवाद वाले पत्र पुराने संस्करण के", { rewrite: RMISS(LF).reduce((m, p) => (m[p] = STALE, m), {}) }]]) {
    const g = await OPEN(Object.assign({ ls: LS(), expect: LG, handlers: Object.assign({}, H) }, o)), G = id => g.d.getElementById(id), TR = t => g.w.ACS_PANEL_I18N.tr(t);
    const lp = g.w.doGoogleEnter(); await waitFor(g, () => G("rulesGate"), 3000); await waitFor(g, () => G("rulesGateLink") && G("rulesGateLink").getAttribute("href") === "/rules-consent-learner.html", 3000); await settle(g);
    const gl = G("rulesGateLink"), gn = G("rulesGateNote"), gt = G("rulesGate") ? G("rulesGate").textContent : "";
    ck("LGF " + tg + " : कड़ी हिंदी नियम-पत्र पर; कड़ी और सूचना इसी भाषा में", !!gl && gl.getAttribute("href") === "/rules-consent-learner.html" && gl.textContent === TR("नियम-पत्र पढ़ें (हिंदी में) ↗") && own(gl.textContent) && !!gn && gn.textContent === TR("इस नियम-पत्र का अनुवाद अभी तैयार नहीं है। क़ानूनी मूल हिंदी में है।") && own(gn.textContent), gl && (gl.getAttribute("href") + " | " + gl.textContent + " | " + (gn && gn.textContent)));
    ck("LGF " + tg + " : परदे में देवनागरी शून्य, English का वाक्य नहीं", !DEV.test(gt) && !/not ready yet|legal original|Read the rules letter/.test(gt), gt.slice(0, 200));
    clean(g, "LGF " + tg + " : परदा");
    G("rulesGateChk").checked = true; G("rulesGateChk").dispatchEvent(new g.w.Event("change")); click(g, G("rulesGateOk")); await lp; await settle(g);
    const ac = g.calls.filter(x => x.name === "rulesAccept").pop();
    ck("LGF " + tg + " : सहमति में भाषा hi दर्ज (जिस पत्र की कड़ी दी गई, वही)", !!ac && ac.data.language === "hi" && ac.data.version === "1.3", JSON.stringify(ac && ac.data));
    noErr(g, "LGF " + tg); g.dom.window.close();
  }
  /* L7 session-विफलता */
  c = await OPEN({ ls: LS(), expect: LG, handlers: Object.assign({}, H, { gjLogin: () => rej("unavailable") }) });   /* (Google Join v1.1.3) लॉगिन का session server का gjLogin बनाता है */
  await c.w.doGoogleEnter(); await settle(c);
  ck("L7 session शुरू नहीं हुई: संदेश पहले कार्ड पर ही, इसी भाषा में", c.d.getElementById("c0").classList.contains("show") && own(c.d.getElementById("a0").textContent || ""), c.d.getElementById("a0").textContent);
  clean(c, "L7 session शुरू नहीं हुई");
  c.dom.window.close();
  /* L8 OTP वाली भूमिका */
  c = await OPEN({ ls: LS(), expect: LG, handlers: Object.assign({}, H, { googleEnter: () => ({ ok: true, role: "counselor", roles: ["counselor"] }) }) });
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
    /* (v1.6, क-2ख) पैनल अपनी भाषा का कोड भेजता है; server तय करता है: उस भाषा का email बना है तो उसी में, वरना English में */
    ck("L8 OTP की माँग में lang = " + LG + " (पैनल की भाषा; email की भाषा server तय करता है), और सिर्फ़ email + lang", q.length === 3 && q.every(x => x.data && x.data.lang === LG && Object.keys(x.data).sort().join() === "email,lang"), JSON.stringify(q.map(x => x.data))); }
  /* L9 OTP-कार्ड से वापसी: पहला कार्ड (पुराना ईमेल-पासवर्ड कार्ड नहीं) */
  click(c, c.d.getElementById("back3")); await settle(c); await settle(c);
  ck("L9 OTP-कार्ड से वापसी: पहला कार्ड, बटन चालू", c.d.getElementById("c0").classList.contains("show") && !c.d.getElementById("c3").classList.contains("show") && !c.d.getElementById("gjEnterBtn").disabled);
  clean(c, "L9 OTP से वापसी");
  /* L10 menu की कड़ियाँ: इस भाषा के पन्ने अभी नहीं, इसलिए English पन्नों पर (हिंदी पर नहीं); हिंदी पर लौटने पर मूल पते */
  const mis = Array.from(c.d.querySelectorAll("#acsMenuList a,#acsFooterMenu a")).filter(a => /mission/.test(a.getAttribute("href")));
  if (ck("L10 (E3) menu: जिस पन्ने का इस भाषा में रूप नहीं (मिशन), उसकी कड़ी English पन्ने पर", mis.length > 0 && mis.every(a => /^\/en\//.test(a.getAttribute("href"))), mis.map(a => a.getAttribute("href")).join(","))) HOLES.E3++;
  const OWNP = (c.w.ACS_PANEL_PACKS[LG] || {}).P || {};
  const homes = Array.from(c.d.querySelectorAll("#acsMenuList a,#acsFooterMenu a")).filter(a => a.getAttribute("href") === "/" + LG + "/" || a.getAttribute("href") === "/en/" || a.getAttribute("href") === "/");
  ck("L10 menu: होम की कड़ी इस भाषा के अपने होम पर (" + (OWNP["/en/"] || "पन्ना नहीं") + ")", !OWNP["/en/"] || (homes.length > 0 && homes.every(a => a.getAttribute("href") === OWNP["/en/"])), homes.map(a => a.getAttribute("href")).join(","));
  { const bad = Object.keys(OWNP).filter(k => !/^\/en\//.test(k) || OWNP[k].indexOf("/" + LG + "/") !== 0 || !fs.existsSync(path.join(ROOT, OWNP[k].replace(/\/$/, "/index.html"))));
    ck("L10 पैक का \"अपने पन्ने\" खाना: हर पता /en/ से /" + LG + "/ पर, और वह पन्ना repo में मौजूद (" + Object.keys(OWNP).length + ")", bad.length === 0, bad.join(",")); }
  { click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(c);
    ck("L10 हिंदी पर लौटने पर menu की कड़ियाँ मूल पते पर", mis.every(a => !/^\/en\//.test(a.getAttribute("href"))) && homes.every(a => a.getAttribute("href") === "/"), mis.concat(homes).map(a => a.getAttribute("href")).join(",")); }
  c.dom.window.close();
  /* LS भाषा बदलना */
  const hA = await OPEN({});
  c = await OPEN({ ls: LS(), expect: LG });
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(c);
  ck("LS1 " + LG + " → हिंदी: पन्ना बिल्कुल ताज़ा हिंदी जैसा", bodyText(c) === bodyText(hA) && c.d.title === hA.d.title && !c.d.getElementById("acsPanelDraft"));
  ck("LS2 हिंदी चुनना याद रहा", c.w.localStorage.getItem("acs_dash_lang") === "hi" && c.d.documentElement.getAttribute("lang") === "hi" && c.d.body.classList.contains("hi") && !c.d.body.classList.contains(LG));
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="' + LG + '"]')); await waitFor(c, () => c.w.ACS_PANEL_I18N.active); await settle(c);
  clean(c, "LS3 हिंदी → " + LG + " दोबारा");
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="en"]')); await waitFor(c, () => c.w.ACS_PANEL_I18N.lang() === "en"); await settle(c); await settle(c);
  { const L = leaks(c); ck("LS4 " + LG + " → English: देवनागरी शून्य, इस भाषा की लिपि का एक भी अक्षर नहीं बचा, AI-मसौदा की सूचना हटी", L.length === 0 && !(DVL ? /[\u0900-\u097F]/.test(bodyText(c).replace(/<button[^>]*data-plang[\s\S]*?<\/button>/g, "").replace(/<!--[\s\S]*?-->/g, "")) : LI.script === "Latn" ? /[¿¡áéíóúñ]/i.test(bodyText(c).replace(/<(button|option)[^>]*[\s\S]*?<\/\1>/g, "")) : own(bodyText(c).replace(/<button[^>]*data-plang[\s\S]*?<\/button>/g, ""))) && !c.d.getElementById("acsPanelDraft") && c.d.body.classList.contains("en") && !c.d.body.classList.contains(LG), L.slice(0, 4).join(" ‖ ") + " · " + ((bodyText(c).replace(/<button[^>]*data-plang[\s\S]*?<\/button>/g, "").replace(/<!--[\s\S]*?-->/g, "").match(/.{0,60}[\u0900-\u097F].{0,40}/) || [""])[0]) + " · draft=" + !!c.d.getElementById("acsPanelDraft") + " cls=" + c.d.body.className); }
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="' + LG + '"]')); await waitFor(c, () => c.w.ACS_PANEL_I18N.lang() === LG); await settle(c); await settle(c);
  clean(c, "LS5 English → " + LG);
  ck("LS5 English → " + LG + ": body class और html lang ठीक, सूचना वापस", c.d.body.classList.contains(LG) && !c.d.body.classList.contains("en") && c.d.documentElement.getAttribute("lang") === LG && !!c.d.getElementById("acsPanelDraft"));
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(c);
  ck("LS6 तीन भाषाओं से घूमकर हिंदी पर: बिल्कुल ताज़ा हिंदी", bodyText(c) === bodyText(hA) && c.d.title === hA.d.title);
  noErr(c, "LS"); c.dom.window.close(); hA.dom.window.close();
  /* LU साइट का 🌐 बटन, LQ ?lang= */
  c = await OPEN({}); const href0 = c.w.location.href;
  c.w.acsLangGo(LG); await waitFor(c, () => c.w.ACS_PANEL_I18N.active); await settle(c);
  ck("LU साइट के 🌐 से " + LG + ": पन्ना वहीं, भाषा बदली, याद रही", c.w.ACS_PANEL_I18N.active && c.w.ACS_PANEL_I18N.lang() === LG && c.w.location.href === href0 && c.w.localStorage.getItem("acs_dash_lang") === LG);
  clean(c, "LU 🌐 से " + LG); c.dom.window.close();
  c = await OPEN({ query: "?lang=" + LG, expect: LG });
  ck("LQ ?lang=" + LG + " से भाषा और याद", c.w.ACS_PANEL_I18N.active && c.w.ACS_PANEL_I18N.lang() === LG && c.w.localStorage.getItem("acs_dash_lang") === LG);
  c.dom.window.close();
}

/* ───────────── G: रजिस्ट्रेशन गाइड ───────────── */
async function guideSuite() {
  const OPEN = o => openPage("registration-guide.html", Object.assign({ urlPath: "/registration-guide.html" }, o || {}));
  const ruleA = (c, key) => c.d.querySelector("#acc-" + key + " a.ruleLink[data-rule-file]");
  let c = await OPEN({ ls: LS(), expect: LG });
  ck("G0 गाइड " + LG + " में सक्रिय, खंड " + c.d.querySelectorAll(".acc").length, c.w.ACS_PANEL_I18N.active && c.d.querySelectorAll(".acc").length === MX.cards.length);
  clean(c, "G1 रजिस्ट्रेशन गाइड (सब खंड, बंद भी)");
  for (const k of MX.cards.map(x => x.key)) { click(c, c.d.querySelector("#acc-" + k + " .acc-head")); await settle(c); await settle(c); }
  clean(c, "G1 हर खंड खोलने के बाद");
  ck("G1 <title> में देवनागरी नहीं", !DEV.test(c.d.title), c.d.title);
  click(c, c.d.querySelector("#acc-student .acc-head")); await settle(c); await settle(c);
  const a = ruleA(c, "student"), note = a && a.nextElementSibling;
  await waitFor(c, () => a && a.getAttribute("href") === "/" + RLG(LF) + "/" + LF, 3000);
  if (ck("G2 " + (OWNR(LF) ? "" : "(E1) ") + "विद्यार्थी के नियम: कड़ी " + (OWNR(LF) ? "इसी भाषा के" : "English") + " नियम-पत्र पर, \"सिर्फ़ हिंदी में\" वाली सूचना छिपी", !!a && a.getAttribute("href") === "/" + RLG(LF) + "/" + LF && (!note || note.hasAttribute("hidden")), a && (a.getAttribute("href") + " | " + (note && note.hasAttribute("hidden")))) && !OWNR(LF)) HOLES.E1++;
  { const lg = note && note.nextElementSibling, la = lg && lg.querySelector("a");
    ck("G2 नियम-कड़ी के साथ क़ानूनी पंक्ति (इसी भाषा में) और हिंदी नियम-पत्र की कड़ी", !!lg && lg.classList.contains("ruleLegalNote") && !lg.hasAttribute("hidden") && own(lg.textContent) && !DEV.test(lg.textContent) && !!la && la.getAttribute("href") === "/rules-consent-learner.html", lg && (lg.textContent + " | " + (la && la.getAttribute("href")))); }
  { const at = ruleA(c, "teacher");   /* यह खंड ऊपर की दौड़ में खुल चुका है */
    const tf = R.ruleFileFor("teacher");
    await waitFor(c, () => at && at.getAttribute("href") === "/" + RLG(tf) + "/" + tf, 3000);
    ck("G2 " + (OWNR(tf) ? "" : "(E1) ") + "शिक्षक के नियम: कड़ी " + (OWNR(tf) ? "इसी भाषा के" : "English") + " नियम-पत्र पर", !!at && at.getAttribute("href") === "/" + RLG(tf) + "/" + tf, at && at.getAttribute("href")); }
  ck("G2 आवेदन-बटन की कड़ी वही (भाषा रजिस्ट्रेशन में अपने-आप)", c.d.querySelector("#acc-teacher a.applyBtn").getAttribute("href") === "/join.html?role=teacher");
  noErr(c, "G1-G2");
  const hA = await OPEN({});
  click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(c); await settle(c);
  const hO = await OPEN({}); for (const k of MX.cards.map(x => x.key)) { click(hO, hO.d.querySelector("#acc-" + k + " .acc-head")); await settle(hO); } click(hO, hO.d.querySelector("#acc-student .acc-head")); await settle(hO); await settle(hO);
  ck("G3 गाइड " + LG + " → हिंदी: बिल्कुल ताज़ा हिंदी जैसा (खुले खंड, कड़ियाँ, सूचनाएँ)", bodyText(c) === bodyText(hO) && c.d.title === hA.d.title);
  [c, hA, hO].forEach(x => x.dom.window.close());
}

/* ───────────── J: रजिस्ट्रेशन ───────────── */
const RH = {};   /* नियम अब English फ़ाइल से आते हैं: नियम-खंड में भी देवनागरी शून्य (कोई छूट नहीं) */
const EN_NOTE = "ℹ️ इस भूमिका के नियम अभी English में दिखाए जा रहे हैं।";   /* रजिस्ट्रेशन का अपना वाक्य (_JOIN_TEMPLATE.html) */
async function joinFull(rl, mode, extra) {
  extra = extra || {};
  const T = mode === LG;   /* दूसरी दौड़ (English) सिर्फ़ data मिलाने के लिए है; उसकी अपनी जाँचें English के पहरेदार में हैं */
  const c = await openPage("join.html", { ls: { acs_dash_lang: mode }, expect: mode, handlers: Object.assign({}, HJ) });
  const tag = "J[" + mode + "] " + rl.key + (extra.minor ? " (नाबालिग)" : "") + (rl.country && rl.country !== "in" ? " (" + rl.country + ")" : "");
  const res = { tag }, $ = id => c.d.getElementById(id);
  if (T && extra.first) { clean(c, "J1 रजिस्ट्रेशन पहला दृश्य (सब चरण)"); ck("J1 <title> में देवनागरी नहीं", !DEV.test(c.d.title), c.d.title); }
  await joinStep1(c, extra);
  if (T && extra.first) clean(c, "J2 चरण-1 भरा हुआ");
  await joinOtp(c);
  if (!ck(tag + " : OTP के बाद चरण-2", $("panel2").classList.contains("active"))) { c.dom.window.close(); return res; }
  await joinRole(c, rl);
  if (T) {
    clean(c, tag + " : चरण-2 भूमिका + नियम (नियम-खंड समेत)", RH);
    const rc = $("rulesContainer"), first = rc.firstElementChild, nRules = rc.querySelectorAll(".rule input[type=checkbox]:not(#bulkConsentChk)").length;
    const rf = R.ruleFileFor(rl.key), hiSrc = rd(rf), enSrc = rd(RLG(rf) + "/" + rf), RX = /<div class="rule(?:"| [^"]*")[^>]*>\s*<input type="checkbox"/g;
    const nHi = (hiSrc.match(RX) || []).length, firstRule = (rc.querySelector(".rule label") || {}).textContent || "", enFirst = (/<div class="rule[^>]*>\s*<input type="checkbox"[^>]*>\s*<span class="no">[^<]*<\/span>\s*<label>([\s\S]*?)<\/label>/.exec(enSrc) || [])[1] || "";
    const plain = t => t.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    /* (v1.9) नियम के भीतर दिखने वाला पद का नाम (#ruleDesig; पत्र का अपना code उसे भरता है) इसी भाषा में हो: यहाँ "सहेजे मान" वाली छूट नहीं लगती */
    { const rd9 = rc.querySelector("#ruleDesig"); if (rd9 && OWNR(rf)) ck(tag + " : नियम में दिखा पद का नाम इसी भाषा में (#ruleDesig)", own(rd9.textContent) && !DEV.test(rd9.textContent) && (!TERMS || !LTM.scan(rd9.textContent, TERMS, null).length), rd9.textContent); }
    if (OWNR(rf)) ck(tag + " : नियम इसी भाषा के नियम-पत्र से (पहला नियम हूबहू, हर नियम अपनी लिपि में); \"English में दिखाए जा रहे हैं\" वाली सूचना नहीं; नियमों की गिनती हिंदी मूल जितनी (" + nHi + ")",
      !!first && first.id === "rulesLegalNote" && rc.textContent.indexOf(c.w.ACS_PANEL_I18N.tr(EN_NOTE)) < 0 && nRules === nHi && nHi > 15 && c.fetched.some(p => p === "/" + LG + "/" + rf) && enFirst.length > 20 && plain(firstRule) === plain(enFirst) && !DEV.test(rc.textContent) &&
      Array.from(rc.querySelectorAll(".rule label")).every(l => own(l.textContent)),
      (first && first.id) + " | नियम " + nRules + "/" + nHi + " | " + plain(firstRule).slice(0, 60) + " ≟ " + plain(enFirst).slice(0, 60));
    else if (ck(tag + " : (E1) नियम English नियम-पत्र से (पहला नियम हूबहू), सबसे ऊपर उसी भाषा में सूचना; नियमों की गिनती हिंदी मूल जितनी (" + nHi + ")",
      !!first && first.textContent === c.w.ACS_PANEL_I18N.tr(EN_NOTE) && own(first.textContent) && !DEV.test(first.textContent) && nRules === nHi && nHi > 15 && c.fetched.some(p => p === "/en/" + rf) && enFirst.length > 20 && plain(firstRule) === plain(enFirst) && !DEV.test(rc.textContent),
      (first && first.textContent.slice(0, 110)) + " | नियम " + nRules + "/" + nHi + " | " + plain(firstRule).slice(0, 60) + " ≟ " + plain(enFirst).slice(0, 60))) HOLES.E1++;
    { const lg = c.d.getElementById("rulesLegalNote"), as = lg ? Array.from(lg.querySelectorAll("a")) : [];
      ck(tag + " : नियमों के ऊपर क़ानूनी पंक्ति (इसी भाषा में) + हिंदी नियम-पत्र खोलने और डाउनलोड की कड़ी", !!lg && own(lg.textContent) && !DEV.test(lg.textContent) && lg.textContent.indexOf(c.w.ACS_PANEL_I18N.tr("क़ानूनी रूप से हिंदी नियम-पत्र ही मान्य है।")) > -1 && as.length === 2 && as.every(x => x.getAttribute("href") === rf) && as[0].getAttribute("target") === "_blank" && as[1].getAttribute("download") === rf, lg && (lg.textContent + " | " + as.map(x => x.getAttribute("href")).join(","))); }
  }
  if (!ck(tag + " : सब नियम स्वीकार → चरण-3 खुला", await joinRules(c) && $("panel3").classList.contains("active"))) { c.dom.window.close(); return res; }
  const ok4 = await joinStep3(c, rl, false);
  if (T) clean(c, tag + " : चरण-3 फ़ॉर्म + दस्तावेज़", RH);
  if (T && extra.first) {   /* ग़लत फ़ाइल / बहुत बड़ी फ़ाइल के संदेश */
    const b0 = Array.from(c.d.querySelectorAll("#documentsContainer .docBox")).filter(b => b.style.display !== "none")[0], inp = b0 && b0.querySelector("input[type=file]");
    if (inp) { for (const f of [new c.w.File(["x"], "a.txt", { type: "text/plain" }), new c.w.File([new Uint8Array(2200000)], "big.pdf", { type: "application/pdf" })]) {
        Object.defineProperty(inp, "files", { configurable: true, value: [f] }); inp.dispatchEvent(new c.w.Event("change")); await settle(c); clean(c, "J ग़लत फ़ाइल / बहुत बड़ी फ़ाइल संदेश (" + f.name + ")", RH); }
      const pdf = /\.pdf/.test(inp.accept), id = b0.getAttribute("data-docid"), nm = pdf ? "दस्तावेज़-" + id + ".pdf" : "photo-" + id + ".jpg"; if (pdf) c.userVals.add(nm);
      Object.defineProperty(inp, "files", { configurable: true, value: [new c.w.File([pdf ? "%PDF-1.4 " + id : "JPEGDATA" + id], nm, { type: pdf ? "application/pdf" : "image/jpeg" })] }); inp.dispatchEvent(new c.w.Event("change"));
      await waitFor(c, () => b0.classList.contains("filled"), 3000); await settle(c); }
  }
  if (!ck(tag + " : चरण-3 पूरा → चरण-4 बटन चालू", ok4 && !$("toStep4Btn").disabled)) { c.dom.window.close(); return res; }
  click(c, $("toStep4Btn")); await settle(c);
  if (T) clean(c, tag + " : चरण-4 पुष्टि", RH);
  if (T && extra.first) {
    c.handlers.submitRegistration = () => rej("internal", "boom"); click(c, $("submitBtn")); await settle(c); await settle(c); clean(c, "J submit विफल संदेश", RH);
    c.handlers.submitRegistration = () => rej("failed-precondition", "otpVerificationExpired"); click(c, $("submitBtn")); await settle(c); await settle(c); clean(c, "J OTP-प्रमाण की मियाद निकली", RH);
    c.handlers.submitRegistration = HJ.submitRegistration;
  }
  /* (v1.6, क-2ख) पहली भूमिका में: रजिस्ट्रेशन के ठीक बाद server PDF न बना पाए (किसी भी भाषा का नियम-पत्र न खुले) */
  const PDF_MSG = "नियम-पत्र अभी नहीं खुल पाया, इसलिए एग्रीमेंट PDF अभी नहीं बनी। आपका रजिस्ट्रेशन सुरक्षित है। कुछ देर बाद दोबारा कोशिश करें।";
  if (T && extra.first) c.handlers.generateAgreementPdf = () => rej("unavailable", PDF_MSG);
  click(c, $("submitBtn")); await waitFor(c, () => $("panelSuccess").classList.contains("active")); await settle(c); await settle(c);
  ck(tag + " : submit → सफलता", $("panelSuccess").classList.contains("active"));
  if (T && extra.first) {
    const stEl = $("downloadPdfBtn").nextElementSibling, want = c.w.ACS_PANEL_I18N.tr(PDF_MSG), nPdf = () => c.calls.filter(x => x.name === "generateAgreementPdf").length;
    ck("J PDF नहीं बनी (नियम-पत्र नहीं खुला): रजिस्ट्रेशन फिर भी सफल; server का संदेश इसी भाषा में; बटन चालू", nPdf() === 1 && !!stEl && own(want) && stEl.textContent.indexOf(want) > -1 && !$("downloadPdfBtn").disabled && own($("downloadPdfBtn").textContent), (stEl && stEl.textContent) + " | " + $("downloadPdfBtn").textContent);
    clean(c, "J PDF नहीं बनी (नियम-पत्र नहीं खुला)", RH);
    /* server के बाक़ी संदेश भी उसी जगह इसी भाषा में (हर संदेश अपने अलग टुकड़े में है; बीच में जोड़ने पर आधा हिंदी रह जाता था) */
    let nx = 1;
    for (const [code, msg] of [["not-found", "registration नहीं मिला"], ["permission-denied", "पहचान नहीं मिली — यह आपका registration नहीं"], ["failed-precondition", "अनजान role: xyz"], ["internal", "PDF-निर्माण में अड़चन: boom"]]) {
      c.handlers.generateAgreementPdf = () => rej(code, msg); $("downloadPdfBtn").click(); await settle(c); await settle(c); nx++;
      ck("J PDF नहीं बनी (server का संदेश: " + msg + "): संदेश इसी भाषा में", nPdf() === nx && own(stEl.textContent) && !DEV.test(stEl.textContent), stEl.textContent); }
    c.handlers.generateAgreementPdf = () => ({ pdfUrl: "", mailNote: "no" }); $("downloadPdfBtn").click(); await settle(c); await settle(c); nx++;
    ck("J वही बटन दोबारा: server से फिर माँगा गया; PDF बनी, email नहीं गई", nPdf() === nx && stEl.textContent.indexOf(want) < 0 && own(stEl.textContent), stEl.textContent); clean(c, "J PDF बनी, email नहीं गई", RH);
    c.handlers.generateAgreementPdf = HJ.generateAgreementPdf; $("downloadPdfBtn").click(); await settle(c); await settle(c);
    ck("J फिर वही बटन: PDF बनी और email गई", nPdf() === nx + 1, String(nPdf())); }
  if (T) clean(c, tag + " : सफलता + PDF", RH);
  const sub = c.calls.filter(x => x.name === "submitRegistration").pop(); res.payload = sub ? sub.data : null;
  const q = c.calls.filter(x => x.name === "requestRegisterOtp");
  ck(tag + " : OTP की माँग में lang = " + mode + " (पैनल की भाषा), और सिर्फ़ email + lang", q.length >= 1 && q.every(x => x.data && x.data.lang === mode && Object.keys(x.data).sort().join() === "email,lang"), JSON.stringify(q.map(x => x.data)));
  noErr(c, tag); c.dom.window.close();
  return res;
}
async function joinSuite() {
  const PICK = (process.env.ACS_ROLES || "").split(",").filter(Boolean);
  let roles = roleList(); if (PICK.length) roles = roles.filter(r => PICK.indexOf(r.key) > -1);
  /* (17-Dec-2026) सीखने वाली तीन भूमिकाएँ: सिर्फ़ Google से (JL) */
  const LEARN = roles.filter(r => /^(student|jobseeker|entrepreneur)$/.test(r.key));
  roles = roles.filter(r => !/^(student|jobseeker|entrepreneur)$/.test(r.key));
  for (const lr of LEARN) for (const md of [LG, "en"]) {
    const c = await openPage("join.html", { ls: md === "en" ? { acs_dash_lang: "en" } : LS(), expect: md, handlers: Object.assign({}, HJ) });
    const tg = "JL[" + md + "] " + lr.key;
    await joinStep1(c, {}); await joinOtp(c);
    if (ck(tg + " : OTP के बाद चरण-2", c.d.getElementById("panel2").classList.contains("active"))) {
      const before = c.fetched.length, tops = MX.cards.filter(x => !x.parent), tiles = Array.from(c.d.querySelectorAll("#roleGrid .role-card"));
      click(c, tiles[tops.findIndex(x => x.key === lr.key)]); await settle(c); await settle(c);
      const rf = c.fetched.slice(before).some(x => /rules-consent/.test(x));
      ck(tg + " : चुनते ही Google वाला पन्ना (gj-mode), भूमिका ख़ाली, नियम-फ़ाइल नहीं लदी", c.d.body.classList.contains("gj-mode") && c.d.getElementById("roleSel").value === "" && !rf,
        "gj-mode " + c.d.body.classList.contains("gj-mode") + ", role \"" + c.d.getElementById("roleSel").value + "\", rules " + rf);
      if (md === LG) clean(c, tg + " : Google वाला पन्ना");
    }
    noErr(c, tg); c.dom.window.close();
  }
  if (roles.some(r => r.key === "zm")) roles.push({ key: "zm", team: "zm", country: "np", state: "_country" });
  const runs = roles.map(r => ({ rl: r, extra: {} }));
  let first = true, same = 0;
  for (const run of runs) {
    const a = await joinFull(run.rl, LG, Object.assign({ first }, run.extra)); first = false;
    const b = await joinFull(run.rl, "en", run.extra);
    const tagP = a.tag.replace("J[" + LG + "]", "JP");
    const wl = RLG(R.ruleFileFor(run.rl.key));
    ck(tagP + " : consent_language = " + wl + " (जो नियम-पत्र सचमुच दिखा); English पन्ने से en", !!a.payload && !!b.payload && a.payload.consent_language === wl && b.payload.consent_language === "en", (a.payload || {}).consent_language + " / " + (b.payload || {}).consent_language);
    const a2 = a.payload ? Object.assign({}, a.payload, { consent_language: "en" }) : null;   /* सहमति की भाषा के अलावा बाक़ी data अक्षर-अक्षर वही */
    if (ck(tagP + " : server को बाक़ी data English पन्ने जैसा ही (अक्षर-अक्षर; फ़र्क़ सिर्फ़ सहमति की भाषा)", !!a2 && JSON.stringify(a2) === JSON.stringify(b.payload), firstDiff(a2, b.payload))) same++;
  }
  ck("JP सब भूमिकाओं में data एक-जैसा (" + same + "/" + runs.length + ")", same === runs.length);
  if (!PICK.length || PICK[0] === "-") {   /* ACS_ROLES=- : भूमिका-दौड़ें छोड़कर सिर्फ़ ये अतिरिक्त जाँचें */
    /* पहले से मौजूद आवेदन + OTP की ग़लतियाँ */
    const c = await openPage("join.html", { ls: LS(), expect: LG, handlers: Object.assign({}, HJ, { checkExistingApplication: () => ({ exists: true, status: "provisional", regNo: "ACS-2026-111111", role: "teacher" }) }) });
    await joinStep1(c, {}); const $ = id => c.d.getElementById(id);
    c.handlers.requestRegisterOtp = () => rej("resource-exhausted", "x"); click(c, $("sendOtpBtn")); await settle(c); await settle(c); clean(c, "JE OTP भेजने में रुकावट");
    c.handlers.requestRegisterOtp = HJ.requestRegisterOtp; click(c, $("sendOtpBtn")); await waitFor(c, () => $("otpBoxWrap").classList.contains("show")); await settle(c); clean(c, "JE OTP-डिब्बा खुला");
    c.d.querySelectorAll(".otpDigits input").forEach((inp, i) => typeIn(c, inp, String(i + 1)));
    c.handlers.verifyRegisterOtp = () => ({ ok: false, reason: "wrong", left: 2 }); click(c, $("verifyOtpBtn")); await settle(c); await settle(c); clean(c, "JE OTP ग़लत");
    c.handlers.verifyRegisterOtp = HJ.verifyRegisterOtp; click(c, $("verifyOtpBtn")); await settle(c); await settle(c); await settle(c); clean(c, "JE पहले से मौजूद आवेदन का डिब्बा", RH);
    noErr(c, "JE"); c.dom.window.close();
    /* भाषा बदलना: भरा फ़ॉर्म सुरक्षित, हिंदी पर लौटना = ताज़ा हिंदी */
    const h = await openPage("join.html", {}), k = await openPage("join.html", { ls: LS(), expect: LG });
    click(k, k.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(k);
    ck("JH रजिस्ट्रेशन " + LG + " → हिंदी: पन्ना बिल्कुल ताज़ा हिंदी जैसा", bodyText(k) === bodyText(h) && k.d.title === h.d.title);
    typeIn(k, k.d.getElementById("nameRoman"), "RAM KUMAR"); click(k, k.d.querySelector('#acsPanelLangBar option[data-plang="' + LG + '"]')); await waitFor(k, () => k.w.ACS_PANEL_I18N.active); await settle(k);
    ck("JH भाषा बदलने पर भरा हुआ खाना सुरक्षित", k.d.getElementById("nameRoman").value === "RAM KUMAR"); clean(k, "JH हिंदी → " + LG);
    [h, k].forEach(x => x.dom.window.close());
    /* JF (v1.3, ऑडिट की शर्त 16-Nov-2026) इस भाषा का और English का नियम-पत्र, दोनों न मिलें या बासी हों: हिंदी नियम पन्ने के भीतर नहीं दिखते।
       इसी भाषा में सूचना + हिंदी नियम-पत्र की अलग कड़ी + "दोबारा कोशिश करें"; सहमति नहीं ली जाती, रजिस्ट्रेशन आगे नहीं बढ़ता। */
    { const TR = t => k0.w.ACS_PANEL_I18N.tr(t);
      /* नियमों के ऊपर क्या हो: अपना पत्र दिखे, तो सबसे ऊपर क़ानूनी पंक्ति (English वाली सूचना नहीं); English पत्र दिखे, तो सबसे ऊपर इसी भाषा में वह सूचना */
      const TOPOK = (c, f) => { const rc = c.d.getElementById("rulesContainer"), t = c.w.ACS_PANEL_I18N.tr(EN_NOTE); return OWNR(f) ? (rc.firstElementChild.id === "rulesLegalNote" && rc.textContent.indexOf(t) < 0) : rc.firstElementChild.textContent === t; };
      let bad = true, k0 = null;
      const blocked = async (c, tag, hiFile) => {
        const $ = id => c.d.getElementById(id), rc = $("rulesContainer"), bx = $("rulesBlocked"), ha = $("rulesBlockedHi"), T2 = t => c.w.ACS_PANEL_I18N.tr(t);
        ck(tag + " : नियम पन्ने के भीतर नहीं दिखे (हिंदी भी नहीं, English भी नहीं); सूचना इसी भाषा में", !!bx && rc.children.length === 1 && rc.querySelectorAll(".rule, .rules, .part, .idbox, input").length === 0 && !DEV.test(rc.textContent) && own(bx.textContent) &&
          bx.textContent.indexOf(T2("⚠️ इस भाषा में और English में नियम-पत्र अभी नहीं खुल सका।")) === 0 && bx.textContent.indexOf(T2("नियम पढ़े बिना रजिस्ट्रेशन आगे नहीं बढ़ता। थोड़ी देर बाद दोबारा कोशिश करें।")) > 0 &&
          !/could not be opened|Registration cannot go ahead/.test(bx.textContent), rc.textContent.slice(0, 220));
        ck(tag + " : क़ानूनी पंक्ति (इसी भाषा में) + हिंदी नियम-पत्र की अलग कड़ी (नए tab में)", !!ha && bx.textContent.indexOf(T2("क़ानूनी रूप से हिंदी नियम-पत्र ही मान्य है।")) > 0 && ha.getAttribute("href") === hiFile && ha.getAttribute("target") === "_blank" && ha.textContent === T2("हिंदी नियम-पत्र खोलें ↗") && own(ha.textContent), ha && (ha.getAttribute("href") + " | " + ha.textContent));
        ck(tag + " : \"दोबारा कोशिश करें\" का बटन इसी भाषा में", !!$("rulesRetryBtn") && $("rulesRetryBtn").textContent === T2("🔄 दोबारा कोशिश करें") && own($("rulesRetryBtn").textContent));
        ck(tag + " : सहमति बंद: अंतिम पुष्टि और आगे का बटन बंद, गिनती ख़ाली", $("finalChk").disabled && !$("finalChk").checked && $("toStep3Btn").disabled && $("toStep3Btn").className === "big btn-off" && $("rulesCount").textContent === "");
        const fin = $("finalChk"); fin.checked = true; fin.dispatchEvent(new c.w.Event("change")); click(c, $("toStep3Btn")); await settle(c);
        ck(tag + " : ज़बरदस्ती दबाने पर भी चरण-3 नहीं खुला, server को कुछ नहीं गया", $("panel2").classList.contains("active") && !$("panel3").classList.contains("active") && !c.calls.some(x => x.name === "submitRegistration"));
        click(c, $("submitBtn")); await settle(c);
        const eb = $("submitBtn").nextElementSibling;
        ck(tag + " : जमा-बटन सीधे दबाने पर भी server को कुछ नहीं गया; कारण इसी भाषा में लिखा आया", !c.calls.some(x => x.name === "submitRegistration") && !!eb && eb.style.display === "block" && eb.textContent === T2("⚠️ नियम पढ़े और स्वीकार किए बिना आवेदन जमा नहीं होता। चरण-2 पर लौटकर नियम स्वीकार करें।") && own(eb.textContent) && !DEV.test(eb.textContent), eb && eb.textContent);
        clean(c, tag + " : पूरा पन्ना");
      };
      /* (क) English नियम-पत्र ग़ायब (404) */
      k0 = await openPage("join.html", { ls: LS(), expect: LG, handlers: Object.assign({}, HJ), missing: RMISS("rules-consent-counselor.html") });
      await joinStep1(k0, {}); await joinOtp(k0); await joinRole(k0, { key: "counselor" }); await settle(k0);
      ck("JF माँग का क्रम: पहले इस भाषा का पत्र, फिर English का", k0.fetched.indexOf("/" + LG + "/rules-consent-counselor.html") > -1 && k0.fetched.indexOf("/en/rules-consent-counselor.html") > -1);
      await blocked(k0, "JF अनुवाद वाले नियम-पत्र ग़ायब (404)", "rules-consent-counselor.html");
      click(k0, k0.d.getElementById("rulesRetryBtn")); await settle(k0); await settle(k0);
      ck("JF दोबारा कोशिश, फ़ाइल अब भी नहीं: रुकावट बनी रही, हिंदी नहीं आई", !!k0.d.getElementById("rulesBlocked") && k0.d.querySelectorAll("#rulesContainer .rule").length === 0 && !DEV.test(k0.d.getElementById("rulesContainer").textContent) && k0.fetched.filter(p => p === "/en/rules-consent-counselor.html").length === 2);
      noErr(k0, "JF (क)"); k0.dom.window.close();
      /* (ख) अनुवाद वाले नियम-पत्र बासी; दोबारा कोशिश पर ठीक → इस भाषा का नियम-पत्र (वह न बना हो, तो English का), consent_language वही */
      /* (17-Dec-2026) विद्यार्थी अब join में नहीं (सिर्फ़ Google): यही जाँच शिक्षक के नियम-पत्र से */
      const TRL = roleList().find(r => r.key === "teacher") || { key: "teacher" }, TF = R.ruleFileFor("teacher");
      k0 = await openPage("join.html", { ls: LS(), expect: LG, handlers: Object.assign({}, HJ),
        rewrite: RMISS(TF).reduce((m, p) => (m[p] = t => bad ? t.replace(/<b>Version: [0-9.]+/, "<b>Version: 0.9") : t, m), {}) });   /* शिक्षक-पत्र का संस्करण जो भी हो, उससे पुराना */
      await joinStep1(k0, {}); await joinOtp(k0); await joinRole(k0, TRL); await settle(k0);
      await blocked(k0, "JF अनुवाद वाले शिक्षक-नियम पुराने संस्करण के", TF);
      bad = false; click(k0, k0.d.getElementById("rulesRetryBtn")); await waitFor(k0, () => k0.d.querySelectorAll("#rulesContainer .rule").length > 15); await settle(k0);
      ck("JF दोबारा कोशिश (अब फ़ाइल ठीक): " + (OWNR(TF) ? "इस भाषा का" : "English") + " नियम-पत्र दिखा, रुकावट हटी, ऊपर क़ानूनी पंक्ति", !k0.d.getElementById("rulesBlocked") && k0.d.querySelectorAll("#rulesContainer .rule").length > 15 && !!k0.d.getElementById("rulesLegalNote") &&
        TOPOK(k0, TF) && !DEV.test(k0.d.getElementById("rulesContainer").textContent));
      ck("JF उसके बाद सब नियम स्वीकार → चरण-3", await joinRules(k0) && k0.d.getElementById("panel3").classList.contains("active"));
      await joinStep3(k0, TRL, false); click(k0, k0.d.getElementById("toStep4Btn")); await settle(k0);
      click(k0, k0.d.getElementById("submitBtn")); await waitFor(k0, () => k0.calls.some(x => x.name === "submitRegistration")); await settle(k0);
      const sp = k0.calls.filter(x => x.name === "submitRegistration").pop();
      ck("JF तब consent_language = " + RLG(TF) + " और संस्करण (जो पत्र सचमुच दिखा)", !!sp && sp.data.consent_language === RLG(TF) && sp.data.consent_rules_version === ((/<b>Version: ([0-9.]+)/.exec(rd(TF)) || [])[1] || "1.3"), JSON.stringify(sp && { l: sp.data.consent_language, v: sp.data.consent_rules_version }));
      noErr(k0, "JF (ख)"); k0.dom.window.close();
      if (false && OWNR(LF)) for (const [tg, o] of   /* (17-Dec-2026) बंद: विद्यार्थी का अपनी-भाषा वाला नियम-पत्र join में अब नहीं खुलता (सिर्फ़ Google) */ [["ग़ायब (404)", { missing: ["/" + LG + "/" + LF] }], ["पुराने संस्करण का", { rewrite: { ["/" + LG + "/" + LF]: STALE } }]]) {
        /* (ख-2, v1.4) सिर्फ़ इस भाषा का पत्र न मिले या बासी हो, English का ठीक हो: English नियम-पत्र + इसी भाषा में सूचना; consent_language = en (सच: English पत्र दिखा) */
        k0 = await openPage("join.html", Object.assign({ ls: LS(), expect: LG, handlers: Object.assign({}, HJ) }, o));
        await joinStep1(k0, {}); await joinOtp(k0); await joinRole(k0, { key: "student" }); await waitFor(k0, () => k0.d.querySelectorAll("#rulesContainer .rule").length > 15); await settle(k0);
        const rc2 = k0.d.getElementById("rulesContainer"), enF = (/<div class="rule[^>]*>\s*<input type="checkbox"[^>]*>\s*<span class="no">[^<]*<\/span>\s*<label>([\s\S]*?)<\/label>/.exec(rd("en/" + LF)) || [])[1] || "", pl = t => t.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
        ck("JF इस भाषा का learner-पत्र " + tg + ", English का ठीक: English नियम-पत्र दिखा, ऊपर इसी भाषा में सूचना + क़ानूनी पंक्ति; हिंदी शून्य", !k0.d.getElementById("rulesBlocked") && rc2.firstElementChild.textContent === TR(EN_NOTE) && own(rc2.firstElementChild.textContent) && !!k0.d.getElementById("rulesLegalNote") && !DEV.test(rc2.textContent) && enF.length > 20 && pl((rc2.querySelector(".rule label") || {}).textContent || "") === pl(enF), rc2.textContent.slice(0, 160));
        ck("JF तब सब नियम स्वीकार → चरण-3", await joinRules(k0) && k0.d.getElementById("panel3").classList.contains("active"));
        await joinStep3(k0, { key: "student" }, false); click(k0, k0.d.getElementById("toStep4Btn")); await settle(k0);
        click(k0, k0.d.getElementById("submitBtn")); await waitFor(k0, () => k0.calls.some(x => x.name === "submitRegistration")); await settle(k0);
        const sp2 = k0.calls.filter(x => x.name === "submitRegistration").pop();
        ck("JF तब consent_language = en (English पत्र ही दिखा, इस भाषा का नहीं)", !!sp2 && sp2.data.consent_language === "en" && sp2.data.consent_rules_version === "1.3", JSON.stringify(sp2 && { l: sp2.data.consent_language, v: sp2.data.consent_rules_version }));
        noErr(k0, "JF (ख-2) " + tg); k0.dom.window.close();
      }
      /* (ग) रुकावट में भाषा हिंदी कर दें: हिंदी नियम सामान्य रूप से; वापस इस भाषा में: फिर रुकावट (हिंदी नहीं) */
      k0 = await openPage("join.html", { ls: LS(), expect: LG, handlers: Object.assign({}, HJ), missing: RMISS("rules-consent-counselor.html") });
      await joinStep1(k0, {}); await joinOtp(k0); await joinRole(k0, { key: "counselor" }); await settle(k0);
      click(k0, k0.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await waitFor(k0, () => k0.d.querySelectorAll("#rulesContainer .rule").length > 20); await settle(k0);
      ck("JF रुकावट से हिंदी पर: हिंदी नियम सामान्य रूप से दिखे", !k0.d.getElementById("rulesBlocked") && k0.d.querySelectorAll("#rulesContainer .rule").length > 20);
      click(k0, k0.d.querySelector('#acsPanelLangBar option[data-plang="' + LG + '"]')); await waitFor(k0, () => !!k0.d.getElementById("rulesBlocked")); await settle(k0); await settle(k0);
      ck("JF वापस " + LG + " पर: फिर रुकावट, हिंदी नियम हट गए", !!k0.d.getElementById("rulesBlocked") && k0.d.querySelectorAll("#rulesContainer .rule").length === 0 && !DEV.test(k0.d.getElementById("rulesContainer").textContent));
      clean(k0, "JF वापस " + LG + " पर : पूरा पन्ना");
      noErr(k0, "JF (ग)"); k0.dom.window.close();
      /* (घ) एक भूमिका के नियम स्वीकार कर चुके हों, फिर ऐसी भूमिका चुनें जिसका पत्र नहीं खुलता: पुरानी सहमति साथ नहीं आती */
      k0 = await openPage("join.html", { ls: LS(), expect: LG, handlers: Object.assign({}, HJ), missing: RMISS("rules-consent-counselor.html") });
      await joinStep1(k0, {}); await joinOtp(k0); await joinRole(k0, roleList().find(r => r.key === "teacher") || { key: "teacher" }); await waitFor(k0, () => k0.d.querySelectorAll("#rulesContainer .rule").length > 15); await settle(k0);
      { const $ = id => k0.d.getElementById(id), bulk = $("bulkConsentChk");
        if (bulk) { bulk.checked = true; bulk.dispatchEvent(new k0.w.Event("change")); } else k0.d.querySelectorAll("#rulesContainer .rule input[type=checkbox]").forEach(b => { b.checked = true; b.dispatchEvent(new k0.w.Event("change")); });
        await settle(k0); if (!$("finalChk").checked) { $("finalChk").checked = true; $("finalChk").dispatchEvent(new k0.w.Event("change")); } await settle(k0);
        ck("JF (घ) पहली भूमिका के नियम स्वीकार: आगे का बटन खुला", $("finalChk").checked && !$("toStep3Btn").disabled);
        await joinRole(k0, { key: "counselor" }); await waitFor(k0, () => !!$("rulesBlocked")); await settle(k0);
        ck("JF (घ) अब दूसरी भूमिका, जिसका पत्र नहीं खुलता: रुकावट; पुरानी सहमति हटी (अंतिम पुष्टि और आगे का बटन बंद)", !!$("rulesBlocked") && k0.d.querySelectorAll("#rulesContainer .rule").length === 0 && $("finalChk").disabled && !$("finalChk").checked && $("toStep3Btn").disabled && $("toStep3Btn").className === "big btn-off" && !DEV.test($("rulesContainer").textContent));
        click(k0, $("toStep3Btn")); await settle(k0);
        ck("JF (घ) चरण-3 नहीं खुला", $("panel2").classList.contains("active") && !$("panel3").classList.contains("active")); }
      noErr(k0, "JF (घ)"); k0.dom.window.close();
    }
    /* JL (v1.3) चरण-2 पर भाषा बदलना: हिंदी में लोड हुए नियम इस भाषा के पैनल में पन्ने के भीतर नहीं रहते (English पत्र से दोबारा लोड, टिक हटते हैं) */
    { const k9 = await openPage("join.html", { handlers: Object.assign({}, HJ) }), $ = id => k9.d.getElementById(id), RC = () => $("rulesContainer");
      const BTN = l => k9.d.querySelector('#acsPanelLangBar option[data-plang="' + l + '"]');
      await joinStep1(k9, {}); await joinOtp(k9); await joinRole(k9, { key: "counselor" }); await waitFor(k9, () => RC().querySelectorAll(".rule").length > 20); await settle(k9);
      const nHi = RC().querySelectorAll(".rule input[type=checkbox]:not(#bulkConsentChk)").length;
      RC().querySelectorAll(".rule input[type=checkbox]").forEach(b => { b.checked = true; b.dispatchEvent(new k9.w.Event("change")); }); await settle(k9);
      ck("JL हिंदी में नियम लोड हुए और टिक लगे", DEV.test(RC().textContent) && nHi > 20 && !$("finalChk").disabled);
      click(k9, BTN(LG)); await waitFor(k9, () => !!$("rulesLegalNote")); await settle(k9); await settle(k9);
      const CF9 = "rules-consent-counselor.html", t9 = k9.w.ACS_PANEL_I18N.tr(EN_NOTE);
      ck("JL हिंदी → " + LG + " (चरण-2 पर): हिंदी नियम हटे; " + (OWNR(CF9) ? "इस भाषा के" : "English") + " पत्र से दोबारा लोड; गिनती वही", !DEV.test(RC().textContent) && (OWNR(CF9) ? (RC().firstElementChild.id === "rulesLegalNote" && RC().textContent.indexOf(t9) < 0) : RC().firstElementChild.textContent === t9) &&
        RC().querySelectorAll(".rule input[type=checkbox]:not(#bulkConsentChk)").length === nHi && k9.fetched.indexOf("/" + RLG(CF9) + "/" + CF9) > -1, RC().textContent.slice(0, 160));
      ck("JL दोबारा लोड पर टिक हटे: अंतिम पुष्टि और आगे का बटन बंद", Array.from(RC().querySelectorAll(".rule input[type=checkbox]")).every(b => !b.checked) && $("finalChk").disabled && !$("finalChk").checked && $("toStep3Btn").disabled);
      clean(k9, "JL हिंदी → " + LG + " के बाद पूरा पन्ना", RH);
      ck("JL नियम स्वीकार → चरण-3", await joinRules(k9) && $("panel3").classList.contains("active"));
      click(k9, BTN("hi")); await waitFor(k9, () => !k9.w.ACS_PANEL_I18N.active); await settle(k9);
      ck("JL चरण-3 पर भाषा हिंदी की: चरण-2 के नियम नहीं छुए गए (सहमति दर्ज रही)", $("finalChk").checked && !!$("rulesLegalNote") && $("panel3").classList.contains("active"));
      click(k9, BTN(LG)); await waitFor(k9, () => k9.w.ACS_PANEL_I18N.active && k9.w.ACS_PANEL_I18N.lang() === LG); await settle(k9);
      click(k9, $("back2Btn")); await settle(k9); await settle(k9);
      ck("JL वापस " + LG + ", फिर चरण-2 पर लौटे: वही English नियम (दोबारा लोड नहीं; सहमति बनी रही)", $("finalChk").checked && !!$("rulesLegalNote") && !DEV.test(RC().textContent) && !$("toStep3Btn").disabled);
      click(k9, BTN("hi")); await waitFor(k9, () => !$("rulesLegalNote") && RC().querySelectorAll(".rule").length > 20); await settle(k9);
      ck("JL चरण-2 पर भाषा हिंदी की: नियम हिंदी में दोबारा लोड, सहमति दोबारा चाहिए", DEV.test(RC().querySelector(".rules").textContent) && $("finalChk").disabled && !$("finalChk").checked && $("toStep3Btn").disabled);
      noErr(k9, "JL"); k9.dom.window.close();
    }
  }
}

/* ───────────── D: सब dashboard ───────────── */
function pages() {
  return fs.readdirSync(path.join(ROOT, "dashboard"), { withFileTypes: true }).filter(e => e.isDirectory())
    .flatMap(e => e.name === "hq" ? fs.readdirSync(path.join(ROOT, "dashboard/hq")).map(x => "dashboard/hq/" + x + "/index.html") : ["dashboard/" + e.name + "/index.html"])
    .filter(f => fs.existsSync(path.join(ROOT, f))).sort();
}
async function runPage(file, sc) {
  sc = sc || "base";
  const c = await openDash(file, sc, LG);
  [NAME_HI, "सीता देवी"].forEach(v => { c.userVals.add(v); c.userVals.add(v.trim()[0]); });
  [HU.bnr, HU.cls, HU.bnrNew, HU.bnrWhy].forEach(v => c.userVals.add(v));   /* (N-1b) उपयोगकर्ता का लिखा बैनर-नाम: पूरा नाम ही */
  const up = await waitFor(c, () => !c.d.getElementById("appView").classList.contains("hidden") || !c.d.getElementById("denyView").classList.contains("hidden"), 6000);
  await settle(c); await settle(c);
  const tag = "D " + file.replace(/^dashboard\//, "").replace(/\/index\.html$/, "") + (sc === "base" ? "" : " [" + sc + "]");
  ck(tag + " : dashboard खुला, भाषा " + LG, up && !c.d.getElementById("appView").classList.contains("hidden") && c.w.ACS_PANEL_I18N.lang() === LG, "appView नहीं खुला");
  if (sc === "base") ck(tag + " : भाषा-पट्टी tagline के नीचे, AI-मसौदा की सूचना साथ", !!c.d.querySelector("#acsPanelLangSlot #acsPanelLangBar") && !!c.d.querySelector("#acsPanelLangBar #acsPanelDraft"));
  const navs = Array.from(c.d.querySelectorAll("#sideNav .si"));
  for (const b of navs) { click(c, b); await settle(c); await settle(c); }
  await settle(c);
  if (sc === "data") {
    c.confirmAnswer = false;
    const acts = Array.from(c.d.querySelectorAll('#badgeBuyBtn,[data-refgift],#ofDeclare,[data-act="approve"],[data-act="reject"],[data-certext],[data-cert]'));
    for (const b of acts) { if (b.disabled) continue; click(c, b); await settle(c); await settle(c); }
    ck(tag + " : कार्रवाई-बटन दबाए (" + acts.length + ")", true);
  }
  clean(c, tag + " (" + navs.length + " पैनल)");
  /* (v1.7) देश और राज्य नाम से दिखें, सहेजे हुए कूट ("in", "bihar") से नहीं: ये सहेजे मान हैं, इसलिए ऊपर की English-शब्द वाली जाँच इन्हें छोड़ देती है; यहाँ अलग से */
  if (TERMS) { const ge = Array.from(c.d.querySelectorAll("#pArea,#pubArea,#pubState,[data-geo]")).filter(e => /\S/.test(e.textContent)), codes = ge.filter(e => /(^|[^A-Za-z])(in|np|bihar|karnataka|_country)([^A-Za-z]|$)/.test(e.textContent));
    ck(tag + " : कार्य-क्षेत्र में देश और राज्य नाम से, इसी भाषा में (कूट नहीं; " + ge.length + " जगह)", codes.length === 0 && ge.every(e => own(e.textContent) || !/[A-Za-z]{2}/.test(e.textContent)), codes.concat(ge.filter(e => !own(e.textContent))).slice(0, 3).map(e => (e.id || "data-geo") + ": " + e.textContent.trim().slice(0, 60)).join(" ‖ ")); }
  ck(tag + " : <title> में देवनागरी नहीं", !DEV.test(c.d.title), c.d.title);
  noErr(c, tag); c.dom.window.close();
}
async function dashSuite() {
  const PG = pages().filter(f => !process.env.ACS_PAGE || f.indexOf(process.env.ACS_PAGE) > -1);
  /* (v1.7) नाम-तालिका: कोर्स-सूची का हर नाम, हर भाषा का नाम, समूह और करियर-क्षेत्र के नाम इंजन से इसी भाषा में मिलें (English न बचे) */
  if (TERMS && !process.env.ACS_PAGE) { try {
    const c = await openDash("dashboard/student/index.html", "base", LG); await openAll(c);
    const vm = require("vm"), box = { window: {} }; vm.createContext(box);
    const lists = vm.runInContext(rd("assets/courses_data.js") + "\n;[].concat(SELF_EMP_COURSES,PRIVATE_JOB_COURSES,ACADEMIC_COURSES,GOVT_SCHOLAR_COURSES,GOVT_JOB_COURSES)", box), G = box.window.KKB_GROUPS || [];
    const roman = c0 => { const e = String(c0.name_en || ""); let m = e.match(/Spoken\s+([^(]+?)\s*(\(|$)/); if (m) return m[1].trim(); m = e.match(/Introductory\s+([^(\u2014]+?)\s*(\(|\u2014|$)/) || e.match(/(?:Work|Basic|Spoken)\s+([A-Z][^(:\u2014]+?)\s*(\(|:|\u2014|$)/) || e.match(/Certificate in\s+([^(\u2014]+?)\s*(\(|\u2014|$)/); return m ? m[1].trim() : ""; };
    const want = new Set(); lists.forEach(x => { if (x.name_en) { want.add(x.name_en); want.add(String(x.name_en).split("(")[0].trim()); } });
    const gid = new Set([].concat.apply([], G.map(g => g.ids || [])));
    lists.filter(x => gid.has(x.id)).forEach(x => { const r = roman(x); if (r) { want.add(r); want.add("Certificate in Spoken " + r); } });
    G.forEach(g => { want.add(g.en); want.add(String(g.en || "").split("(")[0].replace("Indian languages: ", "Indian: ").trim()); });
    const mg = /const MG_EN = (\{[\s\S]*?\});/.exec(rd("assets/dashboard.js")); if (mg) Object.values(JSON.parse(mg[1])).forEach(v => { want.add(v); want.add("\uD83C\uDF3E " + v); });
    ["Valid until 02-11-2027", "valid until 02-11-2027", "01-11-2026 to 30-11-2026"].forEach(v => want.add(v));
    const NTB = LI.script === "Latn" ? JSON.parse(rd("assets/i18n/panel_" + LG + ".js").match(/window\.ACS_PANEL_PACKS\["[a-z]+"\]=(\{[\s\S]*\});\s*$/)[1]).N : null;   /* (स्पेनिश) तमिल = Tamil: Latin लिपि की भाषा में कुछ नाम English जैसे ही होते हैं; वही मान्य, जो नाम-तालिका में हाथ से दर्ज हैं */
    const bad = []; want.forEach(x => { if (!x) return; const r = c.w.ACS_PANEL_I18N.name(x); if ((r === x && !(LI.script === "Latn" && NTB && NTB[x.replace("\uD83C\uDF3E ", "")] === x.replace("\uD83C\uDF3E ", ""))) || !own(r) || DEV.test(r) || LTM.scan(r, TERMS, null).filter(w => !/^[A-Z]{2,}$/.test(w)).length) bad.push(x + " → " + r); });
    ck("D नाम-तालिका : कोर्स-सूची, भाषाओं, समूहों और करियर-क्षेत्रों के " + want.size + " नाम इसी भाषा में मिलते हैं (English नहीं बचा)", want.size > 900 && bad.length === 0, bad.length + " नाम: " + bad.slice(0, 6).join(" ‖ "));
    ck("D नाम-तालिका : अनजान नाम वैसा ही रहता है (आधा अनुवाद नहीं)", c.w.ACS_PANEL_I18N.name("Zzqx Course of Nothing") === "Zzqx Course of Nothing" && c.w.ACS_PANEL_I18N.name("ACS Certificate in Spoken Zzqx") === "ACS Certificate in Spoken Zzqx");
    /* पैक का पूरा वाक्य इंजन से अक्षर-अक्षर वैसा ही निकलता है (प्रमाणपत्र की दो भाषा वाली पंक्तियों में English आधा नहीं बदलता) */
    { const src = rd("assets/i18n/panel_" + LG + ".js"), m = src.match(new RegExp('window\\.ACS_PANEL_PACKS\\["' + LG + '"\\]=(\\{[\\s\\S]*\\});\\s*$')), PK = JSON.parse(m[1]), diff = [];
      Object.keys(PK.D).forEach(h => { const r = c.w.ACS_PANEL_I18N.tr(h); if (r !== PK.D[h]) diff.push(h.slice(0, 40) + " → " + r.slice(0, 60)); });
      ck("D इंजन : पैक का हर पूरा वाक्य (" + Object.keys(PK.D).length + ") अक्षर-अक्षर पैक जैसा निकलता है", diff.length === 0, diff.length + ": " + diff.slice(0, 4).join(" ‖ "));
      const sk = (TERMS.skip_keys || []).filter(k => PK.D[k]);
      ck("D इंजन : प्रमाणपत्र की दो भाषा वाली पंक्तियों (" + sk.length + ") में English हिस्सा वैसा ही (\"Certificate No\", \"Head Office\")", sk.length >= 3 && sk.every(k => c.w.ACS_PANEL_I18N.tr(k) === PK.D[k]) && /Certificate No/.test(c.w.ACS_PANEL_I18N.tr("प्रमाणपत्र नं / Certificate No")) && /Head Office/.test(c.w.ACS_PANEL_I18N.tr(sk.filter(k => /Head Office/.test(k))[0] || "")), sk.map(k => c.w.ACS_PANEL_I18N.tr(k).slice(0, 50)).join(" ‖ ")); }
    /* पन्ने पर सिर्फ़ Latin में लिखा पाठ: पन्ने का अपना शब्द इसी भाषा में; जिसमें कोई अनजान शब्द भी हो (किसी का भरा नाम, संस्था का नाम), वह जैसा है वैसा */
    { const mk = t => { const e = c.d.createElement("p"); e.textContent = t; c.d.body.appendChild(e); return e; };
      const e1 = mk("Manager"), e2 = mk("Rajesh Manager"), e3 = mk("Sharma Computer Centre"), e4 = mk("Applied Computer School"), e5 = c.d.createElement("p"); e5.setAttribute("data-i18n-user", "1"); e5.textContent = "Manager"; c.d.body.appendChild(e5);
      c.w.ACS_PANEL_I18N.walk(c.d.body);
      ck("D इंजन : पन्ने का अपना Latin शब्द इसी भाषा में (\"Manager\")", own(e1.textContent) && (LI.script === "Latn" ? (LG === "de" || !/Manager/.test(e1.textContent)) : !/[A-Za-z]/.test(e1.textContent)), e1.textContent);
      ck("D इंजन : जिस Latin पाठ में अनजान शब्द भी हो (किसी का नाम, संस्था का नाम), वह अक्षर-अक्षर वैसा ही रहता है", e2.textContent === "Rajesh Manager" && e3.textContent === "Sharma Computer Centre", e2.textContent + " | " + e3.textContent);
      ck("D इंजन : brand का नाम और उपयोगकर्ता का भरा पाठ (data-i18n-user) वैसा ही", e4.textContent === "Applied Computer School" && e5.textContent === "Manager", e4.textContent + " | " + e5.textContent);
      [e1, e2, e3, e4, e5].forEach(e => e.remove()); }
    c.dom.window.close();
  } catch (e) { ck("D नाम-तालिका : जाँच चली", false, String(e && e.stack || e).slice(0, 400)); } }
  if (process.env.ACS_ONLY_ENGINE) PG.length = 0;   /* सिर्फ़ ऊपर वाली इंजन और नाम-तालिका की जाँचें (तेज़; उल्टी जाँच के लिए) */
  for (const f of PG) { try { await runPage(f); } catch (e) { ck(f + " : robot चला", false, String(e && e.stack || e).slice(0, 400)); } }
  const SC = { data: ["student", "jobseeker", "entrepreneur", "center", "teacher", "volunteer", "admin", "founder", "regional", "zonal"], prov: ["teacher", "center", "vendor", "employer", "foreign-agent", "finance-mitra"] };
  for (const sc of Object.keys(SC)) for (const f of PG.filter(f => SC[sc].indexOf(f.split("/")[1]) > -1)) {
    try { await runPage(f, sc); } catch (e) { ck(f + " [" + sc + "] : robot चला", false, String(e && e.stack || e).slice(0, 400)); } }
  /* हिंदी में लिखा data (नाम, पता, संस्था, सहेजे कोर्स, परीक्षा): उपयोगकर्ता का लिखा वैसा ही; बाक़ी सब इस भाषा में (या सूची का English नाम) */
  { const UV = Object.keys(HU).map(k => HU[k]).concat([NAME_HI, "सीता देवी"]);
    const LIST = ["student", "jobseeker", "entrepreneur", "center", "workshop", "teacher", "admin", "founder", "regional", "zonal"];
    for (const f of PG.filter(f => LIST.indexOf(f.split("/")[1]) > -1)) {
      const tag = "D " + f.split("/")[1] + " [हिंदी data]";
      try {
        const e = await openH(f, LG), h = await openH(f, "hi");
        UV.forEach(v => { e.userVals.add(v); e.userVals.add(v.trim()[0]); });
        clean(e, tag + " (उपयोगकर्ता का अपना लिखा छोड़कर)");
        const tE = visText(e), tH = visText(h), bad = [];
        UV.forEach(v => { const a = countOf(tH, v), b = countOf(tE, v); if (a !== b) bad.push(v + " (हिंदी में " + a + " बार, " + LG + " में " + b + ")"); });
        ck(tag + " : उपयोगकर्ता का लिखा हर पाठ " + LG + " में भी उतनी ही बार, अक्षर-अक्षर वैसा", bad.length === 0, bad.slice(0, 5).join(" ‖ "));
        if (TERMS) {
          /* (v1.7) पहले से लिखे WhatsApp संदेश: इस भाषा वाला रूप हो, तो उसमें English शब्द नहीं (कोर्स का नाम भी इसी भाषा में); उपयोगकर्ता का लिखा छोड़कर */
          const was = Array.from(e.d.querySelectorAll('a[data-href-' + LG + '^="https://wa.me/"]')), badW = [];
          was.forEach(a => { let t = ""; try { t = decodeURIComponent(String(a.getAttribute("data-href-" + LG)).replace(/^[^?]*\?text=/, "")); } catch (er) { t = "?"; }
            let x = " " + t + " "; Array.from(e.userVals).concat(fixStrings(), UV, ["REPORT-BODY-LINE"]).filter(v => v && v.length > 1).sort((p, q) => q.length - p.length).forEach(v => { x = x.split(v).join(" "); });
            const left = LTM.scan(x, TERMS, null); if (DEV.test(x) || left.length) badW.push(left.join(",") + " ← " + t.slice(0, 70)); });
          if (was.length) ck(tag + " : पहले से लिखे WhatsApp संदेश (" + was.length + ") इसी भाषा में, English शब्द शून्य (कोर्स का नाम भी)", badW.length === 0, badW.slice(0, 3).join(" ‖ "));
          /* (v1.7) पहचान-पत्र: विद्यार्थी चुनने पर कोर्स का नाम इसी भाषा में भरता है */
          const who = e.d.getElementById("idWho"), ss0 = e.d.getElementById("idStuSel");
          if (who && ss0) { who.value = "student"; who.dispatchEvent(new e.w.Event("change", { bubbles: true })); await settle(e);
            const ss = e.d.getElementById("idStuSel");
            if (ss && ss.options.length > 1) { ss.selectedIndex = 1; ss.dispatchEvent(new e.w.Event("change", { bubbles: true })); await settle(e);
              const rv = (e.d.getElementById("idRole") || {}).value || "";
              ck(tag + " : पहचान-पत्र में विद्यार्थी के कोर्स का नाम इसी भाषा में", own(rv) && !DEV.test(rv) && (LI.script === "Latn" ? !LTM.scan(rv, TERMS, null).length : !/[A-Za-z]{3}/.test(rv)), rv); } else if (f.split("/")[1] === "center") ck(tag + " : पहचान-पत्र की विद्यार्थी-सूची भरी", false, "विकल्प " + (ss ? ss.options.length : 0)); }
        }
        if (f.split("/")[1] === "student") {
          /* (v1.7) पैक में नाम-तालिका ("N") हो, तो कोर्स का सहेजा नाम इसी भाषा में; न हो, तो सूची के English नाम में */
          const NMo = x => { try { return e.w.ACS_PANEL_I18N.name(x); } catch (er) { return x; } }, n1 = NMo("Data Entry Operator"), n2 = NMo("Computer Operator");
          ck("D student [हिंदी data] : कोर्स का सहेजा नाम " + (n1 !== "Data Entry Operator" ? "इसी भाषा में (नाम-तालिका से)" : "सूची के English नाम से") + ", हिंदी नाम नहीं बचा", tE.indexOf(n1) > -1 && tE.indexOf(n2) > -1 && !(DVL ? /धान\/चावल/ : /धान/).test(tE) && (!TERMS || (own(n1) && own(n2) && !/Data Entry Operator|Computer Operator/.test(tE))), n1 + " | " + (tE.match(/.{0,40}(धान|कृषि|ऑपरेटर|Operator).{0,40}/) || [""])[0]);
          const eb = e.d.querySelector("[data-exam]");
          if (eb) { click(e, eb); await waitFor(e, () => e.d.getElementById("xmStart"), 4000); await settle(e);
            await P2.startExamWithFace(e, async ok => {   /* (v2.5, E-5b) वेबसाइट की परीक्षा में पहले चेहरे की जाँच (नक़ली कैमरा); वह पन्ना भी इसी भाषा में */
              ck("D परीक्षा (वेबसाइट) : पहले चेहरे की जाँच का पन्ना, एक चेहरा दिखने पर \"आगे\" का बटन खुलता है", ok, (e.d.getElementById("xmState") || {}).textContent || "");
              if (ok) clean(e, "D परीक्षा (वेबसाइट) : चेहरे की जाँच का पन्ना " + LG + " में"); });
            const q = (e.d.querySelector(".xm-q") || {}).textContent || "", ops = Array.from(e.d.querySelectorAll(".xm-opt span")).map(x => x.textContent), ab = Array.from(e.d.querySelectorAll(".xm-opt i")).map(x => x.textContent).join("");
            ck("D परीक्षा : प्रश्न और विकल्प कोर्स की भाषा में, अक्षर-अक्षर वैसे (भाषा-इंजन नहीं छूता); विकल्प के अक्षर A B C D", q.indexOf(HQ[0]) === 0 && ops.join("|") === HQ.slice(1).join("|") && ab === "ABCD", q.slice(0, 80) + " ‖ " + ops.join("|") + " ‖ " + ab);
            HQ.forEach(v => e.userVals.add(v));
            clean(e, "D परीक्षा : परीक्षा के पन्ने पर बाक़ी सब " + LG + " में");
          } else ck("D परीक्षा : परीक्षा का बटन मिला", false, "data-exam नहीं");
        }
        const er = e.errors.concat(h.errors); ck(tag + " : JS-त्रुटि शून्य", er.length === 0, er.slice(0, 3).join(" ‖ "));
        e.dom.window.close(); h.dom.window.close();
      } catch (err) { ck(tag + " : जाँच चली", false, String(err && err.stack || err).slice(0, 500)); }
    } }
  /* (v2.0, Founder का आदेश 17-Nov-2026) Founder का देखने वाला मोड: पट्टी, उसके संदेश और रुके हुए काम का कारण भी इसी भाषा में */
  for (const who of ["center", "student", "teacher"]) { const f = PG.find(x => x === "dashboard/" + who + "/index.html"); if (!f) continue;
    try {
      const e = await P2.openNazar(f, LG, "?nazar=ACS-2026-123456");
      e.w.prompt = () => "x";
      for (const sel of ['[data-k1="abrep"]', '[data-k1="acc"]', '[data-nz="list"]', '[data-k1="att"]', '[data-k1="attsave"]', '[data-k1="attall"]', '[data-k1="attsave"]', '[data-k1="wk"]', '[data-k1="wknew"]', '[data-k1="wksave"]', '[data-k1="wkopen"]', '[data-k1="wkmark"]', '[data-k1="pg"]', '[data-k1="nt"]', '[data-k1="ntsend"]']) { const b = e.d.querySelector(sel); if (b) { click(e, b); await settle(e); await settle(e); } }   /* (v2.1) हाज़िरी: अधूरी, फिर पूरी */
      ck("N " + who + " : देखने के मोड की पट्टी दिखी", !!e.d.getElementById("nazarBar") && e.d.getElementById("nazarBar").textContent.indexOf("ACS-2026-123456") > -1);
      clean(e, "N " + who + " (देखने का मोड)");
      e.dom.window.close();
      const o = await P2.openNazar(f, LG, "?nazar=ACS-2026-000009", { oldServer: true });   /* दूसरी भूमिका का खाता + पुराना server: दोनों के वाक्य */
      clean(o, "N " + who + " (देखने का मोड: नमूना-रूप, ग़लत खाता)");
      o.dom.window.close();
    } catch (err) { ck("N " + who + " : देखने के मोड की जाँच चली", false, String(err && err.stack || err).slice(0, 400)); } }
  /* सहेजा हुआ कोर्स-नाम, जब कोर्स-सूची अभी आई ही न हो (सिर्फ़ "मेरा केंद्र" खोला): इस भाषा के पैनल में सूची अपने-आप मँगाई जाए और नाम ठीक हो */
  for (const f of PG.filter(f => f.split("/")[1] === "student")) {
    try {
      const e = await openH(f, LG, undefined, ["pnl-myctr"]);
      const pn = e.d.getElementById("pnl-myctr");
      await waitFor(e, () => { let x = "Data Entry Operator"; try { x = e.w.ACS_PANEL_I18N.name(x); } catch (er) {} return pn.textContent.indexOf(x) > -1; }, 5000); await settle(e);
      { let nD = "Data Entry Operator"; try { nD = e.w.ACS_PANEL_I18N.name(nD); } catch (er) {}
        ck("D student : सिर्फ़ \"मेरा केंद्र\" खोलने पर भी सहेजा कोर्स-नाम " + (TERMS ? "इसी भाषा में" : "सूची के English नाम में") + " (कोर्स-सूची अपने-आप मँगाई गई)", pn.textContent.indexOf(nD) > -1 && ((DVL && /डेटा एंट्री/.test(nD)) || !/डेटा एंट्री/.test(pn.textContent)) && (!TERMS || (own(nD) && !/Data Entry Operator/.test(pn.textContent))), (pn.textContent.match(/.{0,50}(डेटा|Data Entry).{0,50}/) || [nD + " नहीं मिला"])[0]); }
      e.dom.window.close();
    } catch (err) { ck(f + " : कोर्स-नाम जाँच चली", false, String(err && err.stack || err).slice(0, 300)); }
  }
  /* (E3) काग़ज़: इस भाषा के पैनल में प्रमाणपत्र और पहले से लिखे संदेश (WhatsApp आदि) ठीक वही जो English पैनल में; देवनागरी शून्य।
     आधा अनूदित काग़ज़ कभी नहीं: या पूरा English (अभी), या इस भाषा वाला (अगली खेप)। */
  for (const f of PG.filter(f => f.split("/")[1] === "student")) {
    try {
      const k = await openDoc(f, LG), h = await openDoc(f, "en");
      const okK = await certClick(k), okH = await certClick(h);
      const tK = k.canvasText.map(z => z.t), tH = h.canvasText.map(z => z.t);
      const DC = (k.w.ACS_PANEL_PACKS[LG] || {}).C || null, TRK = t => k.w.ACS_PANEL_I18N.tr(t), FILL = (t, o) => t.replace(/\{([a-z]+)\}/g, (m, q) => (q in o) ? o[q] : m);
      if (DC) {
        /* (v1.5) इस भाषा + English वाला प्रमाणपत्र। पाठ दो बार लिखा जाता है (पहले नापने के लिए अलग canvas पर, फिर असली पर): दोनों दौर एक-जैसे होने चाहिए */
        const core = tK.filter(t => t !== "ACS · FFGPMT");   /* पीछे की हल्की छाप (watermark) असली canvas पर एक ही बार लिखी जाती है */
        const half = core.length / 2, t1 = core.slice(0, half), t2 = core.slice(half), J = " " + t2.join(" ") + " ", cnt = t => t2.filter(z => z === t).length;
        const fixed = ["ऑनलाइन कोर्स-पूर्णता प्रमाणपत्र", "प्रमाणित किया जाता है कि", "हम इनके उज्ज्वल भविष्य की कामना करते हैं।", "प्रमाणपत्र नं / Certificate No", "स्कैन कर सत्यापित करें", "प्राधिकृत हस्ताक्षर", "प्रधान ट्रस्टी, FFGPMT", "130 भाषा में, गाँव से ग्लोबल साउथ तक!", "फ़्रीडम फ़ाइटर गंगाधर प्रसाद मेमोरियल ट्रस्ट", "मुख्यालय / Head Office: ACS Building, Vidyarthi Nagar, Karua-Javahartola Road, Chautham, Khagaria, Bihar - 851201"];
        const missF = fixed.filter(z => !own(TRK(z)) || cnt(TRK(z)) < 1), enL = ["Applied Computer School®", "Online Course Completion Certificate", "We wish him/her a bright future.", "Scan to verify", "Authorized Signatory", "Chief Trustee, FFGPMT", "ISO 9001:2015  |  UDYAM-BR-17-0000507  |  Trademark App. 6167674", DC.cert_details], missE = enL.filter(z => cnt(z) !== 1);
        const sent = DC.cert_sentence.split(/\{[a-z]+\}/).map(z => z.trim()).filter(Boolean), missS = sent.filter(z => J.indexOf(" " + z.split(" ")[0] + " ") < 0 && J.indexOf(z.split(" ")[0]) < 0);
        ck("D student : प्रमाणपत्र इस भाषा + English में (" + half + " पंक्तियाँ): हर पक्की पंक्ति इसी भाषा की, नीचे English पंक्तियाँ, वाक्य साँचे से भरा ({खाना} नहीं बचा), देवनागरी शून्य, फ़ाइल सहेजी",
          okK && okH && half > 30 && Number.isInteger(half) && JSON.stringify(t1) === JSON.stringify(t2) && !tK.some(t => DEV.test(t)) && !tK.some(t => /[{}]/.test(t)) && missF.length === 0 && missE.length === 0 && missS.length === 0 &&
          J.indexOf(" has passed the online examination for ") > -1 && t2.filter(own).length >= (/^(ja|th)$/.test(LG) ? 12 : 20) /* जापानी और थाई में शब्दों के बीच जगह नहीं होती, इसलिए टुकड़े कम */ && k.saved.length === 1 && k.saved[0] === h.saved[0] && !!k.saved[0],
          "बटन " + okK + "/" + okH + " · पंक्तियाँ " + core.length + " (छाप " + (tK.length - core.length) + ") · इस भाषा की पंक्तियाँ: " + t2.filter(own).length + " · फ़ाइल: " + k.saved.join(",") + " / " + h.saved.join(",") + " · दोनों दौर एक-जैसे: " + (JSON.stringify(t1) === JSON.stringify(t2)) + " · पक्की पंक्तियाँ नहीं मिलीं: " + missF.concat(missE, missS).slice(0, 4).join(" | ") + " · " + tK.filter(t => DEV.test(t) || /[{}]/.test(t)).slice(0, 2).join(" | "));
        const want = [FILL(DC.cert_issued, { issued: "", valid: "" }).split(" ")[0]], dts = t2.filter(z => /^\d{1,2}$/.test(z)).length;
        ck("D student : प्रमाणपत्र पर परीक्षा की तिथि इसी भाषा के महीने के साथ, और जारी-पंक्ति इसी भाषा में", ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"].some(m => own(TRK(m)) && (J.indexOf(" " + TRK(m) + " ") > -1 || (LG === "uz" && J.indexOf("-" + TRK(m) + " ") > -1) || (LG === "ja" && J.indexOf("年" + TRK(m)) > -1))) && J.indexOf(want[0]) > -1 && (dts >= 1 || (LG === "ja" && /年\d{1,2}月\d{1,2}日/.test(J))), J.slice(0, 400));
        ck("D student : English पैनल का प्रमाणपत्र सिर्फ़ English में (इस भाषा का एक भी अक्षर नहीं), पहले जैसा", tH.length > 30 && !tH.some(ownX) && !tH.some(t => DEV.test(t)) && tH.indexOf("This is to certify that") > -1, tH.filter(ownX).slice(0, 2).join(" | "));
        /* करियर रिपोर्ट की जाँच-पंक्ति: पन्ने पर, छपाई में, WhatsApp के संदेश में */
        const wantNo = FILL(DC.report_valid, { no: "ACS-R-2026-0007", date: "12.11.2031" }), noEl = k.d.getElementById("apt-old-no");
        ck("D student : रिपोर्ट-नंबर की पंक्ति पन्ने पर इसी भाषा में (साँचे से भरी)", !!noEl && noEl.textContent === wantNo && own(noEl.textContent) && !DEV.test(noEl.textContent), noEl && noEl.textContent);
        k.printed.length = 0; click(k, k.d.getElementById("apt-old-print")); await settle(k);
        ck("D student : सहेजी रिपोर्ट की छपाई में वही पंक्ति इसी भाषा में; रिपोर्ट का अपना पाठ जैसा है वैसा", k.printed.length === 1 && k.printed[0].indexOf("REPORT-BODY-LINE\n" + wantNo) > -1 && !DEV.test(k.printed[0]) && k.printed[0].indexOf("Report number") < 0, (k.printed[0] || "").slice(0, 200));
        const waA = k.d.getElementById("apt-old-wa");
        ck("D student : रिपोर्ट का WhatsApp संदेश भी इसी भाषा की पंक्ति के साथ", !!waA && decText(waA.getAttribute("href")).indexOf("REPORT-BODY-LINE\n" + wantNo) > -1 && !DEV.test(decText(waA.getAttribute("href"))), waA && decText(waA.getAttribute("href")).slice(0, 200));
      } else
      if (ck("D student : (E3) प्रमाणपत्र इस भाषा के पैनल में ठीक वही जो English पैनल में (" + tH.length + " पंक्तियाँ), देवनागरी शून्य, फ़ाइल सहेजी", okK && okH && tH.length > 30 && JSON.stringify(tK) === JSON.stringify(tH) && !tK.some(t => DEV.test(t)) && k.saved[0] === h.saved[0] && !!k.saved[0], "बटन " + okK + "/" + okH + " · पंक्तियाँ " + tK.length + "/" + tH.length + " · " + firstDiff(tK, tH) + " · " + tK.filter(t => DEV.test(t)).slice(0, 2).join(" | "))) { HOLES.E3++; HOLES.certEn = true; }
      /* पहले से लिखे संदेश (WhatsApp) इसी भाषा में; करियर टेस्ट की कड़ी इसी भाषा के पन्ने पर; बाक़ी कड़ियाँ वही जो English पैनल में */
      const OWNP = (k.w.ACS_PANEL_PACKS[LG] || {}).P || {}, hk = docLinks(k).map(a => a.getAttribute("href")), hh = docLinks(h).map(a => a.getAttribute("href"));
      const wa = hk.filter(x => /wa\.me/.test(x)).map(decText), waE = hh.filter(x => /wa\.me/.test(x)).map(decText);
      ck("D student : WhatsApp के पहले से लिखे संदेश इसी भाषा में (जिनका पक्का वाक्य पैक में है; रिपोर्ट का पाठ और बिना-संदेश की कड़ी English पैनल जैसी), देवनागरी शून्य", wa.length > 0 && wa.length === waE.length && wa.every((t, i) => !DEV.test(t.split(NAME_HI.trim()).join("")) && (LATN || (ownX(t) ? t !== waE[i] : t === waE[i]))) && (LATN ? wa.filter((t, i) => t !== waE[i]) : wa.filter(ownX)).length >= 2, "इसी भाषा में " + wa.filter(ownX).length + " / " + wa.length + " · " + wa.filter((t, i) => DEV.test(t.split(NAME_HI.trim()).join("")) || (!ownX(t) && t !== waE[i])).slice(0, 2).join(" | "));
      const ap = hk.filter(x => /aptitude-test\.html/.test(x)), want = OWNP["/en/aptitude-test.html"];
      ck("D student : करियर टेस्ट की कड़ियाँ (" + ap.length + ") इसी भाषा के टेस्ट-पन्ने पर (" + (want || "पन्ना नहीं: English") + "), लौटने का पता साथ", ap.length > 0 && ap.every(x => x.indexOf(want || "/en/aptitude-test.html") === 0) && ap.some(x => /\?back=/.test(x)), ap.join(" , "));
      const rest = x => x.filter(y => !/wa\.me|aptitude-test\.html/.test(y));
      ck("D student : बाक़ी काग़ज़-कड़ियाँ ठीक वही जो English पैनल में", JSON.stringify(rest(hk)) === JSON.stringify(rest(hh)), firstDiff(rest(hk), rest(hh)));
      click(k, k.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(k); await settle(k);
      { const back = docLinks(k).map(a => a.getAttribute("href")), h0 = await openDoc(f, "hi"), hi0 = docLinks(h0).map(a => a.getAttribute("href")); h0.dom.window.close();
        ck("D student : हिंदी पर लौटने पर सब काग़ज़-कड़ियाँ हिंदी वाली (सीधे हिंदी में खोले पन्ने जैसी)", JSON.stringify(back) === JSON.stringify(hi0), firstDiff(back, hi0)); }
      if (DC) { /* (v1.5) हिंदी पर लौटने पर: रिपोर्ट की पंक्ति, छपाई और प्रमाणपत्र फिर हिंदी वाले */
        const noEl = k.d.getElementById("apt-old-no"); k.printed.length = 0; click(k, k.d.getElementById("apt-old-print")); await settle(k);
        const okC = await certClick(k), tB = k.canvasText.map(z => z.t);
        ck("D student : हिंदी पर लौटने पर रिपोर्ट की पंक्ति, छपाई और प्रमाणपत्र फिर हिंदी वाले (इस भाषा का अक्षर नहीं)", !!noEl && /रिपोर्ट नंबर: ACS-R-2026-0007/.test(noEl.textContent) && !ownL(noEl.textContent) && k.printed.length === 1 && /रिपोर्ट नंबर: ACS-R-2026-0007/.test(k.printed[0]) && !ownL(k.printed[0]) &&
          okC && tB.indexOf("प्रमाणित किया जाता है कि") > -1 && !tB.some(ownL), (noEl && noEl.textContent) + " | " + (k.printed[0] || "").slice(0, 80) + " | " + tB.filter(ownL).slice(0, 2).join(","));
        click(k, k.d.querySelector('#acsPanelLangBar option[data-plang="' + LG + '"]')); await waitFor(k, () => k.w.ACS_PANEL_I18N.active && k.w.ACS_PANEL_I18N.lang() === LG, 3000); await settle(k); await settle(k);
        const noEl2 = k.d.getElementById("apt-old-no");
        ck("D student : फिर इस भाषा पर: रिपोर्ट की पंक्ति फिर इसी भाषा में", !!noEl2 && own(noEl2.textContent) && !DEV.test(noEl2.textContent), noEl2 && noEl2.textContent);
        /* server का जवाब देर से आए: तब रिपोर्ट का खाना भाषा चालू होने के बाद बनता है (असली फ़ोन पर यही आम क्रम है)। पंक्ति तब भी इसी भाषा में; अवधि पूरी हो चुकी हो, तो उसी का साँचा */
        const k2 = await openDoc(f, LG, null, { reportNumber: () => new Promise(r => setTimeout(() => r({ found: true, reportNo: "ACS-R-2026-0007", status: "expired", validUntil: "2031-11-12" }), 900)) });
        await waitFor(k2, () => k2.d.getElementById("apt-old-no"), 8000); await settle(k2); await settle(k2);
        const noEl3 = k2.d.getElementById("apt-old-no"), wantX = FILL(DC.report_expired, { no: "ACS-R-2026-0007", date: "12.11.2031" }), wa3 = k2.d.getElementById("apt-old-wa");
        k2.printed.length = 0; if (k2.d.getElementById("apt-old-print")) click(k2, k2.d.getElementById("apt-old-print")); await settle(k2);
        ck("D student : server का जवाब देर से आए (भाषा पहले से चालू): रिपोर्ट की पंक्ति तब भी इसी भाषा में (पन्ना, छपाई, WhatsApp); अवधि पूरी हो चुकी हो, तो \"अवधि पूरी\" वाला साँचा",
          !!noEl3 && noEl3.textContent === wantX && own(wantX) && wantX !== FILL(DC.report_valid, { no: "ACS-R-2026-0007", date: "12.11.2031" }) && !!wa3 && decText(wa3.getAttribute("href")).indexOf("REPORT-BODY-LINE\n" + wantX) > -1 && k2.printed.length === 1 && k2.printed[0].indexOf("REPORT-BODY-LINE\n" + wantX) > -1 && !DEV.test(k2.printed[0]),
          (noEl3 && noEl3.textContent) + " | " + (k2.printed[0] || "").slice(0, 60));
        noErr(k2, "D student रिपोर्ट (देर से)"); k2.dom.window.close(); }
      noErr(k, "D student काग़ज़"); [k, h].forEach(x => x.dom.window.close());
    } catch (e) { ck(f + " : काग़ज़-जाँच चली", false, String(e && e.stack || e).slice(0, 300)); }
  }
  /* (E1) dashboard की नियम-कड़ी: English नियम-पत्र पर (जिन पन्नों में data-href-en है); हिंदी पर लौटने पर हिंदी पत्र पर */
  for (const f of PG.filter(f => ["teacher", "student", "center"].indexOf(f.split("/")[1]) > -1)) {
    try {
      const c = await openDash(f, "base", LG); await openAll(c);
      const as = Array.from(c.d.querySelectorAll('a[data-href-en*="rules-consent"]'));
      ck("D " + f.split("/")[1] + " : नियम-पत्र की कड़ी इस भाषा के पत्र पर (वह न बना हो, तो English पत्र पर) (" + as.length + ")", as.length > 0 && as.every(a => { const m = /^\/en\/(rules-consent-[a-z-]+\.html)$/.exec(a.getAttribute("data-href-en") || ""); return !!m && a.getAttribute("href") === "/" + RLG(m[1]) + "/" + m[1]; }), as.map(a => a.getAttribute("href")).join(","));
      click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(c); await settle(c);
      ck("D " + f.split("/")[1] + " : हिंदी पर लौटने पर नियम-पत्र की कड़ी हिंदी पत्र पर", as.length > 0 && as.every(a => /^\/rules-consent-/.test(a.getAttribute("href"))), as.map(a => a.getAttribute("href")).join(","));
      c.dom.window.close();
    } catch (e) { ck(f + " : नियम-कड़ी जाँच चली", false, String(e && e.stack || e).slice(0, 300)); }
  }
  /* उपयोगकर्ता का नाम जिसके शब्द पैक में भी हैं: नाम वैसा ही रहे */
  for (const f of PG.filter(f => ["student", "admin"].indexOf(f.split("/")[1]) > -1)) {
    try {
      const info = P2.pageInfo(f), data = P2.fixture(info, "base"); data.registrations.r1.name_local = "संगीत माली"; if (data.teams.u1) data.teams.u1.name_local = "संगीत माली";
      const c = await openPage(f, { transform: P2.dashTransform, urlPath: "/" + f.replace(/index\.html$/, ""), ls: LS(), expect: LG, handlers: Object.assign({}, P2.HANDLERS), fb: P2.makeFB(data, { uid: "u1", email: "ram@example.com" }) });
      await openAll(c);
      const who = c.d.getElementById("tbWho").textContent, pn = c.d.getElementById("pName").textContent;
      ck("D " + f.split("/")[1] + " : उपयोगकर्ता का नाम इस भाषा में भी वैसा ही (\"संगीत माली\")", who.indexOf("संगीत माली") > -1 && pn.indexOf("संगीत माली") > -1, who + " | " + pn);
      c.dom.window.close();
    } catch (e) { ck(f + " : नाम-जाँच चली", false, String(e && e.stack || e).slice(0, 300)); }
  }
  /* server के संदेश असली dashboard में; फिर हिंदी पर लौटकर मूल वापस */
  for (const f of PG.filter(f => ["student", "admin"].indexOf(f.split("/")[1]) > -1)) {
    try {
      const SM = JSON.parse(rd("generator/data/panel_i18n/server_msgs.json")).msgs.map(x => x.hi), fill = t => t.replace(/\{(\d+)\}/g, (_, d) => "X" + d + "7");
      const c = await openDash(f, "base", LG), tag = "D " + f.split("/")[1];
      await waitFor(c, () => !c.d.getElementById("appView").classList.contains("hidden"), 6000); await settle(c);
      const box = c.d.createElement("div"), want = [];
      SM.forEach((m, i) => { const p = c.d.createElement("p"), t = (i % 2 ? "नहीं हुआ: " : "") + fill(m); want.push(t); p.textContent = t; box.appendChild(p); });
      c.d.getElementById("appView").appendChild(box); await settle(c); await settle(c);
      const left = Array.from(box.children).map(p => p.textContent).filter(t => DEV.test(t));
      ck(tag + " : server के " + SM.length + " संदेश dashboard में " + LG, SM.length > 250 && left.length === 0, left.length + " बचे: " + left.slice(0, 4).join(" ‖ "));
      c.dialogs.length = 0; SM.forEach(m => c.w.alert("काम पूरा नहीं हुआ: " + fill(m)));
      const dl = c.dialogs.filter(x => DEV.test(x));
      ck(tag + " : server के संदेश संदेश-डिब्बे में " + LG + " (" + c.dialogs.length + ")", c.dialogs.length === SM.length && dl.length === 0, dl.slice(0, 3).join(" ‖ "));
      click(c, c.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(c); await settle(c);
      const back = Array.from(box.children).map(p => p.textContent);
      ck(tag + " : हिंदी पर लौटने पर server के संदेश मूल हिंदी में", back.length === want.length && back.every((t, i) => t === want[i]), back.filter((t, i) => t !== want[i]).slice(0, 3).join(" ‖ "));
      c.dom.window.close();
    } catch (e) { ck(f + " : server-संदेश जाँच चली", false, String(e && e.stack || e).slice(0, 300)); }
  }
  /* इस भाषा से हिंदी पर लौटना = ताज़ा हिंदी; और English से आना-जाना */
  for (const f of PG.filter(f => ["student", "center", "admin"].indexOf(f.split("/")[1]) > -1)) {
    try {
      const tag = "D " + f.split("/")[1];
      const hA = await openDash(f, "data", "hi"); await openAll(hA);
      const e = await openDash(f, "data", LG); await openAll(e);
      click(e, e.d.querySelector('#acsPanelLangBar option[data-plang="en"]')); await waitFor(e, () => e.w.ACS_PANEL_I18N.lang() === "en"); await settle(e); await settle(e); await settle(e);
      [NAME_HI, "सीता देवी"].forEach(v => { e.userVals.add(v); e.userVals.add(v.trim()[0]); });
      [HU.bnr, HU.cls, HU.bnrNew, HU.bnrWhy].forEach(v => e.userVals.add(v));
      { const L = leaks(e); ck(tag + " : " + LG + " → English: देवनागरी शून्य", L.length === 0, L.slice(0, 5).join(" ‖ ")); }
      click(e, e.d.querySelector('#acsPanelLangBar option[data-plang="' + LG + '"]')); await waitFor(e, () => e.w.ACS_PANEL_I18N.lang() === LG); await settle(e); await settle(e); await settle(e);
      clean(e, tag + " : English → " + LG);
      click(e, e.d.querySelector('#acsPanelLangBar option[data-plang="hi"]')); await settle(e); await settle(e);
      const bE = bodyText(e), bH = bodyText(hA); let di = 0; while (di < bE.length && bE[di] === bH[di]) di++;
      ck(tag + " : " + LG + " → English → " + LG + " → हिंदी = बिल्कुल ताज़ा हिंदी", bE === bH && e.d.title === hA.d.title, "पहला फ़र्क़: …" + bE.slice(Math.max(0, di - 120), di + 160) + "…  ‖  …" + bH.slice(Math.max(0, di - 120), di + 160) + "…");
      [hA, e].forEach(x => x.dom.window.close());
    } catch (e) { ck(f + " : भाषा-बदल जाँच चली", false, String(e && e.stack || e).slice(0, 300)); }
  }
}

(async function main() {
  try {
    if (!ONLY || ONLY === "static") staticSuite();
    if (!ONLY || ONLY === "login") await loginSuite();
    if (!ONLY || ONLY === "guide") await guideSuite();
    if (!ONLY || ONLY === "join") await joinSuite();
    if (!ONLY || ONLY === "dash") await dashSuite();
  } catch (e) { ck("robot बीच में रुका", false, e && e.stack); }
  /* (v1.9, बांग्ला ब-2क) सब नियम-पत्र इस भाषा में बन चुके हों, तो सामान्य रास्ते पर English नियम-पत्र एक बार भी नहीं दिखना चाहिए */
  { const HIFA = fs.readdirSync(ROOT).filter(f => /^rules-consent-[a-z-]+\.html$/.test(f));
    if (HIFA.length && HIFA.every(OWNR)) ck("SR9 सब नियम-पत्र इस भाषा में बने हैं: सामान्य रास्ते पर English नियम-पत्र एक बार भी नहीं दिखा (E1 = 0, E2 = 0)", HOLES.E1 === 0 && HOLES.E2 === 0, "E1 " + HOLES.E1 + " · E2 " + HOLES.E2); }
  if (process.env.ACS_EINV) fs.writeFileSync(process.env.ACS_EINV, Array.from(EINV.entries()).map(([k, v]) => v.length + "\t" + Array.from(new Set(v)).slice(0, 4).join(",") + "\t" + k).sort().join("\n") + "\n");
  if (process.env.ACS_INV) fs.writeFileSync(process.env.ACS_INV, Array.from(INV.entries()).map(([k, v]) => v.length + "\t" + Array.from(new Set(v)).slice(0, 6).join(",") + "\t" + k).sort().join("\n") + "\n");
  console.log("\nजाँचें: पास " + pass + " · FAIL " + fail + " · समय " + Math.round((Date.now() - t0) / 1000) + " सेकंड");
  if (JSDOM_RACE) console.log("(जानकारी) jsdom की बंद खिड़की वाली दौड़ " + JSDOM_RACE + " बार हुई और छोड़ी गई (जाँच का औज़ार; पन्ने का code नहीं)");
  console.log("अभी English में (इस भाषा के अपने रूप बनने तक): E1 नियम-पत्र " + HOLES.E1 + " बार देखा · E2 परदे की नियम-पत्र कड़ी " + HOLES.E2 + " · E3 " + (HOLES.certEn ? "प्रमाणपत्र, " : "") + "बिना अपने रूप वाले मेनू-पन्ने " + HOLES.E3);
  if (TERMS) console.log("जगह के नाम जो data में सिर्फ़ रोमन में हैं (विदेश के राज्य, कुछ राज्यों के जिले; हिंदी पैनल में भी रोमन में): " + PLACES.size + " देखे गए");
  console.log(fail ? "⛔ dev_panel_lang_check (" + LG + ") रुका" : "🏁 dev_panel_lang_check v2.5 : पैनल " + LG + " (" + LI.hi + ") पास");
  process.exit(fail ? 1 : 0);
})();
