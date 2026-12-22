#!/usr/bin/env node
/* dev_google_join_check.js v1.2.0 (06-Dec-2026) : "Google से आगे बढ़ें" (एक बटन से पैनल) का पहरेदार (स्थिर जाँच)
   (21-Dec-2026, dashboard.js v6.74.0) "मेरी भूमिका" का dropdown ऊपर की पट्टी में; बुलावा अब "आगे बढ़ें" के बटन से (वही रूप)। G6 की गिनती 18, G16 की पिन।
     पूरी जाँच नए robot dev_role_switch_check.js में।
   v1.2.0 (Founder, 06-Dec-2026: "लॉगिन की पुरानी व्यवस्था ख़त्म"): G8 और G17 अब उलटी बात पर पहरा देते हैं:
     लॉगिन पन्ने पर भूमिका के कार्ड, ईमेल-पासवर्ड का फ़ॉर्म, "पासवर्ड भूल गए", ?email=1 और ?gj=1 कहीं नहीं;
     join पन्ने पर विद्यार्थी, नौकरी-इच्छुक, उद्यमी के लिए ईमेल वाले फ़ॉर्म का कोई बटन नहीं; google-join.js में launchOpen और EMAIL_WAY नहीं।
   v1.1.3 (चौथा स्वतंत्र ऑडिट):
     G15 हर लॉगिन का session server का gjLogin बनाता है; OTP वही server जाँचता है (verifyLoginOtp/claimSession अब लॉगिन पन्ने पर नहीं);
         browser वाला acs_otp_sid निशान कहीं नहीं बनता (मिले तो हटता है)।
     G16 पैनल: session की पुष्टि बूट की शुरुआत में (SS_READY), उसके बाद ही पढ़ना/दिखाना; staff-पैनल server के otp, otpExp,
         otpRoles से; fromCache और अधूरी लिखाई नहीं गिनी; otpExp बीतते ही पर्दा; दोबारा कोशिश = वही session; भूमिका-पट्टी sid भेजे।
     G17 Google वाला रास्ता बंद हो (server open:false), तो लॉगिन और join पहले जैसा ईमेल वाला रास्ता दिखाते हैं; ?gj=1 = जाँच।
   v1.1.2 (तीसरा स्वतंत्र ऑडिट):
     G12 पैनल का session-पहरा "पक्का होने तक बंद": पारदर्शी परदा; ग़ायब पत्र / ख़ाली session / सुनने में ग़लती / 15 सेकंड = पर्दा;
         पुराना listener बंद; दोबारा कोशिश = नया session-नंबर।
     G13 OTP-निशान: लॉगिन पन्ना OTP सही होने पर ही acs_otp_sid = इसी session का नंबर रखता है; staff-पैनल (NEED_OTP) बिना इसके पर्दा।
     G14 रजिस्ट्रेशन की स्थिति की तय सूची (REG_OK) dashboard में, server की ROUTABLE जैसी।
   v1.1.1 (Founder 11:44: नया यूजर = नौकरी-इच्छुक पैनल; दूसरा स्वतंत्र ऑडिट):
     G9  लॉगिन: सीखने वाली 3 भूमिकाओं के अलावा हर भूमिका पर Email-OTP (वही c3 कार्ड); सहमति का ui भेजा जाता है
         ("login" बटन से, "join" join-पन्ने से, पैनल से आने पर कुछ नहीं)।
     G10 पैनल: भूमिका-पट्टी में सहमति की पंक्ति + नियम-पत्र की कड़ी; नई सीखने वाली भूमिका पर consent:true, ui:"panel";
         OTP वाली भूमिकाएँ लॉगिन-पन्ने (?go=1&sw=1) से होकर; session शुरू न हो, तो पूरा पैनल ढका (दोबारा कोशिश / बाहर)।
     G11 join के कार्ड पर ब्रांड: Applied Computer School® (™ नहीं)।
   चलाना (repo-root से): node generator/dev_google_join_check.js
   v1.1 (Founder: "लॉगिन पर कोई विकल्प नहीं, पैनल पर ही भूमिका सेट है"; और स्वतंत्र ऑडिट के सुधार):
     G1 दोनों पन्नों पर सहमति की पंक्ति ("आगे बढ़ने का अर्थ ...") + नियम-पत्र की कड़ी + 18 से कम वाली पंक्ति;
        रजिस्ट्रेशन-पन्ने पर भूमिका-बटन और सहमति का निशान (पुराना v1.0 कार्ड) अब नहीं।
     G2 google-join.js जो संदेश-चाबियाँ लौटा सकता है, वे सब लॉगिन के #gjText में; join के #gjText में Google-लॉगिन वाली।
     G3 दोनों पन्नों में Google का "G" चिह्न एक-सा; Instagram वाला डिब्बा एक-सा (कॉपी न हो, तो पता दिखाने वाला खाना भी)।
     G4 join.html और dashboard/index.html अपने टेम्पलेट से ताज़ा (generator की टिप्पणी छोड़कर अक्षरशः)।
     G5 google-join.js के code में कोई हिंदी वाक्य नहीं (सब वाक्य पन्ने से, ताकि भाषा-इंजन बदल सके)।
     G6 तीनों पैनल-पैक (en, kn, bn) में Google वाले सब संदेश और कार्डों के वाक्य।
     G7 Firebase की config एक (google-join.js = लॉगिन पन्ना)।
     G8 लॉगिन: पहला कार्ड सिर्फ़ एक बटन (c0), भूमिका-ग्रिड (c1) छिपा, बीच में भूमिका चुनने का कोई कार्ड नहीं; नया session-नंबर पक्का;
        ईमेल वाला पुराना रास्ता सिर्फ़ ग़लती पर (या ?email=1); ?role= वाली पुरानी होल-बंदी बनी रहे; join का बटन /dashboard/?go=1 पर;
        पैनल में सबसे ऊपर "मेरी भूमिका" का dropdown (dashboard.js, matrix से, server googleSetRole)।
   (Founder, 05-Dec, 10:57: "पूरा प्रोसेस आसान": लॉगिन पर सिर्फ़ एक बटन; नया यूजर सीधे विद्यार्थी पैनल में।) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), rd = p => fs.readFileSync(path.join(ROOT, p), "utf8").replace(/\r\n/g, "\n");   /* Windows (CRLF) checkout पर भी वही नतीजा */
let pass = 0, fail = 0;
function ck(n, ok, info) { if (ok) pass++; else { fail++; console.log("❌ " + n + (info ? "\n     " + String(info).slice(0, 600) : "")); } }
const GJ = rd("assets/google-join.js"), J = rd("join.html"), JT = rd("_JOIN_TEMPLATE.html"), L = rd("dashboard/index.html"), LT = rd("dashboard/_LOGIN_TEMPLATE.html"), D = rd("assets/dashboard.js");
const card = (h, id) => { const i = h.indexOf('id="' + id + '"'); return i < 0 ? "" : h.slice(i, h.indexOf("\n</div>", i) > -1 ? h.indexOf("\n</div>", i) : i + 8000); };
const jCard = (() => { const a = J.indexOf('<div class="gjCard" id="gjCard">'), b = J.indexOf('<script type="module" src="/assets/google-join.js"></script>'); return a > -1 && b > a ? J.slice(a, b) : ""; })();

/* G1 */
for (const [nm, h] of [["join", jCard], ["लॉगिन", card(L, "c0")]]) {
  ck("G1 " + nm + ": सहमति की पंक्ति, नियम-पत्र की कड़ी, 18 से कम वाली पंक्ति", h.indexOf("आगे बढ़ने का अर्थ है कि आप ACS का नियम-पत्र मानते हैं।") > -1 && /href="\/rules-consent-learner\.html" data-href-en="\/en\/rules-consent-learner\.html"/.test(h) && h.indexOf("18 साल से कम हैं, तो माता-पिता की अनुमति से आगे बढ़ें।") > -1);
}
ck("G1 join: भूमिका-बटन और सहमति का निशान (v1.0) नहीं", jCard && !/id="gjRoles"|id="gjTick"|type="checkbox"/.test(jCard));

/* G2 */
const keysIn = (html) => { const m = /<div id="gjText" hidden>([\s\S]*?)<\/div>/.exec(html); return new Set(m ? Array.from(m[1].matchAll(/data-k="([a-zA-Z_]+)"/g)).map(x => x[1]) : []); };
const kJ = keysIn(J), kL = keysIn(L);
const mapVals = Array.from((GJ.match(/const MAP = \{([\s\S]*?)\};/) || ["", ""])[1].matchAll(/"(e_[a-zA-Z]+)"/g)).map(x => x[1]);
const retVals = Array.from(GJ.matchAll(/return "(e_[a-zA-Z]+)"/g)).map(x => x[1]);
const fromErr = new Set(mapVals.concat(retVals).filter(k => k !== "e_notReg"));   /* v1.1 का server "notRegistered" नहीं भेजता */
const needL = Array.from(fromErr).concat(["m_wait", "m_check"]).concat(Array.from(L.matchAll(/gjT\("([a-zA-Z_]+)"\)/g)).map(x => x[1]));
const missL = Array.from(new Set(needL)).filter(k => !kL.has(k));
ck("G2 लॉगिन: सब संदेश-चाबियाँ #gjText में (" + new Set(needL).size + ")", fromErr.size >= 10 && missL.length === 0, missL.join(", "));
const needJ = ["m_wait", "m_open", "e_closed", "e_blocked", "e_net", "e_notReady", "e_otherCred", "e_inapp", "e_fallback", "e_generic"];
const missJ = needJ.filter(k => !kJ.has(k));
ck("G2 join: Google-लॉगिन वाली सब संदेश-चाबियाँ #gjText में", missJ.length === 0, missJ.join(", "));

/* G3 */
const svg = h => (h.match(/<svg width="24" height="24" viewBox="0 0 48 48"[\s\S]*?<\/svg>/) || [""])[0];
ck("G3 Google का G चिह्न दोनों पन्नों में एक-सा", svg(J) && svg(J) === svg(L));
const inapp = h => ((/<div class="gjInapp" id="gjInapp">([\s\S]*?)\n\s*<\/div>\n/.exec(h) || [])[1] || "").replace(/\s+/g, " ").trim();
ck("G3 Instagram वाला डिब्बा दोनों पन्नों में एक-सा, कॉपी न हो तो पता दिखाने वाला खाना भी", inapp(J) && inapp(J) === inapp(L) && /data-gj-copyfail/.test(inapp(J)) && /data-gj-url/.test(inapp(J)), inapp(J).slice(0, 200) + " ‖ " + inapp(L).slice(0, 200));

/* G4 */
const strip = h => h.replace(/^<!DOCTYPE html>\s*\n?<!--[\s\S]*?-->\n/i, "<!DOCTYPE html>\n");
const norm = h => h.replace(/^(<!DOCTYPE html>)\s*\n?/i, "$1\n");
ck("G4 join.html टेम्पलेट से ताज़ा", strip(J) === norm(JT));
ck("G4 dashboard/index.html टेम्पलेट से ताज़ा", strip(L) === norm(LT));

/* G5 */
const code = GJ.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
const devStr = Array.from(code.matchAll(/(["'`])((?:\\.|(?!\1).)*)\1/g)).map(x => x[2]).filter(t => /[ऀ-ॿ]/.test(t));
ck("G5 google-join.js के code में कोई हिंदी वाक्य नहीं", devStr.length === 0, devStr.slice(0, 3).join(" | "));

/* G6 */
const spans = Array.from(new Set(Array.from((J + L).matchAll(/<span data-k="[a-zA-Z_]+">([^<]+)<\/span>/g)).map(x => x[1].trim())));
const RBT = Array.from(((D.match(/const RB_T = \{([\s\S]*?)\};/) || ["", ""])[1]).matchAll(/:\s*"([^"]+)"/g)).map(x => x[1]);
ck("G6 dashboard.js: भूमिका-पट्टी के सब वाक्य एक तालिका (RB_T) में", RBT.length === 18, RBT.length);   /* (21-Dec-2026) 15 + 3: "आगे बढ़ें", "रद्द करें", "ठीक है, बंद करें" (तीनों पैकों में पहले से) */
ck("G6 dashboard.js: session-पर्दे के वाक्य (SS_T) 4", (((D.match(/const SS_T = \{([\s\S]*?)\};/) || ["", ""])[1]).match(/:\s*"/g) || []).length === 4);
const SST = Array.from(((D.match(/const SS_T = \{([\s\S]*?)\};/) || ["", ""])[1]).matchAll(/:\s*"([^"]+)"/g)).map(x => x[1]);
const cardTxt = ["अपने पैनल में जाएँ", "Google से आगे बढ़ें", "भूमिका चुनें", "ईमेल-पासवर्ड से लॉगिन करें", "ईमेल वाले फ़ॉर्म से रजिस्ट्रेशन करें", "सबसे आसान रास्ता: एक बटन से अपने पैनल में" ].concat(RBT, SST);
for (const lg of ["en", "kn", "bn"]) {
  const P = rd("assets/i18n/panel_" + lg + ".js"), m = P.match(/window\.ACS_PANEL_PACKS\["[a-z]+"\]=(\{[\s\S]*\});\s*$/);
  let Dk = {}; try { Dk = JSON.parse(m[1]).D; } catch (e) {}
  const miss = spans.concat(cardTxt).filter(t => !Dk[t]);
  ck("G6 पैक " + lg + ": Google वाले सब " + (spans.length + cardTxt.length) + " वाक्य", spans.length >= 15 && miss.length === 0, miss.slice(0, 4).join(" | "));
}

/* G7 */
const cfg = h => ((h.match(/apiKey:\s*"([^"]+)"/) || [])[1] || "") + "|" + ((h.match(/appId:\s*"([^"]+)"/) || [])[1] || "");
ck("G7 Firebase config एक (google-join.js = लॉगिन)", cfg(GJ) !== "|" && cfg(GJ) === cfg(L));

/* G8 */
ck("G8 लॉगिन: पहला कार्ड एक बटन (c0 show), ऊपर की 1-2-3 पट्टी छिपी", /<div class="card show gjEnter" id="c0">/.test(L) && /<body class="hi gj-front">/.test(L) && /body\.gj-front \.step-wrap\{display:none\}/.test(L));
ck("G8 लॉगिन: सिर्फ़ एक card पर show (c0)", (L.match(/class="card show/g) || []).length === 1);
ck("G8 लॉगिन: बीच में भूमिका चुनने का कोई कार्ड/dropdown नहीं (एक बटन, सीधे पैनल)", !/id="c6"|id="gjRoleSel"|GJ_PICK|gjShowRole|doGoogleSetRole/.test(L) && /const res=await G\.callEnter\(GJ_HINT,ui\);\n  if\(!res \|\| !res\.role\) throw new Error\("no role"\);/.test(L) && /await finishLogin\(res\.role,/.test(L));
ck("G8 लॉगिन: c0 में सिर्फ़ एक दिखने वाला बटन (ईमेल वाला छिपा)", (card(L, "c0").match(/<button(?![^>]*display:none)[^>]*>/g) || []).filter(b => !/data-gj-copy/.test(b)).length === 1);
ck("G8 लॉगिन: session-नंबर server से मिले बिना आगे नहीं; लिखा न जा सके तो पुराना मिटे", /if\(!sid\) throw new Error\("no session id"\);/.test(L) && /claimed=gjKeepSid\(sid\);/.test(L) && /function gjKeepSid\(sid\)\{/.test(L) && /localStorage\.removeItem\("acs_sid"\); return localStorage\.getItem\("acs_sid"\)===null;/.test(L));
ck("G8 लॉगिन: ईमेल-पासवर्ड वाला पुराना रास्ता कहीं नहीं (कार्ड, फ़ॉर्म, पासवर्ड भूल गए, ?email=1, ?gj=1)", !/id="c1"|id="c2"|id="cFP"|id="roleGrid"|id="f-pass"|id="gjEmailWay"|type="password"/.test(L) && !/signInWithEmailAndPassword|requestPasswordResetOtp|verifyPasswordResetOtp|doLogin|goForgot|goStep2|goStep\(|GJ_EMAIL|GJ_FORCE|launchOpen/.test(L) && !/ईमेल-पासवर्ड से लॉगिन करें|ईमेल और पासवर्ड से लॉगिन करें|पासवर्ड भूल गए/.test(L.replace(/<!--[\s\S]*?-->/g, "").replace(/\/\*[\s\S]*?\*\//g, "")) && /function show\(id\)\{ \["c0","c3","c5"\]\.forEach\(/.test(L) && /import \{ getAuth, signOut \} from/.test(L));
ck("G8 लॉगिन: OTP-कार्ड में छिपा ईमेल-खाना, और वापसी Google से बाहर निकालकर पहले कार्ड पर", /<div class="card" id="c3">\n  <input type="hidden" id="f-email"\/>/.test(L) && /onclick="gjOtpBack\(\)" id="back3"/.test(L) && /window\.gjOtpBack = async function\(\)\{\n  ROLE="";\n  try\{ const G=await gjLoad\(\); await G\.signOutQuiet\(\); \}catch\(_e\)\{\}\n  show\("c0"\);/.test(L));
ck("G8 लॉगिन: ग़लती पर सिर्फ़ संदेश (कोई दूसरा रास्ता नहीं); वाक्यों में ईमेल-पासवर्ड की बात नहीं", /function gjFail\(k\)\{\n  show\("c0"\); box\("a0",gjT\(k\)\|\|gjT\("e_generic"\)\);\n\}/.test(L) && /<span data-k="e_notReady">Google वाला रास्ता अभी चालू नहीं है। थोड़ी देर बाद दोबारा कोशिश करें।<\/span>/.test(L) && /<span data-k="e_otherCred">यह ईमेल Google से नहीं जुड़ पाया। ACS से संपर्क करें।<\/span>/.test(L) && /<span data-k="e_generic">कुछ गड़बड़ हुई। दोबारा कोशिश करें।<\/span>/.test(L));
ck("G8 join: सीखने वाली भूमिकाओं के लिए ईमेल वाले फ़ॉर्म का कोई बटन या रास्ता नहीं (?email=1 भी नहीं)", !/data-gj-old|gjBackBtn|class="gjBack"|acs_gj_off|gj-can/.test(J) && !/\[\?&\]email=1/.test(J) && !/class="gjOr"/.test(J) && !/EMAIL_WAY|launchOpen|data-gj-old|gj-can/.test(GJ.replace(/\/\*[\s\S]*?\*\//g, "")) && /if\(ok\) document\.body\.classList\.add\('gj-mode'\);/.test(J) && !/ईमेल वाला फ़ॉर्म भरें|ईमेल वाले फ़ॉर्म से/.test(jCard));
ck("G8 join: आवेदन-फ़ॉर्म के ईमेल-खाने के नीचे साफ़ पंक्ति (ईमेल वही, जो Google खाते का है)", /<input type="email" id="email" placeholder="जैसे: name@example\.com">\n[^\n]*\n        <div class="hint">वही ईमेल लिखें, जो आपके Google खाते का है। लॉगिन सिर्फ़ Google से होता है।<\/div>/.test(J));
ck("G8 join: बटन Google से लॉगिन करके /dashboard/?go=1 पर भेजता है", /location\.href = "\/dashboard\/\?go=1"/.test(GJ) && /await googleSignIn\(\);/.test(GJ));
ck("G8 join: ?role= से आने पर onRoleChange एक बार चलता है (पुरानी होल-बंदी)", /roleSel\.addEventListener\('change', onRoleChange\);\n[\s\S]{0,400}setTimeout\(function\(\)\{ if\(roleSel\.value\) onRoleChange\(\); \}, 0\);/.test(J));
ck("G8 पैनल: सबसे ऊपर \"मेरी भूमिका\" dropdown (सिर्फ़ Google वाले यूजर; देखने वाले मोड में नहीं), server googleSetRole", /function addRoleBar\(user\)\{/.test(D) && /if\(!VIEW && !NZ\) addRoleBar\(user\);/.test(D) && /p\.providerId==="google\.com"/.test(D) && /fbCallable\(functions,"googleSetRole"\)\(\{ role: role, consent: true, ui: "panel", sid: sid \}\)/.test(D) && /tb\.parentNode\.insertBefore\(bar, tb\.nextSibling\);/.test(D) && !/addRoleSwitch|pick=1/.test(D));
ck("G8 पैनल: dropdown की भूमिकाएँ matrix से (MXC), आवेदन वाली भूमिका पर join.html?role=", /MXC\.filter\(c=>RB_LEARN\.indexOf\(c\.key\)>-1\)/.test(D) && /location\.href="\/join\.html\?role="\+encodeURIComponent\(role\)/.test(D));
/* G9 */
ck("G9 लॉगिन: सीखने वाली 3 भूमिकाओं पर सीधे, बाक़ी पर Email-OTP (वही c3 और fnReqOtp), पीछे जाने पर Google से बाहर", /if\(NO_OTP\.includes\(res\.role\)\)\{ await finishLogin\(res\.role,email,"a0"\); return; \}/.test(L) && /ROLE=res\.role;/.test(L) && /await fnReqOtp\(\{email:email,lang:otpMailLang\(\)\}\);/.test(L) && /show\("c3"\); setStep\(3\);/.test(L) && /window\.gjOtpBack = async function\(\)\{/.test(L) && /const NO_OTP = \["student","jobseeker","entrepreneur"\];/.test(L));
ck("G9 लॉगिन: सहमति का ui सही जगह से (बटन = login, join से = join, पैनल से = कुछ नहीं)", /await gjAfterSignIn\(G,u,"login"\);/.test(L) && /await gjAfterSignIn\(G,u,GJ_SW\?"":"join"\);/.test(L) && /if \(ui === "login" \|\| ui === "join"\) \{ d\.consent = true; d\.ui = ui; \}/.test(GJ));
ck("G9 लॉगिन और google-join.js: नई ग़लतियाँ (पुराना रजिस्ट्रेशन बंद, गड़बड़ी)", kL.has("e_regClosed") && kL.has("e_regMismatch") && /regClosed: "e_regClosed", regMismatch: "e_regMismatch"/.test(GJ));
/* G10 */
ck("G10 पैनल: सहमति की पंक्ति और नियम-पत्र की कड़ी भूमिका-पट्टी में", /cons\.appendChild\(ct\)/.test(D) && /ca\.href="\/rules-consent-learner\.html"; ca\.setAttribute\("data-href-en","\/en\/rules-consent-learner\.html"\);/.test(D));
ck("G10 पैनल: OTP वाली भूमिकाएँ लॉगिन-पन्ने से होकर (?go=1&sw=1), सीखने वाली सीधे", /function rbGo\(role\)\{\n  if\(RB_LEARN\.indexOf\(role\)>-1\)/.test(D) && /location\.href="\/dashboard\/\?go=1&sw=1";/.test(D));
ck("G10 पैनल: session शुरू न हो तो पूरा पैनल ढका (चुपचाप नहीं)", /if\(!mySid\)\{ sessionCurtain\(user, "session"\); return; \}/.test(D) && /function sessionCurtain\(user, kind\)\{/.test(D) && !/claim न हो पाए तो चुपचाप/.test(D));
ck("G10 पैनल: भूमिका-पट्टी googleSetRole को session-नंबर भेजती है; session/notOpen की ग़लती के वाक्य", /fbCallable\(functions,"googleSetRole"\)\(\{ role: role, consent: true, ui: "panel", sid: sid \}\)/.test(D) && /r==="session"\) return RB_T\.relog;/.test(D) && /r==="notOpen"\|\|r==="notReady"\) return RB_T\.later;/.test(D));
/* G12 */
ck("G12 session-पहरा: पारदर्शी परदा, server की पुष्टि तक; cache और अधूरी लिखाई नहीं गिनी", /ssStop\(\); ssBlock\(true\);/.test(D) && /onSnapshot\(doc\(db,"sessions",user\.uid\), \{ includeMetadataChanges: true \},/.test(D) && /if\(md && \(md\.fromCache \|\| md\.hasPendingWrites\)\) return;/.test(D) && /\},\(\)=>\{ sessionCurtain\(user, "session"\); \}\);/.test(D));
ck("G12 session-पहरा: ग़ायब पत्र / ख़ाली session = पर्दा (staff पर OTP-पर्दा); 15 सेकंड = पर्दा; listener बंद", /if\(!act\)\{ sessionCurtain\(user, NEED_OTP \? "otp" : "lost"\); return; \}/.test(D) && /SS_TIMER=setTimeout\(function\(\)\{ if\(!SS_OK\) sessionCurtain\(user, "session"\); \}, 15000\);/.test(D) && /function ssStop\(\)\{ if\(SS_UNSUB\)/.test(D) && /r\.onclick=function\(\)\{ c\.remove\(\); if\(kind==="lost"\)\{ try\{ localStorage\.removeItem\("acs_sid"\); \}catch\(e\)\{\} \} startSessionWatch\(user\); \};/.test(D));
/* G13 */
ck("G13 staff-पैनल: server के otp, otpExp, otpRoles न हों (या समय गया), तो पर्दा (सिर्फ़ बाहर निकलें); देखने वाला मोड भी", /const NEED_OTP = !\(MODE==="external" && ALLOWED\.length===1 && NO_GATEWAY_EXT\.indexOf\(ALLOWED\[0\]\)>-1\) \|\| NZ!==null;/.test(D) && /if\(!\(d\.otp===true && exp>Date\.now\(\) && otpRoleOk\(d\.otpRoles\)\)\)\{ sessionCurtain\(user, "otp"\); return; \}/.test(D) && /SS_EXP=setTimeout\(function\(\)\{ sessionCurtain\(user, "otp"\); \}/.test(D) && /if\(kind!=="otp"\)\{/.test(D));
ck("G13 staff-पैनल: OTP के बिना नया session नहीं बनता (दूसरे फ़ोन का session बेवजह बंद नहीं)", /if\(NEED_OTP\)\{ sessionCurtain\(user, "otp"\); return; \}\n    try\{\n      const res = await httpsCallable\(functions,"gjLogin"\)\(\{\}\);/.test(D));
/* G14 */
ck("G14 रजिस्ट्रेशन-स्थिति की तय सूची dashboard में (निलंबित/अनजान = नहीं)", /const REG_OK_SET = \["", "provisional", "pending", "approved", "rejected", "active", "verified"\];/.test(D) && /if\(!REG_OK\(r\.status\)\) return;/.test(D));
/* G15 */
ck("G15 लॉगिन: session और OTP सिर्फ़ server का gjLogin (verifyLoginOtp, claimSession लॉगिन पन्ने पर नहीं)", /const fnLogin  = httpsCallable\(functions, "gjLogin"\);/.test(L) && !/httpsCallable\(functions, "verifyLoginOtp"\)/.test(L) && !/httpsCallable\(functions, "claimSession"\)/.test(L) && /const cr=await fnLogin\(code\?\{code:code\}:\{\}\);/.test(L) && /if\(code && !\(cr\.data\.otp===true\)\) throw new Error\("no otp"\);/.test(L));
ck("G15 लॉगिन: OTP की ग़लती पर OTP-कार्ड वहीं (एक ही कोशिश), 3 ग़लत = रोक का वाक्य", /const tries = code \? 1 : 2;/.test(L) && /if\(otpErr\) return \{ otpErr: otpErr \};/.test(L) && /const res=await finishLogin\(ROLE,email,"a3",code\);/.test(L) && /res\.otpErr==="locked"/.test(L));
ck("G15 browser वाला OTP-निशान (acs_otp_sid) कहीं बनता नहीं; मिले तो हटता है", !/setItem\("acs_otp_sid"/.test(L) && !/setItem\("acs_otp_sid"/.test(D) && /localStorage\.removeItem\("acs_otp_sid"\)/.test(L) && /localStorage\.removeItem\("acs_otp_sid"\)/.test(D) && !/getItem\("acs_otp_sid"\)/.test(D));
/* G16 */
ck("G16 पैनल: बूट में पहले session की पुष्टि (SS_READY), फिर पढ़ना/दिखाना; render में session-watch दोबारा नहीं", /startSessionWatch\(user\);\n  await SS_READY;\n  acctMark\(user\);[^\n]*\n  try\{/.test(D) /* (चरण-2) session पक्का होते ही, कुछ पढ़ने-दिखाने से पहले, सिर्फ़ खाते का निशान */ && (D.match(/startSessionWatch\(user\)/g) || []).length === 3 && /const VIEW_OWN  = \{ claimSession:1, gjLogin:1 \};/.test(D));
ck("G16 dashboard.js v6.79.0", /const DASH_VER = "v6\.79\.0";/.test(D));   /* (22-Dec-2026, V3) रिपोर्ट-कार्ड server के पिछले नतीजे से, ACS कोड के साथ */   /* (22-Dec-2026) रिपोर्ट-कार्ड: उद्यम के नीचे सेक्टर */   /* (21-Dec-2026, नाम «उद्यम यात्रा»: v6.74.0 → v6.75.0) (21-Dec-2026, "मेरी भूमिका" ऊपर की पट्टी में: v6.73.0 → v6.74.0) (20-Dec-2026, नया डैशबोर्ड-रूप चरण-4: v6.70.0 → v6.71.0) (20-Dec-2026, नया डैशबोर्ड-रूप चरण-3: v6.69.0 → v6.70.0) (19-Dec-2026, नया डैशबोर्ड-रूप चरण-2: v6.68.0 → v6.69.0) (19-Dec-2026, नया डैशबोर्ड-रूप चरण-1: v6.67.0 → v6.68.0) (18-Dec-2026, website v1.18, S14: v6.66.0 → v6.67.0) (18-Dec-2026, server zip v1.14) */   /* (18-Dec-2026, फ़ीस-नियम server zip v1.13: v6.64.0 → v6.65.0) (17-Dec-2026, फ़ीस-नियम v1.9: v6.63.0 → v6.64.0; फ़ीस-नियम v1.8: v6.62.0 → v6.63.0) (17-Dec-2026, फ़ीस-नियम v1.7: v6.61.0 → v6.62.0) (17-Dec-2026, फ़ीस-नियम v1.6: v6.60.0 → v6.61.0) (17-Dec-2026) फ़ीस-नियम v1.4, सहेजी रिपोर्ट का नंबर उसी order से: v6.59.0 → v6.60.0; (09-Dec-2026) मराठी पैनल म-0: v6.54.0 → v6.55.0; (10-Dec-2026) पैनल-ऑडिट, Razorpay का पाठ पैनल की भाषा में: v6.56.0; (15-Dec-2026) उद्यम यात्रा बटन: v6.57.0 ; (16-Dec-2026) फ़ीस-नियम muft-pariksha-v1: v6.57.0 → v6.58.0 ; (16-Dec-2026) फ़ीस-नियम v1.1: v6.59.0 */
/* G17 */
ck("G17 Google वाला रास्ता बंद हो: सिर्फ़ संदेश (notOpen/notReady), पन्ना server से पहले कुछ नहीं पूछता", !/launchOpen|probe: "gj-build"/.test(GJ.replace(/\/\*[\s\S]*?\*\//g, "")) && /if\(!GJ_GO\)\{ setTimeout\(window\.__gjPreload,300\); return; \}/.test(L) && /notOpen: "e_notReady", notReady: "e_notReady"/.test(GJ));
/* G11 */
ck("G11 join का कार्ड: Applied Computer School® (™ नहीं)", /<div class="sub">Applied Computer School® · FFGPMTrust<\/div>/.test(J) && !/Applied Computer School™ · FFGPMTrust/.test(J));
const hv = (D.slice(0, 900).match(/v(\d+\.\d+\.\d+)/) || [])[1], dv = (D.match(/const DASH_VER = "v([\d.]+)";/) || [])[1];
ck("G8 dashboard.js का संस्करण शीर्ष और DASH_VER में एक (" + hv + ")", hv && hv === dv);

console.log("\nजाँचें: पास " + pass + " · FAIL " + fail);
if (fail) { console.log("⛔ dev_google_join_check v1.2.0 फेल"); process.exit(1); }
console.log("🏁 dev_google_join_check v1.2.0 : Google से आगे बढ़ें (एक बटन से पैनल) पास");
