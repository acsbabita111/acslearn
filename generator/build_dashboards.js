/* ============================================================
   build_dashboards.js — dashboard-परिवार का generator (परत-4)
   v2.26 · 19-Dec-2026 (नया डैशबोर्ड-रूप, चरण-2; Founder 19-Dec 20:35: "चरण 2 का काम शुरू किया जाए") : सीखने वालों के
          3 घरों में दो नए पैनल: P_MYUDY ("🛒 मेरी उद्यम सूची") और P_EARN ("💰 मेरी कमाई की डायरी"). दोनों का data
          इसी फ़ोन में, हर खाते का अलग डिब्बा (assets/dashboard.js); server पर कुछ नहीं. बाक़ी 28 घर अछूते.
   v2.29 · 20-Dec-2026 (Founder 20-Dec 21:37 "हाँ", भाषा-जुड़ाव ऑडिट होल 1 और 2): हिंदी पन्ने वाली जिन कड़ियों का
     English पन्ना बना है, उन पर data-href-en (चरण-3 के बटन nx_charan3 के "en" से; कोर्स-सूची, उद्यम-सूची, पढ़ना जारी रखें)।
     हिंदी में पता वही; बाक़ी भाषाओं में पैनल-इंजन English या उस भाषा का अपना पन्ना खोलता है। जाँच: dev_dash_lang_link_check.js
   v2.28 · 20-Dec-2026 (नया डैशबोर्ड-रूप, चरण-4; Founder 20-Dec 06:43 "हां"): नया रूप अब सब 31 घरों में (applyNx हर घर पर):
     पतली पट्टी, समूह वाली काम-सूची, कार्ड-नियम। पते वही, पुराना रूप कहीं नहीं बचता (Founder 19-Dec 20:27: डबल पेज नहीं)।
   v2.27 · 20-Dec-2026 (नया डैशबोर्ड-रूप, चरण-3; Founder 20-Dec 03:23 "चरण 3 का कंटेंट तैयार करो"): बाक़ी नए बटन,
     content generator/data/nx_charan3.js से (p3Panel/p3For)। विद्यार्थी और नौकरी-इच्छुक में भी Industrial Tour (P_TOUR, वही पाठ)।
   v2.26-ख · 19-Dec-2026: P_PROGRESS अब पन्ना खुलते ही नहीं बनता। window.acsProgDraw, जिसे dashboard.js खाता पक्का होने (acctMark)
     और server से हिसाब आने (syncLearnProgress) के बाद चलाता है: साझा फ़ोन पर पिछले खाते का हिसाब कभी न दिखे। पाठ सच के अनुसार
     (हिसाब खाते में भी जाता है; पहले "कोई server पर नहीं जाता" लिखा था, जो syncLearnProgress के बाद सच नहीं था)।
   v2.25 · 19-Dec-2026 (नया डैशबोर्ड-रूप, चरण-1; Founder 19-Dec: "हाँ") : सीखने वालों के 3 घर (विद्यार्थी, नौकरी-इच्छुक,
     उद्यमी) में v63-रूप: applyNx() टेम्पलेट का NX_TOPBAR खंड (पतली पट्टी, भाषा-dropdown भीतर, tagline नहीं) लगाता है और
     <body class="nx"> करता है; समूह वाला मेनू, कार्ड-नियम और रंग dashboard.js/dashboard.css के .nx हिस्से में।
     बाक़ी 28 घरों में NX_TOPBAR खंड सिर्फ़ हटता है: उनका पन्ना byte-दर-byte पहले जैसा (dev_dash_gen_check)।
   v2.24 · 16-Dec-2026 (फ़ीस-नियम v1.1): P_COUNSEL और P_BADGE_GOLD से "जितनी बार चाहें / 365 दिन असीमित" हटा; दिन में अधिकतम 2 परीक्षा लिखा।
   v2.23 · 13-Dec-2026 (लावारिस-सुधार क्रम-1; Founder 13-Dec "शुरू करो") : केंद्र के "👥 केंद्र की टीम" पैनल का id pnl-team → pnl-ctrteam
     (pnl-team टीम-भूमिकाओं की TEAM_PANEL_IDS में है, इसलिए केंद्र के बाहरी boot पर यह पैनल काम-सूची से छँट जाता था);
     "पूरी/live कोर्स-सूची" की दो कड़ियाँ पुराने पते /courses/ की जगह सीधे /courses/hi/।
   v2.22 · 29-Nov-2026 (खेप S-2 v1.1, live-समीक्षा) : referral की सीमा का पाठ server के नियम से मिलाया (Founder 29-Jul: बैज के पहले 3 सप्ताह, हर सप्ताह 1; स्वयंसेवक असीमित);
     "इस वर्ष:" की जगह "उपयोग:" (गिनती 3 सप्ताह की है, वर्ष की नहीं)।
   v2.21 · 28-Nov-2026 (खेप S-2 "सदस्यता ज़रूरी"; Founder, 27-Nov: "सेवा ख़रीदने या बेचने के लिए ₹300 सालाना ज़रूरी", 28-Nov: "सब ठीक") : बैज-पैनलों में "वैकल्पिक / आपकी मर्ज़ी / बिना badge भी" की जगह सालाना सदस्यता ज़रूरी;
     शिक्षक/उस्ताद/सलाहकार की उम्र-fee हटी; नया P_MEMBER_NOW (नियोक्ता, उद्यमी: भुगतान होते ही चालू, RM की क़तार नहीं); P_PAY में सदस्यता की पंक्ति;
     नियोक्ता के P_EMP_ZERO, P_EMP_FIND नए नियम से; extraPanels की मृत vendor-शाखा (पुरानी तीन दरें) हटी (कोई पन्ना उसे नहीं बुलाता था)।
   v2.20 · 27-Nov-2026 (एक दर v1.0; Founder, 27-Nov: "₹300 की एक ही दर रहेगी", "पुरानी दर निरस्त") : चारों बैज-पैनलों (P_BADGE, P_TU_BADGE, P_INST_BADGE, P_SIMPLE_BADGE) की शुल्क-पंक्ति में गाँव 300 · क़स्बा 600 · महानगर 1,000 की जगह "300 रुपये। हर जगह एक ही दर।"; पिन-खाने की पंक्ति: पिन अब RM की जाँच के लिए। साथ में: दोनों टेम्पलेट पढ़ते समय \r\n → \n (Windows की CRLF checkout पर भी वही पन्ने; LF checkout पर एक byte नहीं बदलता)।
   v2.19 · 25-Nov-2026 (N-4, नेटवर्क का "सुधार का निवेदन") : Founder, Admin, ZM और RM के घर में नया पैनल P_LISTING_EDITS "📝 सूची-सुधार निवेदन"।
   v2.18 · 19-Nov-2026 (E-5b, वेबसाइट पर भी कैमरे से चेहरे की जाँच) : P_EXAM_FACE की पहली पंक्ति में ऐप के साथ वेबसाइट भी।
   v2.17 · 19-Nov-2026 (P-8b, भरपाई-कक्षा) : P_ONLINE_CRS के नियमों में भरपाई-कक्षा और गिनती की पंक्तियाँ; P_OC_Q में "🚫 रद्द कक्षाएँ" की पंक्ति।
   v2.16 · 19-Nov-2026 (P-6b, निजी संदेश) : नया पैनल P_OMSG "✉️ संदेश" (शिक्षक, उस्ताद, विद्यार्थी, नौकरी-इच्छुक, उद्यमी); P_OC_Q में संदेश-शिकायतों की पंक्ति।
   v2.15 · 18-Nov-2026 (P-5b, कोर्स रद्द और विद्यार्थी-सूची) : P_ONLINE_CRS के नियमों में रद्द करने की पंक्ति; P_OC_Q में "⛔ रद्द" और "वापसी आगे बढ़ाएँ" की पंक्ति।
   v2.14 · 18-Nov-2026 (P-3b, फ़ीस और दाख़िला) : P_OLEARN (विद्यार्थी, नौकरी-इच्छुक, उद्यमी: "💻 शिक्षकों के online कोर्स"); P_PAY में छठी paid सेवा (Founder का फ़ैसला 16); P_OC_Q का पाठ।
   v2.13 · 18-Nov-2026 (P-2b, कक्षा की YouTube कड़ी) : P_ONLINE_CRS के नियमों में कड़ी के तीन वाक्य।
   v2.12 · 18-Nov-2026 (P-1b, शिक्षक का paid online कोर्स) : शिक्षक और उस्ताद के घर में "💻 मेरे online कोर्स" (P_ONLINE_CRS; पुराना ख़ाली "🎥 Live class" पैनल हटा); Founder और Admin के घर में "💻 online कोर्स की जाँच" (P_OC_Q)।
   v2.11 · 18-Nov-2026 (design D-3) : "Enrollment" (केंद्र, वर्कशॉप): घोषणा के नियम एक पंक्ति में मुड़े; हर हिस्से का माथा अलग (k9h); "अगले दौर" वाली बासी पंक्ति हटी (प्रगति और परीक्षा अब बने हुए हैं)।
   v2.10 · 18-Nov-2026 (design D-2) : "मेरा केंद्र" (विद्यार्थी, नौकरी-इच्छुक, उद्यमी): जुड़ने का तरीक़ा एक पंक्ति में मुड़ा; "अगले दौर" वाली बासी पंक्ति हटी (काम, परीक्षा और प्रमाणपत्र अब बने हुए हैं)।
   v2.9 · 18-Nov-2026 (design D-1) : P_INST_CLASS और P_TCH_CLASS के नियम एक पंक्ति में मुड़े (details.k1rules)। टेम्पलेट: हर घर में पैनल "मेरा रूप" (pnl-roop), ऊपर का बटन "रूप बदलें" और ऊपर की पट्टी (roopBar)।
   v2.8 · 18-Nov-2026 (K-4b, काम व अंक) : P_INST_CLASS और P_TCH_CLASS में "काम व अंक" का एक-एक वाक्य।
   v2.7 · 18-Nov-2026 (K-3b, हाज़िरी) : P_INST_CLASS और P_TCH_CLASS में हाज़िरी का एक-एक वाक्य (केंद्र, वर्कशॉप, शिक्षक, उस्ताद)।
   v2.6 · 17-Nov-2026 (Founder का आदेश: "Founder को सभी पैनल देखने का अधिकार दो") : Founder के घर में पैनल "सभी घर" (pnl-ghar): हर dashboard की कड़ी।
   v2.5 · 17-Nov-2026 (K-1c और K-2b) : P_EXAMS और P_EXAMCERT_ENT से "प्रैक्टिकल नहीं किया" वाली बात हटी; P_ABANDON_Q (Founder, Admin: "कक्षा की शिकायतें")।
   v2.4 · 17-Nov-2026 (कक्षा-परत K-1b; Founder के नियम 17-Nov) : P_INST_CLASS (केंद्र, वर्कशॉप: "कक्षा व बैच"),
          P_TCH_CLASS (शिक्षक, उस्ताद: "मेरी कक्षाएँ"), P_MYCTR में mcClass (विद्यार्थी को शिक्षक और समय),
          P_INST_ENROLL में seat का नियम घर के हिसाब से (केंद्र: 30 के गुणक; वर्कशॉप: 5 से 10)।
   v2.3 · 20-Jul-2026 (काम-12) — P_APTITUDE जीवित: मरा बटन → असली कड़ी
          (/aptitude-test.html); निरस्त फीस-पाठ (30-दिन छतरी/एक-बार-submit/
          30 प्रतिशत) हटाकर Jio-नियम v3.7 का पाठ; तीनों प्रशिक्षु-घर।
   v2.2 · 18-Jul-2026 (काम-9+) — करियर-किट पैनल (P_CAREER): student+jobseeker;
          असल tool /career-kit.html (client-side resume/interview/mock, device-local)।
   v2.1 · 18-Jul-2026 (काम-9+) — learner-progress पैनल (P_PROGRESS): device-local
          प्रगति/अंक/मील-पत्थर/कोमल-सिलसिला (localStorage, शून्य-server, बिना-leaderboard)
          — student/jobseeker/entrepreneur में; पाठ-पेज course-lesson.js लिखता है; sw v48।
   v2.0 · 18-Jul-2026 (काम-9 दौर-प) — पैनल-एकरूपता: (1) प्रशिक्षु 3 घरों में
          📜 नियम-पत्र (learner rules) · (2) teacher/ustad/counselor में व्यक्ति-सुरक्षा
          P_IND_SAFE (POSH·POCSO·10-18 Guardian) · (3) 📣 प्रचार-किट P_PROMO
          (center·workshop·teacher·ustad·counselor — ईमानदार-पैनल) · (4) foreign-agent
          में ✅ badge (P_SIMPLE_BADGE — सपाट slab, उम्र-fee नहीं) · (5) employer
          "संस्था-पहचान" → साझा P_INST_VERIFY का optional-मोड (नाम-एकरूपता + संस्था
          वैकल्पिक सुरक्षित) · (6) learner "मेरे कोर्स" ↔ संस्था "Enrollment" ज़िक्र।
          ⚠️ STAMP व GEN_NOTE जान-बूझकर अछूते (byte-untouched नियम — अछूते घर न बदलें);
          इसलिए हर पेज का emitted note "v1.9 · 16-Jul" ही रहेगा।
   v1.9 · 16-Jul-2026 (काम-6 चरण-6, अंतिम) — बाहरी-परिवार पूरा:
          dual-घर नियम (volunteer): team+external दोनों block पेज में रहें —
          काम-सूची boot-रास्ते से छनती है (dashboard.js v4.3 initNav-filter);
          volunteer = सेवा-भाव · RM-मार्गदर्शन · मानदेय नहीं-सिर्फ़ कमीशन ·
          RM-पात्रता का रास्ता; finance-mitra = पुल · अग्रिम-निषेध (फ़ाइल-चार्ज/
          processing/अग्रिम/मिठाई) · अधिकृति-प्रमाण; vendor = 6 श्रेणियाँ ·
          मंच-सौदे-का-पक्ष-नहीं · RM-सत्यापन। हर पंक्ति rules-फ़ाइलों से मिलान-जाँची।
   v1.8 · 16-Jul-2026 (काम-6 चरण-5) — counselor · employer · foreign-agent सुसज्जित:
          counselor = 90/5/5 · 5-मिनट free preview · 1-घंटा cancel=90% (दोनों ओर) ·
          45-नियम badge (P_TU_BADGE साझा); employer = ZERO worker fee · माँग=जॉब-रोल ·
          contact सिर्फ़ dashboard; agent = 90/5/5 · commission केवल employer से ·
          eMigrate/RA अनिवार्य · UNCITRAL। हर पंक्ति rules-consent फ़ाइलों से मिलान-जाँची।
   v1.7 · 16-Jul-2026 (काम-6 चरण-4) — center व workshop घर सुसज्जित (संस्था-जोड़ी):
          केंद्र = enrollment-analytics (Addendum-v2 §19-20) · टीम-ढाँचा · certificate-flow;
          workshop = उस्ताद-ज्ञान का अभ्यास-स्थान (≥3 वर्ष · apprenticeship · सुरक्षा/POCSO)।
          साझा संस्था-टुकड़े: 80%-हिस्सा · छूट+WhatsApp · संस्था-सत्यापन · संस्था-badge
          (उम्र-fee नहीं — rules-फ़ाइल पुष्ट)।
   v1.6 · 16-Jul-2026 (काम-6 चरण-3) — teacher व ustad घर सुसज्जित (g2 —
          provisional-पर्दा/approval-कार्ड यथावत): Teacher = content·royalty·
          live-class की दुनिया; उस्ताद = हुनर-प्रमाणीकरण (दोहरे-ताले का पहला ताला)।
          कमाई/badge पैनल दोनों में साझा (rules-फ़ाइलों की समान पंक्तियों से)।
   v1.5 · 16-Jul-2026 (काम-6 चरण-2) — jobseeker व entrepreneur घर भी सुसज्जित:
          साझा पैनल-टुकड़े (P_*) — एक चीज़ = एक जगह; studentPanels उन्हीं टुकड़ों से
          (output हूबहू वही); jobseekerPanels (नौकरी-पेड़ · Green Tick badge) व
          entrepreneurPanels (950+ उद्यम · ecosystem · सहयोगी · Industrial Tour)।
   v1.4 · 16-Jul-2026 (काम-6 चरण-1) — टेम्पलेट v4.1: external status-कार्ड अब
          statusPanel(key) से (g2 = पुराना पाठ हूबहू; प्रशिक्षु = "खाता सीधा चालू ✅");
          विद्यार्थी-घर के 9 असली पैनल studentPanels() से — बाक़ी घरों का HTML अपरिवर्तित।
   v1.3 · 15-Jul-2026 — टेम्पलेट v4.0 (पतला खोखा): CSS/JS अब /assets/ में साझा;
          JS की build-time TEAM-कटाई हटी (runtime-gate) — सिर्फ़ HTML-mode कटाई बची।
   v1.2 · 14-Jul-2026 — एक-generator नियम (Founder): join.html व login (dashboard/index.html)
          भी अब इसी generator से — स्रोत: /_JOIN_TEMPLATE.html · /dashboard/_LOGIN_TEMPLATE.html।
          इन दोनों को अब हाथ से न बदलें — टेम्पलेट बदलो, generator चलाओ (परत-4)।
   v1.1 · 14-Jul-2026 — v3.4 टेम्पलेट: chip-public_label + gateway-timeline (मिलान-सुधार)
   v1.0 · 12-Jul-2026 (काम-4)
   ------------------------------------------------------------
   लोहे का नियम: कोई dashboard-page हाथ से न बने — सिर्फ़ यह script।
   स्रोत:  /assets/designation_matrix.js (परत-3 — पद/घर/label का एकमात्र घर)
         + /dashboard/_DASHBOARD_TEMPLATE.html (परत-2 — मास्टर टेम्पलेट)
   चलाना: repo-रूट से → node generator/build_dashboards.js
   नतीजा: हर dashboard-घर का index.html (admin समेत — admin भी अब generator-output)
   ============================================================ */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const MX = require(path.join(ROOT, "assets", "designation_matrix.js"));
const TPL = fs.readFileSync(path.join(ROOT, "dashboard", "_DASHBOARD_TEMPLATE.html"), "utf8").replace(/\r\n/g, "\n");   /* v2.20: a Windows (CRLF) checkout gives the same pages */

const STAMP = "16-Jul-2026";
const GEN_NOTE =
  "⚙️ यह फ़ाइल generator से बनी है (generator/build_dashboards.js v1.9 · " + STAMP + ") —\n" +
  "     हाथ से न बदलें। बदलाव: टेम्पलेट/matrix में करके generator दोबारा चलाएँ (परत-4 नियम)।";

/* ---------- साझा-घर वाले dashboards के प्रदर्शन-नाम ---------- */
const SHARED_LABELS = {
  "/dashboard/hq/staff/":  { tb: "Staff Dashboard", deny: "Staff (DEO · Intern)" },
  "/dashboard/callcenter/": { tb: "Call Center Dashboard", deny: "Call Center कर्मी" },
  "/dashboard/future/":    { tb: "Future Dashboard", deny: "Future/Other पद-धारक" }
};

/* ---------- P1 (आवेदन-पैनल) का पद-अनुसार वाक्य ---------- */
function p1Note(allowedKeys){
  if(allowedKeys.includes("hq_admin"))
    return "आपके दायरे के आवेदन (अंतिम मुहर आपकी: RM-स्तर के सभी + ZM-office के कर्मी)। approve/reject बटन नीचे।";
  if(allowedKeys[0]==="founder")
    return "सभी आवेदन (अंतिम मुहर आपकी: ZM/Continental · सातों Heads · System Security · Admin)। approve/reject बटन नीचे।";
  return "आपके दायरे के आवेदन। अपनी चौकी की मुहर और दायरे के हिसाब से छँटाई जल्द आएगी; अभी पूरी सूची सिर्फ़ Founder और Admin को दिखती है।";
}

/* ---------- external status-कार्ड (टेम्पलेट v4.1 का STATUS_PANEL-खाना) ----------
   v1.3-(क): student/jobseeker/entrepreneur पर approval-द्वार नहीं — खाता सीधा चालू।
   बाक़ी (g2) roles का पाठ v4.0 वाला हूबहू (byte-मिलान के लिए)। */
const NO_GATEWAY = ["student","jobseeker","entrepreneur"];
function statusPanel(key){
  if(NO_GATEWAY.includes(key)) return (
    '<div class="pcard panel" id="pnl-status" data-nav="✅ खाता-स्थिति" style="grid-column:1/-1">' +
    '<div class="ph">✅ खाता-स्थिति</div>' +
    '<div class="pd">आपका खाता सीधा चालू है ✅ आपकी भूमिका के लिए किसी मंज़ूरी की ज़रूरत नहीं। ' +
    'जुड़ना और पढ़ना हमेशा मुफ़्त है; पैसा सिर्फ़ तब लगता है, जब आप कोई पैसे वाली सेवा लें।</div>' +
    '<div class="note" id="stGuard" style="display:none"></div>' +
    '</div>');
  return (
    '<div class="pcard panel" id="pnl-status" data-nav="🛤️ approval-स्थिति" style="grid-column:1/-1">\n' +
    '        <div class="ph">🛤️ approval-स्थिति</div>\n' +
    '        <div class="pd">आपकी स्वीकृति (approval) की 2-कदम चौकी अब चालू है — कदम-1: RM (क्षेत्रीय अधिकारी) का भौतिक-सत्यापन · कदम-2: अंतिम मुहर आपके राज्य के ZM या Founder से। स्वीकृति पूरी होते ही सब काम-अधिकार खुल जाते हैं; तब तक डैशबोर्ड (Dashboard) देखने के मोड में रहता है।</div>\n' +
    '        <div class="pd" id="stTwoStep"><span class="note">आपकी लाइव स्थिति खुल रही है…</span></div>\n' +
    '      </div>');
}

/* ---------- प्रशिक्षु-घरों के असली पैनल (काम-6 चरण-1+2, 16-Jul-2026) ----------
   नियम लागू: काम-सूची (v1.8-ख1) · scale/आलसी-load (v1.8-ख2) · कूट-नाम कभी UI पर नहीं ·
   कोई मरा बटन नहीं (url-नियम v2.4-क8) · गोल bracket · फ़ॉन्ट ≥16px (सिर्फ़ मौजूदा classes)।
   साझा-टुकड़े (P_*) = एक चीज़ एक जगह — तीनों प्रशिक्षु-घर इन्हीं से बनें। */

/* (29-Jul, Founder — रास्ता-चालित दरवाज़ा) जड़-पाठ अब हालत नहीं बताता; असली हालत
   (बैज > ₹100-चांस > झलक) इंजन aptGate से भरती है — बासी-सत्य नियम v5.0-ङ2। */
const P_APTITUDE = (
    '<div class="pcard panel" id="pnl-aptitude" data-nav="🧭 अभिरुचि-परीक्षण" style="grid-column:1/-1">' +
    '<div class="ph">🧭 अभिरुचि-परीक्षण (Career Interest Test) — टेस्ट-1</div>' +
    '<div class="pd">यह ज्ञान की नहीं, आपकी रुचि की परीक्षा है — कोई जवाब सही या ग़लत नहीं। ' +
    'नतीजा बताता है कि 24 क्षेत्रों में आपका मन किधर सबसे ज़्यादा लगता है। ' +
    'आपके जवाब आपके फ़ोन में ही रहते हैं (निजता सुरक्षित)।</div>' +
    '<div id="aptGateBox"><span class="note">आपकी टेस्ट-स्थिति देखी जा रही है…</span></div>' +
    '</div>');

const P_COURSES = (
    '<div class="pcard panel" id="pnl-courses" data-nav="📚 मेरे कोर्स" style="grid-column:1/-1">' +
    '<div class="ph">📚 मेरे कोर्स</div>' +

    '<div class="ph" style="margin-top:14px">📖 मेरी कोर्स प्रगति</div>' +
    '<div id="crsMine"><span class="note">प्रगति खाते से आ रही है…</span></div>' +
    '<div class="ph" style="margin-top:14px">🧭 आपकी रिपोर्ट के कोर्स</div>' +
    '<div id="crsReport"><span class="note">…</span></div>' +
    '<div class="ph" style="margin-top:14px">🟢 अभी पढ़ने लायक़ कोर्स (पाठ बने हुए)</div>' +
    '<div class="pd">पढ़ना हमेशा मुफ़्त है — बिना रोक, बिना शर्त।</div>' +
    '<div id="crsList"><span class="note">कोर्स-सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div class="ph" style="margin-top:14px">🏫 मेरे केंद्र के कोर्स</div>' +
    '<div id="crsCenter"><span class="note">…</span></div>' +
    '<a class="abtn ok" style="background:var(--blue);display:inline-block;text-decoration:none;margin-top:10px" href="/courses/hi/" data-href-en="/courses/en/">🌍 पूरी कोर्स-सूची देखें</a>' +
    '</div>');

/* (काम-9अ · 28-Jul-2026) 🏫 मेरा केंद्र — learner का नामांकन-द्वार (दरवाज़ा-1)।
   Founder बिंदु 8/11/12: केंद्र-खोज → घोषित कोर्स seat-graph सहित → निवेदन;
   केंद्र के प्रस्ताव पर हाँ/ना; active पर तारीख़ · फीस-रसीदें · प्रगति-% · 80%-chip। */
const P_MYCTR = (
    '<div class="pcard panel" id="pnl-myctr" data-nav="🏫 मेरा केंद्र" style="grid-column:1/-1">' +
    '<div class="ph">🏫 मेरा केंद्र — offline पढ़ाई</div>' +
    '<details class="k1rules"><summary>ℹ️ केंद्र से जुड़ने का तरीक़ा देखें</summary>' +
    '<div class="pd">केंद्र/वर्कशॉप की ACS-ID लिखें (उनके बोर्ड/पर्चे पर मिलेगी) — नाम देखकर पुष्टि करें, ' +
    'घोषित कोर्स seat-भराई सहित दिखेंगे, फिर निवेदन भेजें। केंद्र की हाँ पर नामांकन active।</div>' +
    '<div class="pd">नाबालिग (10-18) पर 🛡️ Guardian-निशान registration की दर्ज सहमति से अपने-आप लगता है।</div>' +
    '</details>' +
    '<div class="pd"><input id="mcCtrReg" type="text" placeholder="ACS-CE-2026-XXXXXX"> ' +
    '<button class="abtn" id="mcFindBtn">🔎 केंद्र खोजें</button></div>' +
    '<div id="mcCtrCard"></div>' +
    '<div class="pd" style="margin-top:14px"><b>मेरे नामांकन:</b> निवेदन · प्रस्ताव · active — सब यहीं।</div>' +
    '<div id="mcList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="mcClass"></div>' +
    '<div id="mcMsg" class="msg"></div>' +
    '</div>');

const P_EXAMS = (
    '<div class="pcard panel" id="pnl-exams" data-nav="📝 मेरी परीक्षाएँ" style="grid-column:1/-1">' +
    '<div class="ph">📝 मेरी परीक्षाएँ (टेस्ट-2 व टेस्ट-3)</div>' +
    '<div class="pd"><b>टेस्ट-2 — Workshop-प्रवेश टेस्ट:</b> online कोर्स पूरा करने के बाद, workshop या कैंप में admission के लिए। ' +
    'यह सिर्फ़ पास-फ़ेल (qualifying) है — इसका कोई प्रमाण पत्र नहीं। fail हों तो जब मर्ज़ी आधी फीस पर दोबारा।</div>' +
    '<div class="pd"><b>टेस्ट-3 (मोड-अ) — प्रशिक्षण-पूर्णता:</b> workshop-प्रशिक्षण → पहली कमाई → अपने काम का फोटो या वीडियो भेजें → ' +
    'उस्ताद हुनर-प्रमाणीकरण दें → साथ में HQ की online परीक्षा — <b>दोनों ताले खुलें तभी</b> प्रशिक्षण-पूर्णता का प्रमाण पत्र।</div>' +
    '<div class="pd"><b>टेस्ट-3 (मोड-ब) — online कोर्स-पूर्णता:</b> workshop में भाग न लेने पर, online ज्ञान के पूरे ' +
    'मूल्यांकन के बाद online कोर्स-पूर्णता का प्रमाण पत्र मिलता है।</div>' +
    /* (K-1c · 17-Nov-2026, Founder का आदेश) "प्रैक्टिकल नहीं किया" वाली पंक्ति किसी प्रमाण पत्र पर नहीं छपती: उसका ज़िक्र हटा। परीक्षा-इंजन चालू है: बासी "अगले दौर में" हटा। */
    '<div class="note">कोर्स की online परीक्षा "मेरे कोर्स" पैनल से दी जाती है: कोर्स के आगे "परीक्षा दें" दबाएँ।</div>' +
    '</div>');

const P_PROOF = (
    '<div class="pcard panel" id="pnl-proof" data-nav="📸 पहली-कमाई सबूत" style="grid-column:1/-1">' +
    '<div class="ph">📸 पहली-कमाई का सबूत (मोड-अ का हिस्सा)</div>' +
    '<div class="pd">यहाँ आप अपने किए काम का फोटो या वीडियो भेजेंगे (हर फ़ाइल अधिकतम 2MB)। उस्ताद इसे देखकर हुनर-प्रमाणीकरण देंगे — ' +
    'यह प्रमाण पत्र के दो तालों में से पहला ताला है।</div>' +
    '<button class="abtn ok" style="background:var(--blue)" disabled>📤 सबूत भेजें</button> ' +
    '<span class="soon">upload-इंजन व समीक्षा-चौकी अगले दौर में</span>' +
    '</div>');

const P_CERTS = (
    '<div class="pcard panel" id="pnl-certs" data-nav="🏆 मेरे प्रमाण पत्र" style="grid-column:1/-1">' +
    '<div class="ph">🏆 मेरे प्रमाण पत्र</div>' +
    '<div class="pd">ACS पर अभी तीन प्रकार: (1) छपने-योग्य अभिरुचि-रिपोर्ट (Interest Report), (2) प्रशिक्षण-पूर्णता प्रमाण पत्र — दोहरा-ताला, ' +
    '(3) online कोर्स-पूर्णता प्रमाण पत्र। हर प्रमाण पत्र पर unique number व QR — दुनिया में कहीं से verify। ' +
    'online जाँच जारी होने से 5 साल तक; 1000 रुपये देकर 5 साल और बढ़ती है (मान्य तिथि निकलने के बाद देर का शुल्क अलग से)। मान्य अवधि में प्रमाण पत्र मुफ़्त निकलता है।</div>' +
    '<div class="note">प्रमाण पत्र "मेरे कोर्स" की तालिका से निकलता है: परीक्षा पास कीजिए, फिर 125 रुपये देकर लीजिए।</div>' +
    '</div>');

function P_PAY(extra){
  return (
    '<div class="pcard panel" id="pnl-pay" data-nav="💳 मेरे भुगतान" style="grid-column:1/-1">' +
    '<div class="ph">💳 मेरे भुगतान</div>' +
    '<div class="pd">paid सिर्फ़ ये 6 सेवाएँ: छपने-योग्य अभिरुचि-रिपोर्ट · offline प्रशिक्षण · workshop apprenticeship · ' +
    'counselor सलाह · विदेश-एजेंट connection · शिक्षक का online कोर्स (live या recorded)। बाक़ी सब हमेशा मुफ़्त: पढ़ना, जुड़ना, देखना।</div>' +
    '<div class="pd"><b>गोल्डन बैज:</b> इनमें से कोई सेवा लेने के लिए ₹300 की सालाना सदस्यता ज़रूरी है (विद्यार्थी के लिए यही Golden Pass)। ' +
    'करियर टेस्ट (वॉर्म-अप और फुल) मुफ़्त है। उसका ₹125 का प्रमाणपत्र सिर्फ़ गोल्डन बैज वालों को मिलता है।</div>' +
    '<div class="pd">ACS के अपने online कोर्स हमेशा मुफ़्त हैं।</div>' +
    (extra || '') +
    '<div class="note">💡 हर paid-सेवा पर भुगतान-बटन के ठीक ऊपर लिखा मिलेगा: सत्यापन असफल = 30 प्रतिशत जाँच-शुल्क। ' +
    'भुगतान से पहले मशीन-जाँच मुफ़्त होती है।</div>' +
    '<div class="note">पूरा हिसाब "📒 मेरा लेन-देन" पैनल में देखें; रसीद-download अगले दौर में।</div>' +
    '</div>');
}

const P_COUNSEL = (
    '<div class="pcard panel" id="pnl-counsel" data-nav="🧭 सलाह (Counselor)" style="grid-column:1/-1">' +
    '<div class="ph">🧭 सलाह — काउंसलर (Counselor)</div>' +
    '<div class="pd">सलाह का रास्ता टेस्ट से पहले भी खुला है और बाद भी। हर counselor से 5 मिनट की मुफ़्त बातचीत (free preview) ' +
    'ज़रूर मिलती है — फिर booking। booking रद्द करने पर (1 घंटा पहले तक) 90 प्रतिशत वापसी — चाहे आप रद्द करें या counselor।</div>' +
    '<div class="note">counselor-सूची (नाम · fees) यहाँ तभी दिखेगी जब उनका RM भौतिक-सत्यापन व approval पूरा होगा — ' +
    'बिना सत्यापन कोई नाम portal पर नहीं दिखता (प्रदर्शन-नियम)।</div>' +
    /* (16-Dec-2026, फ़ीस-नियम v1.1) "जितनी बार चाहें" हटा: फुल टेस्ट के लिए ईमेल-रजिस्ट्रेशन, दिन में अधिकतम 2 परीक्षा */
    '<div class="pd" style="margin-top:14px"><b>🧭 अभिरुचि-परीक्षण:</b> वॉर्म-अप टेस्ट (24 प्रश्न) और फुल टेस्ट (120 प्रश्न), दोनों मुफ़्त हैं। ' +
    'फुल टेस्ट के लिए ईमेल से रजिस्ट्रेशन ज़रूरी है। एक दिन में अधिकतम 2 परीक्षा (करियर टेस्ट और कोर्स-परीक्षा मिलाकर)। ' +
    'नतीजा मुफ़्त दिखता है और आपके फ़ोन में ही रहता है। फुल टेस्ट का छपने-योग्य प्रमाणपत्र (PDF: Print/WhatsApp) ₹125 में, और वह सिर्फ़ गोल्डन बैज वालों को मिलता है — हर नए नतीजे का अपना प्रमाणपत्र।</div>' +
    '<a class="abtn ok" style="display:inline-block;text-decoration:none;margin:6px 0" href="/aptitude-test.html" data-href-en="/en/aptitude-test.html">📝 अभिरुचि-परीक्षण शुरू/जारी करें</a>' +
    '<div id="apt-last-report-status" class="note">पिछली रिपोर्ट जाँची जा रही है…</div>' +
    '</div>');

const P_HELP = (
    '<div class="pcard panel" id="pnl-help" data-nav="🆘 सहायता व शिकायत" style="grid-column:1/-1">' +
    '<div class="ph">🆘 सहायता व शिकायत</div>' +
    '<div class="pd">कोई दिक़्क़त, सवाल या शिकायत हो — सीधे लिखें। शिकायत की स्वतंत्र सुनवाई ACS की Trust Policy का हिस्सा है।</div>' +
    '<a class="abtn ok" style="display:inline-block;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/919431210092">💬 WhatsApp पर लिखें</a> ' +
    '<a class="abtn ok" style="background:var(--blue);display:inline-block;text-decoration:none" href="mailto:info@ffgpmt.org">✉️ Email भेजें</a>' +
    '</div>');

/* --- सिर्फ़ विद्यार्थी --- */
const P_WORKSHOP_ST = (
    '<div class="pcard panel" id="pnl-workshop" data-nav="🛠️ Workshop व कैंप" style="grid-column:1/-1">' +
    '<div class="ph">🛠️ Workshop व कैंप</div>' +
    '<div class="pd">रास्ता: मुफ़्त पढ़ो → टेस्ट-2 पास करो → अपने पास के workshop में paid-प्रशिक्षण (अवधि कोर्स के हिसाब से 15 से 300 दिन)। ' +
    'पास में workshop न हो तो 10 या ज़्यादा पास-विद्यार्थी मिलकर online निवेदन करें — RM या ZM कैंप लगवाएँगे।</div>' +
    '<div class="pd">ℹ️ 16 से 18 साल वालों के लिए: प्रशिक्षण-कैंप व भ्रमण सिर्फ़ Guardian (अभिभावक) की सहमति से — या Guardian साथ जाएँ।</div>' +
    '<button class="abtn ok" style="background:var(--blue)" disabled>🙏 कैंप-निवेदन भेजें</button> ' +
    '<span class="soon">workshop-सूची व निवेदन-इंजन अगले दौर में</span>' +
    '</div>');

/* --- सिर्फ़ नौकरी-प्रशिक्षु (jobseeker) --- */
const P_JOBS = (
    '<div class="pcard panel" id="pnl-jobs" data-nav="💼 नौकरी-खोज" style="grid-column:1/-1">' +
    '<div class="ph">💼 नौकरी-खोज (नौकरी का पेड़)</div>' +
    '<div class="pd"><b>दो तने:</b> (1) सरकारी नौकरी — exam के रास्ते (तैयारी-कोर्स मुफ़्त पढ़ें); (2) प्राइवेट — चार डाल: ' +
    'स्वरोजगार · अपने इलाक़े के छोटे उद्यम में रोजगार · कॉर्पोरेट सेक्टर · विदेश में रोजगार।</div>' +
    '<div class="pd"><b>तरक़्क़ी की 6 सीढ़ियाँ:</b> प्रशिक्षु → सहायक → कुशल कर्मी → प्रधान कर्मी → प्रबंधक → मालिक। ' +
    'कुशल-स्तर से ऊपर बढ़ने पर दो दरवाज़े खुलते हैं — अपना काम शुरू करना (मालिक) या ACS-उस्ताद बनकर सिखाना।</div>' +
    '<div class="pd"><b>विदेश-रोजगार के पक्के नियम:</b> agent को आप कुछ नहीं देते — उसका commission नियोक्ता (employer) से आता है; ' +
    'आप सिर्फ़ ACS को platform-fee देते हैं। eMigrate पंजीकरण अनिवार्य। नियोक्ता से संपर्क सिर्फ़ dashboard से — बाहर के वादों पर भरोसा न करें।</div>' +
    '<div class="pd">ℹ️ उम्र-नियम: सदस्यता और job-तैयारी 10 साल से; असली job व joining 18 साल से (18 से कम पर अभिभावक की सहमति ज़रूरी)।</div>' +
    '<div class="note">नियोक्ता की माँग-सूची (कौन-सा काम · कितने अवसर · देश-विदेश) approval-श्रृंखला चालू होने पर यहीं दिखेगी।</div>' +
    '<span class="soon">नौकरी-सूची इंजन अगले दौर में</span>' +
    '</div>');

const P_BADGE = (
    '<div class="pcard panel" id="pnl-badge" data-nav="🏅 सालाना सदस्यता (गोल्डन बैज)" style="grid-column:1/-1">' +
    '<div class="ph">🏅 सालाना सदस्यता: एक गोल्डन बैज</div>' +
    '<div class="pd">रजिस्ट्रेशन मुफ़्त है। कोई सेवा लेने (जैसे job के लिए apply, offline प्रशिक्षण, सलाह) के लिए यह सालाना सदस्यता ज़रूरी है। ' +
    'करियर टेस्ट मुफ़्त है; उसका ₹125 का प्रमाणपत्र गोल्डन बैज वालों को मिलता है। 18 साल से कम उम्र पर हर कम साल के लिए 12 प्रतिशत छूट (10 साल पर सिर्फ़ 12 रुपये)। नौकरी-प्रशिक्षु और उद्यमी के लिए न्यूनतम उम्र 10 साल।</div>' +
    '<div class="pd"><b>शुल्क (365 दिन):</b> 300 रुपये। हर जगह एक ही दर।</div>' +
    '<div class="note">वापसी-नियम (एक ही): हमारी गलती हो तो 100 प्रतिशत वापस; बाक़ी हर हाल में भुगतान-वापसी = ' +
    '(पूरी फीस में से 30 प्रतिशत काटकर) × बचे दिन ÷ 365।</div>' +
    '<div class="ph" style="margin-top:14px">🤝 referral (जान-पहचान से जोड़ो, इनाम पाओ)</div>' +
    '<div class="pd">भुगतान से पहले नीचे referral-code भर सकते हैं (वैकल्पिक) — लाने वाले का ACS-नंबर। ' +
    'इनाम-सूत्र: दोनों के बैज-शुल्क में से कम वाले का एक-तिहाई। सीमा: बैज के पहले 3 सप्ताह में, हर सप्ताह 1 (स्वयंसेवक असीमित)।</div>' +
    '<div id="refCodeRow" class="pd">🤝 referral-code (वैकल्पिक): ' +
    '<input id="refCode" placeholder="जैसे ACS-2026-907642" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:230px;margin-left:6px"></div>' +
    '<div class="pd">आपका अपना code (सक्रिय बैज पर): <b id="myRefCode">—</b> · उपयोग: <span id="refQuota">—</span></div>' +
    '<div id="refList"><span class="note">आपके referral यह पैनल खोलने पर दिखेंगे…</span></div>' +
    '<div class="pd">🎁 fund gift करें — लाभार्थी का ACS-नंबर: ' +
    '<input id="refGiftTo" placeholder="ACS-2026-…" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:200px"> ' +
    '<button class="abtn ok" id="refGiftBtn" type="button">🎁 भेजें</button></div>' +
    '<div id="refMsg" class="msg"></div>' +
    '<div id="badgeStatus" class="note">स्थिति जाँची जा रही है…</div>' +
    '<div id="badgeRmNote" class="note" style="color:#8a5a00"><b>ध्यान दें:</b> भुगतान के बाद RM (क्षेत्रीय अधिकारी) आपका पता व जानकारी जाँचेंगे। ' +
    'अगर सत्यापन असफल हुआ तो 30 प्रतिशत जाँच-शुल्क कटकर बाक़ी वापस मिलेगा (यह जुर्माना नहीं — जाँच का ख़र्च)।</div>' +
    '<div id="badgePinRow" class="pd" style="display:none">📮 अपने घर का 6-अंकों का पिन कोड लिखें — RM की जाँच के लिए ज़रूरी: ' +
    '<input id="badgePin" inputmode="numeric" maxlength="6" placeholder="जैसे 851201" ' +
    'style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:150px;margin-left:6px"></div>' +
    '<button class="abtn ok" id="badgeBuyBtn" data-act="badge-buy" style="background:#B8860B;display:none">🏅 गोल्डन बैज के लिए भुगतान करें</button>' +
    '<div id="badgeMsg" class="msg"></div>' +
    '</div>');

/* (काम-5 · 27-Jul) Student Golden Badge — v3.7: flat ₹300, उम्र-छूट server-गणना,
   RM-क़तार नहीं (भुगतान = तुरंत सक्रिय), रंग गोल्डन। id वही (साझा बैज-इंजन चले);
   पिन-row जान-बूझकर नहीं — Golden में क्षेत्र-भेद लागू नहीं। */
const P_BADGE_GOLD = (
    '<div class="pcard panel" id="pnl-badge" data-nav="🏅 गोल्डन बैज" style="grid-column:1/-1">' +
    '<div class="ph">🏅 गोल्डन बैज</div>' +
    /* (16-Dec-2026, फ़ीस-नियम v1.1) "365 दिन असीमित" हटा: हर परीक्षा सबके लिए मुफ़्त; प्रमाणपत्र सिर्फ़ सक्रिय गोल्डन बैज से */
    '<div class="pd">पढ़ना मुफ़्त है। हर परीक्षा भी मुफ़्त है (ईमेल से रजिस्ट्रेशन ज़रूरी; एक दिन में अधिकतम 2)। ' +
    'कोई सेवा लेने (जैसे केंद्र या workshop में सीखना, सलाह) के लिए गोल्डन बैज ज़रूरी है; यही विद्यार्थी की सालाना सदस्यता है। ' +
    'प्रमाणपत्र (₹125, 5 साल मान्य) भी सिर्फ़ सक्रिय गोल्डन बैज वालों को मिलता है।</div>' +
    '<div class="pd"><b>शुल्क (365 दिन):</b> सबके लिए सीधा 300 रुपये — गाँव/क़स्बा/महानगर का भेद नहीं। ' +
    '18 से कम उम्र पर छूट: हर कम-वर्ष पर 12 प्रतिशत — जैसे 10 वर्ष = 12 रुपये · 14 वर्ष = 156 रुपये · ' +
    '16 वर्ष = 228 रुपये। सही रक़म आपकी जन्मतिथि से अपने-आप बनेगी।</div>' +
    '<div class="note" style="color:#8a5a00"><b>अभिभावक-नियम:</b> 18 से कम उम्र पर भुगतान अभिभावक की ' +
    'सहमति/उपस्थिति में ही करें।</div>' +
    '<div class="note">भुगतान होते ही Badge तुरंत सक्रिय — कोई RM-जाँच नहीं। वापसी-नियम: ACS की तकनीकी ग़लती = ' +
    'पूरा वापस; अन्यथा (पूरी फीस में से 30 प्रतिशत काटकर) × बचे दिन ÷ 365।</div>' +
    '<div class="ph" style="margin-top:14px">🤝 referral (जान-पहचान से जोड़ो, इनाम पाओ)</div>' +
    '<div class="pd">भुगतान से पहले नीचे referral-code भर सकते हैं (वैकल्पिक) — लाने वाले का ACS-नंबर। ' +
    'इनाम-सूत्र: दोनों के बैज-शुल्क में से कम वाले का एक-तिहाई। सीमा: बैज के पहले 3 सप्ताह में, हर सप्ताह 1 (स्वयंसेवक असीमित)।</div>' +
    '<div id="refCodeRow" class="pd">🤝 referral-code (वैकल्पिक): ' +
    '<input id="refCode" placeholder="जैसे ACS-2026-907642" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:230px;margin-left:6px"></div>' +
    '<div class="pd">आपका अपना code (सक्रिय बैज पर): <b id="myRefCode">—</b> · उपयोग: <span id="refQuota">—</span></div>' +
    '<div id="refList"><span class="note">आपके referral यह पैनल खोलने पर दिखेंगे…</span></div>' +
    '<div class="pd">🎁 fund gift करें — लाभार्थी का ACS-नंबर: ' +
    '<input id="refGiftTo" placeholder="ACS-2026-…" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:200px"> ' +
    '<button class="abtn ok" id="refGiftBtn" type="button">🎁 भेजें</button></div>' +
    '<div id="refMsg" class="msg"></div>' +
    '<div id="badgeStatus" class="note">स्थिति जाँची जा रही है…</div>' +
    '<button class="abtn ok" id="badgeBuyBtn" data-act="badge-buy" style="background:#B8860B;display:none">🏅 गोल्डन बैज के लिए भुगतान करें</button>' +
    '<div id="badgeMsg" class="msg"></div>' +
    '</div>');

/* (v2.21, खेप S-2; Founder 28-Nov: "नियोक्ता और उद्यमी की सदस्यता भुगतान होते ही चालू") सालाना सदस्यता, तुरंत चालू:
   नियोक्ता और उद्यमी। id वही (pnl-badge: साझा बैज-इंजन चले); पिन-row नहीं (server इन दोनों से पिन नहीं माँगता);
   RM की क़तार नहीं (server: enqueueBadgeRM में MEMBER_NOW_ROLES)। उद्यमी पर 18 से कम उम्र की छूट (विद्यार्थी वाला सूत्र, न्यूनतम 16)। */
function P_MEMBER_NOW(kind){
  return (
    '<div class="pcard panel" id="pnl-badge" data-nav="🏅 गोल्डन बैज" style="grid-column:1/-1">' +
    '<div class="ph">🏅 गोल्डन बैज</div>' +
    '<div class="pd">रजिस्ट्रेशन मुफ़्त है। कोई सेवा लेने के लिए ₹300 की सालाना सदस्यता ज़रूरी है।</div>' +
    '<div class="pd"><b>शुल्क (365 दिन):</b> 300 रुपये। हर जगह एक ही दर।</div>' +
    (kind === "entrepreneur" ?
      '<div class="pd">18 से कम उम्र पर छूट: हर कम-वर्ष पर 12 प्रतिशत, जैसे 16 वर्ष = 228 रुपये · 17 वर्ष = 264 रुपये। ' +
      'सही रक़म आपकी जन्मतिथि से अपने-आप बनेगी।</div>' +
      '<div class="note" style="color:#8a5a00"><b>अभिभावक-नियम:</b> 18 से कम उम्र पर भुगतान अभिभावक की ' +
      'सहमति/उपस्थिति में ही करें।</div>' : '') +
    '<div class="note">भुगतान होते ही सदस्यता तुरंत चालू, RM की क़तार नहीं।' +
    (kind === "employer" ? ' पर सूची में आपका नाम RM की जाँच और approval के बाद ही दिखेगा।' : '') +
    ' वापसी-नियम: ACS की तकनीकी ग़लती = पूरा वापस; अन्यथा (पूरी फीस में से 30 प्रतिशत काटकर) × बचे दिन ÷ 365।</div>' +
    '<div class="ph" style="margin-top:14px">🤝 referral (जान-पहचान से जोड़ो, इनाम पाओ)</div>' +
    '<div class="pd">भुगतान से पहले नीचे referral-code भर सकते हैं (वैकल्पिक) — लाने वाले का ACS-नंबर। ' +
    'इनाम-सूत्र: दोनों के बैज-शुल्क में से कम वाले का एक-तिहाई। सीमा: बैज के पहले 3 सप्ताह में, हर सप्ताह 1 (स्वयंसेवक असीमित)।</div>' +
    '<div id="refCodeRow" class="pd">🤝 referral-code (वैकल्पिक): ' +
    '<input id="refCode" placeholder="जैसे ACS-2026-907642" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:230px;margin-left:6px"></div>' +
    '<div class="pd">आपका अपना code (सक्रिय बैज पर): <b id="myRefCode">—</b> · उपयोग: <span id="refQuota">—</span></div>' +
    '<div id="refList"><span class="note">आपके referral यह पैनल खोलने पर दिखेंगे…</span></div>' +
    '<div class="pd">🎁 fund gift करें — लाभार्थी का ACS-नंबर: ' +
    '<input id="refGiftTo" placeholder="ACS-2026-…" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:200px"> ' +
    '<button class="abtn ok" id="refGiftBtn" type="button">🎁 भेजें</button></div>' +
    '<div id="refMsg" class="msg"></div>' +
    '<div id="badgeStatus" class="note">स्थिति जाँची जा रही है…</div>' +
    '<button class="abtn ok" id="badgeBuyBtn" data-act="badge-buy" style="background:#B8860B;display:none">🏅 गोल्डन बैज के लिए भुगतान करें</button>' +
    '<div id="badgeMsg" class="msg"></div>' +
    '</div>');
}

const P_PAY_JOBSEEKER_EXTRA = (
    '<div class="pd"><b>platform-fee:</b> नौकरी मिलने के रास्ते में आप सिर्फ़ ACS को platform-fee देते हैं — ' +
    'किसी agent या बिचौलिए को एक रुपया भी नहीं। नियोक्ता से worker-fee शून्य।</div>');

/* --- सिर्फ़ उद्योग-प्रशिक्षु (entrepreneur) --- */
const P_UDYAM = (
    '<div class="pcard panel" id="pnl-udyam" data-nav="🌍 950+ उद्यम" style="grid-column:1/-1">' +
    '<div class="ph">🌍 950 से ज़्यादा उद्यमों की सूची</div>' +
    '<div class="pd">24 सेक्टर में बँटे 950 से ज़्यादा उद्यम — हर उद्यम पर निवेश-रेंज, बाज़ार-जानकारी और bank-finance-ready ' +
    'project report की तैयारी। अपनी रुचि व जेब के हिसाब से उद्यम चुनें; कोर्स का Module-8 आपकी अपनी project report बनवाता है।</div>' +
    '<a class="abtn ok" style="display:inline-block;text-decoration:none" href="/udyam/" data-href-en="/en/industries/">🌍 उद्यम-सूची खोलें</a>' +
    '</div>');

const P_ECOSYS = (
    '<div class="pcard panel" id="pnl-ecosys" data-nav="🌱 उद्यमी-सहयोग" style="grid-column:1/-1">' +
    '<div class="ph">🌱 उद्यमी-सहयोग ecosystem</div>' +
    '<div class="pd">ACS का साथ सिर्फ़ उद्यम शुरू करवाने तक नहीं — <b>पहला ग्राहक मिलने तक</b> (First Customer Mission, 90-दिन साथ)। ' +
    'आगे की परतें: असफल होने पर नई योजना (Failure Recovery) · परिवार-सहयोग व महिला-उद्यमिता परतें · ज़िले की माँग-जानकारी।</div>' +
    '<div class="pd"><b>निवेश-सीढ़ी:</b> L1 (शून्य रुपये से शुरुआत) से L15 तक — मालिक बनते ही यह सीढ़ी आपके सामने खुलती है। ' +
    'सफलता का पैमाना नौकरी नहीं — <b>टिकाऊ आय</b> है।</div>' +
    '<div class="note">⚖️ दो पक्के सिद्धांत: (1) ACS ख़ुद बैंक या निवेशक कभी नहीं — सिर्फ़ अधिकृत संस्थाओं से जोड़ने वाला पुल; ' +
    '(2) AI सिर्फ़ निर्णय-सहायक है — अंतिम निर्णय हमेशा आपका, बड़े फ़ैसलों पर मानव-समीक्षा ज़रूरी।</div>' +
    '<span class="soon">ecosystem-इंजन just-in-time — अपने दौर में</span>' +
    '</div>');

const P_PARTNERS = (
    '<div class="pcard panel" id="pnl-partners" data-nav="🤝 मेरे सहयोगी" style="grid-column:1/-1">' +
    '<div class="ph">🤝 मेरे सहयोगी — उस्ताद · विक्रेता · वित्त मित्र</div>' +
    '<div class="pd"><b>उस्ताद:</b> हुनर सिखाने व राह दिखाने वाला mentor — workshop-प्रशिक्षण व हुनर-प्रमाणीकरण इन्हीं से।</div>' +
    '<div class="pd"><b>विक्रेता (Vendor):</b> यंत्र · कच्चा-माल · packaging · license-सहायता · marketing — सब एक जगह। ' +
    'सूची में सिर्फ़ वही नाम दिखेंगे जिनका RM भौतिक-सत्यापन व approval पूरा है। ACS मंच है — सौदे का पक्ष नहीं।</div>' +
    '<div class="pd"><b>वित्त मित्र (Finance Mitra):</b> बैंक · सरकारी योजना · NBFC · CSR से जोड़ने वाला पुल — ' +
    '<b>आपसे शून्य शुल्क</b> (उसका commission संस्था से)।</div>' +
    '<div class="note">⚠️ चेतावनी: loan दिलाने के नाम पर कोई अग्रिम पैसा माँगे तो एक रुपया न दें — तुरंत शिकायत करें; ' +
    'ऐसा करने वाले का तत्काल निष्कासन व कानूनी कार्रवाई का नियम है।</div>' +
    '<span class="soon">सत्यापित-सूचियाँ approval-श्रृंखला चालू होने पर यहीं</span>' +
    '</div>');

const P_TOUR = (
    '<div class="pcard panel" id="pnl-tour" data-nav="🗺️ Industrial Tour" style="grid-column:1/-1">' +
    '<div class="ph">🗺️ Industrial Tour (औद्योगिक भ्रमण)</div>' +
    '<div class="pd">उद्यम लगाने से पहले उसे चलते हुए देखो और वहीं काम सीखो — हर जगह कम-से-कम 5 दिन रहना। सीढ़ी: ' +
    '20 लाख रुपये से छोटा उद्यम → अपने इलाक़े/देश के समानांतर उद्यम में 1 महीना ख़ुद काम; ' +
    '20 लाख से 1 करोड़ → अपने राज्य का बेहतरीन उद्योग, 15 दिन; ' +
    '1 से 10 करोड़ → देश का best industrial area, 10 दिन; ' +
    '10 करोड़ से ऊपर → अंतरराष्ट्रीय औद्योगिक केंद्र, 5 दिन।</div>' +
    '<div class="pd">न्यूनतम उम्र 16 (16 से 18 पर Guardian-नियम)। न्यूनतम राशि पहले बताई जाती है; पैसा escrow में रहता है; ' +
    'हर यात्री का बीमा व 24×7 आपात-लाइन।</div>' +
    '<button class="abtn ok" style="background:var(--blue)" disabled>🗺️ Tour की जानकारी माँगें</button> ' +
    '<span class="soon">tour-इंजन just-in-time — अपने दौर में</span>' +
    '</div>');

const P_EXAMCERT_ENT = (
    '<div class="pcard panel" id="pnl-examcert" data-nav="📝 परीक्षा व प्रमाण पत्र" style="grid-column:1/-1">' +
    '<div class="ph">📝 परीक्षा व प्रमाण पत्र (छोटा नक़्शा)</div>' +
    '<div class="pd">रास्ता: मुफ़्त कोर्स पढ़ो → टेस्ट-2 (workshop-प्रवेश, qualifying) → workshop-प्रशिक्षण → पहली कमाई → ' +
    'उस्ताद-प्रमाणीकरण + HQ की online परीक्षा: दोनों ताले खुलें तभी प्रशिक्षण-पूर्णता का प्रमाण पत्र। ' +
    'workshop में भाग न लें तो online परीक्षा पास करके online कोर्स-पूर्णता का प्रमाण पत्र।</div>' +
    '<div class="note">हर प्रमाण पत्र पर unique number व QR — दुनिया में कहीं से verify। online जाँच जारी होने से 5 साल तक; 1000 रुपये में 5 साल और (मान्य तिथि के बाद देर का शुल्क अलग से)।</div>' +
    '</div>');

/* --- Teacher-परिवार (teacher · ustad) के साझा टुकड़े ---
   स्रोत-पंक्तियाँ: rules-consent-teacher/ustad (v1.1-मानक) — दोनों में समान:
   badge-slab + 45-उम्र नियम · 7% lifetime royalty + नॉमिनी · fee min/max ·
   भुगतान 7/10 कार्य-दिवस · hold 60 दिन (सूचना 48 घंटे)। */

const P_TU_EARN = (
    '<div class="pcard panel" id="pnl-earn" data-nav="💰 कमाई व royalty" style="grid-column:1/-1">' +
    '<div class="ph">💰 कमाई व royalty</div>' +
    '<div class="pd"><b>पढ़ाने/सिखाने की fee:</b> आप ख़ुद तय करें — ACS की न्यूनतम से नीचे कभी नहीं, ' +
    'अधिकतम पर कोई बंदिश नहीं। न्यूनतम slab हर सेवा-पेज पर साफ़ दिखती है।</div>' +
    '<div class="pd"><b>कोर्स-royalty:</b> आपका बनाया कोर्स जितनी बार बिके — मूल Course Creator के नाते ' +
    '<b>7 प्रतिशत आजीवन (lifetime)</b> आपको; आपके बाद आपके नॉमिनी को। कोर्स किसी तीसरी भाषा में बने तो ' +
    'उस संस्करण पर भी 7 प्रतिशत आपका ही। royalty और अपनी fee — दोनों साथ मिल सकते हैं।</div>' +
    '<div class="pd"><b>भुगतान-चक्र:</b> भारत में 7 कार्य-दिवस · अंतरराष्ट्रीय 10। किसी जाँच में भुगतान ' +
    'ज़्यादा-से-ज़्यादा 60 दिन रुक सकता है — रोकने की सूचना 48 घंटे के भीतर मिलेगी।</div>' +
    '<span class="soon">कमाई-खाता व रसीदें अगले दौर में यहीं</span>' +
    '</div>');

const P_TU_BADGE = (
    '<div class="pcard panel" id="pnl-badge" data-nav="🏅 गोल्डन बैज" style="grid-column:1/-1">' +
    '<div class="ph">🏅 गोल्डन बैज</div>' +
    '<div class="pd"><b>शुल्क (365 दिन):</b> 300 रुपये। हर जगह एक ही दर।</div>' +
    '<div class="pd"><b>ज़रूरी:</b> सेवा बेचने (पढ़ाना, सिखाना, सलाह) के लिए यह सालाना सदस्यता ज़रूरी है। हर उम्र पर यही दर, उम्र वाली फ़ीस नहीं। ' +
    'भुगतान के बाद RM जाँच करेंगे; जाँच पूरी होने पर सदस्यता चालू होगी और सत्यापित का निशान मिलेगा। ' +
    'नवीनीकरण हर साल 1 अप्रैल से 31 मार्च के हिसाब से; नवीनीकरण-खिड़की 1 से 25 मार्च।</div>' +
    '<div class="note">वापसी-नियम (एक ही): हमारी गलती हो तो 100 प्रतिशत वापस; बाक़ी हर हाल में ' +
    'भुगतान-वापसी = (पूरी फीस में से 30 प्रतिशत काटकर) × बचे दिन ÷ 365।</div>' +
    '<div class="ph" style="margin-top:14px">🤝 referral (जान-पहचान से जोड़ो, इनाम पाओ)</div>' +
    '<div class="pd">भुगतान से पहले नीचे referral-code भर सकते हैं (वैकल्पिक) — लाने वाले का ACS-नंबर। ' +
    'इनाम-सूत्र: दोनों के बैज-शुल्क में से कम वाले का एक-तिहाई। सीमा: बैज के पहले 3 सप्ताह में, हर सप्ताह 1 (स्वयंसेवक असीमित)।</div>' +
    '<div id="refCodeRow" class="pd">🤝 referral-code (वैकल्पिक): ' +
    '<input id="refCode" placeholder="जैसे ACS-2026-907642" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:230px;margin-left:6px"></div>' +
    '<div class="pd">आपका अपना code (सक्रिय बैज पर): <b id="myRefCode">—</b> · उपयोग: <span id="refQuota">—</span></div>' +
    '<div id="refList"><span class="note">आपके referral यह पैनल खोलने पर दिखेंगे…</span></div>' +
    '<div class="pd">🎁 fund gift करें — लाभार्थी का ACS-नंबर: ' +
    '<input id="refGiftTo" placeholder="ACS-2026-…" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:200px"> ' +
    '<button class="abtn ok" id="refGiftBtn" type="button">🎁 भेजें</button></div>' +
    '<div id="refMsg" class="msg"></div>' +
    '<div id="badgeStatus" class="note">स्थिति जाँची जा रही है…</div>' +
    '<div id="badgeRmNote" class="note" style="color:#8a5a00"><b>ध्यान दें:</b> भुगतान के बाद RM (क्षेत्रीय अधिकारी) आपकी जानकारी जाँचेंगे। ' +
    'अगर सत्यापन असफल हुआ तो 30 प्रतिशत जाँच-शुल्क कटकर बाक़ी वापस मिलेगा (यह जुर्माना नहीं — जाँच का ख़र्च)।</div>' +
    '<div id="badgePinRow" class="pd" style="display:none">📮 अपने घर का 6-अंकों का पिन कोड लिखें — RM की जाँच के लिए ज़रूरी: ' +
    '<input id="badgePin" inputmode="numeric" maxlength="6" placeholder="जैसे 851201" ' +
    'style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:150px;margin-left:6px"></div>' +
    '<button class="abtn ok" id="badgeBuyBtn" data-act="badge-buy" style="background:#B8860B;display:none">🏅 गोल्डन बैज के लिए भुगतान करें</button>' +
    '<div id="badgeMsg" class="msg"></div>' +
    '</div>');

function P_RULES_LINK(file, who){
  return (
    '<div class="pcard panel" id="pnl-rules" data-nav="📜 मेरा नियम-पत्र" style="grid-column:1/-1">' +
    '<div class="ph">📜 मेरा नियम-पत्र (एग्रीमेंट)</div>' +
    '<div class="pd">' + who + ' के सब नियम — वही जो आपने registration पर स्वीकारे। POSH · POCSO · DPDP का पालन ' +
    'हर हाल में अनिवार्य; किसी शिकायत पर पहले 7-दिन का Show-Cause (अपनी बात रखने का पूरा मौक़ा)।</div>' +
    '<a class="abtn ok" style="display:inline-block;text-decoration:none" target="_blank" rel="noopener" href="/' + file + '" data-href-en="/en/' + file + '">📜 पूरा नियम-पत्र पढ़ें</a>' +
    '</div>');
}

/* --- सिर्फ़ शिक्षक (teacher) --- */
const P_TCH_CONTENT = (
    '<div class="pcard panel" id="pnl-content" data-nav="📖 मेरा content व कोर्स" style="grid-column:1/-1">' +
    '<div class="ph">📖 मेरा content व कोर्स</div>' +
    '<div class="pd">आप अपने नाम से कोर्स/content बनाते हैं — <b>सिर्फ़ मौलिक (अपना लिखा) content</b>; ' +
    'content को समय-समय पर अप-टू-डेट रखना आपका कर्तव्य है। content-चोरी पर तत्काल समाप्ति का नियम है।</div>' +
    '<div class="pd">आपका कोर्स ZM-office की Content Creator टीम ACS-रूप (कक्षा-6 हिंदी · चित्र · जाँच) देकर चमकाती है — ' +
    'मूल रचनाकार का श्रेय और 7 प्रतिशत royalty हमेशा आपकी ही रहती है।</div>' +
    '<div class="pd"><b>आपकी पटरी:</b> एकेडमिक पढ़ाई — वर्ग-6 से PhD तक (स्कूल/कॉलेज/University स्तर)। ' +
    'पुश्तैनी या हाथ के हुनर (सिलाई, मशीन-मरम्मत, काश्तकारी आदि) की हाथ-सिखाई का घर अलग है — उस्ताद।</div>' +
    '<div class="pd"><b>पहचान-नियम:</b> यहाँ आप अपने नाम से पढ़ाते और कमाते हैं। किसी केंद्र के भीतर, केंद्र के ' +
    'नाम से पढ़ाना = केंद्र-प्रशिक्षक — वह व्यवस्था केंद्र के डैशबोर्ड (Dashboard) से चलती है, उसका अलग login नहीं होता।</div>' +
    '<a class="abtn ok" style="background:var(--blue);display:inline-block;text-decoration:none" href="/courses/hi/" data-href-en="/courses/en/">🌍 live कोर्स-सूची देखें</a> ' +
    '<span class="soon">कोर्स भेजने का इंजन अगले दौर में</span>' +
    '<div class="note">इंजन बनने तक अपना कोर्स-प्रस्ताव (विषय + छोटा ख़ाका) 🆘 सहायता-पैनल के WhatsApp/Email से भेज सकते हैं।</div>' +
    '</div>');

/* (P-1b · 18-Nov-2026) शिक्षक/उस्ताद का paid online कोर्स: प्रस्ताव लिखना और ACS की जाँच। server: class_server.js v1.8।
   Founder के फ़ैसले (18-Nov): पहले live कक्षा (उसी का वीडियो बाद में recorded कोर्स); वीडियो अभी YouTube पर;
   जाँच Founder और Admin करें। यह पैनल पुराने "🎥 Live class" वाले ख़ाली पैनल (pnl-live) की जगह लेता है। */
const P_ONLINE_CRS = (
    '<div class="pcard panel" id="pnl-online" data-nav="💻 मेरे online कोर्स" style="grid-column:1/-1">' +
    '<div class="ph">💻 मेरे online कोर्स</div>' +
    '<div class="pd">यहाँ आप अपने paid online कोर्स का प्रस्ताव लिखते हैं।</div>' +
    '<div class="pd">ACS की जाँच के बाद ही कोर्स आगे बढ़ता है।</div>' +
    '<div class="pd">अभी live कक्षा वाला कोर्स बनता है। live कक्षा का वीडियो बाद में recorded कोर्स बनेगा।</div>' +
    '<details class="k1rules"><summary>ℹ️ online कोर्स के नियम देखें</summary>' +
    '<div class="pd">हर 100 रुपये फ़ीस में से 90 रुपये आपके। 5 रुपये ACS के, और 5 रुपये राज्य की टीम के।</div>' +
    '<div class="pd">वीडियो का कोई ख़र्च हो, तो वह आपके 90 रुपये वाले हिस्से से कटता है।</div>' +
    '<div class="pd">पहली कक्षा से पहले विद्यार्थी नाम वापस ले, तो उसे 90 प्रतिशत फ़ीस वापस मिलती है। पहली कक्षा के बाद वापसी नहीं।</div>' +
    '<div class="pd">ACS या शिक्षक की ग़लती से कक्षा न हो, तो विद्यार्थी को पूरी फ़ीस वापस मिलती है।</div>' +
    '<div class="pd">कोई एक कक्षा न हो सके, तो उसकी भरपाई-कक्षा ज़रूरी है। कक्षा-सूची में उस कक्षा पर "कक्षा नहीं हो सकेगी" दबाएँ और नई तारीख़ दें।</div>' +
    '<div class="pd">बताकर रद्द की गई कक्षा = 1 गिनती। बिना बताए न हुई कक्षा = 2 गिनती। 90 दिन में 3 गिनती पर निशान, 5 पर नया कोर्स भेजने पर रोक।</div>' +
    '<div class="pd">कोर्स न चल सके, तो उसे "⋯ और विकल्प" से रद्द करें। तब हर जुड़े विद्यार्थी को पूरी फ़ीस वापस जाती है, और आपका हिस्सा नहीं बनता।</div>' +
    '<div class="pd">विद्यार्थी-सूची में सिर्फ़ नाम, ACS नंबर और खोली कक्षाएँ दिखती हैं।</div>' +
    '<div class="pd">कक्षा का वीडियो अभी YouTube पर चलता है।</div>' +
    '<div class="pd">YouTube पर live के लिए आपकी उम्र 16 साल या उससे ज़्यादा हो, और आपका channel verified हो।</div>' +
    '<div class="pd">पहली बार live चालू होने में 24 घंटे तक लग सकते हैं।</div>' +
    '<div class="pd">फ़ोन के YouTube app से live के लिए कम से कम 50 subscriber चाहिए। computer से live में यह शर्त नहीं है।</div>' +
    '<div class="pd">कोर्स मंज़ूर होने के बाद हर कक्षा की YouTube कड़ी यहीं डालें। कड़ी सिर्फ़ ACS के server पर रहती है।</div>' +
    '<div class="pd">कड़ी सिर्फ़ फ़ीस देने वाले विद्यार्थी को मिलती है, कक्षा से 15 मिनट पहले से कक्षा ख़त्म होने तक।</div>' +
    '<div class="pd">कोई विद्यार्थी कड़ी आगे भेज सकता है। इसे पूरी तरह रोका नहीं जा सकता।</div>' +
    '</details>' +
    '<div class="pd">🌏 आगे का सपना: ACS वाणी से आप अपनी भाषा में पढ़ाएँगे, और बच्चे अपनी-अपनी भाषा में सुनेंगे।</div>' +
    '<div id="ocList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="ocMsg" class="msg"></div>' +
    '</div>');

/* --- सिर्फ़ उस्ताद (ustad) --- */
const P_UST_CERTIFY = (
    '<div class="pcard panel" id="pnl-certify" data-nav="🎓 शागिर्द-प्रमाणीकरण" style="grid-column:1/-1">' +
    '<div class="ph">🎓 शागिर्द का हुनर-प्रमाणीकरण (आपकी सबसे बड़ी ज़िम्मेदारी)</div>' +
    '<div class="pd">प्रमाण पत्र पर <b>दोहरा-ताला</b> है: <b>पहला ताला आपका</b> — शागिर्द की पहली कमाई के बाद, ' +
    'उसके किए काम का फोटो/वीडियो और पूरा practical देखकर आप हुनर-प्रमाणीकरण देते हैं। ' +
    '<b>दूसरा ताला</b> — HQ के एग्जामिनेशन विभाग की online परीक्षा का नतीजा। दोनों ताले खुलें, ' +
    'तभी प्रशिक्षण-पूर्णता का प्रमाण पत्र बनता है — कोई एक पक्ष अकेला जारी नहीं कर सकता।</div>' +
    '<div class="pd">हाथ के हुनर को सिर्फ़ सिखाने वाला परख सकता है — इसीलिए यह ताला आपके पास है। ' +
    'आपका ईमानदार प्रमाणीकरण ही ACS की दुनिया-भर की साख है; ग़लत/झूठा प्रमाणीकरण गंभीर नियम-उल्लंघन है।</div>' +
    '<div class="note">शागिर्दों के आए सबूत (फोटो/वीडियो) की सूची और प्रमाणीकरण-बटन यहीं दिखेंगे।</div>' +
    '<span class="soon">प्रमाणीकरण-इंजन व समीक्षा-चौकी अगले दौर में</span>' +
    '</div>');

const P_UST_SKILL = (
    '<div class="pcard panel" id="pnl-skill" data-nav="🛠️ मेरा हुनर व workshop" style="grid-column:1/-1">' +
    '<div class="ph">🛠️ मेरा हुनर व workshop</div>' +
    '<div class="pd">उस्ताद की पहचान डिग्री नहीं — <b>हुनर-प्रमाण</b> है: आपके अपने किए काम के फोटो/वीडियो। ' +
    'पुश्तैनी हुनर, बरसों का अनुभव, काश्तकारी — यही आपकी योग्यता है।</div>' +
    '<div class="pd"><b>आपकी पटरी:</b> हुनर/काश्तकारी की हाथ-सिखाई। किताबी एकेडमिक पढ़ाई ' +
    '(वर्ग-6 से PhD) का घर अलग है — शिक्षक।</div>' +
    '<div class="pd">आप workshop (उस्ताद-ज्ञान का स्थान — कम-से-कम 3 साल चला हुआ) से जुड़कर सिखाते हैं। ' +
    'अभ्यास में सुरक्षा पहले; नाबालिग शागिर्द पर POCSO-नियम की ख़ास सावधानी।</div>' +
    '<span class="soon">हुनर-प्रमाण जोड़ने की जगह अगले दौर में</span>' +
    '<div class="note">इंजन बनने तक नए हुनर-प्रमाण (फोटो/वीडियो) 🆘 सहायता-पैनल के WhatsApp/Email से भेज सकते हैं।</div>' +
    '</div>');

const P_UST_MENTOR = (
    '<div class="pcard panel" id="pnl-mentor" data-nav="👥 उस्ताद-जाल" style="grid-column:1/-1">' +
    '<div class="ph">👥 उस्ताद-जाल (कल के उस्ताद)</div>' +
    '<div class="pd">दो-दरवाज़ा नियम: तरक़्क़ी की सीढ़ी पर कुशल-स्तर से ऊपर पहुँचा कर्मी या तो अपना काम (मालिक) ' +
    'शुरू कर सकता है, या ACS-उस्ताद बनकर सिखा सकता है। आपके आज के शागिर्द ही कल के उस्ताद — ' +
    'गाँव-गाँव हुनर सिखाने वालों का जाल यही है।</div>' +
    '</div>');

/* --- संस्था-जोड़ी (center · workshop) के साझा टुकड़े ---
   स्रोत: Constitution (80/7/3/5/5 · fee min/max · छूट-banner · WhatsApp panel ·
   certificate-flow) + Addendum-v2 §19-20 + v2.1-क3 संस्था-दस्तावेज़ नियम +
   rules-consent-center/workshop की समान पंक्तियाँ (badge पर उम्र-fee नहीं)। */

function P_INST_ENROLL(who){
  var ws = (who === "शागिर्द");   /* (K-1b · 17-Nov-2026) वर्कशॉप: seat 5 से 10 (Founder का नियम); केंद्र: 30 के गुणक */
  /* (काम-9अ · 28-Jul-2026) असली नामांकन-इंजन — Founder बिंदु 11-13:
     घोषणा (फीस+अवधि+seat-गुणक+तिथियाँ) · दो-दरवाज़ा सहमति-चक्र · seat-graph ·
     फीस-record (record-मात्र) · ACS-ID साझा। इंजन: dashboard.js का k9-block। */
  return (
    '<div class="pcard panel" id="pnl-enroll" data-nav="🎓 Enrollment व Analytics" style="grid-column:1/-1">' +
    '<div class="ph">🎓 Enrollment — नामांकन-खाता</div>' +
    '<details class="k1rules"><summary>ℹ️ कोर्स घोषित करने के नियम देखें</summary>' +
    '<div class="pd"><b>📚 कोर्स-घोषणा:</b> कोर्स के साथ फीस · समय-सीमा · seat · प्रारंभ-तिथि · अंतिम-तिथि — ' +
    'पाँचों एक साथ ज़रूरी। बिना घोषित कोर्स के कोई नामांकन नहीं।</div>' +
    '<div class="pd">' + (ws ? 'वर्कशॉप में seat 5 से 10 के बीच लिखें। सब खुले कोर्स मिलाकर भी 10 से ज़्यादा seat नहीं।'
                             : 'केंद्र में seat 30 के गुणक में लिखें (30, 60, 90)।') + '</div>' +
    '</details>' +
    '<div class="k9grid">' +
    '<div class="k9f"><label>खंड</label><select id="ofCatSel"><option value="">चुनें…</option>' +
    '<option value="ac">📖 एकेडमिक (कक्षा 6-12)</option>' +
    '<option value="vo">🛠️ वोकेशनल (24 सेक्टर · 950 उद्यम)</option>' +
    '<option value="gv">🏛️ सरकारी नौकरी/छात्रवृत्ति तैयारी</option></select></div>' +
    '<div class="k9f" id="ofSecWrap" style="display:none"><label>सेक्टर</label>' +
    '<select id="ofSecSel"><option value="">चुनें…</option></select></div>' +
    '<div class="k9f" id="ofCourseWrap" style="display:none"><label>कोर्स / कक्षा</label>' +
    '<select id="ofCourseSel"><option value="">चुनें…</option></select></div>' +
    '<div class="k9full" id="ofSubBox" style="display:none"></div>' +
    '<div class="k9f"><label>फीस (₹)</label><input id="ofFee" type="number" min="0" placeholder="जैसे 5000"></div>' +
    '<div class="k9f"><label>समय-सीमा</label><input id="ofDur" type="text" placeholder="जैसे: 9 माह"></div>' +
    '<div class="k9f"><label>seat</label><input id="ofSeats" type="number" placeholder="' + (ws ? '5 से 10' : '30 के गुणक में') + '"></div>' +
    '<div class="k9f"><label>प्रारंभ-तिथि</label><input id="ofStart" type="date"></div>' +
    '<div class="k9f"><label>अंतिम-तिथि (अपने-आप)</label><input id="ofEnd" type="date" readonly title="समय-सीमा + प्रारंभ-तिथि से अपने-आप"></div>' +
    '<div class="k9f"><label>&nbsp;</label><button class="abtn ok" id="ofDeclare" style="width:100%">📣 घोषित करें</button></div>' +
    '</div>' +
    '<div id="ofMsg" class="msg"></div>' +
    '<div class="pd k9h"><b>मेरी घोषणाएँ (seat-भराई सहित):</b></div>' +
    '<div id="ofList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div class="pd k9h"><b>➕ ' + who + ' जोड़ो (सामने बैठा हो):</b> ACS-ID लिखें → नाम देखकर ' +
    'पुष्टि → प्रस्ताव जाएगा → उसकी हाँ पर नामांकन active। सीधा active कभी नहीं — दोनों की सहमति ज़रूरी।</div>' +
    '<div class="pd"><input id="addStuReg" type="text" placeholder="ACS-ST-2026-XXXXXX"> ' +
    '<button class="abtn" id="addStuFind">🔎 खोजें</button></div>' +
    '<div id="addStuCard"></div>' +
    '<div class="pd k9h"><b>⏳ निवेदन व प्रस्ताव (फ़ैसला यहीं):</b></div>' +
    '<div id="enrPendList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div class="pd k9h"><b>📋 active सूची — फीस-दर्ज व रसीद यहीं:</b></div>' +
    '<div id="enrActiveList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="enrMsg" class="msg"></div>' +
    '<div class="pd k9h"><b>🔗 मेरी ACS-ID साझा करें:</b> <b id="instShareId">—</b> ' +
    '<button class="abtn" id="instShareCopy">📋 copy</button> ' +
    '<a class="abtn" id="instShareWa" target="_blank" rel="noopener" style="text-decoration:none">📲 WhatsApp</a></div>' +
    '<div class="pd">यह ID बोर्ड/पर्चे पर लिखें — ' + who + ' इसी से आपको खोजकर निवेदन भेजेगा।</div>' +
    '</div>');
}

/* (K-1b · 17-Nov-2026) 🧑‍🏫 कक्षा व बैच: केंद्र/वर्कशॉप बैच तय करे और हर बैच शिक्षक/उस्ताद को सौंपे।
   Founder के नियम (17-Nov): एक बैच में 30 तक · वर्कशॉप में कुल 10 · दोनों की हाँ · 15 दिन की सूचना।
   इंजन: dashboard.js का k1-block; server: class_server.js v1.2। */
function P_INST_CLASS(kind){
  var ws = (kind === "workshop");
  return (
    '<div class="pcard panel" id="pnl-class" data-nav="🧑‍🏫 कक्षा व बैच" style="grid-column:1/-1">' +
    '<div class="ph">🧑‍🏫 कक्षा व बैच</div>' +
    '<div class="pd">' + (ws ? 'वर्कशॉप में कुल 10 शागिर्द, एक बैच और एक उस्ताद।'
                             : 'एक बैच में 30 से ज़्यादा विद्यार्थी नहीं। बैच की संख्या आप तय करते हैं।') + '</div>' +
    '<details class="k1rules"><summary>ℹ️ इस पैनल के नियम देखें</summary>' +
    '<div class="pd">' + (ws ? 'बैच उस्ताद को सौंपें। उस्ताद की हाँ के बाद ही कक्षा चालू होती है।'
                             : 'हर बैच एक शिक्षक को सौंपें। शिक्षक की हाँ के बाद ही कक्षा चालू होती है।') + '</div>' +
    '<div class="pd">' + (ws ? 'हाज़िरी उस्ताद लगाता है। आप उसे यहाँ देख सकते हैं।'
                             : 'हाज़िरी शिक्षक लगाता है। आप उसे यहाँ देख सकते हैं।') + '</div>' +
    '<div class="pd">' + (ws ? 'काम और अंक उस्ताद लिखता है। आप उन्हें यहाँ देख सकते हैं।'
                             : 'काम और अंक शिक्षक लिखता है। आप उन्हें यहाँ देख सकते हैं।') + '</div>' +
    '</details>' +
    '<div id="clsList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="clsMsg" class="msg"></div>' +
    '<div class="pd">जिसे बैच सौंपा जाता है, उसे सिर्फ़ नाम और ACS-ID दिखती है। फ़ोन, पता और फ़ीस नहीं दिखती।</div>' +
    '</div>');
}
function P_TCH_CLASS(kind){
  var us = (kind === "ustad");
  return (
    '<div class="pcard panel" id="pnl-myclass" data-nav="🧑‍🏫 मेरी कक्षाएँ" style="grid-column:1/-1">' +
    '<div class="ph">🧑‍🏫 मेरी कक्षाएँ</div>' +
    '<div class="pd">' + (us ? 'वर्कशॉप आपको बैच सौंपती है। आपकी हाँ के बाद ही कक्षा चालू होती है।'
                             : 'केंद्र आपको बैच सौंपता है। आपकी हाँ के बाद ही कक्षा चालू होती है।') + '</div>' +
    '<details class="k1rules"><summary>ℹ️ इस पैनल के नियम देखें</summary>' +
    '<div class="pd"><b>कक्षा छोड़नी हो:</b> 15 दिन पहले यहीं से सूचना दें। बिना सूचना छोड़ने पर उस कक्षा की फ़ीस रुकती है और नई कक्षा मिलना बंद हो जाता है।</div>' +
    '<div class="pd"><b>हाज़िरी:</b> आज की या पिछले 3 दिन की हाज़िरी लगाई या सुधारी जा सकती है। उसके बाद वह बंद हो जाती है। हर ' + (us ? 'शागिर्द' : 'विद्यार्थी') + ' की हाज़िरी लगाना ज़रूरी है।</div>' +
    '<div class="pd"><b>काम व अंक:</b> कक्षा का काम यहीं से दें और हर ' + (us ? 'शागिर्द' : 'विद्यार्थी') + ' के अंक यहीं लिखें। काम कक्षा में ही जमा होता है। यहाँ कुछ upload नहीं होता।</div>' +
    '</details>' +
    '<div id="myClsStand"></div>' +
    '<div id="myClsList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="myClsMsg" class="msg"></div>' +
    '</div>');
}

const P_INST_EARN = (
    '<div class="pcard panel" id="pnl-earn" data-nav="💰 कमाई व हिस्सा" style="grid-column:1/-1">' +
    '<div class="ph">💰 कमाई व हिस्सा (80 प्रतिशत आपका)</div>' +
    '<div class="pd"><b>कोर्स-आय का बँटवारा:</b> आपकी संस्था 80 प्रतिशत · मूल Course Creator 7 प्रतिशत · ' +
    'भाषा-Content-Creator टीम 3 प्रतिशत · ACS 5 प्रतिशत · State 5 प्रतिशत।</div>' +
    '<div class="pd"><b>fee-नियम:</b> कोर्स-fee आप ख़ुद तय करें — ACS की न्यूनतम slab से नीचे कभी नहीं, ' +
    'अधिकतम पर कोई बंदिश नहीं। branding मुफ़्त है।</div>' +
    '<div class="pd"><b>भीतर का बँटवारा:</b> आपकी संस्था के भीतर के शिक्षक/उस्ताद से हिस्सा-बाँट आपका ' +
    'आपसी (internal) मामला है — ACS उसमें कभी नहीं घुसता; ACS संस्था-इकाई को 80 प्रतिशत देता है, बस।</div>' +
    '<div class="pd"><b>भुगतान-चक्र:</b> भारत 7 कार्य-दिवस · अंतरराष्ट्रीय 10; किसी जाँच में hold ज़्यादा-से-ज़्यादा ' +
    '60 दिन — सूचना 48 घंटे के भीतर।</div>' +
    '<span class="soon">कमाई-खाता व रसीदें अगले दौर में</span>' +
    '</div>');

const P_INST_OFFER = (
    '<div class="pcard panel" id="pnl-offer" data-nav="🏷️ छूट व WhatsApp" style="grid-column:1/-1">' +
    '<div class="ph">🏷️ छूट-banner व WhatsApp panel</div>' +
    '<div class="pd"><b>छूट-banner:</b> आप अपने enrolled पढ़ने वालों को छूट दे सकते हैं — छूट की सीमा आप तय करें, ' +
    'पर अंतिम fee कभी ACS-न्यूनतम slab से नीचे न जाए। छूट-प्रतिशत का master-button HQ/Founder के पास है — ' +
    'एक जगह बदलते ही सब जगह दिखता है।</div>' +
    '<div class="pd"><b>WhatsApp panel:</b> अपना मोबाइल जोड़कर enrolled व सहमति देने वाले पढ़ने वालों को ' +
    'एक साथ संदेश — <b>सिर्फ़ उन्हीं को</b>, बाहर के नंबरों को कभी नहीं।</div>' +
    '<span class="soon">दोनों इंजन अगले दौर में</span>' +
    '</div>');

/* (काम-9अ+ · Founder-आदेश 28-Jul) 🪪 परिचय-पत्र designer — staff व student दोनों के
   शानदार ID-card; device-local canvas (फ़ोटो फ़ोन से बाहर कभी नहीं — DPDP), PNG download। */
const P_IDCARD = (
    '<div class="pcard panel" id="pnl-idcard" data-nav="🪪 परिचय-पत्र" style="grid-column:1/-1">' +
    '<div class="ph">🪪 परिचय-पत्र (ID Card) — staff व student</div>' +
    '<div class="pd">नाम-पद भरें, फ़ोटो चुनें (फ़ोटो आपके device में ही रहती है — कहीं नहीं जाती), ' +
    'फिर PNG download करके print करें। active विद्यार्थी सूची से चुनते ही नाम-ID अपने-आप भरता है।</div>' +
    '<div class="k9grid">' +
    '<div class="k9f"><label>किसका कार्ड</label><select id="idWho"><option value="staff">👨‍🏫 Staff</option>' +
    '<option value="student">🎓 Student (active सूची से)</option></select></div>' +
    '<div class="k9f" id="idStuWrap" style="display:none"><label>विद्यार्थी चुनें</label>' +
    '<select id="idStuSel"><option value="">चुनें…</option></select></div>' +
    '<div class="k9f"><label>नाम</label><input id="idName" type="text" placeholder="पूरा नाम"></div>' +
    '<div class="k9f"><label>पद / कोर्स</label><input id="idRole" type="text" placeholder="जैसे: शिक्षक / DCA"></div>' +
    '<div class="k9f"><label>ID नंबर</label><input id="idNo" type="text" placeholder="ACS-…"></div>' +
    '<div class="k9f"><label>फ़ोटो (वैकल्पिक)</label><input id="idPhoto" type="file" accept="image/*"></div>' +
    '<div class="k9f"><label>&nbsp;</label><button class="abtn ok" id="idMake" style="width:100%">🪪 कार्ड बनाएँ</button></div>' +
    '</div>' +
    '<div class="k9idwrap" style="margin-top:12px"><canvas id="idCanvas" width="860" height="540"></canvas>' +
    '<img class="prev" id="idPrev" alt="" style="display:none">' +
    '<a class="abtn ok" id="idSave" download="ACS-parichay-patra.png" style="display:none;text-decoration:none">⬇️ PNG download</a></div>' +
    '<div id="idMsg" class="msg"></div>' +
    '</div>');

function P_INST_VERIFY(extra, opts){
  /* (काम-9 दौर-प · item-5) employer के लिए optional-मोड: संस्था वैकल्पिक (व्यक्तिगत
     नियोक्ता संभव — v2.2-क3)। नाम/nav वही "🏛️ संस्था-सत्यापन" (नाम-एकरूपता)।
     default-शाखा हूबहू पुरानी — center/workshop/vendor byte-अछूते। */
  if(opts && opts.optional) return (
    '<div class="pcard panel" id="pnl-verify" data-nav="🏛️ संस्था-सत्यापन" style="grid-column:1/-1">' +
    '<div class="ph">🏛️ संस्था-सत्यापन व दस्तावेज़ (वैकल्पिक)</div>' +
    '<div class="pd">आपके लिए संस्था होना ज़रूरी नहीं — <b>व्यक्तिगत नियोक्ता</b> भी जुड़ सकता है। ' +
    'संस्था हो तो संस्था-दस्तावेज़ (नाम-बोर्ड वाला बाहर-फ़ोटो · अंदर-फ़ोटो · पंजीकरण/लाइसेंस) से भरोसा ' +
    'और बढ़ता है।' + (extra||'') + ' हर दस्तावेज़ अधिकतम 2MB।</div>' +
    '<div class="pd">संस्था दर्ज करने पर RM उसका भौतिक-सत्यापन करते हैं — तब वह approval-श्रृंखला के साथ ' +
    'आपकी पहचान को और पुख़्ता करता है (प्रदर्शन-नियम)।</div>' +
    '</div>');
  return (
    '<div class="pcard panel" id="pnl-verify" data-nav="🏛️ संस्था-सत्यापन" style="grid-column:1/-1">' +
    '<div class="ph">🏛️ संस्था-सत्यापन व दस्तावेज़</div>' +
    '<div class="pd">संस्था के लिए दस्तावेज़-नियम: मालिक के अपने पहचान-दस्तावेज़ + संस्था का बाहर से फ़ोटो ' +
    '(नाम-बोर्ड दिखता हुआ) + अंदर का फ़ोटो + पंजीकरण/लाइसेंस।' + (extra||'') + '</div>' +
    '<div class="pd">RM आपकी संस्था का भौतिक-सत्यापन करते हैं — उसके और approval-श्रृंखला के पूरा हुए बिना ' +
    'आपका नाम portal पर नहीं दिखता (प्रदर्शन-नियम)। हर दस्तावेज़ अधिकतम 2MB।</div>' +
    '</div>');
}

const P_INST_BADGE = (
    '<div class="pcard panel" id="pnl-badge" data-nav="🏅 गोल्डन बैज" style="grid-column:1/-1">' +
    '<div class="ph">🏅 गोल्डन बैज (संस्था-स्तर)</div>' +
    '<div class="pd"><b>शुल्क (365 दिन):</b> 300 रुपये। हर जगह एक ही दर। ' +
    'यह संस्था-स्तर की सदस्यता है, <b>उम्र-fee नहीं लगती</b>। सेवा बेचने (प्रशिक्षण, कोर्स की फीस) के लिए यह सालाना सदस्यता ज़रूरी है। ' +
    'भुगतान के बाद RM जाँच करेंगे; जाँच पूरी होने पर सदस्यता चालू होगी और सत्यापित का निशान मिलेगा।</div>' +
    '<div class="note">नवीनीकरण हर साल 1 अप्रैल से 31 मार्च के हिसाब से — खिड़की 1 से 25 मार्च। ' +
    'वापसी (एक ही नियम): हमारी गलती हो तो 100 प्रतिशत; बाक़ी हर हाल में भुगतान-वापसी = (पूरी फीस में से 30 प्रतिशत काटकर) × बचे दिन ÷ 365।</div>' +
    '<div class="ph" style="margin-top:14px">🤝 referral (जान-पहचान से जोड़ो, इनाम पाओ)</div>' +
    '<div class="pd">भुगतान से पहले नीचे referral-code भर सकते हैं (वैकल्पिक) — लाने वाले का ACS-नंबर। ' +
    'इनाम-सूत्र: दोनों के बैज-शुल्क में से कम वाले का एक-तिहाई। सीमा: बैज के पहले 3 सप्ताह में, हर सप्ताह 1 (स्वयंसेवक असीमित)।</div>' +
    '<div id="refCodeRow" class="pd">🤝 referral-code (वैकल्पिक): ' +
    '<input id="refCode" placeholder="जैसे ACS-2026-907642" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:230px;margin-left:6px"></div>' +
    '<div class="pd">आपका अपना code (सक्रिय बैज पर): <b id="myRefCode">—</b> · उपयोग: <span id="refQuota">—</span></div>' +
    '<div id="refList"><span class="note">आपके referral यह पैनल खोलने पर दिखेंगे…</span></div>' +
    '<div class="pd">🎁 fund gift करें — लाभार्थी का ACS-नंबर: ' +
    '<input id="refGiftTo" placeholder="ACS-2026-…" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:200px"> ' +
    '<button class="abtn ok" id="refGiftBtn" type="button">🎁 भेजें</button></div>' +
    '<div id="refMsg" class="msg"></div>' +
    '<div id="badgeStatus" class="note">स्थिति जाँची जा रही है…</div>' +
    '<div id="badgeRmNote" class="note" style="color:#8a5a00"><b>ध्यान दें:</b> भुगतान के बाद RM (क्षेत्रीय अधिकारी) आपकी जानकारी जाँचेंगे। ' +
    'अगर सत्यापन असफल हुआ तो 30 प्रतिशत जाँच-शुल्क कटकर बाक़ी वापस मिलेगा (यह जुर्माना नहीं — जाँच का ख़र्च)।</div>' +
    '<div id="badgePinRow" class="pd" style="display:none">📮 अपने घर का 6-अंकों का पिन कोड लिखें — RM की जाँच के लिए ज़रूरी: ' +
    '<input id="badgePin" inputmode="numeric" maxlength="6" placeholder="जैसे 851201" ' +
    'style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:150px;margin-left:6px"></div>' +
    '<button class="abtn ok" id="badgeBuyBtn" data-act="badge-buy" style="background:#B8860B;display:none">🏅 गोल्डन बैज के लिए भुगतान करें</button>' +
    '<div id="badgeMsg" class="msg"></div>' +
    '</div>');

/* --- सिर्फ़ केंद्र (center) --- */
const P_CTR_TEAM = (
    '<div class="pcard panel" id="pnl-ctrteam" data-nav="👥 केंद्र की टीम" style="grid-column:1/-1">' +
    '<div class="ph">👥 केंद्र की टीम (अंदर का ढाँचा)</div>' +
    '<div class="pd">केंद्र-पैनल के भीतर चार जगहें: <b>Owner (मालिक)</b> — अंदर का mode, अलग login नहीं · ' +
    '<b>संचालक/Staff</b> — केंद्र चलाने वाले · <b>केंद्र-प्रशिक्षक</b> — केंद्र के नाम से पढ़ाते हैं ' +
    '(पहचान केंद्र की, अलग login नहीं) · <b>Call Center</b> — अपने पढ़ने वालों की मदद का panel।</div>' +
    '<div class="note">जो शिक्षक अपने नाम से पढ़ाना-कमाना चाहें, वे अलग से "शिक्षक" भूमिका में जुड़ें — ' +
    'वहाँ royalty व अपनी fee दोनों मिलती हैं।</div>' +
    '<span class="soon">टीम-जोड़ने का इंजन अगले दौर में</span>' +
    '</div>');

const P_CTR_CERT = (
    '<div class="pcard panel" id="pnl-certflow" data-nav="🏆 Certificate-नियम" style="grid-column:1/-1">' +
    '<div class="ph">🏆 Certificate का पक्का रास्ता</div>' +
    '<div class="pd">प्रमाण पत्र सिर्फ़ असली रास्ते से बनता है: <b>Exam → Result → Certificate</b> — ' +
    'कोई हाथ का रास्ता (manual bypass) नहीं। हर certificate पर दो नाम साफ़ दिखते हैं: ' +
    'देने वाला FFGPMTrust + पढ़ाने वाला ACS। हर certificate पर unique number व QR — दुनिया में कहीं से verify।</div>' +
    '<div class="note">⚠️ फ़र्ज़ी certificate बनाना/दिलाना = तत्काल समाप्ति व कानूनी कार्रवाई।</div>' +
    '</div>');

/* --- सिर्फ़ workshop --- */
const P_WS_TRAIN = (
    '<div class="pcard panel" id="pnl-train" data-nav="🛠️ प्रशिक्षण व apprenticeship" style="grid-column:1/-1">' +
    '<div class="ph">🛠️ प्रशिक्षण व apprenticeship</div>' +
    '<div class="pd">आपके पास शागिर्द <b>टेस्ट-2 (workshop-प्रवेश)</b> पास करके आते हैं। प्रशिक्षण paid व स्थानीय है — ' +
    'अवधि कोर्स की प्रकृति से 15 से 300 दिन। यहीं हाथ का असली काम सीखा जाता है — ' +
    'शागिर्द की <b>पहली कमाई</b> तक का रास्ता आपके workshop से होकर जाता है।</div>' +
    '<div class="pd">प्रशिक्षण के बाद: शागिर्द अपने काम का फोटो/वीडियो भेजता है → उस्ताद हुनर-प्रमाणीकरण देते हैं → ' +
    'HQ की online परीक्षा — दोनों ताले खुलें तभी प्रशिक्षण-पूर्णता का प्रमाण पत्र।</div>' +
    '<span class="soon">प्रशिक्षण-batch इंजन अगले दौर में</span>' +
    '</div>');


/* (18-Jul-2026, चरण-5 · होल-M) केंद्र का सुरक्षा-पैनल — workshop की तर्ज़ पर,
   केंद्र-रूप में: 10-18 Guardian-सहमति (Constitution) · POCSO · नियम-11 सुविधाएँ */
const P_CTR_SAFE = (
    '<div class="pcard panel" id="pnl-safety" data-nav="🛡️ सुरक्षा-नियम" style="grid-column:1/-1">' +
    '<div class="ph">🛡️ केंद्र-सुरक्षा (सबसे पहले)</div>' +
    '<div class="pd">केंद्र में 10 से 18 साल के बच्चे भी पढ़ते हैं — उनकी सुरक्षा पहला नियम है: ' +
    'POCSO-कानून की ख़ास सावधानी; 10 से 18 वालों पर Guardian (अभिभावक) की सहमति अनिवार्य। ' +
    'भवन में अग्निशमन-व्यवस्था, बिजली-तारों की सुरक्षा, साफ़ पेयजल व बच्चों के लिए अलग शौचालय — ' +
    'नियम-11 की सुविधाएँ हमेशा चालू हालत में रहें।</div>' +
    '<div class="note">कोई गंभीर घटना हो तो तुरंत अपने RM/ZM को सूचना दें।</div>' +
    '</div>');

/* (18-Jul-2026, चरण-5 · होल-M) workshop का certificate-पैनल — P_CTR_CERT की तर्ज़ पर,
   + v2.5 दोहरा-ताला (उस्ताद-प्रमाणीकरण + स्वतंत्र परीक्षा) */
const P_WS_CERT = (
    '<div class="pcard panel" id="pnl-certflow" data-nav="🏆 Certificate-नियम" style="grid-column:1/-1">' +
    '<div class="ph">🏆 Certificate का पक्का रास्ता (दोहरा-ताला)</div>' +
    '<div class="pd">प्रमाण पत्र सिर्फ़ असली रास्ते से बनता है: <b>Exam → Result → Certificate</b> — ' +
    'कोई हाथ का रास्ता (manual bypass) नहीं। प्रशिक्षण-पूर्णता पर <b>दो ताले</b> खुलने ज़रूरी: ' +
    '(1) उस्ताद का हुनर-प्रमाणीकरण — शागिर्द के अपने काम के फोटो/वीडियो-सबूत के साथ; ' +
    '(2) एग्जामिनेशन-विभाग की स्वतंत्र online परीक्षा का result। कोई एक पक्ष अकेला certificate ' +
    'जारी नहीं कर सकता। हर certificate पर FFGPMTrust + ACS दोनों नाम, unique number व QR — ' +
    'दुनिया में कहीं से verify।</div>' +
    '<div class="note">⚠️ फ़र्ज़ी certificate बनाना/दिलाना = तत्काल समाप्ति व कानूनी कार्रवाई।</div>' +
    '</div>');
const P_WS_USTAD = (
    '<div class="pcard panel" id="pnl-ustads" data-nav="🧑‍🔧 मेरे उस्ताद" style="grid-column:1/-1">' +
    '<div class="ph">🧑‍🔧 मेरे उस्ताद</div>' +
    '<div class="pd">Workshop = उस्ताद-ज्ञान का स्थान। आपके यहाँ सिखाने वाले उस्तादों की सूची यहीं रहेगी — ' +
    'उस्ताद की पहचान डिग्री नहीं, हुनर-प्रमाण है (उनके अपने काम के फोटो/वीडियो)। ' +
    'शागिर्दों का हुनर-प्रमाणीकरण इन्हीं उस्तादों से निकलता है।</div>' +
    '<span class="soon">उस्ताद-जोड़ने का इंजन अगले दौर में</span>' +
    '</div>');

const P_WS_SAFE = (
    '<div class="pcard panel" id="pnl-safety" data-nav="🛡️ सुरक्षा-नियम" style="grid-column:1/-1">' +
    '<div class="ph">🛡️ अभ्यास-सुरक्षा (सबसे पहले)</div>' +
    '<div class="pd">हाथ के काम में सुरक्षा पहला पाठ है — औज़ार, आग, बिजली, धार: हर अभ्यास सुरक्षा-नियम से। ' +
    'नाबालिग शागिर्द पर POCSO-नियम की ख़ास सावधानी — 16 से 18 वालों का प्रशिक्षण सिर्फ़ Guardian (अभिभावक) ' +
    'की सहमति से; 5, 10, 15 या 30-दिवसीय कैंप भी संस्था की देखरेख में ही।</div>' +
    '<div class="pd">⛺ <b>कैंप-मेज़बानी:</b> जहाँ workshop नहीं, वहाँ 10 या ज़्यादा पास-विद्यार्थियों के निवेदन पर ' +
    'RM/ZM कैंप लगवाते हैं — आपकी संस्था मेज़बान बन सकती है।</div>' +
    '</div>');

/* --- counselor · employer · foreign-agent के टुकड़े ---
   स्रोत-पंक्तियाँ (rules-consent फ़ाइलों से मिलान-जाँची): counselor 90/5/5 ·
   5-वर्ष अनुभव · 1-घंटा cancel=90% दोनों ओर · 45-नियम badge; employer शून्य
   worker-शुल्क · platform-fee सीधे ACS को · आदरपूर्ण व्यवहार · contact सिर्फ़
   dashboard; agent 90/5/5 · commission केवल employer से · eMigrate/RA के बिना
   कार्य नहीं · UNCITRAL। */

/* --- सिर्फ़ सलाहकार (counselor) --- */
const P_CNS_SERVICE = (
    '<div class="pcard panel" id="pnl-service" data-nav="🧭 मेरी सलाह-सेवा" style="grid-column:1/-1">' +
    '<div class="ph">🧭 मेरी सलाह-सेवा</div>' +
    '<div class="pd"><b>पात्रता:</b> कम-से-कम 5 वर्ष का अनुभव — उम्र की कोई शर्त नहीं। ' +
    'अनुभव ही आपकी पहचान है।</div>' +
    '<div class="pd"><b>5-मिनट free preview (अनिवार्य):</b> हर पढ़ने वाले को booking से पहले 5 मिनट की ' +
    'मुफ़्त बातचीत ज़रूर मिलती है — इसी से वह आप पर भरोसा करना सीखता है।</div>' +
    '<div class="pd"><b>fee-नियम:</b> सलाह-fee आप ख़ुद तय करें — ACS की न्यूनतम slab से नीचे कभी नहीं, ' +
    'अधिकतम पर कोई बंदिश नहीं।</div>' +
    '<span class="soon">booking-इंजन अगले दौर में — तब यहीं समय-तालिका व booking दिखेंगी</span>' +
    '</div>');

const P_CNS_APTITUDE = (
    '<div class="pcard panel" id="pnl-aptlink" data-nav="🧠 Aptitude-जुड़ाव" style="grid-column:1/-1">' +
    '<div class="ph">🧠 Aptitude टेस्ट से आपका जुड़ाव</div>' +
    '<div class="pd">सलाह का रास्ता Aptitude टेस्ट से <b>पहले भी</b> खुला है और नतीजे के <b>बाद भी</b> — ' +
    'दोनों रास्तों से पढ़ने वाले आप तक पहुँचते हैं।</div>' +
    '<div class="pd"><b>आपका पहला काम:</b> नतीजे में जिन बच्चों की "अनजान क्षेत्र" सूची लंबी हो ' +
    '(जिन सवालों पर बहुत बार "जानता नहीं" चुना) — उन्हें वे क्षेत्र खोलकर दिखाना। ' +
    'याद रखें: सलाह सिर्फ़ दिशा है — "यही आपका भविष्य है" या "100 प्रतिशत गारंटी" जैसी बात कभी नहीं।</div>' +
    '</div>');

const P_CNS_EARN = (
    '<div class="pcard panel" id="pnl-earn" data-nav="💰 कमाई (90 प्रतिशत)" style="grid-column:1/-1">' +
    '<div class="ph">💰 कमाई व रद्द-नियम</div>' +
    '<div class="pd"><b>बँटवारा:</b> Counselor 90 प्रतिशत · State 5 प्रतिशत · ACS 5 प्रतिशत।</div>' +
    '<div class="pd"><b>रद्द-नियम (दोनों ओर बराबर):</b> booking से 1 घंटा पहले तक cancel होने पर पढ़ने वाले को ' +
    '90 प्रतिशत वापसी — चाहे वह cancel करे या आप ख़ुद। आपकी कमाई उसी हिसाब से बनेगी।</div>' +
    '<div class="pd"><b>भुगतान-चक्र:</b> भारत 7 कार्य-दिवस · अंतरराष्ट्रीय 10; किसी जाँच में hold ' +
    'ज़्यादा-से-ज़्यादा 60 दिन — सूचना 48 घंटे के भीतर।</div>' +
    '<span class="soon">कमाई-खाता व रसीदें अगले दौर में</span>' +
    '</div>');

/* --- सिर्फ़ नियोक्ता (employer) --- */
const P_EMP_DEMAND = (
    '<div class="pcard panel" id="pnl-demand" data-nav="💼 मेरी माँग (जॉब-रोल)" style="grid-column:1/-1">' +
    '<div class="ph">💼 मेरी माँग — जॉब-रोल के हिसाब से</div>' +
    '<div class="pd">यहाँ आप अपनी माँग दर्ज करेंगे: <b>कौन-सा जॉब-रोल</b> चाहिए · कितने लोग · कहाँ (देश/विदेश)। ' +
    'आपकी यही माँग जुड़कर कोर्स व उद्यम-पेजों पर "अवसर-संख्या" बनकर दिखती है — गिनती की इकाई जॉब-रोल है, ' +
    'ताकि पढ़ने वाला जान सके कि किस काम के कितने असली मौक़े हैं।</div>' +
    '<span class="soon">माँग-इंजन अगले दौर में</span>' +
    '</div>');

const P_EMP_FIND = (
    '<div class="pcard panel" id="pnl-find" data-nav="🧑‍🔧 worker खोज" style="grid-column:1/-1">' +
    '<div class="ph">🧑‍🔧 worker/job-seeker खोज</div>' +
    '<div class="pd">dashboard से जुड़े job-seekers खोजना। job के लिए apply वही job-seeker कर सकते हैं, ' +
    'जिनकी सालाना सदस्यता (गोल्डन बैज) सक्रिय है।</div>' +
    '<div class="pd"><b>पक्के नियम:</b> हर संपर्क सिर्फ़ dashboard के माध्यम से — बाहर के रास्ते नहीं। ' +
    'worker से आदरपूर्ण व सेवा-भाव का व्यवहार अनिवार्य है। worker/job-seeker की निजी जानकारी ' +
    'किसी बाहरी platform पर साझा करना मना है (DPDP)।</div>' +
    '<span class="soon">खोज-इंजन approval-श्रृंखला के साथ अगले दौर में</span>' +
    '</div>');

const P_EMP_ZERO = (
    '<div class="pcard panel" id="pnl-zerofee" data-nav="🆓 शून्य-शुल्क नियम" style="grid-column:1/-1">' +
    '<div class="ph">🆓 शून्य-शुल्क नियम (अत्यंत महत्वपूर्ण)</div>' +
    '<div class="pd">आपके लिए ACS पर रजिस्ट्रेशन पूरी तरह <b>मुफ़्त</b> है; कोई सेवा लेने के लिए ₹300 की सालाना सदस्यता ज़रूरी है (🏅 गोल्डन बैज पैनल)। और सबसे बड़ा नियम: ' +
    '<b>worker या job-seeker से किसी भी प्रकार का शुल्क लेना पूरी तरह निषिद्ध है</b> — ' +
    'job दिलाने के बदले वसूली गंभीर नियम-उल्लंघन है।</div>' +
    '<div class="note">स्पष्टीकरण: job-seeker अपनी platform-उपयोग फ़ीस सीधे ACS को देता है — ' +
    'उसका आपसे या आपके ज़रिए कोई लेना-देना नहीं।</div>' +
    '</div>');

const P_EMP_HIRE = (
    '<div class="pcard panel" id="pnl-hire" data-nav="⚖️ भर्ती-नियम" style="grid-column:1/-1">' +
    '<div class="ph">⚖️ भर्ती के पक्के नियम</div>' +
    '<div class="pd">असली job व joining सिर्फ़ <b>18 साल या ऊपर</b> वालों की — नाबालिग को job देना निषिद्ध। ' +
    'POSH · POCSO · DPDP का पालन हर हाल में। किसी शिकायत पर पहले 7-दिन का Show-Cause — ' +
    'अपनी बात रखने का पूरा मौक़ा।</div>' +
    '</div>');

/* (काम-9 दौर-प · item-5) P_EMP_IDENTITY हटाया — employer अब साझा
   P_INST_VERIFY("", {optional:true}) उपयोग करता है (नाम-एकरूपता + single-source)। */

/* --- सिर्फ़ विदेश एजेंट (foreign-agent) --- */
const P_FA_WORK = (
    '<div class="pcard panel" id="pnl-fawork" data-nav="🌏 मेरा काम" style="grid-column:1/-1">' +
    '<div class="ph">🌏 मेरा काम — विदेश-रोजगार का पुल</div>' +
    '<div class="pd">आप job-seeker और विदेशी नियोक्ता (employer) के बीच का भरोसेमंद पुल हैं। ' +
    'आपके इस घर में <b>कई employers की सूची</b> एक साथ रहेगी — हर employer की माँग, देश और शर्तें एक जगह।</div>' +
    '<span class="soon">employer-सूची इंजन अगले दौर में</span>' +
    '</div>');

const P_FA_LICENSE = (
    '<div class="pcard panel" id="pnl-license" data-nav="🛂 eMigrate व लाइसेंस" style="grid-column:1/-1">' +
    '<div class="ph">🛂 eMigrate/RA लाइसेंस (अनिवार्य)</div>' +
    '<div class="pd"><b>eMigrate/RA लाइसेंस के बिना पंजीकरण या कार्य नहीं होगा</b> — यह सबसे पहला दरवाज़ा है। ' +
    'eMigrate व लागू श्रम-नियमों का पूरा पालन हर भर्ती में अनिवार्य। ' +
    'अंतरराष्ट्रीय विवाद में UNCITRAL नियम मान्य होंगे।</div>' +
    '<div class="note">आपका लाइसेंस-नंबर registration में दर्ज होता है — RM-सत्यापन में यही जाँचा जाता है।</div>' +
    '</div>');

const P_FA_EARN = (
    '<div class="pcard panel" id="pnl-earn" data-nav="💰 कमाई (90 प्रतिशत)" style="grid-column:1/-1">' +
    '<div class="ph">💰 कमाई व commission-नियम</div>' +
    '<div class="pd"><b>बँटवारा:</b> Agent 90 प्रतिशत · ACS 5 प्रतिशत · State 5 प्रतिशत।</div>' +
    '<div class="pd"><b>लोहे का नियम:</b> commission <b>केवल employer से</b> मिलेगा — बच्चे/worker/job-seeker से ' +
    'किसी भी प्रकार का commission या शुल्क कभी नहीं। job-seeker अपनी platform-fee सीधे ACS को देता है। ' +
    'उल्लंघन = तत्काल कार्रवाई।</div>' +
    '<div class="pd"><b>भुगतान-चक्र:</b> भारत 7 कार्य-दिवस · अंतरराष्ट्रीय 10; hold ज़्यादा-से-ज़्यादा 60 दिन — ' +
    'सूचना 48 घंटे के भीतर।</div>' +
    '<span class="soon">कमाई-खाता व रसीदें अगले दौर में</span>' +
    '</div>');

const P_FA_JOBSEEKERS = (
    '<div class="pcard panel" id="pnl-fajs" data-nav="🧑‍🔧 job-seeker जुड़ाव" style="grid-column:1/-1">' +
    '<div class="ph">🧑‍🔧 job-seeker जुड़ाव</div>' +
    '<div class="pd">आप सिर्फ़ <b>18 साल या ऊपर</b> के job-seekers को विदेश-रोजगार से जोड़ सकते हैं। ' +
    'हर संपर्क सिर्फ़ dashboard के माध्यम से; job-seeker की निजी जानकारी किसी बाहरी platform पर ' +
    'साझा करना मना है (DPDP)। सत्यापित job-seeker सूची approval-श्रृंखला के साथ यहीं दिखेगी।</div>' +
    '<span class="soon">जुड़ाव-इंजन अगले दौर में</span>' +
    '</div>');

/* --- volunteer · finance-mitra · vendor के टुकड़े (चरण-6, अंतिम) ---
   स्रोत-पंक्तियाँ rules-consent फ़ाइलों से मिलान-जाँची: volunteer "RM के मार्गदर्शन
   में" · "RM-पात्रता बनती है — अवसर है, गारंटी नहीं"; finance-mitra "फ़ाइल-चार्ज/
   processing/अग्रिम/मिठाई — किसी नाम पर नहीं" · "अग्रिम-वसूली = तत्काल निष्कासन
   व कानूनी कार्रवाई" · PMMY/PMEGP/Stand-Up India; vendor "ACS सौदे की राशि न
   लेगा, न रखेगा, न guarantee"। v2.0-घ: volunteer मानदेय नहीं — सिर्फ़ कमीशन। */

/* --- सिर्फ़ स्वयंसेवक (volunteer — dual-घर का external-रूप) --- */
const P_VOL_SEVA = (
    '<div class="pcard panel" id="pnl-seva" data-nav="🤝 मेरा सेवा-काम" style="grid-column:1/-1">' +
    '<div class="ph">🤝 मेरा सेवा-काम</div>' +
    '<div class="pd">आप सेवा-भाव से जुड़े हैं — ACS की बात गाँव-गाँव पहुँचाना आपका काम है: लोगों को RM से मिलाना, ' +
    'सत्यापन (verification) में सहयोग, और अपने इलाक़े के केंद्र, उस्ताद, workshop व उद्योग-घरों को ' +
    'ACS-नेटवर्क से जोड़ने में मदद। हर काम <b>RM के मार्गदर्शन में</b> होगा।</div>' +
    '<div class="pd">यह field में सीखने का रास्ता भी है — ज़मीन पर काम करते-करते आप ACS की पूरी व्यवस्था ' +
    'भीतर से समझ जाते हैं।</div>' +
    '<span class="soon">काम-सूची व field-इंजन approval के बाद team-रूप में यहीं</span>' +
    '</div>');

const P_VOL_PATH = (
    '<div class="pcard panel" id="pnl-volpath" data-nav="🛤️ आगे का रास्ता" style="grid-column:1/-1">' +
    '<div class="ph">🛤️ आगे का रास्ता (टीम तक)</div>' +
    '<div class="pd">approval पूरा होते ही आप RM-स्तर की टीम में स्वयंसेवक के रूप में जुड़ जाते हैं — ' +
    'तब <b>यही घर team-रूप में खुलेगा</b>: मिला काम, रिपोर्ट-चक्र, टीम-पैनल।</div>' +
    '<div class="pd">अच्छे काम से आगे <b>RM-पात्रता बनती है</b> (तब RM के सभी नियम व approval लागू होंगे) — ' +
    'यह एक अवसर है, गारंटी नहीं। स्वयंसेवक की पहचान Intern से अलग है — Intern टीम-कर्मी है, ' +
    'आप सेवा-भाव के साथी।</div>' +
    '</div>');

const P_VOL_EARN = (
    '<div class="pcard panel" id="pnl-earn" data-nav="💰 कमाई-नियम" style="grid-column:1/-1">' +
    '<div class="ph">💰 कमाई का साफ़ नियम</div>' +
    '<div class="pd">स्वयंसेवक को <b>कोई वेतन या मानदेय नहीं मिलता — सिर्फ़ कमीशन</b>: जो काम (जुड़ाव/सेवा) ' +
    'आपके सहयोग से पूरा हो, उस पर नियम-अनुसार कमीशन। यह पहले ही साफ़ लिखा है ताकि कोई झूठी उम्मीद न बने।</div>' +
    '<div class="pd"><b>भुगतान-चक्र:</b> भारत 7 कार्य-दिवस · अंतरराष्ट्रीय 10; hold ज़्यादा-से-ज़्यादा 60 दिन — ' +
    'सूचना 48 घंटे के भीतर।</div>' +
    '<span class="soon">कमीशन-खाता अगले दौर में</span>' +
    '</div>');

/* --- सिर्फ़ वित्त मित्र (finance-mitra) --- */
const P_FM_BRIDGE = (
    '<div class="pcard panel" id="pnl-bridge" data-nav="🌉 मेरा काम — पुल" style="grid-column:1/-1">' +
    '<div class="ph">🌉 मेरा काम — उद्यमी और संस्था के बीच पुल</div>' +
    '<div class="pd">आप उद्यमी को <b>अधिकृत वित्तीय संस्थाओं</b> से जोड़ते हैं: बैंक · सरकारी योजनाएँ ' +
    '(जैसे PMMY/मुद्रा, PMEGP, Stand-Up India) · पंजीकृत NBFC · CSR। ACS ख़ुद कभी बैंक या निवेशक नहीं — ' +
    'आप ही वह भरोसेमंद पुल हैं।</div>' +
    '<div class="pd"><b>सीमा-रेखा:</b> loan का अंतिम फ़ैसला हमेशा अधिकृत संस्था का; उद्यम का अंतिम फ़ैसला ' +
    'हमेशा उद्यमी का। आप राह दिखाते हैं — फ़ैसला नहीं थोपते।</div>' +
    '<span class="soon">उद्यमी-जुड़ाव इंजन अगले दौर में</span>' +
    '</div>');

const P_FM_ZERO = (
    '<div class="pcard panel" id="pnl-zerofee" data-nav="🚫 अग्रिम-निषेध" style="grid-column:1/-1">' +
    '<div class="ph">🚫 शून्य-शुल्क व अग्रिम-निषेध (अत्यंत महत्वपूर्ण)</div>' +
    '<div class="pd">उद्यमी/Learner से <b>किसी भी नाम पर</b> — "फ़ाइल-चार्ज", "processing", "अग्रिम", "मिठाई" — ' +
    'कोई भी राशि लेना पूर्णतः निषिद्ध व अवैध है। आपकी कमाई सिर्फ़ संस्था के कमीशन से होती है।</div>' +
    '<div class="note">⚠️ अग्रिम-वसूली भारत में प्रचलित सबसे बड़ी धोखाधड़ी है — ACS में इसकी सज़ा ' +
    'तत्काल निष्कासन व कानूनी कार्रवाई है।</div>' +
    '</div>');

const P_FM_AUTH = (
    '<div class="pcard panel" id="pnl-auth" data-nav="🛂 अधिकृति-प्रमाण" style="grid-column:1/-1">' +
    '<div class="ph">🛂 अधिकृति-प्रमाण (अनिवार्य)</div>' +
    '<div class="pd">आप जिस संस्था/योजना से जोड़ने का काम करेंगे, उसकी <b>अधिकृति/empanelment का प्रमाण अनिवार्य</b> है — ' +
    'RM-सत्यापन में यही जाँचा जाता है। भौतिक-सत्यापन व approval-श्रृंखला पूरी हुए बिना आपका नाम ' +
    'portal पर कभी नहीं दिखता (प्रदर्शन-नियम)।</div>' +
    '</div>');

const P_FM_EARN = (
    '<div class="pcard panel" id="pnl-earn" data-nav="💰 कमाई-नियम" style="grid-column:1/-1">' +
    '<div class="ph">💰 कमाई-नियम</div>' +
    '<div class="pd">आपकी कमाई <b>सिर्फ़ संस्था के कमीशन/मानदेय से</b> — उद्यमी से शून्य। ' +
    'ACS-revenue का बँटवारा भविष्य में Founder तय करेंगे — तब यहीं दर्ज होगा।</div>' +
    '<div class="pd"><b>भुगतान-चक्र:</b> भारत 7 कार्य-दिवस · अंतरराष्ट्रीय 10; hold ज़्यादा-से-ज़्यादा 60 दिन — ' +
    'सूचना 48 घंटे के भीतर।</div>' +
    '<span class="soon">कमीशन-खाता अगले दौर में</span>' +
    '</div>');

/* --- सिर्फ़ विक्रेता (vendor) --- */
const P_VND_GOODS = (
    '<div class="pcard panel" id="pnl-goods" data-nav="🧾 मेरी सेवाएँ/सामान" style="grid-column:1/-1">' +
    '<div class="ph">🧾 मेरी सेवाएँ व सामान</div>' +
    '<div class="pd">उद्यम खड़ा करने वाले को जो-जो चाहिए, वही आपका बाज़ार है — छह श्रेणियाँ: ' +
    'यंत्र-बिक्री · कच्चा-माल · packaging · license/compliance-सहायता · marketing/branding · export-सहायता। ' +
    'approval के बाद आपकी listing उद्यमी के "मेरे सहयोगी" पैनल में दिखेगी।</div>' +
    '<span class="soon">listing-इंजन अगले दौर में</span>' +
    '</div>');

const P_VND_DEAL = (
    '<div class="pcard panel" id="pnl-deal" data-nav="⚖️ लेन-देन-नियम" style="grid-column:1/-1">' +
    '<div class="ph">⚖️ लेन-देन का साफ़ नियम</div>' +
    '<div class="pd">ACS मंच (platform) है — आपके और ख़रीदार के बीच किसी सौदे का पक्ष नहीं। ' +
    'सौदे की राशि, guarantee, delivery, गुणवत्ता व विवाद — सबकी ज़िम्मेदारी सीधे विक्रेता-ख़रीदार की। ' +
    '<b>ACS सौदे की राशि न लेगा, न रखेगा, न उसकी guarantee देगा।</b></div>' +
    '<div class="pd">ईमानदार दाम और असली माल — यही आपकी और पूरे नेटवर्क की साख है।</div>' +
    '</div>');

/* --- साझा: सादा Verified Badge (vendor · finance-mitra — v1.7/v1.9 दर्ज slab) --- */
const P_SIMPLE_BADGE = (
    '<div class="pcard panel" id="pnl-badge" data-nav="🏅 गोल्डन बैज" style="grid-column:1/-1">' +
    '<div class="ph">🏅 गोल्डन बैज</div>' +
    '<div class="pd"><b>शुल्क (365 दिन):</b> 300 रुपये। हर जगह एक ही दर। ' +
    'सेवा देने या सामान बेचने के लिए यह सालाना सदस्यता ज़रूरी है।</div>' +
    '<div class="note">साफ़ समझ: आपका रजिस्ट्रेशन approve होने के लिए RM भौतिक-सत्यापन और approval-श्रृंखला अलग से ज़रूरी है। ' +
    'सदस्यता के भुगतान के बाद भी RM जाँच करेंगे; जाँच पूरी होने पर सदस्यता चालू होगी और सत्यापित का निशान मिलेगा। बाक़ी शर्तें नियम-पत्र में।</div>' +
    '<div class="ph" style="margin-top:14px">🤝 referral (जान-पहचान से जोड़ो, इनाम पाओ)</div>' +
    '<div class="pd">भुगतान से पहले नीचे referral-code भर सकते हैं (वैकल्पिक) — लाने वाले का ACS-नंबर। ' +
    'इनाम-सूत्र: दोनों के बैज-शुल्क में से कम वाले का एक-तिहाई। सीमा: बैज के पहले 3 सप्ताह में, हर सप्ताह 1 (स्वयंसेवक असीमित)।</div>' +
    '<div id="refCodeRow" class="pd">🤝 referral-code (वैकल्पिक): ' +
    '<input id="refCode" placeholder="जैसे ACS-2026-907642" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:230px;margin-left:6px"></div>' +
    '<div class="pd">आपका अपना code (सक्रिय बैज पर): <b id="myRefCode">—</b> · उपयोग: <span id="refQuota">—</span></div>' +
    '<div id="refList"><span class="note">आपके referral यह पैनल खोलने पर दिखेंगे…</span></div>' +
    '<div class="pd">🎁 fund gift करें — लाभार्थी का ACS-नंबर: ' +
    '<input id="refGiftTo" placeholder="ACS-2026-…" style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:200px"> ' +
    '<button class="abtn ok" id="refGiftBtn" type="button">🎁 भेजें</button></div>' +
    '<div id="refMsg" class="msg"></div>' +
    '<div id="badgeStatus" class="note">स्थिति जाँची जा रही है…</div>' +
    '<div id="badgeRmNote" class="note" style="color:#8a5a00"><b>ध्यान दें:</b> भुगतान के बाद RM (क्षेत्रीय अधिकारी) आपकी जानकारी जाँचेंगे। ' +
    'अगर सत्यापन असफल हुआ तो 30 प्रतिशत जाँच-शुल्क कटकर बाक़ी वापस मिलेगा (यह जुर्माना नहीं — जाँच का ख़र्च)।</div>' +
    '<div id="badgePinRow" class="pd" style="display:none">📮 अपने घर का 6-अंकों का पिन कोड लिखें — RM की जाँच के लिए ज़रूरी: ' +
    '<input id="badgePin" inputmode="numeric" maxlength="6" placeholder="जैसे 851201" ' +
    'style="font-size:18px;padding:8px 12px;border:2px solid var(--blue);border-radius:10px;width:150px;margin-left:6px"></div>' +
    '<button class="abtn ok" id="badgeBuyBtn" data-act="badge-buy" style="background:#B8860B;display:none">🏅 गोल्डन बैज के लिए भुगतान करें</button>' +
    '<div id="badgeMsg" class="msg"></div>' +
    '</div>');

/* (काम-11+, 19-Jul-2026 Founder-आदेश) खाता-बही — सिर्फ़ लेन-देन-रिकॉर्ड (कोई balance/निकासी नहीं;
   PPI-license व "ACS पुल-मात्र" v1.7-सिद्धांत से बचाव)। स्रोत: payments (rules v6 — मालिक पढ़े)। */
const P_LEDGER = (
    '<div class="pcard panel" id="pnl-ledger" data-nav="📒 मेरा लेन-देन" style="grid-column:1/-1">' +
    '<div class="ph">📒 मेरा लेन-देन (खाता-बही)</div>' +
    '<div class="pd">यहाँ ACS के साथ आपका हर भुगतान दिखता है — कब, किस सेवा पर, कितना, और उसकी स्थिति। ' +
    'यह सिर्फ़ हिसाब-किताब है — ACS आपका पैसा जमा करके नहीं रखता।</div>' +
    '<div id="ledgerList"><span class="note">हिसाब यह पैनल खोलने पर आता है…</span></div>' +
    '<div class="note">अभी बैज-भुगतान दिखते हैं; बाक़ी paid-सेवाएँ (अभिरुचि-रिपोर्ट आदि) जुड़ते ही उनका हिसाब भी यहीं दिखेगा। ' +
    'कमाई (royalty/commission) का खाता भुगतान-चक्र इंजन के साथ जुड़ेगा।</div>' +
    '</div>');

/* (काम-9 दौर-प · item-2) व्यक्ति-सुरक्षा — teacher · ustad · counselor साझा।
   संस्था-सुरक्षा (P_CTR_SAFE/P_WS_SAFE भवन-नियम-11) से अलग: यहाँ व्यक्ति सीधे 10-18
   से मिलता है। पाठ rules-consent-teacher/ustad/counselor से मिलान-जाँचा (POSH·POCSO·
   DPDP·Show-Cause तीनों में मौजूद)। */
const P_IND_SAFE = (
    '<div class="pcard panel" id="pnl-safety" data-nav="🛡️ सुरक्षा-नियम" style="grid-column:1/-1">' +
    '<div class="ph">🛡️ सुरक्षा व मर्यादा (सबसे पहले)</div>' +
    '<div class="pd">आपके पास 10 से 18 साल के बच्चे भी सीखने/सलाह के लिए आते हैं — उनकी सुरक्षा पहला नियम है: ' +
    'POCSO-कानून की ख़ास सावधानी; 10 से 18 वालों के साथ हर काम सिर्फ़ Guardian (अभिभावक) की सहमति से। ' +
    'हर व्यवहार में POSH (उत्पीड़न-रोक) व DPDP (निजता) का पूरा पालन।</div>' +
    '<div class="note">किसी शिकायत पर पहले 7-दिन का Show-Cause (अपनी बात रखने का पूरा मौक़ा); ' +
    'कोई गंभीर घटना हो तो तुरंत अपने RM/ZM व ACS को सूचना दें।</div>' +
    '</div>');

/* (काम-9 दौर-प · item-3) प्रचार-किट — सभी सेवा-बेचने वाले (center·workshop·teacher·
   ustad·counselor) साझा। ईमानदार-पैनल: इंजन नहीं बना → बटन disabled + chip। */
const P_PROMO = (
    '<div class="pcard panel" id="pnl-promo" data-nav="📣 प्रचार-किट" style="grid-column:1/-1">' +
    '<div class="ph">📣 प्रचार-किट (अपनी सेवा फैलाएँ)</div>' +
    '<div class="pd">यहाँ से आप अपनी ACS-सेवा का प्रचार कर सकेंगे: तैयार पोस्टर/कार्ड (आपके नाम व QR के साथ) ' +
    'और share-कड़ी — WhatsApp या social media पर एक टैप में। हर share = मुफ़्त प्रचार, आपके पास ज़्यादा लोग।</div>' +
    '<div class="pd"><b>ZM-कैंपेन:</b> बड़े प्रचार-अभियान के लिए अपने ZM-office से निवेदन कर सकेंगे — ' +
    'पोस्टर-डिज़ाइन व स्थानीय प्रचार में सहयोग।</div>' +
    '<button class="abtn ok" style="background:var(--blue)" disabled>📥 पोस्टर/कड़ी बनाएँ</button> ' +
    '<button class="abtn ok" disabled>📣 ZM-कैंपेन का निवेदन</button> ' +
    '<span class="soon">प्रचार-किट इंजन अगले दौर में</span>' +
    '</div>');


/* (काम-9+ · 18-Jul) learner-progress + हल्की gamification — device-local
   (localStorage, शून्य-server, DPDP-सुरक्षित); व्यक्तिगत अंक/मील-पत्थर/कोमल सिलसिला,
   कोई leaderboard नहीं (बाल-सुरक्षा)। पाठ-पेज course-lesson.js से लिखते हैं। */

/* (काम-9+ · 18-Jul) करियर-किट प्रवेश-पैनल — student + jobseeker। असल tool
   /career-kit.html (स्व-निहित, client-side): resume-builder + interview-तैयारी +
   मॉक-अभ्यास; device-local, शून्य-server। बटन असली link (ईमानदार-पैनल)। */
const P_CAREER = (
    '<div class="pcard panel" id="pnl-career" data-nav="💼 करियर-किट" style="grid-column:1/-1">' +
    '<div class="ph">💼 करियर-किट — नौकरी की तैयारी</div>' +
    '<div class="pd">नौकरी के तीन औज़ार एक जगह: अपना <b>रिज़्यूमे</b> बनाएँ · <b>इंटरव्यू की तैयारी</b> करें · ' +
    '<b>मॉक-अभ्यास</b> करें। सब आपके अपने फ़ोन में सुरक्षित रहता है (कोई server पर नहीं — निजता सुरक्षित)।</div>' +
    '<div class="pd">🔒 डैशबोर्ड में login रहते हुए बना रिज़्यूमे सिर्फ़ आपके खाते के डिब्बे में रहता है। इसी फ़ोन पर दूसरा खाता उसे नहीं देखता।</div>' +
    '<a class="abtn ok" style="background:var(--blue);display:inline-block;text-decoration:none;margin:4px 6px 0 0" href="/career-kit.html">💼 करियर-किट खोलें</a>' +
    '<div class="note">✍️ अभी उपलब्ध: रिज़्यूमे-बिल्डर · इंटरव्यू-सवाल व सुझाव · मॉक-अभ्यास (सवाल + समय + आवाज़)। ' +
    'आवाज़/वीडियो-रिकॉर्डिंग व AI-आधारित जाँच अगले दौर में।</div>' +
    '</div>');

/* (v2.26, 19-Dec-2026, नया डैशबोर्ड-रूप चरण-2) फ़ोन पर चलने वाले दो औज़ार, हर खाते का अलग डिब्बा
   (assets/dashboard.js: myUdyOpen, earnOpen). data सिर्फ़ इसी फ़ोन में; server पर कुछ नहीं। */
const P_MYUDY = (
    '<div class="pcard panel" id="pnl-myudy" data-nav="🛒 मेरी उद्यम सूची" style="grid-column:1/-1">' +
    '<div class="ph">🛒 मेरी उद्यम सूची</div>' +
    '<div class="pd">आप कौन-सी सेवा या वस्तु ख़रीदते हैं और कौन-सी बेचते हैं, यहाँ चुनकर रखें।</div>' +
    '<div class="pd">हर डिब्बे में 5 उद्यम। कुल 20।</div>' +
    '<div class="note">🔒 यह सूची इसी फ़ोन में, सिर्फ़ आपके खाते के डिब्बे में रहती है। अभी यह ACS तक नहीं जाती।</div>' +
    '<div id="muBox"><div class="note">सूची खुल रही है…</div></div>' +
    '</div>');
const P_EARN = (
    '<div class="pcard panel" id="pnl-earn" data-nav="💰 मेरी कमाई की डायरी" style="grid-column:1/-1">' +
    '<div class="ph">💰 मेरी कमाई की डायरी</div>' +
    '<div class="pd">अपनी हर कमाई और ख़र्च यहाँ लिखें। महीने और साल का जोड़ अपने-आप बनेगा।</div>' +
    '<div class="note">🔒 यह डायरी इसी फ़ोन में, सिर्फ़ आपके खाते के डिब्बे में रहती है। यह ACS तक नहीं जाती।</div>' +
    '<div class="note">इसमें टैक्स का हिसाब नहीं है।</div>' +
    '<div id="eaBox"><div class="note">डायरी खुल रही है…</div></div>' +
    '</div>');

const P_PROGRESS = "<div class=\"pcard panel\" id=\"pnl-progress\" data-nav=\"📈 मेरी प्रगति\" style=\"grid-column:1/-1\"><div class=\"ph\">📈 मेरी प्रगति</div><div class=\"pd\">पढ़े हुए पाठ का हिसाब इस फ़ोन में और आपके खाते में रहता है।</div><div class=\"pd\">इसी फ़ोन पर कोई दूसरा व्यक्ति अपने खाते से खोले, तो उसका हिसाब अलग रहता है।</div><div id=\"acsProgBox\"><span class=\"note\">पढ़ाई का हिसाब यहाँ दिखेगा…</span></div><a class=\"abtn ok\" style=\"background:var(--blue);display:inline-block;text-decoration:none;margin-top:10px\" href=\"/courses/\" data-href-en=\"/courses/en/\">📖 पढ़ना जारी रखें</a><script>window.acsProgDraw=function(){try{var d;try{d=JSON.parse(localStorage.getItem(\"acs_learn_progress\")||\"{}\");}catch(e){d={};}var n=0,k;if(d.read){for(k in d.read){if(d.read.hasOwnProperty(k))n++;}}var read=n,xp=n*10;var days=[];if(d.days){for(k in d.days){if(d.days.hasOwnProperty(k))days.push(k);}days.sort();}function ds(dt){return dt.getFullYear()+\"-\"+(\"0\"+(dt.getMonth()+1)).slice(-2)+\"-\"+(\"0\"+dt.getDate()).slice(-2);}var best=0,run=0,prev=null,i,pp,t;for(i=0;i<days.length;i++){pp=days[i].split(\"-\");t=new Date(pp[0],pp[1]-1,pp[2]);if(prev&&Math.round((t-prev)/86400000)===1){run++;}else{run=1;}if(run>best)best=run;prev=t;}var cur=0;if(days.length){var td=new Date();var yd=new Date(Date.now()-86400000);var last=days[days.length-1];cur=(last===ds(td)||last===ds(yd))?run:0;}var ms=[[300,\"🏅 पारंगत\"],[100,\"🥇 स्वर्ण\"],[50,\"🥈 रजत\"],[10,\"🥉 कांस्य\"],[1,\"🌱 शुरुआत\"]];var curM=\"—\",nextN=1,nextName=\"🌱 शुरुआत\",j;for(j=ms.length-1;j>=0;j--){if(read>=ms[j][0])curM=ms[j][1];}for(j=ms.length-1;j>=0;j--){if(read<ms[j][0]){nextN=ms[j][0];nextName=ms[j][1];break;}}var box=document.getElementById(\"acsProgBox\");if(!box)return;if(read===0){box.innerHTML='<div class=\"pd\">अभी आपने कोई पाठ पूरा नहीं पढ़ा। नीचे पढ़ना-जारी-रखें बटन दबाकर शुरू करें — हर पाठ पर यहीं अंक व मील-पत्थर अपने-आप जुड़ते जाएँगे। 🌱</div>';return;}var toNext=(read<300)?(\"अगले मील-पत्थर (\"+nextName+\") तक \"+(nextN-read)+\" पाठ और।\"):(\"आप सबसे ऊँचे मील-पत्थर पर हैं — बहुत बढ़िया!\");var streakLine=cur>0?(\"🔥 सीखने का सिलसिला: \"+cur+\" दिन लगातार\"):(\"आज एक पाठ पढ़कर नया सिलसिला शुरू करें 🌱\");box.innerHTML='<div class=\"pd\"><b>कुल अंक:</b> '+xp+' &nbsp; <b>पाठ पढ़े:</b> '+read+'</div>'+'<div class=\"pd\"><b>मौजूदा मील-पत्थर:</b> '+curM+' &nbsp; <b>सबसे लंबा सिलसिला:</b> '+best+' दिन</div>'+'<div class=\"pd\">'+streakLine+'</div>'+'<div class=\"note\">'+toNext+'</div>';}catch(e){}};</script></div>";

/* --- तीनों घरों की रचना --- */
/* (P-3b · 18-Nov-2026) विद्यार्थी, नौकरी-इच्छुक और उद्यमी: शिक्षकों के paid online कोर्स: खुले कोर्स, फ़ीस देकर जुड़ना,
   मेरे कोर्स, कक्षा खोलना, पहली कक्षा से पहले छोड़ना (90% वापस)। server: class_server.js v2.0 (खेप P-3a)। */
/* (v2.16, P-6b) निजी संदेश: शिक्षक और उसके online कोर्स के विद्यार्थी के बीच; Founder के तीन पहरे (om-block, dashboard.js) */
const P_OMSG = (
    '<div class="pcard panel" id="pnl-omsg" data-nav="✉️ संदेश" style="grid-column:1/-1">' +
    '<div class="ph">✉️ संदेश</div>' +
    '<div class="pd">यहाँ online कोर्स के शिक्षक और विद्यार्थी आपस में बात करते हैं।</div>' +
    '<details class="k1rules"><summary>ℹ️ संदेश के नियम देखें</summary>' +
    '<div class="pd">कोई भी संदेश न मिटता है, न बदलता है।</div>' +
    '<div class="pd">संदेश में फ़ोन नंबर, email या कड़ी (link) नहीं भेजी जा सकती।</div>' +
    '<div class="pd">18 साल से कम उम्र के विद्यार्थी के हर संदेश की प्रति अभिभावक के email पर जाती है।</div>' +
    '<div class="pd">कुछ ग़लत लगे, तो विद्यार्थी "🚩 शिकायत करें" दबाए। शिकायत सिर्फ़ ACS देखता है, शिक्षक नहीं।</div>' +
    '<div class="pd">शिक्षक को विद्यार्थी का फ़ोन, email या फ़ीस कभी नहीं दिखती।</div>' +
    '</details>' +
    '<div id="omGuard"></div>' +
    '<div id="omList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="omThread"></div>' +
    '<div id="omMsg" class="msg"></div>' +
    '</div>');

const P_OLEARN = (
    '<div class="pcard panel" id="pnl-olearn" data-nav="💻 शिक्षकों के online कोर्स" style="grid-column:1/-1">' +
    '<div class="ph">💻 शिक्षकों के online कोर्स</div>' +
    '<div class="pd">ये कोर्स ACS से जुड़े शिक्षक live पढ़ाते हैं। हर कोर्स ACS की जाँच के बाद ही यहाँ आता है।</div>' +
    '<div class="pd">ACS के अपने online कोर्स हमेशा मुफ़्त हैं। शिक्षक के online कोर्स की फ़ीस लगती है।</div>' +
    '<details class="k1rules"><summary>ℹ️ फ़ीस और वापसी के नियम देखें</summary>' +
    '<div class="pd">पहली कक्षा शुरू होने से पहले कोर्स छोड़ें, तो फ़ीस का 90 प्रतिशत वापस मिलता है।</div>' +
    '<div class="pd">पहली कक्षा शुरू होने के बाद फ़ीस वापस नहीं होती।</div>' +
    '<div class="pd">ACS या शिक्षक की ग़लती से कक्षा न हो, तो पूरी फ़ीस वापस मिलती है।</div>' +
    '<div class="pd">18 साल से कम उम्र में भुगतान अभिभावक की सहमति से ही होता है।</div>' +
    '<div class="pd">कक्षा YouTube पर चलती है। कक्षा की कड़ी कक्षा से 15 मिनट पहले यहीं खुलती है।</div>' +
    '<div class="pd">पहली कक्षा शुरू होने के बाद नया विद्यार्थी नहीं जुड़ सकता।</div>' +
    '</details>' +
    '<div class="ph" style="margin-top:14px">📗 मेरे online कोर्स</div>' +
    '<div id="olMine"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div class="ph" style="margin-top:14px">🛒 जुड़ने के लिए खुले कोर्स</div>' +
    '<div id="olCat"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="olMsg" class="msg"></div>' +
    '</div>');

/* (15-Dec-2026, Founder-फ़ैसला) उद्यम यात्रा = ऐच्छिक add-on (ACS-Fee-Final-Niyam: "गेम" खंड)।
   1. गोल्डन बैज चालू हो, तभी "उद्यम यात्रा" बटन खुले, किसी भी भूमिका पर (विद्यार्थी, नौकरी-इच्छुक, उद्यमी)।
   2. बटन दबाने पर खेल के सब नियम; नीचे एक चेक बॉक्स; टिक करने पर ही हाँ दर्ज।
   3. टिक न करने वाले को सिर्फ़ बटन दिखता रहे; ज़बरदस्ती add नहीं। रजिस्ट्रेशन पर गेम का कुछ नहीं।
   4. ईमानदार-पैनल: खेल का इंजन (server) अभी नहीं बना; इसलिए पैनल साफ़ लिखता है कि प्रवेश अभी खुला नहीं
      है और हाँ अभी इसी फ़ोन में रहती है। मरा बटन कोई नहीं।
   नियम का पाठ: गेम-पन्ने का मसौदा v13 (24-Nov-2026) से; बैज-नाम सिर्फ़ "गोल्डन बैज" (15-Dec एक-बैज फ़ैसला)।
   इंजन: assets/dashboard.js का LAZY["pnl-game"]। */
const GAME_DOORS = [
  ["1","₹0","₹6,000","₹0"], ["2","₹6,000","₹16,000","₹60"], ["3","₹16,000","₹40,000","₹160"],
  ["4","₹40,000","₹1 लाख","₹400"], ["5","₹1 लाख","₹3 लाख","₹1,000"],
  ["6","₹3 लाख","₹6 लाख","₹3,000"], ["7","₹6 लाख","₹16 लाख","₹6,000"], ["8","₹16 लाख","₹40 लाख","₹16,000"],
  ["9","₹40 लाख","₹1 करोड़","₹40,000"], ["10","₹1 करोड़","₹3 करोड़","₹1 लाख"],
  ["11","₹3 करोड़","₹6 करोड़","₹3 लाख"], ["12","₹6 करोड़","₹16 करोड़","₹6 लाख"], ["13","₹16 करोड़","₹40 करोड़","₹16 लाख"],
  ["14","₹40 करोड़","₹100 करोड़","₹40 लाख"], ["15","₹100 करोड़","₹250 करोड़","₹1 करोड़"]
];
const GAME_FLOORS = { 1:"मंज़िल 1: अपने को बनाओ", 6:"मंज़िल 2: कारोबार को बनाओ", 11:"मंज़िल 3: उद्यम को बनाओ" };
const GAME_RULES = [
  ["note","खेल में प्रवेश अभी खुला नहीं है। अभी आप सिर्फ़ नियम पढ़ सकते हैं और अपनी हाँ दे सकते हैं।"],
  ["h","1. खेल क्या है"],
  ["p","धंधा आप ख़ुद करते हैं। ACS आपको नियम और क़ानून बताता है।"],
  ["p","सलाहकार सलाह देता है। उस्ताद हाथ का काम सिखाता है।"],
  ["p","हर प्रशिक्षु अकेला खेलता है। कोई जत्था नहीं होता।"],
  ["h","2. 15 दरवाज़े"],
  ["p","हर दरवाज़े पर अपनी सत्यापित बिक्री का सबूत देना होता है।"],
  ["doors"],
  ["p","दरवाज़ा 1 से 5 पर खेल शुरू होने से अब तक की कुल बिक्री गिनी जाती है।"],
  ["p","दरवाज़ा 6 से 15 पर पिछले 12 महीनों की बिक्री गिनी जाती है।"],
  ["h","3. प्रवेश-शुल्क"],
  ["p","प्रवेश-शुल्क उस दरवाज़े की प्रवेश-रक़म का 1 प्रतिशत होता है।"],
  ["p","25 साल से कम उम्र में: 25 से जितने साल कम, उतने प्रतिशत छूट।"],
  ["p","25 साल से ज़्यादा उम्र में: 25 से जितने साल ज़्यादा, उतने प्रतिशत बढ़ोतरी।"],
  ["p","उम्र उसी दिन की गिनी जाती है, जिस दिन शुल्क जमा हो।"],
  ["p","दरवाज़ा 1 का शुल्क ₹0 है, इसलिए वहाँ कोई छूट या बढ़ोतरी नहीं होती।"],
  ["p","फ़ीस समय के साथ बदल सकती है। जमा करने के दिन की फ़ीस लागू होगी।"],
  ["h","4. गोल्डन बैज और खेल"],
  ["p","गोल्डन बैज चालू हो, तभी खेल चलता है। बैज रुका, तो खेल रुका।"],
  ["p","गोल्डन बैज का पैसा खेल का शुल्क नहीं है। वह ACS की अलग सेवा है।"],
  ["p","बैज रुकने के बाद दोबारा चालू करने पर प्रवेश-शुल्क का 10 प्रतिशत अतिरिक्त देना होगा।"],
  ["h","5. दरवाज़ा कैसे खुलता है"],
  ["p","पैनल पर एक मीटर 0 से 100 प्रतिशत तक भरता है। बिक्री का सबूत 50 प्रतिशत और बाक़ी ज़रूरी सबूत 50 प्रतिशत होते हैं।"],
  ["p","100 प्रतिशत होने पर आप ऊपर के स्तर के उस्ताद और सलाहकारों को अनुरोध भेजते हैं।"],
  ["p","दोनों की हाँ से दरवाज़ा खुलता है। यह फ़ैसला AI कभी नहीं करता।"],
  ["p","सिखाने वाला और जाँचने वाला हमेशा अलग होता है। कोई रिश्तेदार जाँच नहीं करता।"],
  ["p","कोई दरवाज़ा लाँघा नहीं जा सकता। शुल्क देकर दरवाज़ा नहीं खुलता।"],
  ["p","समय लचीला है, पर सबूत ज़रूरी है।"],
  ["h","6. कौन-सी बिक्री गिनी जाती है"],
  ["p","सिर्फ़ अपने या अभिभावक के धंधे की बिक्री।"],
  ["p","बिक्री तब गिनी जाती है, जब पैसा हाथ में आ जाए।"],
  ["p","साथ में रसीद या यूपीआई, ग्राहक की हाँ और नक़द-बही की पंक्ति चाहिए।"],
  ["p","फ़र्म की तनख़्वाह, जीएसटी, ब्याज और किराया नहीं गिने जाते।"],
  ["h","7. प्रवेश-शुल्क की वापसी"],
  ["p","24 घंटे के अंदर 70 प्रतिशत · पहला सप्ताह 60 प्रतिशत · दूसरा सप्ताह 50 प्रतिशत · तीसरा सप्ताह 40 प्रतिशत · चौथा सप्ताह 30 प्रतिशत · पाँचवाँ सप्ताह 20 प्रतिशत · छठा सप्ताह 10 प्रतिशत · सातवें सप्ताह से कुछ नहीं।"],
  ["h","8. धंधा बदलना और खेल छोड़ना"],
  ["p","दरवाज़ा 1 से 5 पर धंधा कितनी भी बार बदल सकते हैं। फिर दरवाज़ा 1 से शुरू होगा।"],
  ["p","दरवाज़ा 6 से 10 पर बदलने पर दरवाज़ा 1 से शुरू होगा, और उस दरवाज़े की फ़ीस दूनी लगेगी।"],
  ["p","दरवाज़ा 11 से 15 पर बदलने पर दरवाज़ा 1 से शुरू होगा, और उस दरवाज़े की फ़ीस तिगुनी लगेगी।"],
  ["p","आप कभी भी खेल छोड़ सकते हैं। लौटने पर उसी स्तर का शुल्क और उस पर 25 प्रतिशत अतिरिक्त लगेगा। पुराना सबूत सुरक्षित रहेगा।"],
  ["h","9. उम्र और बच्चों की सुरक्षा"],
  ["p","10 साल से कम उम्र में खेल में प्रवेश नहीं।"],
  ["p","18 साल से कम उम्र में अभिभावक की सहमति ज़रूरी है। सबूत और काग़ज़ अभिभावक के नाम के होंगे।"],
  ["p","18 साल से कम उम्र में धंधा नया होगा, शून्य से। ख़तरनाक काम अपने हाथ से नहीं करना।"],
  ["p","हर बाहरी भेंट और ट्रेनिंग में घर का कोई बड़ा साथ रहेगा।"],
  ["p","18 साल से कम उम्र वाले का बिज़नेस बैज और प्रोफ़ाइल नेटवर्क की सार्वजनिक सूची में कभी नहीं दिखेंगे।"],
  ["p","14 साल से कम उम्र में, वकील की लिखित राय आने तक, कमाई वाला पड़ाव 2 नहीं होगा। इसे असफलता नहीं गिना जाएगा।"],
  ["p","यौन दुर्व्यवहार की कोई भी बात हो, तो तुरंत 1098 या 112 पर बताएँ।"],
  ["h","10. बिज़नेस टूर"],
  ["p","बिज़नेस टूर हमेशा ऐच्छिक है। जाना हो, तो जाएँ। नहीं जाना हो, तो न जाएँ।"],
  ["p","18 साल से कम उम्र में टूर पर अभिभावक साथ जाएँगे। जाने का फ़ैसला और ख़र्च उन्हीं का होगा।"],
  ["h","11. हमारे पक्के वादे"],
  ["p","यह दाँव या इनाम जीतने का खेल नहीं है।"],
  ["p","ACS कमाई, नौकरी, कर्ज़ या सफलता की कोई गारंटी नहीं देता।"],
  ["p","ACS ख़ुद बैंक नहीं है। किसी भी ख़र्च के लिए कर्ज़ कभी मत लें।"],
  ["p","हर प्रशिक्षु को सिर्फ़ अपनी प्रगति दिखती है। आपसी तुलना की कोई सूची नहीं होती।"],
  ["p","पहचान के काग़ज़ और फ़ोटो, दरवाज़ा पार होने या खेल छोड़ने के 1 साल बाद मिटा दिए जाएँगे।"],
  ["p","कोई टीम-सदस्य गारंटी की बात कहे, तो मेनू के \"📞 संपर्क\" पर तुरंत बताएँ।"]
];
function gameRulesHTML(){
  let h = "";
  GAME_RULES.forEach(function(r){
    if(r[0]==="h") h += '<div class="pd" style="margin-top:12px"><b>' + r[1] + '</b></div>';
    else if(r[0]==="note") h += '<div class="note">' + r[1] + '</div>';
    else if(r[0]==="doors"){
      GAME_DOORS.forEach(function(d){
        if(GAME_FLOORS[d[0]]) h += '<div class="pd" style="margin-top:6px"><b>' + GAME_FLOORS[d[0]] + '</b></div>';
        h += '<div class="pd">दरवाज़ा ' + d[0] + ': बिक्री ' + d[1] + ' से ' + d[2] + ' · प्रवेश-शुल्क ' + d[3] + '</div>';
      });
    }
    else h += '<div class="pd">' + r[1] + '</div>';
  });
  return h;
}
const P_GAME = (
    '<div class="pcard panel" id="pnl-game" data-nav="🏔️ उद्यम यात्रा" style="grid-column:1/-1">' +
    '<div class="ph">🏔️ उद्यम यात्रा: सफलता के 15 दरवाज़े</div>' +
    '<div class="pd">अपना धंधा ₹0 से शुरू करो और ₹250 करोड़ की सालाना बिक्री तक पहुँचो।</div>' +
    '<div class="pd">यह खेल आपकी मर्ज़ी से जुड़ता है। इसे जोड़ना ज़रूरी नहीं है।</div>' +
    '<div class="note">यह कमाई का खेल नहीं है। इसमें आपकी अपनी सत्यापित बिक्री का सबूत जमा होता है।</div>' +
    '<div id="gameGateBox"><span class="note">आपकी बैज-स्थिति देखी जा रही है…</span></div>' +
    '<div id="gameNoBadge" style="display:none">' +
      '<div class="pd">उद्यम यात्रा का बटन गोल्डन बैज चालू होने पर ही खुलता है।</div>' +
      '<div class="pd">गोल्डन बैज ACS की अलग सेवा है। उद्यम यात्रा का शुल्क उसमें शामिल नहीं है।</div>' +
      '<button class="abtn ok" id="gameGoBadge" type="button">🏅 गोल्डन बैज देखें</button>' +
    '</div>' +
    '<div id="gameYesBox" style="display:none">' +
      '<div class="pd">🏅 आपका गोल्डन बैज चालू है। आप चाहें तो उद्यम यात्रा जोड़ सकते हैं।</div>' +
      '<button class="abtn ok" id="gameRulesBtn" type="button">📜 खेल के सब नियम पढ़ें</button>' +
      '<div id="gameRulesBox" style="display:none;margin-top:12px">' +
        '<div class="ph">📜 खेल के नियम</div>' +
        gameRulesHTML() +
        '<label class="pd" style="display:block;margin-top:14px;font-weight:700"><input type="checkbox" id="gameYesCb" style="width:22px;height:22px;vertical-align:middle;margin-right:8px">मैंने खेल के सब नियम पढ़े हैं और समझे हैं। मैं हाँ देता/देती हूँ।</label>' +
        '<div id="gameYesDone" style="display:none">' +
          '<div class="pd">✅ आपकी हाँ इस फ़ोन में दर्ज हुई। तारीख़: <span id="gameYesDate"></span></div>' +
          '<div class="note">खेल में प्रवेश खुलने पर आप यहीं से जुड़ सकेंगे। हाँ अभी सिर्फ़ इसी फ़ोन में रहती है। ACS के रिकॉर्ड में दर्ज करने की सुविधा अगले दौर में आएगी।</div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '</div>');

/* ── (v2.27 · 20-Dec-2026, नया डैशबोर्ड-रूप चरण-3) बाक़ी नए बटन: content का एक घर generator/data/nx_charan3.js ──
   हर पैनल उसी ढाँचे में: नाम, पंक्तियाँ, जानकारी-कार्ड, सीढ़ी, बटन-कार्ड (उसी पन्ने का पैनल या असली कड़ी), कोर्स-कार्ड
   (dashboard.js courses_data से बनाता है), "⏳ जल्द" पंक्ति। कार्ड-नियम dashboard.css खंड 6 में। */
const NX3 = require(path.join(__dirname, "data", "nx_charan3.js"));
function p3Esc(t){ return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function p3Act(a){
  const inner = '<span class="p3i">' + a.i + '</span><span class="p3t">' + p3Esc(a.t) + '</span>';
  if (a.go) return '<button type="button" class="p3card" data-p3go="' + a.go + '">' + inner + '</button>';
  return '<a class="p3card" href="' + p3Esc(a.href) + '"' + (a.en ? ' data-href-en="' + p3Esc(a.en) + '"' : '') + (a.ext ? ' target="_blank" rel="noopener"' : '') + '>' + inner + (a.ext ? '<span class="p3x">↗</span>' : '') + '</a>';
}
function p3Panel(p){
  const L = (arr, cls) => (arr || []).map(t => '<div class="' + cls + '">' + p3Esc(t) + '</div>').join("");
  let h = '<div class="pcard panel p3" id="' + p.id + '" data-nav="' + p.ico + ' ' + p3Esc(p.t) + '" style="grid-column:1/-1">' +
          '<div class="ph">' + p.ico + ' ' + p3Esc(p.t) + '</div>' + L(p.pd, "pd");
  if (p.info) h += '<div class="p3grid">' + p.info.map(x => '<div class="p3info"><div class="p3ih"><span>' + x[0] + '</span> <span>' + p3Esc(x[1]) + '</span></div>' + L(x[2], "p3il") + '</div>').join("") + '</div>';
  if (p.steps) h += '<div class="p3grid p3steps">' + p.steps.map((x, i) => '<div class="p3step"><b>' + (i + 1) + '</b><span>' + p3Esc(x) + '</span></div>').join("") + '</div>';
  if (p.warn) h += '<div class="note p3warn">' + p3Esc(p.warn) + '</div>';
  if (p.note) h += '<div class="note">' + p3Esc(p.note) + '</div>';
  if (p.acts) h += '<div class="p3grid">' + p.acts.map(p3Act).join("") + '</div>';
  h += L(p.pd2, "pd");
  if (p.course) h += '<div class="p3grid p3crs" data-p3crs="' + p.course.join(",") + '"><div class="note">कोर्स खुल रहे हैं…</div></div>';
  if (p.tail) h += '<div class="note">' + p3Esc(p.tail) + '</div>';
  if (p.soon) h += '<div class="p3soon"><span class="soon">⏳ जल्द</span> <span>' + p3Esc(p.soon) + '</span></div>';
  return h + '</div>';
}
function p3For(home){ return NX3.PANELS.filter(p => p.homes.indexOf(home) > -1).map(p3Panel).join(""); }

function studentPanels(){
  return P_BADGE_GOLD + P_GAME + P_MYUDY + P_APTITUDE + P_COURSES + P_OLEARN + P_OMSG + P_MYCTR + P_PROGRESS + P_CAREER + P_EXAMS + P_PROOF + P_CERTS + P_PAY() + P_EARN + P_COUNSEL + P_WORKSHOP_ST
       + P_RULES_LINK("rules-consent-learner.html","विद्यार्थी (Student)") + P_LEDGER + P_HELP + P_TOUR + p3For("student");
}
function jobseekerPanels(){
  return P_JOBS + P_BADGE + P_GAME + P_MYUDY + P_APTITUDE + P_COURSES + P_OLEARN + P_OMSG + P_MYCTR + P_PROGRESS + P_CAREER + P_EXAMS + P_PROOF + P_CERTS + P_PAY(P_PAY_JOBSEEKER_EXTRA) + P_EARN + P_COUNSEL
       + P_RULES_LINK("rules-consent-learner.html","नौकरी-इच्छुक (Job-seeker)") + P_LEDGER + P_HELP + P_TOUR + p3For("jobseeker");
}
function entrepreneurPanels(){
  return P_UDYAM + P_MEMBER_NOW("entrepreneur") + P_GAME + P_MYUDY + P_ECOSYS + P_PARTNERS + P_TOUR + P_APTITUDE + P_COURSES + P_OLEARN + P_OMSG + P_MYCTR + P_PROGRESS + P_EXAMCERT_ENT + P_PAY() + P_EARN + P_COUNSEL
       + P_RULES_LINK("rules-consent-learner.html","उद्यमी (Entrepreneur)") + P_LEDGER + P_HELP + p3For("entrepreneur");
}
/* v2.0-सुधार (Founder 18-Jul-2026): online-पढ़ाई कमाई 90/100 — सिर्फ़ teacher
   (उस्ताद की पढ़ाई-fee का बँटवारा दर्ज नहीं — खुला सवाल)। साझा P_TU_EARN से व्युत्पन्न। */
const P_TCH_EARN = P_TU_EARN.replace('<div class="pd"><b>कोर्स-royalty:',
    '<div class="pd"><b>Online पढ़ाई की कमाई:</b> स्टूडेंट से आने वाले हर 100 रुपये में से <b>90 रुपये आपके</b>।</div>' +
    '<div class="pd"><b>कोर्स-royalty:');

function teacherPanels(){
  return P_TCH_CONTENT + P_TCH_CLASS("teacher") + P_ONLINE_CRS + P_OMSG + P_IND_SAFE + P_TCH_EARN + P_TU_BADGE + P_PROMO
       + P_RULES_LINK("rules-consent-teacher.html","शिक्षक (Teacher)") + P_LEDGER + P_HELP;
}
/* उस्ताद कमाई-गणित (Founder 18-Jul-2026): 90 सीधी-सिखाई · 7 recording-content ·
   80 दूसरे के कोर्स का practical। साझा P_TU_EARN से व्युत्पन्न (दोहराव नहीं)। */
const P_UST_EARN = P_TU_EARN.replace('<div class="pd"><b>कोर्स-royalty:',
    '<div class="pd"><b>कमाई का गणित (तीन रास्ते):</b> (1) आमने-सामने बैठाकर सिखाने की fee — हर 100 रुपये में से ' +
    '<b>90 रुपये आपके</b>। (2) आपकी सिखाई की live recording से नया content बने, तो उस content की कमाई पर ' +
    '<b>7 रुपये प्रति 100</b> — ज़िंदगी भर (मूल रचनाकार के नाते)। (3) किसी दूसरे के बनाए कोर्स का सिर्फ़ ' +
    'practical आप अपने बूते कराएँ, तो उस कमाई में से <b>80 रुपये प्रति 100 आपके</b>। practical किसी ' +
    'workshop के भीतर हो, तो 80 workshop को — वहाँ owner से आपका बँटवारा आपका आपसी (internal) मामला है, ' +
    'ACS उसमें नहीं घुसता।</div>' +
    '<div class="pd"><b>कोर्स-royalty:');

function ustadPanels(){
  return P_UST_CERTIFY + P_TCH_CLASS("ustad") + P_ONLINE_CRS + P_OMSG + P_IND_SAFE + P_UST_SKILL + P_UST_MENTOR + P_UST_EARN + P_TU_BADGE + P_PROMO
       + P_RULES_LINK("rules-consent-ustad.html","उस्ताद (Ustad)") + P_LEDGER + P_HELP;
}
function centerPanels(){
  return P_INST_ENROLL("पढ़ने वाले (students)") + P_INST_CLASS("center") + P_IDCARD + P_CTR_TEAM + P_CTR_SAFE + P_INST_EARN + P_INST_OFFER + P_CTR_CERT
       + P_INST_VERIFY("") + P_INST_BADGE + P_PROMO + P_RULES_LINK("rules-consent-center.html","केंद्र (Center)") + P_LEDGER + P_HELP;
}
function workshopPanels(){
  return P_WS_TRAIN + P_INST_ENROLL("शागिर्द") + P_INST_CLASS("workshop") + P_IDCARD + P_WS_USTAD + P_WS_SAFE + P_INST_EARN + P_INST_OFFER
       + P_WS_CERT
       + P_INST_VERIFY(" साथ में यह प्रमाण भी कि workshop कम-से-कम 3 साल से चल रहा है।")
       + P_INST_BADGE + P_PROMO + P_RULES_LINK("rules-consent-workshop.html","वर्कशॉप (Workshop)") + P_LEDGER + P_HELP;
}
function counselorPanels(){
  return P_CNS_SERVICE + P_IND_SAFE + P_CNS_APTITUDE + P_CNS_EARN + P_TU_BADGE + P_PROMO
       + P_RULES_LINK("rules-consent-counselor.html","सलाहकार (Counselor)") + P_LEDGER + P_HELP;
}
function employerPanels(){
  return P_EMP_DEMAND + P_EMP_FIND + P_EMP_ZERO + P_EMP_HIRE + P_MEMBER_NOW("employer") + P_INST_VERIFY("", {optional:true})
       + P_RULES_LINK("rules-consent-employer.html","नियोक्ता (Employer)") + P_LEDGER + P_HELP;
}
function foreignAgentPanels(){
  return P_FA_WORK + P_FA_LICENSE + P_FA_EARN + P_FA_JOBSEEKERS + P_SIMPLE_BADGE
       + P_RULES_LINK("rules-consent-foreign-agent.html","विदेश एजेंट (Foreign Agent)") + P_LEDGER + P_HELP;
}
function volunteerPanels(){
  /* काम-8 (27-Jul, Founder-एकरूपता): स्वयंसेवक को भी Verified Badge —
     field-staff विश्वसनीयता; referral-खंड बैज-पैनल के भीतर अपने-आप। */
  return P_VOL_SEVA + P_VOL_PATH + P_VOL_EARN + P_SIMPLE_BADGE
       + P_RULES_LINK("rules-consent-volunteer.html","स्वयंसेवक (Volunteer)") + P_LEDGER + P_HELP;
}
function financeMitraPanels(){
  return P_FM_BRIDGE + P_FM_ZERO + P_FM_AUTH + P_FM_EARN + P_SIMPLE_BADGE
       + P_RULES_LINK("rules-consent-finance-mitra.html","वित्त मित्र (Finance Mitra)") + P_LEDGER + P_HELP;
}
function vendorPanels(){
  return P_VND_GOODS + P_VND_DEAL + P_INST_VERIFY("") + P_SIMPLE_BADGE
       + P_RULES_LINK("rules-consent-vendor.html","विक्रेता (Vendor)") + P_LEDGER + P_HELP;
}
/* चरण-6: role → पैनल-सेट का एक नक़्शा (dual-घर भी इसी से) */
/* यंत्र-मिलान (14-Nov-2026): नीचे की तीन चीज़ें live पन्नों में 30-31 Jul से हैं, पर इस यंत्र में दर्ज नहीं थीं।
   इन्हें यहाँ दर्ज करने के बाद यंत्र आज के live पन्ने हूबहू बनाता है (जाँच: generator/dev_dash_gen_check.js)।
   1. "मेरे विषय" पैनल (8 भूमिकाएँ), 2. academic_subjects.js की script (वही 8), 3. exam_data.js की script (टेम्पलेट में, सब पन्ने)। */
const P_MYSUBJ = "<div class=\"pcard panel\" id=\"pnl-mysubj\" data-nav=\"📚 मेरे विषय\" style=\"grid-column:1/-1\"><div class=\"ph\">📚 मेरे विषय — मुझे क्या आता है / रुचि है</div><div class=\"pd\">यहाँ बताएँ आपको किन-किन विषयों में महारत है या दिलचस्पी है — यह जानकारी counselor, नामांकन व सुझाव में आपकी मदद करेगी। जितने चाहें उतने चुनें, या \"सभी चुनें\"।</div><div id=\"mySubjBox\"><span class=\"note\">विषय-सूची यह पैनल खोलने पर आती है…</span></div><button class=\"abtn ok\" id=\"mySubjSave\" type=\"button\" style=\"margin-top:10px\">💾 सहेजें</button><div id=\"mySubjMsg\" class=\"msg\"></div></div>";
const MYSUBJ_ROLES = ["center","counselor","entrepreneur","jobseeker","student","teacher","ustad","workshop"];
/* (26-Nov-2026, सेक्टर-नियम v1.3; Founder, 26-Nov: "बाद में चाहे तो 1 से अधिक सेक्टर ऐड कर सके और मिटा सके")
   "मेरे सेक्टर" पैनल: उन्हीं 7 भूमिकाओं में जिनके रजिस्ट्रेशन में «सेक्टर» खाना ज़रूरी है (assets/roles.js का SECTOR-KHANA)।
   सेक्टर के नाम यहाँ नहीं लिखे: वे assets/mg_names.js से पैनल खुलने पर आते हैं (इंजन: assets/dashboard.js v6.45.0)।
   "सहेजें" बटन बंद ही बनता है; server (saveMySectors) के "हाँ" कहने पर खुलता है। */
const MYSEC_ROLES = ["teacher","ustad","counselor","center","workshop","employer","vendor"];
const P_MYSEC = (
  '<div class="pcard panel" id="pnl-mysec" data-nav="🧩 मेरे सेक्टर" style="grid-column:1/-1">' +
  '<div class="ph">🧩 मेरे सेक्टर</div>' +
  '<div class="pd">यहाँ बताएँ कि आपका काम किन सेक्टरों में है। कम से कम एक सेक्टर ज़रूरी है। आप बाद में सेक्टर जोड़ सकते हैं और हटा भी सकते हैं।</div>' +
  '<div class="pd" id="mySecNow"></div>' +
  '<div id="mySecBox"><span class="note">सेक्टर की सूची यह पैनल खोलने पर आती है…</span></div>' +
  '<div class="note" style="margin-top:8px">«उपरोक्त में कोई नहीं» तभी चुनें जब कोई सेक्टर न बैठे। इसे चुनने पर बाक़ी सेक्टर हट जाते हैं।</div>' +
  '<div id="mySecMainRow" style="display:none;margin-top:12px">' +
  '<div class="pd"><b>मुख्य सेक्टर चुनें</b></div>' +
  '<div class="note">मुख्य सेक्टर वह है जिसमें आपका सबसे ज़्यादा काम है।</div>' +
  '<div class="k9subs" id="mySecMainBox" style="margin-top:8px"></div></div>' +
  '<button class="abtn ok" id="mySecSave" type="button" style="margin-top:12px" disabled>💾 सेक्टर सहेजें</button>' +
  '<div id="mySecMsg" class="msg"></div></div>');
const ACADEMIC_SCRIPT = '<!-- शैक्षणिक-विषय — एकमात्र घर (31-Jul, Founder-आदेश: 8 पैनल एक-समान नाम पढ़ें) -->\n<script src="/assets/academic_subjects.js"></script>\n';

function rolePanels(key){
  return key==="student" ? studentPanels()
       : key==="jobseeker" ? jobseekerPanels()
       : key==="entrepreneur" ? entrepreneurPanels()
       : key==="teacher" ? teacherPanels()
       : key==="ustad" ? ustadPanels()
       : key==="center" ? centerPanels()
       : key==="workshop" ? workshopPanels()
       : key==="counselor" ? counselorPanels()
       : key==="employer" ? employerPanels()
       : key==="foreign_agent" ? foreignAgentPanels()
       : key==="volunteer" ? volunteerPanels()
       : key==="finance_mitra" ? financeMitraPanels()
       : key==="vendor" ? vendorPanels()
       : extraPanels(key);
}

/* (काम-11 कदम-3, 19-Jul-2026) बैज-सत्यापन क़तार — सिर्फ़ founder/admin/zonal/regional।
   data server-callable (listBadgeQueue) से; फ़ैसला decideBadge से। v2.1 क्रम की अमल। */
const P_BADGE_QUEUE = (
    '<div class="pcard panel" id="pnl-badgeq" data-nav="🟢 बैज-सत्यापन" style="grid-column:1/-1">' +
    '<div class="ph">🟢 बैज-सत्यापन क़तार (गोल्डन बैज)</div>' +
    '<div class="pd">जिन लोगों ने बैज का भुगतान कर दिया है, उनकी जाँच-सूची। आपके कार्य-क्षेत्र के record ही दिखते हैं। ' +
    'स्वीकृति = बैज 365 दिन के लिए सक्रिय। अस्वीकृति = कारण अनिवार्य; आवेदक को 70 प्रतिशत वापसी देय होगी ' +
    '(वापसी अभी office के Razorpay dashboard से) और 7 दिन की सुधार-खिड़की खुलेगी।</div>' +
    '<div id="badgeqList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '</div>');
/* किन team-घरों में यह पैनल बैठे — घर-पथ से (एक चीज़ = एक जगह) */
/* (काम-7 · E1 · 27-Jul) सेवा-भूमिका सत्यापन-क़तार — 2-कदम चौकी का पैनल:
   कदम-1 RM भौतिक-सत्यापन (rm=ज़िला · zm=राज्य · admin/founder=सब);
   कदम-2 अंतिम मुहर = उसी राज्य का ZM या Founder (server रोकता है)। */
const P_SEVA_QUEUE = (
    '<div class="pcard panel" id="pnl-sevaq" data-nav="🏷️ सेवा-आवेदन सत्यापन" style="grid-column:1/-1">' +
    '<div class="ph">🏷️ सेवा-भूमिका आवेदन: 2 कदम की जाँच</div>' +
    '<div class="pd">शिक्षक · उस्ताद · सलाहकार · केंद्र · वर्कशॉप · नियोक्ता · विदेश-एजेंट · वित्त-मित्र · विक्रेता — ' +
    'कदम-1: RM भौतिक-सत्यापन (अपने दायरे में) · कदम-2: अंतिम स्वीकृति सिर्फ़ उसी राज्य के ZM या Founder से। ' +
    'बिना सत्यापन कोई नाम portal-सूची में नहीं दिखता (प्रदर्शन-नियम)।</div>' +
    '<div id="sevaqList"><span class="note">क़तार यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="sevaqMsg" class="msg"></div>' +
    '</div>');

/* [GUARDIAN-15DEC] 18 से कम: RM अभिभावक को फ़ोन करके सहमति दर्ज करता है (Founder, 15-Dec-2026) */
const P_GUARDIAN_Q = (
    '<div class="pcard panel" id="pnl-gcq" data-nav="📞 अभिभावक को फ़ोन" style="grid-column:1/-1">' +
    '<div class="ph">📞 अभिभावक की सहमति: फ़ोन करना बाक़ी</div>' +
    '<div class="pd">18 से कम उम्र के हर आवेदन में अभिभावक का नाम, मोबाइल और बच्चे के साथ लाइव सेल्फ़ी आती है। ' +
    'आप अभिभावक को फ़ोन करके पूछें और जवाब यहीं दर्ज करें। सहमति दर्ज होने तक भुगतान और स्वीकृति रुके रहते हैं।</div>' +
    '<div id="gcqList"><span class="note">क़तार यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="gcqMsg" class="msg"></div>' +
    '</div>');

/* (K-2b · 17-Nov-2026, Founder का फ़ैसला "अ") ⚖️ कक्षा की शिकायतें: केंद्र ने कहा "शिक्षक बिना सूचना आना बंद कर चुका है"
   और शिक्षक ने 7 दिन के भीतर जवाब दिया: तब फ़ैसला ACS (Founder या चालू HQ Admin) का। server: class_server.js v1.3। */
const P_ABANDON_Q = (
    '<div class="pcard panel" id="pnl-abandon" data-nav="⚖️ कक्षा की शिकायतें" style="grid-column:1/-1">' +
    '<div class="ph">⚖️ कक्षा की शिकायतें</div>' +
    '<div class="pd">केंद्र शिकायत करता है कि शिक्षक बिना सूचना आना बंद कर चुका है। शिक्षक 7 दिन के भीतर जवाब देता है। ' +
    'जवाब आने पर फ़ैसला यहीं से होता है। दोनों पक्ष पढ़कर फ़ैसला करें, और फ़ैसले का कारण लिखें।</div>' +
    '<div class="pd">शिकायत सही मानने पर शिक्षक की उस कक्षा की फ़ीस रुकती है और उसे नई कक्षा मिलना बंद हो जाता है। ' +
    'शिकायत ग़लत मानने पर कुछ नहीं बदलता।</div>' +
    '<div id="abqList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="abqMsg" class="msg"></div>' +
    '</div>');
/* (P-1b · 18-Nov-2026, Founder का फ़ैसला "अ") 💻 online कोर्स की जाँच: शिक्षक/उस्ताद के प्रस्ताव; जाँच Founder या चालू HQ Admin।
   (बाद में एकेडमिक Head।) server: class_server.js v1.8। */
const P_OC_Q = (
    '<div class="pcard panel" id="pnl-ocq" data-nav="💻 online कोर्स की जाँच" style="grid-column:1/-1">' +
    '<div class="ph">💻 online कोर्स की जाँच</div>' +
    '<div class="pd">शिक्षक और उस्ताद के paid online कोर्स के प्रस्ताव यहाँ आते हैं।</div>' +
    '<div class="pd">पूरा प्रस्ताव पढ़कर मंज़ूर करें। कमी हो, तो कारण लिखकर लौटाएँ।</div>' +
    '<div class="pd">मंज़ूर कोर्स विद्यार्थियों की सूची में आ जाता है। वे फ़ीस देकर जुड़ते हैं।</div>' +
    '<div class="pd">"💸 वापसी बाक़ी" में वे वापसी दिखती हैं जो Razorpay ने अपने-आप नहीं भेजीं। उन्हें Razorpay के dashboard से भेजें, फिर यहाँ दर्ज करें।</div>' +
    '<div class="pd">कोई कोर्स न चल सके, तो मंज़ूर कोर्स के "⋯ और विकल्प" से उसे रद्द करें। हर जुड़े विद्यार्थी को पूरी फ़ीस वापस जाती है। रद्द कोर्स "⛔ रद्द" में दिखते हैं।</div>' +
    '<div class="pd">"🚩 शिकायतें" में विद्यार्थियों की संदेश-शिकायतें आती हैं। वहाँ पूरी बातचीत पढ़ें, फिर शिकायत बंद करें। ज़रूरत हो, तो उस शिक्षक के संदेश रोकें।</div>' +
    '<div class="pd">"🏷️ बैनर-नाम" में केंद्र, वर्कशॉप, शिक्षक और उस्ताद के माँगे हुए नाम आते हैं। मंज़ूरी के बाद ही नाम नेटवर्क की खोज में दिखता है।</div>' +
    '<div class="pd">"🚫 रद्द कक्षाएँ" में वे शिक्षक हैं जिनकी online कक्षा रद्द हुई या बिना बताए नहीं हुई। ज़रूरत हो, तो कारण लिखकर उनकी गिनती शून्य करें।</div>' +
    '<div id="ocqList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="ocqMsg" class="msg"></div>' +
    '</div>');
/* (E-3 · 19-Nov-2026, Founder के चेहरे वाले नियम) 📷 परीक्षा में चेहरे की जाँच: ACS EXAM ऐप की वे कोर्स-परीक्षाएँ जिनमें मशीन ने
   झंडा उठाया। फ़ैसला इंसान का: Founder, चालू HQ Admin, या चालू एग्जामिनेशन Head। server: exam_server.js v1.3। */
const P_EXAM_FACE = (
    '<div class="pcard panel" id="pnl-xface" data-nav="📷 परीक्षा में चेहरे की जाँच" style="grid-column:1/-1">' +
    '<div class="ph">📷 परीक्षा में चेहरे की जाँच</div>' +
    '<div class="pd">यहाँ वे कोर्स-परीक्षाएँ आती हैं, जिनमें मशीन ने झंडा उठाया: ACS EXAM ऐप से दी गई भी, और वेबसाइट से दी गई भी।</div>' +
    '<div class="pd">जैसे: शुरू की फ़ोटो रजिस्ट्रेशन की फ़ोटो से नहीं मिली, चेहरा कैमरे से हटा, या एक से ज़्यादा चेहरे दिखे।</div>' +
    '<div class="pd">मशीन फ़ैसला नहीं करती। फ़ोटो देखकर आप फ़ैसला करें: "सही है", या कारण लिखकर "गड़बड़"।</div>' +
    '<div class="pd">परीक्षा की फ़ोटो 7 दिन बाद मिट जाती हैं, इसलिए जाँच जल्दी करें। फ़ोटो की कड़ी 15 मिनट तक चलती है।</div>' +
    '<div class="pd">ये फ़ोटो सिर्फ़ जाँच के लिए हैं। इन्हें कहीं साझा न करें, ख़ासकर 18 साल से कम उम्र वालों की।</div>' +
    '<div id="xfList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="xfMsg" class="msg"></div>' +
    '</div>');
/* (N-4 · 25-Nov-2026, Founder का आदेश) 📝 सूची-सुधार निवेदन: नेटवर्क की सूची के नाम में सुधार, या नया फ़र्म, रजिस्टर्ड यूज़र से
   (रजिस्ट्रेशन नंबर + पासवर्ड + OTP के बाद)। फ़ैसला RM का (zm, Admin, Founder भी)। server: office का network_nivedan.js v1.0। */
const P_LISTING_EDITS = (
    '<div class="pcard panel" id="pnl-nvq" data-nav="📝 सूची-सुधार निवेदन" style="grid-column:1/-1">' +
    '<div class="ph">📝 सूची-सुधार निवेदन (नेटवर्क)</div>' +
    '<div class="pd">नेटवर्क की सूची के किसी नाम में सुधार, या नया फ़र्म जोड़ने के निवेदन यहाँ आते हैं। भेजने वाला रजिस्टर्ड यूज़र है, और OTP से पुष्टि कर चुका है।</div>' +
    '<div class="pd">आपके कार्य-क्षेत्र के निवेदन ही दिखते हैं: RM को अपने ज़िले के, ZM को अपने राज्य के, Admin और Founder को सब।</div>' +
    '<div class="pd">फ़ोटो और काग़ज़ देखकर फ़ैसला करें। अस्वीकार करें, तो कारण लिखें। फ़ाइल की कड़ी 15 मिनट तक चलती है।</div>' +
    '<div class="pd">उद्यम प्रमाणपत्र सिर्फ़ जाँच के लिए है। उसे कहीं साझा न करें। स्वीकृत सुधार website पर अगली छपाई में दिखता है।</div>' +
    '<div id="nvqList"><span class="note">सूची यह पैनल खोलने पर आती है…</span></div>' +
    '<div id="nvqMsg" class="msg"></div>' +
    '</div>');
const TEAM_EXTRAS = {
  "/dashboard/founder/":  P_BADGE_QUEUE + P_SEVA_QUEUE + P_GUARDIAN_Q + P_ABANDON_Q + P_OC_Q + P_EXAM_FACE + P_LISTING_EDITS,
  "/dashboard/admin/":    P_BADGE_QUEUE + P_SEVA_QUEUE + P_GUARDIAN_Q + P_ABANDON_Q + P_OC_Q + P_EXAM_FACE + P_LISTING_EDITS,
  "/dashboard/zonal/":    P_BADGE_QUEUE + P_SEVA_QUEUE + P_GUARDIAN_Q + P_LISTING_EDITS,
  "/dashboard/regional/": P_BADGE_QUEUE + P_SEVA_QUEUE + P_GUARDIAN_Q + P_LISTING_EDITS,
  "/dashboard/hq/examination/": P_EXAM_FACE,
};

/* ══════════ (30-Jul-2026 Founder-सुधार-3) student-घर पैनल-विलय ══════════
   7 आदेश: (1) खाता-स्थिति+GoldenBadge → "खाता: <बैज-स्थिति>" (3-नियम नाम,
   dashboard.js v5.5 जीवित-नाम) (2) मेरे कोर्स+मेरी प्रगति → "मेरे कोर्स प्रगति"
   (3) परीक्षाएँ+प्रमाण पत्र (4) भुगतान+लेन-देन → "मेरा अकाउंट"
   (5) अभिरुचि+सलाह (6) नियम-पत्र+सहायता → "नियम, सहायता, शिकायत"
   (7) वाणी ऊपर — (6) सबसे नीचे। विधि: संतुलित-div कटाई; B-खंड panel-वर्ग
   खोकर (pcard pmerged) A के भीतर; id/भीतरी-इंजन अछूते (LAZY-जोड़
   dashboard.js MERGED_LAZY से)। दायरा: सिर्फ़ /dashboard/student/। */
function panelBlock(html, id){
  const mark = 'id="' + id + '"';
  const at = html.indexOf(mark); if(at < 0) return null;
  const start = html.lastIndexOf("<div", at);
  const re = /<div\b|<\/div>/g; re.lastIndex = start;
  let depth = 0, m;
  while((m = re.exec(html))){
    if(m[0] === "</div>"){ depth--; if(depth === 0) return { start, end: re.lastIndex }; }
    else depth++;
  }
  return null;
}
function mergePair(html, idA, idB, newNav){
  const B = panelBlock(html, idB); if(!B) throw new Error("merge: " + idB + " नहीं मिला");
  const bHtml = html.slice(B.start, B.end).replace('class="pcard panel"', 'class="pcard pmerged"')
    .replace(/ data-nav="[^"]*"/, "");   /* बासी nav-नाम B पर न बचे (v3.0-घ4) */
  html = html.slice(0, B.start) + html.slice(B.end);
  const A = panelBlock(html, idA); if(!A) throw new Error("merge: " + idA + " नहीं मिला");
  let aHtml = html.slice(A.start, A.end).replace(/data-nav="[^"]*"/, 'data-nav="' + newNav + '"');
  const ci = aHtml.lastIndexOf("</div>");
  aHtml = aHtml.slice(0, ci) + '<div class="pmergesep"></div>' + bHtml + aHtml.slice(ci);
  return html.slice(0, A.start) + aHtml + html.slice(A.end);
}
function moveAfter(html, idMove, idAnchor){
  const M = panelBlock(html, idMove); if(!M) throw new Error("move: " + idMove + " नहीं मिला");
  const blk = html.slice(M.start, M.end);
  html = html.slice(0, M.start) + html.slice(M.end);
  const A = panelBlock(html, idAnchor); if(!A) throw new Error("move-anchor: " + idAnchor + " नहीं मिला");
  return html.slice(0, A.end) + "\n      " + blk + html.slice(A.end);
}
function applyStudentMerges(html){
  html = mergePair(html, "pnl-status",   "pnl-badge",    "✅ खाता: कोई बैज नहीं");
  html = mergePair(html, "pnl-courses",  "pnl-progress", "📚 मेरे कोर्स प्रगति");
  html = mergePair(html, "pnl-exams",    "pnl-certs",    "🏆 मेरे परीक्षा / प्रमाण पत्र");
  html = mergePair(html, "pnl-pay",      "pnl-ledger",   "💳 मेरा अकाउंट");
  html = mergePair(html, "pnl-aptitude", "pnl-counsel",  "🧭 अभिरुचि / काउंसलिंग");
  html = mergePair(html, "pnl-rules",    "pnl-help",     "📜 नियम, सहायता, शिकायत");
  html = moveAfter(html, "pnl-rules", "pnl-vani");   /* आदेश-7: वाणी ऊपर */
  return html;
}

/* ---------- external roles के अतिरिक्त आरक्षित-पैनल ---------- */
function extraPanels(key){
  /* v1.5: entrepreneur-branch हटा — वह घर अब entrepreneurPanels() से सुसज्जित */
  /* (v2.21) vendor-शाखा हटी: vendor का घर vendorPanels() से बनता है; यह शाखा कभी नहीं चलती थी और उसमें पुरानी तीन दरें लिखी थीं */
  return (
    '<div class="pcard panel" id="pnl-extra" data-nav="🗂️ आगे के पैनल" style="grid-column:1/-1">' +
    '<div class="ph">🗂️ आगे के पैनल</div>' +
    '<div class="pd">इस भूमिका के काम-पैनल (सेवा · भुगतान (payment) · badge आदि) स्वीकृति (approval)-श्रृंखला के साथ अगले दौर में खुलेंगे।</div>' +
    '<span class="soon">आरक्षित — अगले दौर में</span></div>');
}

/* ---------- 1) team-घर इकट्ठे ---------- */
const homes = new Map(); // path → config
for(const t of MX.teams){
  if(!t.dashboard) continue;
  if(!homes.has(t.dashboard)) homes.set(t.dashboard, { mode:"team", keys:[], labels:[] });
  const h = homes.get(t.dashboard);
  h.keys.push(t.key); h.labels.push(t.label);
}
/* founder हर team-dashboard देख सके (नियम-4 का प्रदर्शन-रूप — admin v2.2 जैसा) */
for(const [p,h] of homes){ if(!h.keys.includes("founder")) h.keys.push("founder"); }

/* ---------- 2) बाहरी कार्ड-घर ---------- */
for(const c of MX.cards){
  if(c.key==="team" || !c.dashboard || c.dashboard==="/dashboard/") continue;
  if(homes.has(c.dashboard)){
    /* dual (volunteer): team-घर में external-fallback role जुड़े */
    homes.get(c.dashboard).ext = [c.key];
    homes.get(c.dashboard).extLabel = c.label;
  } else {
    homes.set(c.dashboard, { mode:"external", keys:[c.key], labels:[c.label], roleLabel:c.label });
  }
}

/* ---------- 2ख) (v2.6 · 17-Nov-2026, Founder का आदेश: "Founder को सभी पैनल देखने का अधिकार दो") 🏠 सभी घर ----------
   Founder के घर का पैनल: हर dashboard की कड़ी। टीम के घर Founder के अपने खाते से खुलते हैं (नियम-4)।
   बाहरी घर "देखने के मोड" में खुलते हैं: नमूना-रूप में, या किसी खाते की नज़र से (dashboard.js v6.23.0)। */
{
  const link = (href, label) => '<a class="abtn gharb" href="' + href + '">' + label + '</a>';
  const cardOf = (k) => MX.cards.find((c) => c.key === k) || {};
  let team = "", ext = "";
  for(const [home, h] of homes){
    if(home === "/dashboard/founder/") continue;
    if(h.mode === "team"){
      const sh = SHARED_LABELS[home];
      team += link(home, sh ? sh.tb : (h.labels[0] + " Dashboard"));
      if(h.ext && h.ext[0]) ext += link(home + "?nazar=1", cardOf(h.ext[0]).public_label || h.extLabel);
    } else ext += link(home, cardOf(h.keys[0]).public_label || h.labels[0]);
  }
  TEAM_EXTRAS["/dashboard/founder/"] += (
    '<div class="pcard panel" id="pnl-ghar" data-nav="🏠 सभी घर" style="grid-column:1/-1">' +
    '<div class="ph">🏠 सभी घर</div>' +
    '<div class="pd">यहाँ से हर dashboard खुलता है। हर घर की काम-सूची से उसका हर पैनल देखा जा सकता है।</div>' +
    '<div class="pd"><b>बाहरी घर (देखने का मोड)</b></div>' +
    '<div class="pd">ये घर देखने के मोड में खुलते हैं। पहले नमूना-रूप दिखता है। ऊपर की पट्टी में ACS नंबर लिखकर किसी भी खाते की नज़र से देखा जा सकता है। देखने के मोड में कुछ नहीं बदलता।</div>' +
    '<div class="gharw">' + ext + '</div>' +
    '<div class="pd"><b>टीम के घर</b></div>' +
    '<div class="pd">ये घर आपके अपने खाते से खुलते हैं। यहाँ के बटन सचमुच काम करते हैं।</div>' +
    '<div class="gharw">' + team + '</div>' +
    '</div>');
}

/* ---------- 2ग) (v2.25 · 19-Dec-2026; v2.28 · 20-Dec-2026 चरण-4) नया डैशबोर्ड-रूप: अब सब 31 घर ----------
   टेम्पलेट के NX_TOPBAR खंड (HTML-टिप्पणी) से पतली पट्टी निकालकर पुराने [T1] topbar + tagline + भाषा-slot की जगह लगाना,
   और <body class="nx">। चरण-1 से 3 में सिर्फ़ सीखने वालों के 3 घर थे; चरण-4 (Founder 20-Dec "हां") से हर घर। हर क़दम गिनती से जाँचा जाता है। */
const NX_HOMES = Array.from(homes.keys());
const NX_RE = /\n<!--NX_TOPBAR\n([\s\S]*?)\nNX_TOPBAR-->/;
const NX_OLD_A = "  <!-- [T1] topbar", NX_OLD_B = '  <div id="acsPanelLangSlot"></div>';
function applyNx(html, home){
  const m = html.match(NX_RE);
  if(!m || html.split("<!--NX_TOPBAR").length !== 2){ console.error("❌ NX_TOPBAR खंड ठीक एक बार नहीं मिला →", home); process.exit(1); }
  let out = html.replace(NX_RE, "");
  if(NX_HOMES.indexOf(home) < 0) return out;
  const markup = m[1].split("\n").filter((l) => !/^\s*NOTE:/.test(l)).join("\n");
  const a = out.indexOf(NX_OLD_A), b = out.indexOf(NX_OLD_B);
  if(a < 0 || b < a || out.split(NX_OLD_A).length !== 2 || out.split(NX_OLD_B).length !== 2 || out.split("<body>").length !== 2){
    console.error("❌ नया रूप: पुरानी पट्टी या <body> ठीक एक बार नहीं मिली →", home); process.exit(1);
  }
  out = out.slice(0, a) + markup + out.slice(b + NX_OLD_B.length);
  return out.replace("<body>", '<body class="nx">');
}

/* ---------- 3) बनाना ---------- */
let made = [];
for(const [home, h] of homes){
  const shared = SHARED_LABELS[home];
  const isTeam = h.mode==="team";
  const mainLabel = shared ? shared.tb
    : (isTeam ? (h.labels[0] + " Dashboard") : (h.labels[0] + " Dashboard"));
  const denyWho = shared ? shared.deny : h.labels.join(" / ");
  const out = TPL
    .split("{{GEN_NOTE}}").join(GEN_NOTE)
    .split("{{TITLE}}").join(mainLabel)
    .split("{{TB_ROLE}}").join(mainLabel)
    .split("{{DENY_WHO}}").join(denyWho)
    .split("{{MODE}}").join(h.mode)
    .split("{{ALLOWED_JSON}}").join(JSON.stringify(h.keys))
    .split("{{EXT_ROLES_JSON}}").join(JSON.stringify(h.ext||[]))
    .split("{{ROLE_LABEL}}").join(h.roleLabel || h.extLabel || mainLabel)
    .split("{{HOME}}").join(home)
    .split("{{P1_NOTE}}").join(isTeam ? p1Note(h.keys) : "");
  /* v1.9 dual-नियम: external-पैनल की चाबी — dual-घर पर h.ext[0], वरना बाहरी-कार्ड की key */
  const extKey = (h.ext && h.ext[0]) ? h.ext[0] : (isTeam ? null : h.keys[0]);
  const out2 = out
    .split("{{STATUS_PANEL}}").join(extKey ? statusPanel(extKey) : "")
    .split("{{EXTRA_PANELS}}").join(extKey ? (MYSUBJ_ROLES.indexOf(extKey) >= 0 ? P_MYSUBJ : "") + (MYSEC_ROLES.indexOf(extKey) >= 0 ? P_MYSEC : "") + rolePanels(extKey) : "")
    .split("{{ACADEMIC_SCRIPT}}").join(extKey && MYSUBJ_ROLES.indexOf(extKey) >= 0 ? ACADEMIC_SCRIPT : "")
    .split("{{TEAM_EXTRA_PANELS}}").join(isTeam ? (TEAM_EXTRAS[home] || "") : "");

  /* mode-अनुसार दूसरे mode का HTML हटाना (v4.0: JS-कटाई ख़त्म — साझा
     dashboard.js runtime-gate if(MODE==="team") से ख़ुद सँभालता है)
     v1.9 dual-नियम: dual-घर (h.ext) पर दोनों block रहें — काम-सूची boot-रास्ते
     से छनती है (dashboard.js v4.3 initNav-filter)। */
  let final = out2;
  if(isTeam && !h.ext){
    final = final.replace(/<!--EXTERNAL_ONLY_START-->[\s\S]*?<!--EXTERNAL_ONLY_END-->/,"");
  } else if(!isTeam){
    final = final.replace(/<!--TEAM_ONLY_START-->[\s\S]*?<!--TEAM_ONLY_END-->/,"");
  }

  /* (v2.25; v2.28 चरण-4) नया डैशबोर्ड-रूप: अब हर घर में पतली पट्टी */
  final = applyNx(final, home);

  /* जाँच: कोई placeholder बचा तो fail (check-robot भावना) */
  const left = final.match(/\{\{[A-Z_]+\}\}/);
  if(left){ console.error("❌ placeholder बचा:", left[0], "→", home); process.exit(1); }

  /* (30-Jul Founder-सुधार-3) सिर्फ़ student-घर पर पैनल-विलय transform */
  if(home==="/dashboard/student/") final = applyStudentMerges(final);

  const dir = path.join(ROOT, home.replace(/^\//,""));
  fs.mkdirSync(dir, { recursive:true });
  fs.writeFileSync(path.join(dir,"index.html"), final);
  made.push({ home, mode: h.mode + (h.ext?"+ext":""), allowed: h.keys.join(","), bytes: final.length });
}

/* ---------- 4) एक-generator नियम (v1.2, Founder 14-Jul-2026):
   join व login भी इसी generator के अधीन — टेम्पलेट → output + generator-मुहर।
   (सार्वजनिक-content संसार का root _TEMPLATE.html अपनी जगह यथावत — v1.2 आर्किटेक्चर) ---------- */
const SPECIALS = [
  { tpl: "_JOIN_TEMPLATE.html",                    out: "join.html",                     nm: "join (registration)" },
  { tpl: path.join("dashboard","_LOGIN_TEMPLATE.html"), out: path.join("dashboard","index.html"), nm: "login/router" }
];
for(const sp of SPECIALS){
  let t = fs.readFileSync(path.join(ROOT, sp.tpl), "utf8").replace(/\r\n/g, "\n");   /* v2.20: CRLF checkout */
  const note = "<!--\n  " + GEN_NOTE.split("\n").join("\n  ") + "\n  स्रोत-टेम्पलेट: /" + String(sp.tpl).split(path.sep).join("/") + "\n-->\n";
  const outHtml = t.replace(/^(<!DOCTYPE html>\s*\n?)/i, "$1" + note);
  if(outHtml === t){ console.error("❌ doctype नहीं मिला:", sp.tpl); process.exit(1); }
  fs.writeFileSync(path.join(ROOT, sp.out), outHtml);
  made.push({ home: "/"+String(sp.out).split(path.sep).join("/"), mode: "special:"+sp.nm, allowed: "—", bytes: outHtml.length });
}

/* ---------- रिपोर्ट ---------- */
console.log("घर | mode | allowed | bytes");
made.sort((a,b)=>a.home.localeCompare(b.home));
for(const m of made) console.log(m.home+" | "+m.mode+" | "+m.allowed+" | "+m.bytes);
console.log("\n✅ कुल "+made.length+" पेज बने (31 dashboards + join + login) — generator v1.9 · "+STAMP);
