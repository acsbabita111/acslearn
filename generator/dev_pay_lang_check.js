#!/usr/bin/env node
/* ============================================================
   dev_pay_lang_check.js v1.2 (18-Dec-2026; v1.1 16-Dec-2026; v1.0 10-Dec-2026) : पैनल का भुगतान-द्वार, सब 14 भाषाओं में
   v1.2 (server zip v1.13; Founder के फ़ैसले 18-Dec 01:34 और 01:47): B1 से O1 भुगतान वाले दौर में चलते हैं (ACS_PAY_START_MS = 1,
        dashboard.js v6.65.0 का PAY_FROM_MS)। नए: F1 मुफ़्त दौर में बैज का बटन (कोई order नहीं, Razorpay नहीं, संदेश उसी भाषा में);
        F2 मुफ़्त दौर में कोर्स-प्रमाणपत्र ("मुफ़्त लें": freeOk: 1, Razorpay नहीं, नंबर उसी भाषा के संदेश में; अवधि-विस्तार का बटन नहीं);
        D1 बैज ख़त्म (certList dl: false): Download नहीं, "🔒" और संदेश उसी भाषा में; D5 पैसा-वापस (refunded): "↩️", कोई बटन नहीं।
        पुराना होल बंद: उम्र-प्रमाण के पॉप-अप (badge-popup.js) के आने के बाद B1 से B8 हर भाषा में FAIL थे (robot पॉप-अप में रुक जाता था)।
        अब पॉप-अप का नतीजा नक़ली है; पॉप-अप की अपनी जाँच अलग robot में।
   v1.1 (Founder, 16-Dec-2026 फ़ीस-नियम: हर परीक्षा मुफ़्त): परीक्षा के ₹100 चांस की Razorpay खिड़की (exam-session.js)
        हटी, इसलिए स्थिर जाँच में खिड़कियाँ कम से कम 6 (पहले 7)। बाक़ी जाँचें वैसी ही।
   Founder का आदेश (10-Dec-2026): "सभी 14 भाषा पेमेंट गेट सही है ? सभी को चेक करो।"
   असली पन्ने jsdom में, असली assets/dashboard.js (नक़ली Firebase, नक़ली server, नक़ली Razorpay)।
   हर भाषा में हर भुगतान का पूरा रास्ता चलता है:
     B1 Verified Badge (नौकरी-इच्छुक): पुष्टि → order → Razorpay → हस्ताक्षर की जाँच → सफल
     B2 बैज, उम्र-fee के साथ (शिक्षक)        B3 Golden Badge, उम्र-छूट (विद्यार्थी)
     B4 सालाना सदस्यता (उद्यमी)              B5 सदस्यता पहले से (₹0, covered)
     B6 Razorpay की खिड़की बंद (रद्द)         B7 भुगतान हुआ पर पुष्टि अटकी       B8 order नहीं बना (server का संदेश)
     C1 कोर्स-प्रमाणपत्र ₹125                 C2 प्रमाणपत्र की अवधि 5 साल बढ़ाना
     O1 शिक्षक का online कोर्स (विद्यार्थी जुड़ता है)
   हर रास्ते में: server के सही function सही क्रम में (order → Razorpay → verify, रक़म browser नहीं भेजता),
   Razorpay की खिड़की को दिया नाम और विवरण, हर संदेश-डिब्बा (alert/confirm) और पन्ने का संदेश:
   हिंदी के अलावा हर भाषा में हिंदी शून्य (देवनागरी भाषा मराठी, नेपाली में "हिंदी बची?" का निशान)।
   हिंदी पैनल में सिर्फ़ रास्ता जाँचा जाता है।
   चलाना (repo-root से): ACS_JSDOM=<jsdom का पता> node generator/dev_pay_lang_check.js [भाषा-कोड ...]
   ============================================================ */
"use strict";
const path = require("path");
const P1 = require("./dev_panel_i18n_check.js"), P2 = require("./dev_panel_dash_check.js");
const { settle, waitFor, click } = P1;
const PL = require("./lib_panel_langs.js"), APTL = require("./lib_apt_langs.js");
const ALL = ["hi", "en", "kn", "bn", "or", "ur", "gu", "ta", "mr", "te", "ml", "as", "pa", "ne", "zh", "es", "ar", "fr", "pt", "ru", "id", "de", "ja", "sd", "fa", "he", "ps", "si", "ms", "tr", "az", "kk", "uz", "vi", "tl", "sw", "ha", "so", "yo", "zu", "am", "ko", "th", "km", "my", "mai", "sa", "gom", "doi", "ks", "mni", "brx", "sat"];
const ARGS = process.argv.slice(2).filter(a => ALL.indexOf(a) > -1), LANGS = ARGS.length ? ARGS : ALL;
let pass = 0, fail = 0; const t0 = Date.now(), FAILS = {};
const PAY_OPEN = "1", PAY_LATER = String(Date.now() + 20 * 86400000);   /* (v1.2) भुगतान वाला दौर / मुफ़्त दौर */
process.env.ACS_PAY_START_MS = PAY_OPEN;
function ck(lg, name, ok, info) { if (ok) pass++; else { fail++; FAILS[lg] = (FAILS[lg] || 0) + 1; console.log("❌ [" + lg + "] " + name + (info ? "\n     " + String(info).slice(0, 700) : "")); } return !!ok; }
let JSDOM_RACE = 0;
process.on("uncaughtException", function (e) {
  const st = String(e && e.stack || e);
  if (e instanceof TypeError && /reading '_location'/.test(st) && /runAnimationFrameCallbacks/.test(st) && /jsdom/.test(st)) { JSDOM_RACE++; return; }
  console.error(st); process.exit(1);
});
/* "हिंदी बची?" हर भाषा के नियम से (dev_panel_lang_check जैसा) */
function hindiTest(lg) {
  if (lg === "en") return s => /[ऀ-ॿ]/.test(String(s));
  const I = PL.info(lg); if (!I) throw new Error("अनजान भाषा " + lg);
  if (I.script === "Deva") return s => !!APTL.hindiMark(lg, String(s));
  const re = PL.devRe(lg); return s => re.test(String(s));
}
const rej = (code, msg) => () => { const e = new Error(msg); e.code = "functions/" + code; throw e; };
const SIG = { razorpay_order_id: "order_T1", razorpay_payment_id: "pay_T1", razorpay_signature: "sig_T1" };
function fakeRz(c, mode) {
  c.rz = [];
  c.w.Razorpay = function (o) { c.rz.push(o); this.open = () => { setTimeout(() => { if (mode === "dismiss") o.modal && o.modal.ondismiss && o.modal.ondismiss(); else o.handler({ razorpay_order_id: o.order_id, razorpay_payment_id: "pay_T1", razorpay_signature: "sig_T1" }); }, 0); }; };
}
const txt = (c, id) => { const e = c.d.getElementById(id); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; };
const callsOf = (c, n) => c.calls.filter(x => x.name === n);
async function goPanelWith(c, sel) {
  await waitFor(c, () => !c.d.getElementById("appView").classList.contains("hidden"), 6000); await settle(c);
  for (const b of Array.from(c.d.querySelectorAll("#sideNav .si"))) {
    click(c, b); await settle(c); await settle(c);
    const el = c.d.querySelector(sel); if (el && el.offsetParent !== undefined && !el.closest(".hidden")) return el;
  }
  return c.d.querySelector(sel);
}
function leakAll(lg, c, msgIds) {
  if (lg === "hi") return [];
  const H = hindiTest(lg), out = [];
  c.dialogs.forEach(m => { if (H(m)) out.push("[संदेश-डिब्बा] " + m.slice(0, 120)); });
  (c.rz || []).forEach(o => { ["name", "description"].forEach(k => { if (o[k] && H(o[k])) out.push("[Razorpay " + k + "] " + o[k]); }); });
  (msgIds || []).forEach(id => { const t = txt(c, id); if (t && H(t)) out.push("[#" + id + "] " + t.slice(0, 120)); });
  return out;
}
const OK = { ok: true, orderId: "order_T1", amount: 30000, currency: "INR", keyId: "rzp_test_x", name: "Applied Computer School" };

/* ---------- बैज (B1 से B8) ---------- */
async function badgeCase(lg, tag, page, orderRes, mode, verifyRes) {
  const c = await P2.openDoc(page, lg, data => { delete data.payments; }, {});
  try {
    c.handlers.createBadgeOrder = typeof orderRes === "function" ? orderRes : () => orderRes;
    c.handlers.verifyBadgePayment = verifyRes || (() => ({ ok: true }));
    c.handlers.sb3ReleaseOrder = () => ({ ok: true });
    /* (v1.2) विद्यार्थी, नौकरी-इच्छुक, उद्यमी: बैज से पहले उम्र-प्रमाण का पॉप-अप (badge-popup.js) खुलता है; उसकी अपनी जाँच अलग है।
       यहाँ भुगतान-द्वार की जाँच है, इसलिए पॉप-अप का "आगे बढ़ें" नक़ली (adult: true)। यही कारण था कि v1.1 में B1 से B8 पुराने पेड़ पर भी FAIL थे। */
    c.w.ACS_BADGE_POPUP = { open: () => Promise.resolve({ adult: true }) };
    const btn = await goPanelWith(c, "#badgeBuyBtn");
    if (!ck(lg, tag + " : बैज का बटन मिला (" + page.split("/")[1] + ")", !!btn)) return;
    c.dialogs.length = 0; c.calls.length = 0; fakeRz(c, mode); c.confirmAnswer = true;
    /* पता में पिन न हो (नौकरी-इच्छुक, शिक्षक): पहले पिन माँगा जाता है; वह संदेश भी इसी भाषा में */
    const pinIn = c.d.getElementById("badgePin");
    const pinRow = c.d.getElementById("badgePinRow");   /* (v1.2) पिन registration में हो तो पिन-खाना छिपा रहता है: तब पिन माँगना ग़लत होता */
    if (pinIn && pinRow && pinRow.style.display === "block" && !/^(student|entrepreneur|employer)$/.test(page.split("/")[1])) {
      click(c, btn); await settle(c); await settle(c);
      const pm = txt(c, "badgeMsg"), H = lg === "hi" ? (() => false) : hindiTest(lg);
      ck(lg, tag + " : पिन न हो तो पिन माँगा गया, order नहीं बना, संदेश इसी भाषा में", callsOf(c, "createBadgeOrder").length === 0 && pm.length > 0 && !H(pm), pm);
      P1.typeIn(c, pinIn, "851201");
    }
    click(c, btn); for (let i = 0; i < 6; i++) await settle(c);
    const co = callsOf(c, "createBadgeOrder").pop(), vv = callsOf(c, "verifyBadgePayment").pop(), msg = txt(c, "badgeMsg");
    ck(lg, tag + " : order में रक़म browser नहीं भेजता", !!co && co.data.amount === undefined && co.data.fee === undefined, JSON.stringify(co && co.data));
    if (mode === "pay") ck(lg, tag + " : Razorpay खुला, फिर हस्ताक्षर की जाँच (verifyBadgePayment)", c.rz.length === 1 && c.rz[0].order_id === "order_T1" && c.rz[0].key === "rzp_test_x" && !!vv && vv.data.razorpay_signature === "sig_T1", JSON.stringify(vv && vv.data));
    if (mode === "dismiss") ck(lg, tag + " : खिड़की बंद = कोई पुष्टि नहीं, order छोड़ा गया", c.rz.length === 1 && !vv && callsOf(c, "sb3ReleaseOrder").length === 1);
    if (mode === "none") ck(lg, tag + " : Razorpay नहीं खुला", c.rz.length === 0 && !vv);
    ck(lg, tag + " : पन्ने पर नतीजे का संदेश दिखा", msg.length > 0, "ख़ाली");
    const L = leakAll(lg, c, ["badgeMsg", "badgeStatus"]);
    ck(lg, tag + " : हिंदी शून्य (संदेश-डिब्बे, Razorpay का नाम और विवरण, पन्ने का संदेश)", L.length === 0, L.join("  ‖  "));
    ck(lg, tag + " : JS-त्रुटि शून्य", c.errors.length === 0, c.errors.slice(0, 3).join(" ‖ "));
  } finally { c.dom.window.close(); }
}
/* ---------- कोर्स-प्रमाणपत्र (C1) ---------- */
async function certCase(lg) {
  const tag = "C1 कोर्स-प्रमाणपत्र ₹125";
  const c = await P2.openDoc("dashboard/student/index.html", lg, data => { delete data.certificates; }, { certList: () => ({ certs: [], guardian: null }) });
  try {
    c.handlers.createCourseCertOrder = () => ({ ok: true, orderId: "order_T1", amount: 12500, keyId: "rzp_test_x" });
    c.handlers.verifyCourseCertPayment = () => ({ ok: true, certNo: "ACS-C-2026-0009" });
    const btn = c.d.querySelector("[data-cert]") || await goPanelWith(c, "[data-cert]");
    if (!ck(lg, tag + " : \"लें ₹125\" का बटन मिला", !!btn)) return;
    c.dialogs.length = 0; c.calls.length = 0; fakeRz(c, "pay"); c.confirmAnswer = true;
    click(c, btn); for (let i = 0; i < 6; i++) await settle(c);
    const co = callsOf(c, "createCourseCertOrder").pop(), vv = callsOf(c, "verifyCourseCertPayment").pop();
    ck(lg, tag + " : पुष्टि (फ़ीस वापस नहीं होती) → order → Razorpay → verify → प्रमाणपत्र का नंबर", c.dialogs.length >= 2 && !!co && co.data.amount === undefined && c.rz.length === 1 && !!vv && vv.data.signature === "sig_T1" && c.dialogs.some(m => m.indexOf("ACS-C-2026-0009") > -1), c.dialogs.join(" | "));
    const L = leakAll(lg, c, []); ck(lg, tag + " : हिंदी शून्य", L.length === 0, L.join("  ‖  "));
    ck(lg, tag + " : JS-त्रुटि शून्य", c.errors.length === 0, c.errors.slice(0, 3).join(" ‖ "));
  } finally { c.dom.window.close(); }
}
/* ---------- प्रमाणपत्र की अवधि बढ़ाना (C2) ---------- */
const CERT1 = { certNo: "ACS-C-2026-0001", status: "valid", examOn: "2026-11-08", issuedOn: "2026-11-09", validUntil: "2031-11-09", extend: { mode: "before", due: 100000, amount: 100000, credit: 0, newValid: "2036-11-09" } };
async function extCase(lg) {
  const tag = "C2 प्रमाणपत्र की अवधि बढ़ाना";
  const c = await P2.openDoc("dashboard/student/index.html", lg, null, { certList: () => ({ certs: [CERT1], guardian: { rel: "mother", name: "सीता देवी" } }) });
  try {
    c.handlers.certExtendOrder = () => ({ ok: true, orderId: "order_T1", amount: 100000, newValid: "2036-11-09", keyId: "rzp_test_x" });
    c.handlers.certExtendVerify = () => ({ ok: true, paid: true, applied: true, validUntil: "2036-11-09" });
    const btn = c.d.querySelector("[data-certext]") || await goPanelWith(c, "[data-certext]");
    if (!ck(lg, tag + " : \"5 साल बढ़ाएँ\" का बटन मिला", !!btn)) return;
    c.dialogs.length = 0; c.calls.length = 0; fakeRz(c, "pay"); c.confirmAnswer = true;
    click(c, btn); for (let i = 0; i < 6; i++) await settle(c);
    const vv = callsOf(c, "certExtendVerify").pop();
    ck(lg, tag + " : पुष्टि → order → Razorpay → verify → नई तिथि", c.rz.length === 1 && !!vv && vv.data.razorpay_signature === "sig_T1" && c.dialogs.length >= 2, c.dialogs.join(" | "));
    const L = leakAll(lg, c, []); ck(lg, tag + " : हिंदी शून्य", L.length === 0, L.join("  ‖  "));
    ck(lg, tag + " : JS-त्रुटि शून्य", c.errors.length === 0, c.errors.slice(0, 3).join(" ‖ "));
  } finally { c.dom.window.close(); }
}
/* ---------- (v1.2) मुफ़्त दौर: F1 बैज, F2 कोर्स-प्रमाणपत्र ---------- */
async function freeBadgeCase(lg) {
  const tag = "F1 मुफ़्त दौर: बैज";
  process.env.ACS_PAY_START_MS = PAY_LATER;
  const c = await P2.openDoc("dashboard/jobseeker/index.html", lg, data => { delete data.payments; }, {});
  process.env.ACS_PAY_START_MS = PAY_OPEN;
  try {
    c.handlers.createBadgeOrder = () => OK;
    const btn = await goPanelWith(c, "#badgeBuyBtn");
    if (!ck(lg, tag + " : बैज का बटन मिला", !!btn)) return;
    c.dialogs.length = 0; c.calls.length = 0; fakeRz(c, "pay");
    const pinIn = c.d.getElementById("badgePin"); if (pinIn) P1.typeIn(c, pinIn, "851201");
    click(c, btn); for (let i = 0; i < 4; i++) await settle(c);
    const msg = txt(c, "badgeMsg"), H = lg === "hi" ? (() => false) : hindiTest(lg);
    ck(lg, tag + " : कोई order नहीं, Razorpay नहीं, पॉप-अप नहीं", callsOf(c, "createBadgeOrder").length === 0 && c.rz.length === 0 && callsOf(c, "submitAgeEvidence").length === 0, JSON.stringify(c.calls.map(x => x.name)));
    ck(lg, tag + " : संदेश में 26 जनवरी 2027 (उसी भाषा में)", msg.length > 0 && /2027/.test(msg) && /26/.test(msg) && !H(msg), msg);
    ck(lg, tag + " : JS-त्रुटि शून्य", c.errors.length === 0, c.errors.slice(0, 3).join(" ‖ "));
  } finally { c.dom.window.close(); }
}
async function freeCertCase(lg) {
  const tag = "F2 मुफ़्त दौर: कोर्स-प्रमाणपत्र";
  process.env.ACS_PAY_START_MS = PAY_LATER;
  const c = await P2.openDoc("dashboard/student/index.html", lg, data => { delete data.certificates; }, { certList: () => ({ certs: [], guardian: null, payOpen: false }) });
  process.env.ACS_PAY_START_MS = PAY_OPEN;
  try {
    c.handlers.createCourseCertOrder = () => ({ ok: true, free: true, certNo: "ACS-CC-2026-F7KQ2M", name: "x", courseName: "y", pct: 80, payFrom: "2027-01-26" });
    const btn = c.d.querySelector("[data-cert]") || await goPanelWith(c, "[data-cert]");
    if (!ck(lg, tag + " : \"मुफ़्त लें\" का बटन मिला", !!btn && !/125/.test(btn.textContent), btn && btn.textContent)) return;
    const H = lg === "hi" ? (() => false) : hindiTest(lg);
    ck(lg, tag + " : बटन का नाम उसी भाषा में", !H(btn.textContent), btn.textContent);
    c.dialogs.length = 0; c.calls.length = 0; fakeRz(c, "pay"); c.confirmAnswer = true;
    click(c, btn); for (let i = 0; i < 6; i++) await settle(c);
    const co = callsOf(c, "createCourseCertOrder").pop();
    ck(lg, tag + " : पुष्टि → freeOk: 1 → नंबर, Razorpay नहीं", !!co && co.data.freeOk === 1 && c.rz.length === 0 && c.dialogs.length >= 2 && c.dialogs.some(d => d.indexOf("ACS-CC-2026-F7KQ2M") > -1) && !callsOf(c, "verifyCourseCertPayment").length, c.dialogs.join(" | "));
    const L = leakAll(lg, c, []); ck(lg, tag + " : हिंदी शून्य", L.length === 0, L.join("  ‖  "));
    ck(lg, tag + " : JS-त्रुटि शून्य", c.errors.length === 0, c.errors.slice(0, 3).join(" ‖ "));
  } finally { c.dom.window.close(); }
}
/* ---------- (v1.2) D1 बैज ख़त्म: Download बंद; D5 पैसा-वापस: अमान्य ---------- */
async function lockCase(lg) {
  const tag = "D1/D5 प्रमाणपत्र: बैज ख़त्म, पैसा-वापस";
  const certs = [Object.assign({}, CERT1, { dl: false })];
  const c = await P2.openDoc("dashboard/student/index.html", lg, null, { certList: () => ({ certs: certs, guardian: { rel: "mother", name: "सीता देवी" }, payOpen: true, canDl: false }) });
  try {
    const btn = c.d.querySelector("[data-certdl]") || await goPanelWith(c, "[data-certdl]");
    if (!ck(lg, tag + " : D1 बटन मिला", !!btn)) return;
    const H = lg === "hi" ? (() => false) : hindiTest(lg);
    ck(lg, tag + " : D1 बटन पर \"🔒\" (Download नहीं), उसी भाषा में", btn.textContent.indexOf("🔒") > -1 && !/Download/.test(btn.textContent) && !H(btn.textContent), btn.textContent);
    c.dialogs.length = 0; c.calls.length = 0; click(c, btn); for (let i = 0; i < 4; i++) await settle(c);
    ck(lg, tag + " : D1 दबाने पर संदेश (₹125 दोबारा नहीं), प्रमाणपत्र नहीं बना", c.dialogs.length === 1 && /125/.test(c.dialogs[0]) && !H(c.dialogs[0]) && !callsOf(c, "examCertPhoto").length, c.dialogs.join(" | "));
    ck(lg, tag + " : JS-त्रुटि शून्य", c.errors.length === 0, c.errors.slice(0, 3).join(" ‖ "));
  } finally { c.dom.window.close(); }
  const c2 = await P2.openDoc("dashboard/student/index.html", lg, null, { certList: () => ({ certs: [Object.assign({}, CERT1, { refunded: true, dl: false })], guardian: null, payOpen: true }) });
  try {
    await goPanelWith(c2, ".lvtrow"); for (let i = 0; i < 3; i++) await settle(c2);
    const cell = Array.from(c2.d.querySelectorAll(".lvmut")).map(x => x.textContent).join(" | ");
    const H = lg === "hi" ? (() => false) : hindiTest(lg);
    ck(lg, tag + " : D5 तालिका में \"↩️\" या \"↪️\", न Download न अवधि बढ़ाना, उसी भाषा में", /↩️|↪️/.test(cell) && !c2.d.querySelector("[data-certdl]") && !c2.d.querySelector("[data-certext]") && !H(cell), cell.slice(0, 200));
    ck(lg, tag + " : D5 JS-त्रुटि शून्य", c2.errors.length === 0, c2.errors.slice(0, 3).join(" ‖ "));
  } finally { c2.dom.window.close(); }
}
/* ---------- शिक्षक का online कोर्स (O1) ---------- */
async function olCase(lg) {
  const tag = "O1 online कोर्स से जुड़ना";
  const c = await P2.openDoc("dashboard/student/index.html", lg, null, P2.OC_HANDLERS);
  try {
    const btn = await goPanelWith(c, '[data-ol="buy"]');
    if (!ck(lg, tag + " : \"जुड़ें\" का बटन मिला", !!btn)) return;
    c.dialogs.length = 0; c.calls.length = 0; fakeRz(c, "pay"); c.confirmAnswer = true;
    click(c, btn); for (let i = 0; i < 6; i++) await settle(c);
    const co = callsOf(c, "createOnlineCourseOrder").pop(), vv = callsOf(c, "verifyOnlineCoursePayment").pop();
    ck(lg, tag + " : पुष्टि → order → Razorpay → verify", !!co && co.data.amount === undefined && c.rz.length === 1 && !!vv && vv.data.razorpay_signature === "sig_T1", JSON.stringify(co && co.data));
    const L = leakAll(lg, c, ["olMsg"]).filter(x => x.indexOf("[Razorpay description]") !== 0);   /* विवरण = शिक्षक का लिखा कोर्स-नाम (उपयोगकर्ता का data) */
    ck(lg, tag + " : हिंदी शून्य (कोर्स का नाम शिक्षक का लिखा, छूट)", L.length === 0, L.join("  ‖  "));
    ck(lg, tag + " : JS-त्रुटि शून्य", c.errors.length === 0, c.errors.slice(0, 3).join(" ‖ "));
  } finally { c.dom.window.close(); }
}

/* ---------- S: स्थिर पहरा: Razorpay को जाने वाला हर नाम और विवरण भाषा-परत से होकर ---------- */
function staticSuite() {
  const fs = require("fs"), ROOT = path.resolve(__dirname, "..");
  const OKV = /^(RZT\(|rzT\(|L\(|String\(o\.title|o\.name\s*\|\||"Applied Computer School"|"ACS"$)/;
  const bad = []; let n = 0;
  for (const f of ["assets/dashboard.js", "assets/exam-session.js", "assets/apt-pay.js"]) {
    const src = fs.readFileSync(path.join(ROOT, f), "utf8"), re = /new\s+window\.Razorpay\(\{/g; let m;
    while ((m = re.exec(src))) {
      n++; const blk = src.slice(m.index, m.index + 700);
      for (const k of ["name", "description"]) {
        const mm = new RegExp("\\b" + k + "\\s*:\\s*([^,\\n]+)").exec(blk);
        if (mm && !OKV.test(mm[1].trim())) bad.push(f + " : " + k + " = " + mm[1].trim().slice(0, 70));
      }
    }
  }
  ck("स्थिर", "Razorpay की हर खिड़की (" + n + ") का नाम और विवरण भाषा-परत (RZT, rzT, L) से, या brand/उपयोगकर्ता का data", n >= 6 && bad.length === 0, bad.join("  ‖  "));
}

(async function main() {
  staticSuite();
  const serverMsg = "इस भूमिका का बैज पहले से सक्रिय या जाँच में है — दोबारा भुगतान ज़रूरी नहीं।";   /* असली server-संदेश (server_msgs.json) */
  for (const lg of LANGS) {
    const s0 = Date.now();
    const cases = [
      () => badgeCase(lg, "B1 Verified Badge", "dashboard/jobseeker/index.html", OK, "pay"),
      () => badgeCase(lg, "B2 बैज + उम्र-fee", "dashboard/teacher/index.html", Object.assign({}, OK, { amount: 33000, baseAmount: 30000, ageFee: 3000 }), "pay"),
      () => badgeCase(lg, "B3 Golden Badge + उम्र-छूट", "dashboard/student/index.html", Object.assign({}, OK, { amount: 15600, baseAmount: 30000, ageFee: -14400 }), "pay"),
      () => badgeCase(lg, "B4 सालाना सदस्यता", "dashboard/entrepreneur/index.html", OK, "pay"),
      () => badgeCase(lg, "B5 सदस्यता पहले से (₹0)", "dashboard/jobseeker/index.html", { ok: true, covered: true }, "none"),
      () => badgeCase(lg, "B6 Razorpay की खिड़की बंद", "dashboard/jobseeker/index.html", OK, "dismiss"),
      () => badgeCase(lg, "B7 पुष्टि अटकी", "dashboard/jobseeker/index.html", OK, "pay", rej("unavailable", "x")),
      () => badgeCase(lg, "B8 order नहीं बना (server का संदेश)", "dashboard/jobseeker/index.html", rej("failed-precondition", serverMsg), "none"),
      () => certCase(lg), () => extCase(lg), () => olCase(lg),
      () => freeBadgeCase(lg), () => freeCertCase(lg), () => lockCase(lg)   /* (v1.2) */
    ];
    for (const f of cases) { try { await f(); } catch (e) { ck(lg, "robot चला", false, String(e && e.stack || e).slice(0, 500)); } }
    console.log("· " + lg + " : " + Math.round((Date.now() - s0) / 1000) + " सेकंड" + (FAILS[lg] ? " · FAIL " + FAILS[lg] : " · पास"));
  }
  console.log("\nजाँचें: पास " + pass + " · FAIL " + fail + " · समय " + Math.round((Date.now() - t0) / 1000) + " सेकंड" + (JSDOM_RACE ? " · jsdom-दौड़ " + JSDOM_RACE : ""));
  if (fail) { console.log("⛔ dev_pay_lang_check v1.2 : FAIL (" + Object.keys(FAILS).map(k => k + " " + FAILS[k]).join(", ") + ")"); process.exit(1); }
  console.log("🏁 dev_pay_lang_check v1.2 : भुगतान-द्वार " + LANGS.length + " भाषाओं में पास");
  process.exit(0);
})();
