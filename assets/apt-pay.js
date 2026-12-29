/* /assets/apt-pay.js : v2.17 (18-Dec-2026, website v1.18, server zip v1.16, ChatGPT ऑडिट 18-Dec v4 का S14, साझा फ़ोन):
   (1) द्वार इंजन को बताता है कि यह किस खाते का जवाब है (r.uid = वही खाता जिसके login से aptGate पूछा गया); इस फ़ोन की
   परीक्षा (localSid) भी उसी खाते के डिब्बे से पूछी जाती है (localSid(uid, जवाब)); "दूसरे फ़ोन पर चलती परीक्षा" वाले कार्ड को
   भी खाता मिलता है। जवाब आने तक खाता बदल गया हो, तो पन्ना दोबारा खुलता है। (2) पन्ना खुला रहते लॉगआउट हो या दूसरा खाता
   login करे, तो पन्ना दोबारा खुलता है: पिछले खाते का नतीजा स्क्रीन पर नहीं रहता। बाक़ी सब वैसा ही।
   पहले: /assets/apt-pay.js : v2.16 (18-Dec-2026, website v1.17, server zip v1.16, ChatGPT ऑडिट 18-Dec v3 का S12): आज की 2 परीक्षाएँ पूरी हों,
   तो द्वार इंजन को सिर्फ़ गिनती (quota) नहीं देता: गिनती के साथ इसी खाते का पिछला नतीजा (last) भी, और aptGate का पूरा
   जवाब भी (showLimit({...quota, last}, r)), ताकि दूसरे फ़ोन पर भी
   "आपका पिछला नतीजा" और रिपोर्ट सेव दिखे। बाक़ी सब वैसा ही।
   पहले: /assets/apt-pay.js : v2.15 (17-Dec-2026, server zip v1.11, ChatGPT संयुक्त ऑडिट v1.10 पर, कमी 04: "पुरानी रसीद" वाले जवाब के आते ही
   यह फ़ाइल मान लेती थी कि संदेश दिख गया; बीच में दूसरी रिपोर्ट खुली, तो संदेश किसी स्क्रीन पर नहीं दिखा और लौटकर पहली बार
   दबाते ही नया ₹125 order बना। अब यह फ़ाइल कोई हामी याद नहीं रखती: saveReport का चौथा हिस्सा opt = { legacyOk, forUid } सिर्फ़
   रिपोर्ट-पन्ने (apt-session.js) के उस अलग बटन से आता है जो संदेश के नीचे दिखता है; legacyOk = उसी पुराने order का नंबर (server
   इसी को मानता है), और सिर्फ़ उसी खाते (forUid) में भेजा जाता है। "पुरानी रसीद" के जवाब में बस यह जुड़ता है कि संदेश किस खाते का है।)
   पहले: v2.14 (17-Dec-2026, server zip v1.10, ChatGPT ऑडिट v1.9 पर: (1) order माँगते समय ही server कहे कि उस order का पैसा
   वापस (refund) हो चुका (code refunded, details.orderId), तो इस फ़ोन में रखी उसी order और इसी खाते की प्रति तुरंत हटती है (पहले सिर्फ़
   इंटरनेट लौटने पर भेजी गई पुष्टि से हटती थी); बाक़ी रिपोर्टें सुरक्षित। (2) server कहे कि इस खाते में पहले का कोई ₹125 रिपोर्ट-भुगतान
   बिना परीक्षा-पहचान के है (code old-receipt), तो उसका संदेश दिखता है (दोबारा पैसा न दें, रसीद के साथ सहायता लें); उसी परीक्षा पर बटन
   फिर दबाने पर पन्ना legacyOk भेजता है और नया order बनता है। पाठ मिलाकर कुछ नहीं जोड़ा जाता)
   पहले: v2.13 (17-Dec-2026, server zip v1.9, ChatGPT ऑडिट v1.8 पर: server कहे कि इस order का पैसा वापस (refund) हो चुका
   (code refunded), तो इस फ़ोन में रखा उस order का पाठ हटता है: उस order पर रिपोर्ट कभी सेव नहीं होगी, इसलिए उसे दोबारा भेजना बेकार है।
   "जाँच" (wait, rzp-down) और Razorpay धीमा (rzp-slow) के संदेश server से आते हैं और इस भाषा में दिखते हैं (apt_srv पैक); उनमें अब
   "अपने-आप दोबारा कोशिश" का कोई वादा नहीं: "एक मिनट बाद इसी बटन से")
   पहले: v2.12 (17-Dec-2026, server zip v1.8, ChatGPT ऑडिट v1.7 पर: (1) लॉगआउट होते ही पिछली रिपोर्ट का छिपा छपाई-हिस्सा
   पन्ने से हटता है; (2) करियर-रिपोर्ट की भुगतान-खिड़की में पंजीकृत नाम "Applied Computer School®" (server भी यही भेजता है))
   पहले: v2.11 (17-Dec-2026, server zip v1.5, ChatGPT ऑडिट: उसी परीक्षा की रिपोर्ट अगले दिन खोली, तो WhatsApp में नई तारीख़ का पाठ गया):
   रिपोर्ट सेव होने पर server वही पाठ लौटाता है जो उस order पर सचमुच सेव है (पहली बार का मूल पाठ); saveReport वही पाठ और orderId देता है।
   एक सेव चल रहा हो और दूसरा दबे, तो चुपचाप रुकता नहीं: code "busy" लौटता है, पन्ना "रुकिए" दिखाता है और बटन फिर खुल जाता है।
   पहले: v2.10 (17-Dec-2026, server zip v1.4, ChatGPT ऑडिट S05 का दूसरा हिस्सा: रिपोर्ट सेव होने पर उसी order का orderId लौटता है;
   रिपोर्ट-नंबर सिर्फ़ उसी order के लिए माँगा जाता है, कभी "सबसे नई रिपोर्ट" का नहीं)
   पहले: v2.9 (17-Dec-2026, server zip v1.3, ChatGPT ऑडिट S05: ₹125 order एक परीक्षा की रिपोर्ट से बँधा, rk)
   पहले: v2.8 (10-Dec-2026, पैनल-ऑडिट v1.1; Founder: "जितने भी त्रुटि पकड़ा चुका है, उसको खतम करने का फूल प्रूफ पैकेज"):
   ग़ैर-हिंदी करियर टेस्ट के पन्ने पर server का त्रुटि-संदेश और "नियम-पत्र की जाँच नहीं हो पाई" वाला परदा अब उसी भाषा में।
   अनुवाद /assets/i18n/apt_srv_<भाषा>.js से (generator/build_apt_srv.js, पैनल की json से बनी); फ़ाइल सिर्फ़ ज़रूरत पड़ने पर आती है।
   server का संदेश सूची में न मिले, तो उसी भाषा का आम वाक्य दिखता है (हिंदी संदेश नहीं)। हिंदी पन्ने का बर्ताव अक्षर-अक्षर वही।
   /assets/apt-pay.js : v2.7 (14-Nov-2026; खेप 4 भाग 2: login होते ही नियम-पत्र की जाँच; server के "rules" वाले जवाब पर सहमति का परदा; परदे की फ़ाइल न लदे तो भी आगे नहीं) · v2.5 (14-Nov-2026; खेप 3-ख भाग 1: reportNumber जुड़ा, बाक़ी सब v2.4 जैसा) · v2.4 (13-Nov-2026)
   Founder के 13-Nov-2026 के नियम: द्वार अब server (aptGate) तय करता है; खंड के प्रश्न aptStart और aptNext से आते हैं;
   परीक्षा पूरी होने की सूचना aptFinish से जाती है। बिना ₹125 के नतीजा server पर नहीं भेजा जाता
   (पुराने saveAptitudeResult और latestAptitudeResult के रास्ते हटाए गए)। login होने पर मुफ़्त झलक छिप जाती है। */
/* ============================================================
   /assets/apt-pay.js — v1.2 (12-Nov-2026: भाषा-परत — संदेश L(…) में; हिंदी का व्यवहार वही)
     v1.1 (₹100/चांस भुगतान-द्वार + नतीजा-server-save)
   v1.1 · 30-Jul-2026 (होल-1, Founder-override v4.0-ख1): saveResult —
   final-submit पर नतीजे का सार खाते में (saveAptitudeResult, मुफ़्त);
   latestResult — नए फ़ोन पर खाते से पिछला नतीजा (latestAptitudeResult)।
   v1.0 · 22-Jul-2026 · मूल भाषा: हिंदी · Founder-निर्णय की अमल-परत
   ------------------------------------------------------------
   नियम:
   - badge-निशान (acs_apt_gate_v1) पहले से सक्रिय हो तो यह स्क्रिप्ट कुछ
     नहीं करती — apt-session.js ख़ुद 'badge' मोड से सीधे खुल चुका होता है।
   - बिना-badge: login ज़रूरी। login वाले का ₹100/चांस-status जाँचो
     (Cloud Function checkAptitudeAttempt) — unused+paid मिले तो सीधे
     unlock('attempt'); न मिले तो buy-card + बटन दिखाओ (apt-session.js से)।
   - ख़रीद-प्रवाह: createAptitudeAttemptOrder → Razorpay checkout →
     verifyAptitudeAttemptPayment → दोबारा-जाँच → unlock('attempt')।
   - रक़म कभी client तय नहीं करता — server (functions/index.js) से आती है।
   - Final-Submit पर apt-session.js ख़ुद window.ACS_APT_PAY.consume() बुलाता
     है (सिर्फ़ attempt-मोड में) — यहीं exposed।
   - गूँगा-fallback निषेध (v2.3): यह स्क्रिप्ट न लोड हो पाए तो apt-session.js
     का अपना 2.5s fallback-timer buy-card दिखा ही देगा — अटका हुआ नहीं रहेगा।
   ============================================================ */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";

/* v1.2 भाषा-परत (12-Nov-2026): संदेश L(…) में। हिंदी पन्ने पर L() वही लौटाता है (व्यवहार वही)।
   दूसरी भाषा के पन्ने पर window.APT_SX[भाषा] से (/assets/apt_session_<भाषा>.js; apt-session.js वाली ही तालिका)।
   ध्यान: server (Cloud Functions) से आया त्रुटि-संदेश जैसा आता है वैसा दिखता है; उसका अनुवाद server-दौर का काम है। */
const APT_PAY_LANG = (typeof window.APT_LANG === "string" && window.APT_LANG) ? window.APT_LANG : "hi";
const APT_PAY_SX = (APT_PAY_LANG !== "hi" && window.APT_SX && window.APT_SX[APT_PAY_LANG]) || null;
function L(s) { return (APT_PAY_SX && Object.prototype.hasOwnProperty.call(APT_PAY_SX, s)) ? APT_PAY_SX[s] : s; }
/* (v2.8) server के संदेश उसी भाषा में: /assets/i18n/apt_srv_<भाषा>.js (D = पूरे वाक्य, T = {0} वाले साँचे)।
   हिंदी पन्ने पर यह कुछ नहीं करता। फ़ाइल पहली ज़रूरत पर ही आती है (पन्ना खुलते ही नहीं)। */
const APT_SRV_ON = APT_PAY_LANG !== "hi";
let APT_SRV_P = null;
function srvPack() { return (window.ACS_APT_SRV && window.ACS_APT_SRV[APT_PAY_LANG]) || null; }
function srvLoad() {
  if (!APT_SRV_ON || srvPack()) return Promise.resolve();
  if (APT_SRV_P) return APT_SRV_P;
  APT_SRV_P = new Promise(function (res) {
    var s = document.createElement("script");
    s.src = "/assets/i18n/apt_srv_" + APT_PAY_LANG + ".js";
    s.onload = function () { res(); };
    s.onerror = function () { APT_SRV_P = null; res(); };
    (document.head || document.body).appendChild(s);
  });
  return APT_SRV_P;
}
const APT_SRV_RX = {};
function srvTr(m) {
  var P = srvPack(), k = String(m == null ? "" : m).trim();
  if (!APT_SRV_ON) return m;
  if (P && Object.prototype.hasOwnProperty.call(P.D, k)) return P.D[k];
  if (P) for (var i = 0; i < P.T.length; i++) {
    var hi = P.T[i][0], r = APT_SRV_RX[hi];
    if (!r) {
      var order = [], parts = hi.split(/\{(\d+)\}/), src = "";
      for (var j = 0; j < parts.length; j++) { if (j % 2) { order.push(parts[j]); src += "([\\s\\S]+?)"; } else src += parts[j].replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
      r = APT_SRV_RX[hi] = { rx: new RegExp("^" + src + "$"), order: order };
    }
    var mm = r.rx.exec(k);
    if (mm) return P.T[i][1].replace(/\{(\d+)\}/g, function (_, n) { var at = r.order.indexOf(n); return at > -1 ? mm[at + 1] : _; });
  }
  /* सूची में नहीं मिला: उसी भाषा का आम वाक्य (हिंदी या server का कच्चा English नहीं) */
  return (P && P.D.__generic) || "There is a problem on our side right now. Try again after a while.";
}
/* Firebase (server) की त्रुटि का संदेश उसी भाषा में; यहाँ बनी (L वाली) त्रुटि जैसी है वैसी */
function srvErr(e) {
  if (!APT_SRV_ON || !e || !/^functions\//.test(String(e.code || ""))) return e;
  var x = new Error(srvTr(e.message || String(e)));
  x.code = e.code; x.details = e.details;
  return x;
}

(function () {
  "use strict";

  var app = initializeApp({
    apiKey: "AIzaSyDlcEqw23EkEGbfFi96lG8e_UsGVjL90Zk",
    authDomain: "ffgpmt-org.firebaseapp.com",
    projectId: "ffgpmt-org",
    storageBucket: "ffgpmt-org.firebasestorage.app",
    messagingSenderId: "446565709235",
    appId: "1:446565709235:web:9ff464d542441b71ca07c6"
  });
  var auth = getAuth(app);
  var functions = getFunctions(app, "https://server-446565709235.asia-south1.run.app");

  function loadRazorpay() {
    return new Promise(function (res, rej) {
      if (window.Razorpay) { res(); return; }
      var s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = function () { res(); };
      s.onerror = function () { rej(new Error(L("भुगतान-पृष्ठ नहीं खुला — network जाँचें"))); };
      document.body.appendChild(s);
    });
  }

  function setMsg(txt, cls) {
    var m = document.getElementById("apt-buy-msg");
    if (m) { m.textContent = txt; m.className = cls || ""; }
  }

  /* server के जवाब की ग़लती को सादे रूप में बदलना */
  function callErr(e) {
    var d = (e && e.details) || {};
    return { message: APT_SRV_ON ? srvTr((e && e.message) || String(e)) : ((e && e.message) || String(e)), code: d.code || "", waitSec: d.waitSec, sid: d.sid, exp: d.exp, quota: d.quota };
  }
  /* (v2.7, खेप 4 भाग 2) नियम-पत्र बदला हो, तो आगे बढ़ने से पहले दोबारा सहमति। परदा साझा फ़ाइल /assets/rules-gate.js में है।
     बिना जाँच आगे नहीं: वह फ़ाइल न लद पाए या उसमें ग़लती आए, तो आगे का काम (then) नहीं चलता;
     पन्ना ढक दिया जाता है, "दोबारा कोशिश करें" और "Logout" के साथ। */
  function rulesFirst(then, again) {
    import("/assets/rules-gate.js" + (again ? "?r=" + Date.now() : "")).then(function (m) {
      return m.rulesGate({ functions: functions, httpsCallable: httpsCallable, logout: rulesOut, pack: APT_SRV_ON ? srvLoad : null });
    }).then(function () { then(); }, function () { rulesBlock(then); });
  }
  function rulesOut() { auth.signOut().then(function () { location.reload(); }, function () { location.reload(); }); }
  function rulesBlock(then) {
    if (APT_SRV_ON) { srvLoad().then(function () { rulesBlockDraw(then); }); return; }
    rulesBlockDraw(then);
  }
  function rulesBlockDraw(then) {
    var ov = document.getElementById("rulesGate");
    if (!ov) {
      ov = document.createElement("div"); ov.id = "rulesGate"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
      ov.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(11,31,58,.96);display:flex;align-items:flex-start;justify-content:center;padding:16px;overflow:auto";
      document.body.appendChild(ov);
    }
    var B = "font-size:20px;padding:12px 18px;margin:8px 8px 0 0;border-radius:10px;border:2px solid #0B1F3A;cursor:pointer;";
    if (APT_SRV_ON) {   /* (v2.8) ग़ैर-हिंदी पन्ना: सिर्फ़ उसी भाषा में (rules-gate.js के परदे वाले वाक्य); पैक न मिले तो English */
      var P = srvPack(), K = function (hi, en) { return (P && P.D[hi]) || en; };
      var es = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
      ov.setAttribute("data-i18n-skip", "1");
      ov.innerHTML = '<div style="background:#fff;color:#0B1F3A;border-radius:14px;max-width:560px;width:100%;padding:20px;margin:24px 0;font-size:18px;line-height:1.7">' +
        '<h2 style="font-size:22px;margin:0 0 8px">' + es(K("📜 नियम-पत्र की स्थिति नहीं जाँची जा सकी", "📜 The rules letter status could not be checked")) + '</h2>' +
        '<p style="margin:0 0 6px">' + es(K("इंटरनेट देखकर दोबारा कोशिश करें।", "Check the internet and try again.")) + '</p>' +
        '<button id="rulesBlockRetry" type="button" style="' + B + 'background:#1565C0;color:#fff">' + es(K("दोबारा कोशिश करें", "Try again")) + '</button>' +
        '<button id="rulesBlockOut" type="button" style="' + B + 'background:#fff;color:#0B1F3A;font-size:18px">Logout</button></div>';
      document.getElementById("rulesBlockRetry").onclick = function () { ov.remove(); rulesFirst(then, true); };
      document.getElementById("rulesBlockOut").onclick = rulesOut;
      return;
    }
    ov.innerHTML = '<div style="background:#fff;color:#0B1F3A;border-radius:14px;max-width:560px;width:100%;padding:20px;margin:24px 0;font-size:18px;line-height:1.7">' +
      '<h2 style="font-size:22px;margin:0 0 4px">📜 नियम-पत्र की जाँच नहीं हो पाई</h2><p style="color:#4a5a70;font-size:16px;margin:0 0 10px">The rules letter could not be checked.</p>' +
      '<p style="margin:0 0 6px">इंटरनेट देखकर दोबारा कोशिश करें। (Check the internet and try again.)</p>' +
      '<button id="rulesBlockRetry" type="button" style="' + B + 'background:#1565C0;color:#fff">दोबारा कोशिश करें (Try again)</button>' +
      '<button id="rulesBlockOut" type="button" style="' + B + 'background:#fff;color:#0B1F3A;font-size:18px">Logout</button></div>';
    document.getElementById("rulesBlockRetry").onclick = function () { ov.remove(); rulesFirst(then, true); };
    document.getElementById("rulesBlockOut").onclick = rulesOut;
  }
  function call(name, data, cb) {
    httpsCallable(functions, name)(data || {}).then(function (res) { cb(null, (res && res.data) || {}); })
      .catch(function (e) {
        /* server ने नियम-पत्र पर रोका: परदा दिखाकर, सहमति के बाद वही काम दोबारा */
        if (e && e.details && e.details.code === "rules" && !call._again) { call._again = true; rulesFirst(function () { call(name, data, function (a, b) { call._again = false; cb(a, b); }); }); return; }
        if (APT_SRV_ON) { srvLoad().then(function () { cb(callErr(e)); }); return; }
        cb(callErr(e));
      });
  }
  /* login होने पर मुफ़्त झलक नहीं दिखती (झलक बिना रजिस्ट्रेशन वालों के लिए है) */
  function previewHide(on) {
    try { if (on) localStorage.setItem("acs_apt_li", "1"); else localStorage.removeItem("acs_apt_li"); } catch (e) {}
    if (window.ACS_APT_PREVIEW) { if (on) window.ACS_APT_PREVIEW.hide(); else window.ACS_APT_PREVIEW.show(); }
  }

  /* द्वार: server से पूछकर इंजन को बताना कि क्या दिखाना है */
  var checking = false;
  function gate(afterPay) {
    if (checking) return;
    var SESS = window.ACS_APT_SESSION || {};
    if (!auth.currentUser) { if (SESS.showBuy) { SESS.showBuy(); wireBuyButton(); } return; }
    checking = true;
    var who = auth.currentUser.uid;   /* (v2.17, S14) यह जवाब इसी खाते का है */
    call("aptGate", {}, function (err, r) {
      checking = false;
      if (err) { if (SESS.showError) SESS.showError(err); return; }
      if (!r.loggedIn) { if (SESS.showBuy) { SESS.showBuy(); wireBuyButton(); } return; }
      if (!auth.currentUser || auth.currentUser.uid !== who) { location.reload(); return; }   /* (v2.17, S14) बीच में खाता बदला */
      r.uid = who;
      var loc = SESS.localSid ? SESS.localSid(who, r) : null;   /* (v2.17, S14) सिर्फ़ इसी खाते के डिब्बे से */
      if (loc && (!r.openSid || r.openSid === loc)) { if (SESS.unlock) SESS.unlock("resume", r); return; }
      if (r.openSid) { if (SESS.showOpen) SESS.showOpen({ sid: r.openSid, exp: r.openExp, uid: who }); return; }
      if (r.quota && !r.quota.canStart) { if (SESS.showLimit) SESS.showLimit(Object.assign({}, r.quota, { last: r.last || null }), r); return; }   /* (v2.16, S12) गिनती के साथ पिछला नतीजा ("last") भी, और पूरा जवाब */
      if (r.mode) { if (SESS.unlock) SESS.unlock(r.mode, r); return; }
      if (SESS.showBuy) {
        SESS.showBuy(); wireBuyButton();
        if (afterPay) setMsg(L("भुगतान हुआ पर चांस नहीं दिखा — पन्ना दोबारा खोलें।"), "msg err");
      }
    });
  }
  function refreshStatus(afterPay) { gate(afterPay); }

  var buying = false;
  function buyAttempt() {
    if (buying) return;
    var u = auth.currentUser;
    if (!u) {
      setMsg(L("पहले लॉगिन करें — नीचे 'Login / Dashboard' दबाएँ।"), "msg err");
      return;
    }
    buying = true;
    setMsg(L("शुल्क तैयार किया जा रहा है…"), "msg");
    httpsCallable(functions, "createAptitudeAttemptOrder")({}).then(function (res) {
      var o = (res && res.data) || {};
      if (!o.ok || !o.orderId) throw new Error(L("order नहीं बना"));
      return loadRazorpay().then(function () {
        return new Promise(function (resolve, reject) {
          setMsg(L("भुगतान-पृष्ठ खुल रहा है…"), "msg");
          var rzp = new window.Razorpay({
            key: o.keyId, order_id: o.orderId, amount: o.amount, currency: o.currency || "INR",
            name: o.name || "Applied Computer School",
            description: L("अभिरुचि-टेस्ट — 1 पूरा चांस (₹100)"),
            prefill: { email: (auth.currentUser && auth.currentUser.email) || "" },
            theme: { color: "#0B1F3A" },
            handler: function (r) { resolve(r); },
            modal: { ondismiss: function () { reject(new Error(L("भुगतान रद्द किया गया।"))); } }
          });
          rzp.open();
        });
      });
    }).then(function (r) {
      if (!r) return;
      setMsg(L("भुगतान की पुष्टि हो रही है…"), "msg");
      return httpsCallable(functions, "verifyAptitudeAttemptPayment")({
        razorpay_order_id: r.razorpay_order_id,
        razorpay_payment_id: r.razorpay_payment_id,
        razorpay_signature: r.razorpay_signature
      });
    }).then(function (v) {
      buying = false;
      if (v) { setMsg(L("✅ भुगतान सफल — टेस्ट खुल रहा है…"), "msg ok"); refreshStatus(true); }
    }).catch(function (e) {
      buying = false;
      if (APT_SRV_ON) { srvLoad().then(function () { var x = srvErr(e); setMsg(L("नहीं हो पाया: ") + (x && x.message ? x.message : x), "msg err"); }); return; }
      setMsg(L("नहीं हो पाया: ") + (e && e.message ? e.message : e), "msg err");
    });
  }

  function wireBuyButton() {
    var b = document.getElementById("apt-buy-attempt-btn");
    if (b) b.onclick = buyAttempt;
  }

  /* ---- ₹125 में रिपोर्ट सेव (नतीजा तभी server पर जाता है) ---- */
  var savingReport = false, PEND = "acs_apt_rep_pend_v2";
  /* v2.3: रिपोर्ट का पाठ भुगतान पक्का होने के बाद ही server को जाता है, order बनाते समय नहीं।
     इसलिए भुगतान और सेव के बीच पाठ इसी फ़ोन में रखा जाता है (एक सूची में; हर order का अपना खाना: o, t, u, at, और भुगतान हो चुका हो तो p व s)।
     नियम (v2.4): कोई खाना अपने-आप सिर्फ़ एक ही हालत में मिटता है: जब server कह दे कि रिपोर्ट सेव हो गई (saved)।
     समय बीतने से, या server के "भुगतान नहीं हुआ" कहने से, कुछ नहीं मिटता: हो सकता है पैसा कट गया हो और पन्ना बीच में बंद हुआ हो।
     ऐसे में server ख़ुद Razorpay से पूछता है; पैसा आया हो तो रिपोर्ट अगली बार पन्ना खुलते ही सेव हो जाती है।
     जिस खाने में भुगतान का सबूत (p, s) है, वह हर बार पन्ना खुलने पर भेजा जाता है; बाक़ी पहले 3 बार तुरंत, फिर 6 घंटे में एक बार। */
  function pendAll() { try { var a = JSON.parse(localStorage.getItem(PEND) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function pendPut(list) { try { if (list.length) localStorage.setItem(PEND, JSON.stringify(list)); else localStorage.removeItem(PEND); } catch (e) {} }
  function pendUpsert(rec) { var l = pendAll().filter(function (x) { return x && x.o !== rec.o; }); l.push(rec); pendPut(l); }
  function pendDrop(o) { pendPut(pendAll().filter(function (x) { return x && x.o !== o; })); }
  /* (v2.14) सिर्फ़ इसी order और इसी खाते की प्रति हटाओ */
  function pendDropMine(o, uid) { pendPut(pendAll().filter(function (x) { return !(x && x.o === o && x.u === uid); })); }
  function sendReport(p, cb) {
    httpsCallable(functions, "verifyAptitudeReportPayment")({
      razorpay_order_id: p.o, razorpay_payment_id: p.p || "", razorpay_signature: p.s || "", reportText: p.t, rk: p.rk || ""
    }).then(function (res) {
      var d = (res && res.data) || {};
      /* (v2.10) किस order पर सेव हुई; (v2.11) और उस order पर सचमुच सेव पाठ (server से; न आए तो null: तब Print और WhatsApp नहीं खुलते) */
      if (d.ok && d.saved !== false) { pendDrop(p.o); cb(null, { orderId: p.o, reportText: (typeof d.reportText === "string" && d.reportText) ? d.reportText : null }); }
      else cb(new Error(L("भुगतान दर्ज हो गया है, पर रिपोर्ट अभी सेव नहीं हो पाई। पन्ना दोबारा खोलने पर यह अपने-आप सेव हो जाएगी।")));
    }).catch(function (e) {
      /* (v2.9) server कहे कि यह order किसी दूसरी रिपोर्ट का है (code other), तो यह रिकॉर्ड कभी सेव नहीं होगा: हटता है */
      if (e && e.details && (e.details.code === "other" || e.details.code === "refunded")) pendDrop(p.o);   /* (v2.13) पैसा वापस हो चुका order: कभी सेव नहीं होगा */
      cb(e);
    });   /* बाक़ी हर हाल में कुछ नहीं मिटता: फ़ोन का पाठ सिर्फ़ ऊपर, "saved" मिलने पर हटता है */
  }
  function due(p, now) {
    if (p.p && p.s) return true;
    return (p.n || 0) < 3 || now - (p.lt || 0) >= 6 * 3600000;
  }
  function retryPending() {
    var u = auth.currentUser, now = Date.now();
    if (!u || savingReport) return;
    pendAll().forEach(function (p) {
      if (!(p && p.o && p.t && p.u === u.uid) || !due(p, now)) return;
      if (!(p.p && p.s)) { p.n = (p.n || 0) + 1; p.lt = now; pendUpsert(p); }
      sendReport(p, function () {});
    });
  }
  try { window.addEventListener("online", retryPending); } catch (e) {}
  /* (v2.9, 17-Dec-2026, server zip v1.3, ChatGPT ऑडिट S05) हर ₹125 order एक ही परीक्षा की रिपोर्ट से बँधा: rk = उस परीक्षा की
     पहचान (sid)। एक रिपोर्ट = एक order; दूसरी परीक्षा की रिपोर्ट = अपना अलग order। उसी रिपोर्ट का भुगतान पहले हो चुका हो
     (server कहे already), तो दोबारा भुगतान नहीं खुलता: सिर्फ़ रिपोर्ट सेव होती है। */
  function saveReport(reportText, onDone, rk, opt) {
    if (savingReport) { var be = new Error("busy"); be.code = "busy"; onDone(be); return; }   /* (v2.11) पिछला सेव अभी चल रहा है: पन्ना "रुकिए" दिखाता है, बटन फिर खुलता है */
    var u = auth.currentUser, made = false;
    if (!u) { onDone(new Error(L("पहले लॉगिन करें।"))); return; }
    savingReport = true;
    var orderReq = { v: 3, rk: String(rk || "") };
    /* (v2.15) हामी सिर्फ़ संदेश के नीचे वाले अलग बटन से (opt), उसी पुराने order का नंबर, और सिर्फ़ उसी खाते में; यहाँ कुछ याद नहीं रखा जाता */
    if (opt && typeof opt.legacyOk === "string" && opt.legacyOk && opt.forUid === u.uid) orderReq.legacyOk = opt.legacyOk;
    httpsCallable(functions, "createAptitudeReportOrder")(orderReq).then(function (res) {
      var o = (res && res.data) || {};
      if (!o.ok || !o.orderId) throw new Error(L("order नहीं बना"));
      made = true;
      var old = pendAll().filter(function (x) { return x && x.o === o.orderId; })[0];
      pendUpsert({ o: o.orderId, t: reportText, u: u.uid, rk: String(rk || ""), at: Date.now(), p: old && old.p, s: old && old.s });
      if (o.already) return { razorpay_order_id: o.orderId, razorpay_payment_id: "", razorpay_signature: "" };   /* इसी रिपोर्ट का भुगतान हो चुका */
      return loadRazorpay().then(function () {
        return new Promise(function (resolve, reject) {
          var rzp = new window.Razorpay({
            key: o.keyId, order_id: o.orderId, amount: o.amount, currency: o.currency || "INR",
            name: o.name || "Applied Computer School®",
            description: L("अभिरुचि-रिपोर्ट सेव (₹125)"),
            prefill: { email: (auth.currentUser && auth.currentUser.email) || "" },
            theme: { color: "#0B1F3A" },
            handler: function (r) { resolve(r); },
            modal: { ondismiss: function () { reject(new Error(L("भुगतान रद्द किया गया।"))); } }
          });
          rzp.open();
        });
      });
    }).then(function (r) {
      var p = pendAll().filter(function (x) { return x && x.o === r.razorpay_order_id; })[0] || { o: r.razorpay_order_id, t: reportText, u: u.uid, rk: String(rk || ""), at: Date.now() };
      if (r.razorpay_payment_id) { p.p = r.razorpay_payment_id; p.s = r.razorpay_signature; }
      pendUpsert(p);
      return new Promise(function (resolve, reject) { sendReport(p, function (err, info) { if (err) reject(err); else resolve(info); }); });
    }).then(function (info) {
      savingReport = false; onDone(null, info || {});
    }).catch(function (e) {
      savingReport = false;
      var dc = e && e.details && e.details.code;
      if (dc === "refunded" && e.details.orderId) pendDropMine(String(e.details.orderId), u.uid);   /* (v2.14) order माँगते समय ही refunded: उसी order और इसी खाते की प्रति तुरंत हटती है */
      if (dc === "old-receipt" && e.details) e.details.forUid = u.uid;   /* (v2.15) संदेश किस खाते का है (हामी नहीं: वह सिर्फ़ अलग बटन से) */
      if (!made && e && /invalid-argument/.test(String(e.code || ""))) {   /* server अभी पुराने रूप में है */
        onDone(new Error(L("रिपोर्ट सेव करने की सुविधा कुछ ही देर में चालू होगी। थोड़ी देर बाद दोबारा दबाइए।"))); return;
      }
      if (APT_SRV_ON) { srvLoad().then(function () { onDone(srvErr(e)); }); return; }
      onDone(e);
    });
  }


  /* dashboard "सलाह" पैनल के लिए — सबसे नई सेव-रिपोर्ट लाओ */
  function fetchLatestReport(cb) {
    var u = auth.currentUser;
    if (!u) { cb(null); return; }
    httpsCallable(functions, "latestAptitudeReport")({}).then(function (res) {
      var d = (res && res.data) || {};
      cb(d.found && d.reportText ? d : null);
    }).catch(function () { cb(null); });
  }

  window.ACS_APT_PAY = {
    gate: gate,
    start: function (a, cb) { call("aptStart", a, cb); },
    next: function (a, cb) { call("aptNext", a, cb); },
    finish: function (a, cb) { call("aptFinish", a, cb || function () {}); },
    wireBuy: wireBuyButton,
    saveReport: saveReport,
    fetchLatestReport: fetchLatestReport,
    /* (v2.5, खेप 3-ख भाग 1) सहेजी हुई रिपोर्ट का जाँच-नंबर और मान्य तिथि, server से */
    /* (v2.10) सिर्फ़ उसी order की रिपोर्ट का नंबर: orderId के बिना माँगा ही नहीं जाता (बिना orderId server सबसे नई रिपोर्ट देता है,
       जो किसी दूसरी परीक्षा की हो सकती है; ChatGPT ऑडिट S05 का दूसरा हिस्सा) */
    reportNumber: function (cb, orderId) {
      if (!orderId) { cb(new Error("no order")); return; }
      httpsCallable(functions, "reportNumber")({ orderId: String(orderId) }).then(function (res) { cb(null, (res && res.data) || {}); }, function (e) {
        if (APT_SRV_ON && e) { srvLoad().then(function () { cb(srvErr(e)); }); return; }
        cb(e || new Error("fail"));
      });
    },
    whenLoggedIn: function (cb) {
      if (auth.currentUser) { cb(auth.currentUser); return; }
      onAuthStateChanged(auth, function (u) { if (u) cb(u); });
    }
  };

  /* login की हालत पता चलते ही: झलक छिपाना या दिखाना, और द्वार की जाँच */
  var seenUid = null;   /* (v2.17, S14) इस पन्ने पर जिस खाते का द्वार खुला */
  onAuthStateChanged(auth, function (user) {
    if (!user) { try { var po = document.getElementById("acs-print-only"); if (po && po.parentNode) po.parentNode.removeChild(po); } catch (eP) {} }   /* (v2.12) लॉगआउट: पिछली रिपोर्ट का छपाई-हिस्सा न रहे */
    if (seenUid && (!user || user.uid !== seenUid)) { location.reload(); return; }   /* (v2.17, S14) लॉगआउट या दूसरा खाता: पिछले खाते का नतीजा पन्ने पर न रहे */
    if (user) seenUid = user.uid;
    previewHide(!!user);
    /* (29-Dec-2026, Founder 07:23) ऊपर का छोटा बटन: लॉगिन, या लॉगिन होने पर लॉगआउट */
    var lb = document.getElementById("ekLog");
    if (lb) {
      if (user) {
        lb.lastChild.textContent = lb.getAttribute("data-out");
        lb.onclick = function (e) { e.preventDefault(); try { ["acs_sid", "acs_otp_sid", "acs_cur_acct", "acs_apt_li"].forEach(function (k) { localStorage.removeItem(k); }); } catch (eL) {} rulesOut(); };
      } else { lb.lastChild.textContent = lb.getAttribute("data-in"); lb.onclick = null; }
    }
    if (user) { rulesFirst(function () { gate(false); retryPending(); }); }
    else if (window.ACS_APT_SESSION && window.ACS_APT_SESSION.showBuy) {
      window.ACS_APT_SESSION.showBuy();
      wireBuyButton();
    }
  });
})();
