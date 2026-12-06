/* /assets/google-join.js : v1.1.3 (05-Dec-2026)
   v1.1.3 (चौथा स्वतंत्र ऑडिट, GJ112-H03): Google वाला रास्ता पहले सिर्फ़ जाँच वाले Gmail के लिए खुला है (server की
   gj_launch.json; Founder फ़ोन पर जाँच करके KHOLO.bat चलाए, तब सबके लिए)। launchOpen() server से पूछता है; खुला न हो
   (या पता न चले), तो लॉगिन और join दोनों पन्ने पहले जैसा ईमेल वाला रास्ता दिखाते हैं। पते में ?gj=1 = जाँच करने वाला।
   नई ग़लतियाँ: notOpen, notReady (दोनों पर ईमेल वाला रास्ता)।
   "Google से आगे बढ़ें": नया हो या पुराना, हर यूजर एक बटन से अपने पैनल में।
   Founder का आदेश (05-Dec-2026): "लॉगिन पर कोई विकल्प नहीं। पैनल पर ही भूमिका सेट है।
   जो भूमिका सेट हुई, वही बार-बार खुलेगी।"

   तरीक़ा: Firebase का signInWithPopup (साइट GitHub पर है, Firebase Hosting पर नहीं; ऐसी साइट के लिए
   Firebase ख़ुद popup सुझाता है)। फिर server: googleEnter (सेव भूमिका; बिल्कुल नया यूजर हो, तो नौकरी-इच्छुक का
   रजिस्ट्रेशन तुरंत, और सीधे नौकरी-इच्छुक पैनल: Founder, 05-Dec 11:44) और googleSetRole (पैनल के ऊपर वाले
   भूमिका-dropdown से भूमिका सेव, वह dashboard.js बुलाता है) : functions/google_join.js।
   v1.1.1 (दूसरा स्वतंत्र ऑडिट): नया रजिस्ट्रेशन सिर्फ़ तब, जब पन्ना बताए कि सहमति की पंक्ति कहाँ दिखी
   (consent:true, ui: "login" / "join" / "panel")। नई ग़लतियाँ: regClosed (उस भूमिका का पुराना रजिस्ट्रेशन बंद),
   regMismatch (रजिस्ट्रेशन में गड़बड़ी): दोनों में ACS से संपर्क का संदेश।

   दो जगह इस्तेमाल:
     1. dashboard/index.html (लॉगिन और पैनल का दरवाज़ा): उसका module यहाँ के export बुलाता है।
        वहीं session का दावा, नियम-पत्र की जाँच और सही पैनल पर भेजना (finishLogin) होता है।
     2. join.html: #gjCard मिले, तो यह फ़ाइल उसका बटन चलाती है: Google से लॉगिन, फिर /dashboard/?go=1
        (आगे का सब काम वहीं, एक ही जगह)।
   सब दिखने वाले वाक्य पन्ने के #gjText डिब्बे से आते हैं (यहाँ कोई हिंदी वाक्य नहीं), ताकि पैनल का
   भाषा-इंजन उन्हें चुनी भाषा में बदल सके।
   v1.1 (Founder, 05-Dec, 10:57: "पूरा प्रोसेस आसान"): लॉगिन पर सिर्फ़ एक बटन; बीच में भूमिका चुनने का पन्ना नहीं।
   ईमेल वाला पुराना रास्ता सिर्फ़ तब दिखता है, जब Google वाला रास्ता न चले (या पते में ?email=1 हो)।
   (स्वतंत्र ऑडिट के सुधार): भूमिका और सहमति के निशान वाला पुराना कार्ड हटा (Founder: कोई विकल्प नहीं);
   session का अपना दावा यहाँ से हटा (एक ही जगह: लॉगिन पन्ने का finishLogin); पता कॉपी न हो, तो
   "कॉपी हो गया" नहीं लिखता, पता सामने दिखाता है। */
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";

const CFG = { apiKey: "AIzaSyCpn4m76f-hIFgiWKoWAPYgD8lBmJaO-PM", authDomain: "acslearn-platform.firebaseapp.com", projectId: "acslearn-platform", storageBucket: "acslearn-platform.firebasestorage.app", messagingSenderId: "435395814481", appId: "1:435395814481:web:655f99452a90f8efbc4470" };
export const LEARNERS = ["student", "jobseeker", "entrepreneur"];

function fb() { return getApps().length ? getApp() : initializeApp(CFG); }

export function gjText(k) {
  const el = document.querySelector('#gjText [data-k="' + k + '"]');
  return el ? el.textContent : "";
}

export function inAppBrowser(ua) {
  ua = String(ua == null ? (navigator.userAgent || "") : ua);
  return /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Line\/|Snapchat|MicroMessenger/i.test(ua) || /; wv\)/.test(ua);
}

export function chromeIntent(href) {
  const u = String(href || location.href).replace(/^https?:\/\//, "");
  return "intent://" + u + "#Intent;scheme=https;package=com.android.chrome;end";
}

export function panelLang() {
  try { const I = window.ACS_PANEL_I18N; const l = I && I.lang ? String(I.lang() || "") : ""; return /^[a-z]{2,3}$/.test(l) ? l : "hi"; } catch (e) { return "hi"; }
}

/* किसी भी ग़लती का एक छोटा नाम: उसी नाम का वाक्य पन्ने के #gjText में है */
export function errKey(e) {
  const reason = e && e.details && e.details.reason;
  const MAP = { notRegistered: "e_notReg", otherAccount: "e_other", emailNotVerified: "e_emailNv", reauth: "e_reauth",
    notMember: "e_reauth", rulesUnavailable: "e_later", busy: "e_later", internal: "e_later", roleNotAllowed: "e_generic",
    googleOnly: "e_generic", login: "e_reauth", regClosed: "e_regClosed", regMismatch: "e_regMismatch", consentMissing: "e_generic",
    notOpen: "e_notReady", notReady: "e_notReady" };
  if (reason) return MAP[reason] || "e_generic";
  const c = String((e && e.code) || "");
  if (/popup-closed-by-user|cancelled-popup-request|user-cancelled/.test(c)) return "e_closed";
  if (/popup-blocked/.test(c)) return "e_blocked";
  if (/network-request-failed|functions\/unavailable|deadline-exceeded/.test(c)) return "e_net";
  if (/operation-not-allowed|unauthorized-domain|configuration-not-found|invalid-api-key|admin-restricted-operation|functions\/not-found/.test(c)) return "e_notReady";   /* not-found: server का काम अभी चढ़ा नहीं */
  if (/account-exists-with-different-credential/.test(c)) return "e_otherCred";
  if (/web-storage-unsupported|operation-not-supported-in-this-environment/.test(c)) return "e_inapp";
  return "e_generic";
}

export async function googleSignIn() {
  const auth = getAuth(fb());
  const p = new GoogleAuthProvider();
  p.setCustomParameters({ prompt: "select_account" });   /* परिवार का साझा फ़ोन: हर बार खाता चुनने का मौक़ा */
  const cred = await signInWithPopup(auth, p);
  return cred.user;
}

/* अभी Google से लॉगिन यूजर (पन्ना दोबारा खुला हो तब भी), वरना null */
export async function currentGoogleUser() {
  const auth = getAuth(fb());
  try { if (typeof auth.authStateReady === "function") await auth.authStateReady(); } catch (e) {}
  const u = auth.currentUser;
  return (u && (u.providerData || []).some(function (p) { return p && p.providerId === "google.com"; })) ? u : null;
}

function fn(name) { return httpsCallable(getFunctions(fb(), "us-central1"), name); }
/* ui = सहमति की पंक्ति कहाँ दिखी ("login" या "join"); "" = कोई नया रजिस्ट्रेशन नहीं (जैसे पैनल से भूमिका बदलकर आए) */
export async function callEnter(hint, ui) {
  const d = { lang: panelLang(), hint: (LEARNERS.indexOf(String(hint || "")) > -1) ? String(hint) : "" };
  if (ui === "login" || ui === "join") { d.consent = true; d.ui = ui; }
  const r = await fn("googleEnter")(d); return (r && r.data) || {};
}
/* (v1.1.3) Google वाला रास्ता सबके लिए खुला है? true / false / null (पता न चला)। बिना लॉगिन, कोई निजी जानकारी नहीं। */
export async function launchOpen() {
  try {
    const r = await Promise.race([fn("googleEnter")({ probe: "gj-build" }), new Promise(function (res) { setTimeout(function () { res(null); }, 6000); })]);
    const d = r && r.data;
    return (d && typeof d.open === "boolean") ? d.open : null;
  } catch (e) { return null; }
}
/* इन ग़लतियों पर ईमेल वाला पुराना रास्ता दिखे (Google वाला रास्ता इस यूजर के लिए नहीं चला) */
export const EMAIL_WAY = ["e_notReady", "e_otherCred", "e_other", "e_generic", "e_fallback"];

export async function signOutQuiet() {
  try { await signOut(getAuth(fb())); } catch (e) {}
}

/* ऐप के अंदर खुले पन्ने पर: बटन छिपे, "Chrome में खोलें" दिखे */
export function wireInapp(box, hideEls) {
  if (!box || !inAppBrowser()) return false;
  (hideEls || []).forEach(function (el) { if (el) el.style.display = "none"; });
  box.style.display = "block";
  const go = box.querySelector("[data-gj-chrome]");
  if (go) go.setAttribute("href", chromeIntent());
  const cp = box.querySelector("[data-gj-copy]"), done = box.querySelector("[data-gj-copied]"), fail = box.querySelector("[data-gj-copyfail]"), url = box.querySelector("[data-gj-url]");
  if (cp) cp.onclick = function () {
    const ok = function () { if (done) done.style.display = "block"; if (fail) fail.style.display = "none"; };
    const no = function () { if (done) done.style.display = "none"; if (fail) fail.style.display = "block"; if (url) { url.textContent = location.href; url.style.display = "block"; } };
    try { navigator.clipboard.writeText(location.href).then(ok, no); } catch (e) { no(); }
  };
  return true;
}

/* ───────────── join.html का कार्ड: एक बटन ───────────── */
function mountJoin() {
  const card = document.getElementById("gjCard");
  if (!card) return;
  const btn = document.getElementById("gjBtn"), msg = document.getElementById("gjMsg");
  let hint = ((location.search.match(/[?&]role=([a-z_\-]+)/) || [])[1]) || "";
  if (LEARNERS.indexOf(hint) === -1) hint = "";
  let busy = false;
  function say(k, ok) {
    const t = k ? (gjText(k) || gjText("e_generic")) : "";
    msg.textContent = t;
    msg.className = "gj-msg" + (ok ? " ok" : (k.indexOf("e_") === 0 ? " bad" : ""));
    msg.style.display = t ? "block" : "none";
  }
  /* (v1.1.3) Google वाला रास्ता सबके लिए खुला न हो (या पता न चले): पहले जैसा ईमेल वाला फ़ॉर्म (?gj=1 = जाँच करने वाला) */
  if (!/[?&]gj=1(&|$)/.test(location.search)) launchOpen().then(function (o) {
    if (o !== true && !busy) { document.body.classList.remove("gj-mode"); document.body.classList.remove("gj-can"); }
  });
  if (wireInapp(document.getElementById("gjInapp"), [btn])) return;
  btn.onclick = async function () {
    if (busy) return;
    busy = true; btn.disabled = true; card.classList.add("busy");
    say("m_wait");
    try {
      await googleSignIn();
      say("m_open", true);
      location.href = "/dashboard/?go=1" + (hint ? "&hint=" + hint : "");
      return;
    } catch (e) {
      const k = errKey(e);
      if (k === "e_inapp") wireInapp(document.getElementById("gjInapp"), [btn]);
      say(k);
      if (EMAIL_WAY.indexOf(k) > -1) { const o = document.querySelector("[data-gj-old]"); if (o) o.style.display = "inline-block"; }
    }
    busy = false; btn.disabled = false; card.classList.remove("busy");
  };
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountJoin);
else mountJoin();
