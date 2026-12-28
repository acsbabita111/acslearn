/* ════════════════════════════════════════════════════════════
   v1.24 · 22-Dec-2026 (website zip V3; ChatGPT संयुक्त ऑडिट 22-Dec, UDV2-04, 08): DASH_VER की पिन v6.77.0; डैशबोर्ड के कार्ड server के पिछले नतीजे से, ACS कोड के साथ;
     करियर रिपोर्ट की फीस की पंक्ति तारीख़ से (aptFeeNote); इंजन v2.32 (no-signal, report-data; "पिछला नतीजा" server के रूप से)। कोई फीस-नियम नहीं बदला।
   dev_fee_claims_check.js v1.23 · 22-Dec-2026 (सभी होल बंद: apt-session.js v2.31): अंक की पिनें v2.31 भी मानती हैं; "पिछला नतीजा" की रिपोर्ट-पंक्ति और "📱" वाक्य नए रूप में।
   v1.22 · 22-Dec-2026 (करियर रिपोर्ट में 5 उद्यम, हर एक के साथ उसका सेक्टर): apt-session.js के अंक की पिनें v2.30 भी मानती हैं (S04, S10, S12, S14)।
   v1.21 · 21-Dec-2026 (नाम «उद्यम यात्रा»): सिर्फ़ DASH_VER की पिन v6.75.0।
   v1.20 · 21-Dec-2026 ("मेरी भूमिका" का dropdown ऊपर की पट्टी में): सिर्फ़ DASH_VER की पिन v6.74.0।
   dev_fee_claims_check.js v1.19 · 20-Dec-2026 (भाषा-जुड़ाव ऑडिट होल 1 और 2): सिर्फ़ DASH_VER की पिन v6.73.0।
   dev_fee_claims_check.js v1.18 · 20-Dec-2026 (नया डैशबोर्ड-रूप, तीनों होल भरे): सिर्फ़ DASH_VER की पिन v6.72.0। बाक़ी जाँचें वही।
   dev_fee_claims_check.js v1.17 · 20-Dec-2026 (नया डैशबोर्ड-रूप चरण-4): सिर्फ़ DASH_VER की पिन v6.71.0।
   dev_fee_claims_check.js v1.16 · 20-Dec-2026 (नया डैशबोर्ड-रूप चरण-3): सिर्फ़ DASH_VER की पिन v6.70.0।
   v1.15 · 19-Dec-2026 (नया डैशबोर्ड-रूप चरण-2): सिर्फ़ DASH_VER की पिन v6.69.0।
   v1.14 · 19-Dec-2026 (नया डैशबोर्ड-रूप चरण-1): सिर्फ़ DASH_VER की पिन v6.68.0 (dashboard.js में फ़ीस का कोई वाक्य नहीं बदला)।
   पहले: dev_fee_claims_check.js v1.13 · 18-Dec-2026 (website v1.18, server zip v1.16; ChatGPT ऑडिट 18-Dec v4, S14 साझा फ़ोन): apt-session.js v2.29:
     परीक्षा-सत्र और नतीजा खाते वाले डिब्बे में ('acs_apt_sess_v1:' + uid, अंदर भी uid; प्रश्न 'acs_apt_qs_v1:' + uid); "पिछला हिसाब",
     resume (localSid(uid, जवाब)) और इंजन सिर्फ़ उसी डिब्बे से; पुराना साझा डिब्बा सिर्फ़ sessClaimOld में (server का openSid/last.sid
     साबित करे तभी); "दूसरे फ़ोन" कार्ड पर सिर्फ़ अपना प्रश्न-डिब्बा हटता है। apt-pay.js v2.17: r.uid, localSid(who, r), showOpen में uid,
     खाता बदले = पन्ना दोबारा। dashboard.js v6.67.0: करियर-रिपोर्ट सिर्फ़ aptMine() (इसी खाते का डिब्बा) से। assets में साझा डिब्बे को
     पढ़ने वाली कोई और जगह नहीं। कोई नया वाक्य नहीं।
   पहले: dev_fee_claims_check.js v1.12 · 18-Dec-2026 (website v1.17, server zip v1.16; ChatGPT ऑडिट 18-Dec v3, S12): apt-session.js v2.28:
     आज की 2 परीक्षाएँ पूरी हों और aptGate में इसी खाते का पिछला नतीजा हो, तो "limit" इंजन: पिछला-नतीजा कार्ड + सीमा-संदेश, जन्म-साल
     और "शुरू करें" नहीं (limitOrLast; सीमा-संदेश वही पुराना वाक्य, कोई नया वाक्य नहीं); apt-pay.js v2.16: showLimit को गिनती के साथ
     पिछला नतीजा और पूरा जवाब। S10 वाली जाँच अब v2.27 से v2.29 मानती है।
   पहले: dev_fee_claims_check.js v1.11 · 18-Dec-2026 (website v1.16, server zip v1.15; ChatGPT संयुक्त ऑडिट 19-Dec v2, S10): apt-session.js v2.27:
     जवाब खोने पर पन्ना दोबारा खुलने पर वही जवाब फिर (localSid ऐसा जमा प्रयास भी इसी फ़ोन का मानता है), "gone" = गिनी नहीं गई,
     "आपका पिछला नतीजा" कार्ड aptGate के last से (रिपोर्ट के अंक server वाले), निजता-पाठ सच (server नतीजा रखता है): पुराना ग़लत पाठ
     इंजन और 13 भाषा-पैकों में कहीं नहीं, नया पाठ हर पैक में।
   पहले: v1.10 · 18-Dec-2026 (server zip v1.14; ChatGPT संयुक्त ऑडिट 19-Dec S04 से S07; Founder 18-Dec: "जवाब server पर
     जाएँ, अंक server गिने" और शिक्षक की paid कक्षा पर भी 26 जनवरी 2027 तक रोक): (1) apt-session.js v2.26: जवाब aptFinish के साथ, रिपोर्ट
     सेव server के नतीजे के बाद, no-test और report-mismatch के संदेश; (2) dashboard.js v6.66.0: checking (न Download, न अवधि),
     held का संदेश, refund-check, शिक्षक की कक्षा का pay-start; (3) 4 नए server-संदेश सूची, 13 पैनल-पैक और 13 apt_srv पैक में;
     (4) जाँच-पन्ना (hi, en): checking की दो हालत, server के सेक्टर (mgN, mg_names.js); (5) 53 करियर-पन्ने और 23 नियम-पत्र (version 1.3)
     में 26 जनवरी 2027 तक मुफ़्त वाली एक पंक्ति।
   v1.9 · 18-Dec-2026 (server zip v1.13; Founder के फ़ैसले 18-Dec 01:34 और 01:47): (1) तीन पुराने भुगतान-संदेशों
     में मदद अब "भुगतान की रसीद (Transaction report) के साथ info@ffgpmt.org पर ईमेल" (WhatsApp नहीं): सूची, 13 पैनल-पैक, 13 apt_srv पैक;
     साथ में 4 नए संदेश (भुगतान 26 जनवरी 2027 से · बैज के बिना रिपोर्ट दोबारा नहीं · पैसा-वापस प्रमाणपत्र अमान्य · मुफ़्त प्रमाणपत्र बना);
     (2) dashboard.js v6.65.0: मुफ़्त दौर (payOpenNow, freeOk: 1, बैज और अवधि-विस्तार पर भुगतान नहीं), dl: false = "🔒", refunded = "↩️",
     पैनल { v: 2 } पर locked और checking (न पाठ न Print); (3) apt-session.js v2.25: मुफ़्त दौर की पंक्ति ठीक "मुफ़्त सेव" बटन के ऊपर;
     (4) refund.html और verify पन्ने (हिंदी, English) में मुफ़्त दौर, दोबारा निकालने का बैज-नियम, पैसा-वापस प्रमाणपत्र अमान्य, ईमेल से मदद।
   v1.8 · 17-Dec-2026 (ChatGPT संयुक्त ऑडिट v1.10 पर, कमी 04): (1) "पुरानी रसीद" वाला server-संदेश अब नीचे के अलग
     बटन का नाम लेता है ("यह नई परीक्षा है, आगे बढ़ें"; server zip v1.11) : सूची, 13 पैनल-पैक और 13 apt_srv पैक में; (2) apt-pay.js v2.15
     कोई हामी याद नहीं रखती (legacyAck नहीं); legacyOk सिर्फ़ opt से (उसी पुराने order का नंबर, उसी खाते में); (3) apt-session.js v2.24:
     संदेश के नीचे अलग बटन, सिर्फ़ वही हामी भेजता है; ऊपर का बटन कभी नहीं। बाक़ी हर जाँच वैसी ही।
   v1.7 · 17-Dec-2026 (ChatGPT ऑडिट v1.9 पर): (1) server zip v1.10 का आठवाँ भुगतान-संदेश ("पुरानी रसीद", code
     old-receipt) सूची, 13 पैनल-पैक और 13 apt_srv पैक में (₹125 और सहायता-नंबर सहित); (2) apt-pay.js v2.14: order माँगते समय refunded = उसी
     order और उसी खाते की फ़ोन-प्रति तुरंत हटती है, old-receipt के बाद उसी परीक्षा पर legacyOk; apt-session.js v2.23: old-receipt भी "नहीं हो
     पाया" के बिना; (3) --patch: सिर्फ़ बदली फ़ाइलों (पैच) पर चलाने के लिए। तब "पूरी साइट की 1,000 से ज़्यादा फ़ाइलें" वाली गिनती छोड़ी
     जाती है और यह साफ़ छपता है (ऑडिट में यही एक जाँच पैच पर रुकती थी)। बाक़ी हर जाँच वैसी ही। CHADHAO पूरी repo पर बिना --patch चलाता है।
   v1.6 · 17-Dec-2026 (ChatGPT ऑडिट v1.8 पर, 01: ok() कुछ लौटाता नहीं था, इसलिए "if (!ok(...)) continue" हर पैक की
     बाक़ी 5 जाँचें छोड़ देता था (13 × 5 = 65 जाँचें कभी नहीं चलीं)। अब ok() true/false लौटाता है, और पैक की जाँच बँटी है:
     (1) पैक की हिंदी कुंजी में पुराना दावा नहीं; (2) पैक के अनुवाद (स्क्रीन पर दिखने वाला पाठ) में पुराना दावा नहीं, अलग पंक्ति;
     (3) पुराने "₹100 का टेस्ट-चांस" वाले 4 बेकार वाक्य: न किसी पैक में, न किसी भाषा की json में, न साइट की किसी फ़ाइल में;
     (4) पूरी साइट की हर html/js फ़ाइल (generator/, पैक, कोर्स-पाठ और कोर्स-quiz छोड़कर: वे अलग दौर) पुराने दावे से साफ़;
     (5) server zip v1.9 के नए भुगतान-संदेश सूची में, और हर भाषा के पैनल-पैक और करियर-पन्ने के apt_srv पैक में अनूदित
         (₹125 और सहायता-नंबर उसी तरह); "थोड़ी देर बाद अपने-आप दोबारा कोशिश होगी" वाला पुराना संदेश कहीं नहीं;
     (6) dashboard.js v6.64.0: प्रमाणपत्र-order पर refunded और rzp-slow = साफ़ संदेश; apt-pay.js: पैसा वापस हो चुके order का फ़ोन-पाठ हटता है)
   v1.5 · 17-Dec-2026 (DASH_VER v6.63.0; प्रमाणपत्र-order पर server का "check" = साफ़ संदेश, न भुगतान-खिड़की न बैज-पैनल) · v1.4 · 17-Dec-2026 (DASH_VER v6.62.0, pop-up रुके तब भी वही रिपोर्ट छपे) · v1.3 · 17-Dec-2026 (DASH_VER v6.61.0, नंबर-तारीख़-स्थिति के बिना Print/WhatsApp नहीं) · v1.2 · 17-Dec-2026 (DASH_VER v6.60.0, सहेजी रिपोर्ट का नंबर उसी order से) · v1.1 · 16-Dec-2026 (v1.0 16-Dec-2026; फ़ीस-नियम muft-pariksha v1.1 और v1.2, ChatGPT ऑडिट के बाद)
   v1.1 (ChatGPT ऑडिट W01): करियर-रिपोर्ट के ₹125 वाले बटन के ठीक ऊपर गोल्डन बैज की शर्त, हिंदी इंजन और 13 भाषा-पैक में।
   Founder का नियम (16-Dec-2026, 17:05): सभी कोर्स पढ़ना मुफ़्त; हर परीक्षा मुफ़्त (ईमेल से रजिस्ट्रेशन ज़रूरी);
   प्रमाणपत्र ₹125, 5 साल मान्य, सिर्फ़ सक्रिय गोल्डन बैज (सालाना सदस्यता) से। दिन में अधिकतम 2 परीक्षा (server की गिनती)।
   यह robot पहरा देता है:
   (क) पुराने दावे कहीं न लौटें: "जितनी बार चाहें", "365 दिन असीमित", "₹100 प्रति प्रयास", "as many times as you like" ...
       फ़ीस दिखाने वाली हर जगह पर: dashboard.js, apt-session.js, exam-session.js, apt-pay.js, 31 dashboards, सलाह-पन्ना,
       45 करियर-पन्ने, 23 learner नियम-पत्र, refund (hi/en), exam-app, registration guide, और 13 पैनल-पैक।
       (पाठ-सामग्री और अभ्यास-प्रश्न इस robot के दायरे में नहीं: वे server के प्रश्न-भंडार से जुड़े हैं, अलग दौर।)
   (ख) नए वाक्य मौजूद हों: दिन में अधिकतम 2 (करियर पैनल, तीनों प्रशिक्षु-डैशबोर्ड, सलाह); "have" और "reg" के रास्ते;
       नियम-पत्रों में "950" नहीं और वॉर्म-अप बिना रजिस्ट्रेशन; server-संदेश "have" सूची में और हर पैक में; संस्करण 1.3 ही।
   उपयोग (repo-root से): node generator/dev_fee_claims_check.js   · अंत में "ALL PASS" = सब ठीक
   ═══════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = process.env.ACS_REPO_ROOT ? path.resolve(process.env.ACS_REPO_ROOT) : path.resolve(__dirname, "..");   /* ACS_REPO_ROOT: सिर्फ़ जाँच के लिए (उल्टा-सबूत) */
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const ex = f => fs.existsSync(path.join(ROOT, f));
let pass = 0, fail = 0;
function ok(c, name, info) { if (c) pass++; else { fail++; console.log("❌ " + name + (info ? "\n     " + String(info).slice(0, 400) : "")); } return !!c; }   /* (v1.6) true/false लौटाता है */

/* पुराने दावे (परीक्षा या करियर टेस्ट के बारे में) */
const OLD = [
  /जितनी बार चाहें दें/, /जितनी बार चाहें, मुफ़्त/, /मुफ़्त है, जितनी बार चाहें/, /365 दिन असीमित/, /असीमित मुफ़्त/,
  /₹100 प्रति प्रयास/, /₹100 का टेस्ट-चांस/, /as many times as you like/i, /free, unlimited/i, /unlimited, for 365 days/i,
  /Unlimited times/, /chances are unlimited/i, /365 दिन, जितनी बार/
];
function oldHits(s) { return OLD.filter(r => r.test(s)).map(String); }

/* (क) सतहें */
const surf = ["assets/dashboard.js", "assets/apt-session.js", "assets/exam-session.js", "assets/apt-pay.js",
  "hi/salah.html", "refund.html", "en/refund.html", "exam-app.html", "registration-guide.html", "aptitude-test.html", "en/aptitude-test.html"].filter(ex);
fs.readdirSync(path.join(ROOT, "dashboard")).forEach(d => { const f = "dashboard/" + d + "/index.html"; if (ex(f)) surf.push(f); });
["career.html", "en/career.html"].concat(fs.readdirSync(ROOT).filter(d => /^[a-z]{2,3}$/.test(d) && ex(d + "/career.html")).map(d => d + "/career.html"))
  .forEach(f => { if (ex(f) && surf.indexOf(f) < 0) surf.push(f); });
const letters = ["rules-consent-learner.html"].concat(fs.readdirSync(ROOT).filter(d => /^[a-z]{2,3}$/.test(d) && ex(d + "/rules-consent-learner.html")).map(d => d + "/rules-consent-learner.html"));
letters.forEach(f => surf.push(f));
let nCareer = surf.filter(f => /career\.html$/.test(f)).length;
ok(nCareer >= 53, "करियर-पन्ने कम से कम 53 मिले (मिले " + nCareer + ")");
ok(letters.length === 53, "learner नियम-पत्र 53 मिले (मिले " + letters.length + ")");
for (const f of surf) { const h = oldHits(rd(f)); ok(h.length === 0, f + " : पुराना दावा नहीं", h.join(" ")); }

/* पैनल-पैक: हर कुंजी और हर अनुवाद पुराने दावे से साफ़ */
const packs = fs.readdirSync(path.join(ROOT, "assets/i18n")).filter(f => /^panel_[a-z]+\.js$/.test(f));
ok(packs.length === 52, "पैनल-पैक 52 (मिले " + packs.length + ")");
const S4 = 'इस नतीजे का प्रमाणपत्र पहले से बना है। उसे "मेरे कोर्स" की तालिका से मुफ़्त निकालिए। दोबारा ₹125 नहीं लगेंगे।';
/* (v1.6) पुराने "₹100 का टेस्ट-चांस" वाले 4 बेकार वाक्य (उनके शुरू के शब्द): साइट पर कहीं इस्तेमाल नहीं, इसलिए हटे */
const DEAD = ["इनमें से कोई सेवा लेने के लिए ₹300 की सालाना सदस्यता ज़रूरी है (विद्यार्थी के लिए यही Golden Pass)। ₹100 का टेस्ट-चांस",
  "कोई सेवा लेने (जैसे केंद्र पर जाकर सीखना) के लिए ₹300 का सालाना गोल्डन पास (Golden Pass) ज़रूरी है; 18 से कम उम्र पर छूट। ₹100 का टेस्ट-चांस",
  "रजिस्ट्रेशन मुफ़्त है। कोई सेवा लेने (जैसे job के लिए apply, offline प्रशिक्षण, सलाह) के लिए यह सालाना सदस्यता ज़रूरी है। ₹100 का टेस्ट-चांस"];
/* (v1.6) server zip v1.9 के भुगतान-संदेश (और v1.3 के 4), जो पन्ने पर server से आते हैं */
const PATCH = process.argv.indexOf("--patch") > -1;   /* (v1.7) सिर्फ़ पैच पर: पूरी साइट की गिनती वाली जाँच छोड़ी जाती है */
const PAYMSG = ["आपके खाते में पहले का एक ₹125 रिपोर्ट-भुगतान है, जो किसी परीक्षा-पहचान से नहीं जुड़ा। अगर यह वही रिपोर्ट है, तो दोबारा पैसा न दें: अपनी पुरानी रसीद (Transaction report) के साथ info@ffgpmt.org पर ईमेल करें। अगर यह नई परीक्षा की रिपोर्ट है, तो नीचे का बटन “यह नई परीक्षा है, आगे बढ़ें” दबाइए।",   /* (v1.7) server zip v1.10: old-receipt; (v1.8) zip v1.11: नीचे के अलग बटन का नाम */
  "आपके पिछले ₹125 के भुगतान की जाँच चल रही है। दोबारा पैसा न दें। एक मिनट बाद इसी बटन से भुगतान की स्थिति जाँचें। समस्या बनी रहे तो भुगतान की रसीद (Transaction report) के साथ info@ffgpmt.org पर ईमेल करें।",
  "इस ₹125 order का पैसा वापस (refund) हो चुका है, इसलिए इस पर रिपोर्ट या प्रमाणपत्र नहीं बनता। मदद के लिए भुगतान की रसीद (Transaction report) के साथ info@ffgpmt.org पर ईमेल करें।",
  "Razorpay से अभी जवाब नहीं मिला। भुगतान-खिड़की नहीं खुली, इसलिए कोई पैसा नहीं कटा। थोड़ी देर बाद फिर दबाइए।",
  "आज बहुत सारे भुगतान अधूरे छोड़े गए हैं। कल फिर कोशिश करें।", "इस नतीजे का भुगतान-order अभी बन रहा है। कुछ सेकंड बाद फिर दबाइए।",
  "यह भुगतान किसी दूसरी रिपोर्ट पर लग चुका है। इस रिपोर्ट को सेव करने के लिए बटन फिर दबाइए।", "रिपोर्ट का भुगतान-order अभी बन रहा है। कुछ सेकंड बाद फिर दबाइए।"];
PAYMSG.push("इस प्रमाणपत्र का ₹125 वापस (refund) हो चुका है, इसलिए यह मान्य नहीं है और इसकी अवधि नहीं बढ़ती।", "प्रमाणपत्र बन गया। 25 जनवरी 2027 तक प्रमाणपत्र मुफ़्त है। उसे \"मेरे कोर्स\" की तालिका से निकालिए।", "प्रमाणपत्र बन गया। 26 जनवरी 2027 तक प्रमाणपत्र मुफ़्त है। उसे \"मेरे कोर्स\" की तालिका से निकालिए।", "भुगतान 26 जनवरी 2027 से शुरू होगा। तब तक प्रमाणपत्र मुफ़्त है: न गोल्डन बैज चाहिए, न ₹125।", "यह रिपोर्ट आपके खाते में सेव है। इसे दोबारा खोलने के लिए गोल्डन बैज चालू होना चाहिए। दोबारा ₹125 नहीं लगेंगे।");   /* (v1.9) server zip v1.13 */
const OLD_WA = ["आपके पिछले ₹125 के भुगतान की जाँच चल रही है। दोबारा पैसा न दें। एक मिनट बाद इसी बटन से भुगतान की स्थिति जाँचें। समस्या बनी रहे तो रसीद के साथ सहायता लें: WhatsApp +91 9431210092।", "इस ₹125 order का पैसा वापस (refund) हो चुका है, इसलिए इस पर रिपोर्ट या प्रमाणपत्र नहीं बनता। मदद के लिए रसीद के साथ सहायता लें: WhatsApp +91 9431210092।", "आपके खाते में पहले का एक ₹125 रिपोर्ट-भुगतान है, जो किसी परीक्षा-पहचान से नहीं जुड़ा। अगर यह वही रिपोर्ट है, तो दोबारा पैसा न दें: अपनी पुरानी रसीद के साथ सहायता लें, WhatsApp +91 9431210092। अगर यह नई परीक्षा की रिपोर्ट है, तो नीचे का बटन “यह नई परीक्षा है, आगे बढ़ें” दबाइए।"];   /* (v1.9) WhatsApp वाले पुराने रूप: कहीं नहीं */
const OLD_RETRY = "भुगतान की स्थिति अभी नहीं पूछी जा सकी। थोड़ी देर बाद अपने-आप दोबारा कोशिश होगी।";
const MARKS = ["₹125", "WhatsApp +91 9431210092", "info@ffgpmt.org", "Razorpay", "(refund)", "2027"];   /* (v1.9) ईमेल और तारीख़ भी */
const sameMarks = (k, t) => { const u = String(t).replace(/\uFF08/g, "(").replace(/\uFF09/g, ")"); return MARKS.every(m => (k.indexOf(m) > -1) === (u.indexOf(m) > -1)); };   /* चीनी के पूरी चौड़ाई वाले कोष्ठक भी */
const NEWK = ["— फुल टेस्ट सबके लिए मुफ़्त है।", "⏱️ एक दिन में अधिकतम 2 परीक्षा दे सकते हैं (करियर टेस्ट और कोर्स-परीक्षा मिलाकर)।", S4];
for (const f of packs) {
  const s = rd("assets/i18n/" + f), L = f.slice(6, -3), h = "window.ACS_PANEL_PACKS[" + JSON.stringify(L) + "]=";
  let P = null; try { P = JSON.parse(s.slice(s.indexOf(h) + h.length, s.length - 2)); } catch (e) {}
  if (!ok(!!P && !!P.D, f + " : पैक पढ़ा गया")) continue;
  /* (v1.6) कुंजी और अनुवाद अलग-अलग जाँचे जाते हैं */
  const badK = Object.keys(P.D).filter(k => oldHits(k).length).map(k => k.slice(0, 50));
  ok(badK.length === 0, f + " : किसी हिंदी कुंजी में पुराना दावा नहीं", badK.join(" | "));
  const badV = Object.entries(P.D).filter(([k, v]) => oldHits(String(v)).length).map(([k, v]) => String(v).slice(0, 50));
  ok(badV.length === 0, f + " : किसी अनुवाद (स्क्रीन का पाठ) में पुराना दावा नहीं", badV.join(" | "));
  const dead = Object.keys(P.D).filter(k => DEAD.some(d => k.indexOf(d) === 0));
  ok(dead.length === 0, f + " : पुराने ₹100 वाले 4 बेकार वाक्यों में से कोई नहीं", dead.map(k => k.slice(0, 50)).join(" | "));
  PAYMSG.forEach(k => { const t = P.D[k];
    ok(typeof t === "string" && t.trim() !== "" && (L === "hi" || t !== k) && sameMarks(k, t), f + " : नया भुगतान-संदेश अनूदित (₹125 और नंबर सहित): " + k.slice(0, 40), t); });
  ok(P.D[OLD_RETRY] === undefined, f + " : पुराना \"अपने-आप दोबारा कोशिश\" वाला संदेश नहीं");
  OLD_WA.forEach(k => ok(P.D[k] === undefined, f + " : (v1.9) पुराना WhatsApp वाला भुगतान-संदेश नहीं: " + k.slice(0, 40)));
  NEWK.forEach(k => ok(typeof P.D[k] === "string" && P.D[k].trim() !== "", f + " : नया वाक्य अनूदित: " + k.slice(0, 40)));
  const m = /प्रविष्टियाँ (\d+) \*\//.exec(s);
  ok(!!m && Number(m[1]) === Object.keys(P.D).length, f + " : header की गिनती = प्रविष्टियाँ", m && m[1] + " / " + Object.keys(P.D).length);
}

/* (v1.6) पूरी साइट: हर html/js फ़ाइल पुराने दावे और 4 बेकार वाक्यों से साफ़ (generator/ = यंत्र और इतिहास; assets/i18n = ऊपर पैक-जाँच;
   courses/ और assets/*_quiz = कोर्स-पाठ और कोर्स-quiz, इस robot के दायरे से बाहर: वे अलग दौर) */
{
  const skip = r => /^(generator|node_modules|\.git|assets\/i18n|courses)\//.test(r) || /^assets\/[a-z0-9]+_quiz\//.test(r);
  const all = []; (function walk(d) { for (const n of fs.readdirSync(path.join(ROOT, d))) { const r = d ? d + "/" + n : n, st = fs.statSync(path.join(ROOT, r));
    if (st.isDirectory()) { if (!skip(r + "/")) walk(r); } else if (/\.(html|js)$/.test(n) && !skip(r)) all.push(r); } })("");
  if (PATCH) console.log("ℹ️  --patch: पूरी साइट की गिनती वाली जाँच छोड़ी गई (पैच में " + all.length + " html/js फ़ाइलें; पूरी repo पर यह जाँच चलती है)");
  else ok(all.length > 1000, "पूरी साइट की html/js फ़ाइलें गिनी गईं (" + all.length + ")");
  const hitsO = [], hitsD = [], hitsR = [];
  for (const f of all) { const t = rd(f); if (oldHits(t).length) hitsO.push(f + " [" + oldHits(t).join(" ") + "]"); if (DEAD.some(d => t.indexOf(d) > -1)) hitsD.push(f); if (t.indexOf("अपने-आप दोबारा कोशिश होगी") > -1) hitsR.push(f); }
  ok(hitsO.length === 0, "पूरी साइट: किसी फ़ाइल में पुराना दावा नहीं", hitsO.slice(0, 8).join(" | "));
  ok(hitsD.length === 0, "पूरी साइट: पुराने ₹100 वाले 4 बेकार वाक्य कहीं इस्तेमाल नहीं", hitsD.join(" | "));
  ok(hitsR.length === 0, "पूरी साइट: \"अपने-आप दोबारा कोशिश होगी\" का वादा कहीं नहीं", hitsR.join(" | "));
}
{
  const SMv = JSON.parse(rd("generator/data/panel_i18n/server_msgs.json"));
  PAYMSG.forEach(k => ok(SMv.msgs.some(m => m.hi === k), "server_msgs.json : नया भुगतान-संदेश सूची में: " + k.slice(0, 40)));
  ok(!SMv.msgs.some(m => m.hi === OLD_RETRY), "server_msgs.json : पुराना \"अपने-आप दोबारा कोशिश\" वाला संदेश नहीं");
  ok(!SMv.msgs.some(m => OLD_WA.indexOf(m.hi) > -1), "server_msgs.json : (v1.9) WhatsApp वाले 3 पुराने भुगतान-संदेश नहीं");
  const LG = ["en", "kn", "bn", "or", "ur", "gu", "ta", "ml", "te", "as", "mr", "pa", "ne", "zh", "es", "ar", "fr", "pt", "ru", "id", "de", "ja", "sd", "fa", "he", "ps", "si", "ms", "tr", "az", "kk", "uz", "vi", "tl", "sw", "ha", "so", "yo", "zu", "am", "ko", "th", "km", "my", "mai", "sa", "gom", "doi", "ks", "mni", "brx", "sat"];
  for (const l of LG) {
    const M = JSON.parse(rd("generator/data/panel_i18n/" + l + ".json"));
    const deadJ = Object.keys(M.ui || {}).filter(k => DEAD.some(d => k.indexOf(d) === 0));
    ok(deadJ.length === 0, l + ".json : पुराने ₹100 वाले बेकार वाक्य नहीं", deadJ.length);
    ok((M.server || {})[OLD_RETRY] === undefined, l + ".json : पुराना \"अपने-आप दोबारा कोशिश\" वाला संदेश नहीं");
    /* करियर-पन्ने का apt_srv पैक: वहीं से पन्ना server का संदेश उस भाषा में दिखाता है */
    let Ds = null; try { const w = {}; require("vm").runInNewContext(rd("assets/i18n/apt_srv_" + l + ".js"), { window: w }); const k0 = Object.keys(w).find(x => w[x] && typeof w[x] === "object"); const pk = k0 && (w[k0][l] || w[k0]); Ds = pk && (pk.D || null); } catch (e) { Ds = null; }
    if (!ok(!!Ds, "assets/i18n/apt_srv_" + l + ".js : पैक पढ़ा गया")) continue;
    PAYMSG.forEach(k => ok(typeof Ds[k] === "string" && Ds[k] !== k && sameMarks(k, Ds[k]), "apt_srv_" + l + ".js : नया भुगतान-संदेश उस भाषा में: " + k.slice(0, 40), Ds[k]));
    ok(Ds[OLD_RETRY] === undefined, "apt_srv_" + l + ".js : पुराना \"अपने-आप दोबारा कोशिश\" वाला संदेश नहीं");
  }
}

/* (ख) नए वाक्य */
const D = rd("assets/dashboard.js");
ok(/एक दिन में अधिकतम 2 परीक्षा दे सकते हैं/.test(D) && (D.match(/\+DAY2/g) || []).length === 3, "dashboard.js : करियर पैनल की तीनों हालत में \"दिन में अधिकतम 2\"");
ok(/if\(fc==="have"\)\{ alert\(String\(e\.message\|\|""\)\); await loadExamState\(\); crsMineFill\(\); return; \}/.test(D), "dashboard.js : प्रमाणपत्र-order पर \"have\" = संदेश + तालिका ताज़ा, कोई भुगतान नहीं");
ok(/if\(fc==="check"\)\{ alert\(String\(e\.message\|\|""\)\); cb\.disabled=false; return; \}/.test(D) && D.indexOf('if(fc==="check")') < D.indexOf('if(fc==="membership")'), "dashboard.js : प्रमाणपत्र-order पर \"check\" (पिछले ₹125 की जाँच) = साफ़ संदेश, न भुगतान-खिड़की, न बैज वाला पैनल");   /* (v1.5) */
ok(/if\(fc==="refunded"\|\|fc==="rzp-slow"\|\|fc==="rzp-down"\)\{ alert\(String\(e\.message\|\|""\)\); cb\.disabled=false; return; \}/.test(D) && D.indexOf('if(fc==="refunded"') < D.indexOf('if(fc==="membership")'), "dashboard.js : प्रमाणपत्र-order पर \"refunded\" और \"rzp-slow\" = साफ़ संदेश, न भुगतान-खिड़की न बैज-पैनल");
ok(/const DASH_VER = "v6\.79\.0";/.test(D), "dashboard.js : DASH_VER v6.79.0");
/* (v1.23, Founder 22-Dec: रिपोर्ट में सेक्टर के नाम नहीं; 5 उद्यम और हर उद्यम का सेक्टर) डैशबोर्ड के दोनों रिपोर्ट-कार्ड */
ok(!/P\.mg\.map/.test(D) && !/आपका मन इन क्षेत्रों में लगता है/.test(D), "dashboard.js : रिपोर्ट-कार्ड में ऊपर की सेक्टर-पट्टी नहीं");
ok((D.match(/udyCodeHtml\(u2?\)\+udySecHtml\(u2?\)/g) || []).length === 2 && /function udySecLine\(m\)\{ const n=Object\.keys\(MG_EN\)\[Number\(m\)-1\];/.test(D) && /function udySecHtml\(u\)\{ return u\.sn \? udySecText\(u\.sn\) : udySecLine\(u\.m\); \}/.test(D), "dashboard.js : दोनों रिपोर्ट-कार्ड में हर उद्यम के नीचे उसका ACS कोड और सेक्टर");
/* (v1.24, website zip V3, UDV2-08, UDV2-04) कार्ड server के पिछले नतीजे से (aptGate का last.rep); कोड \"U\" + चार अंक; फीस की पंक्ति तारीख़ से */
ok(/httpsCallable\(functions,"aptGate"\)\(\{\}\)/.test(D) && /x\.code!==udyCode\(n\)/.test(D) && /if\(L\.rv!==2 \|\| !rp \|\| rp\.rv!==2/.test(D) && !/udyCoursePath\(own\)/.test(D) && /cd:udyKnown\(u\.n\)===true\?udyCode\(u\.n\):""/.test(D) && (D.replace(/\/\*[\s\S]*?\*\//g, "").match(/aptRowsFor\(/g) || []).length === 3 && /function udyCode\(n\)\{ n=String\(Number\(n\)\|\|0\); while\(n\.length<4\) n="0"\+n; return "U"\+n; \}/.test(D), "dashboard.js : दोनों कार्ड server के पिछले नतीजे से (किसी भी फ़ोन पर वही); server का रूप तभी, जब कोड सही हो; वरना इसी फ़ोन का नतीजा");
ok(/function aptFeeNote\(\)\{ return payOpenNow\(\) \? /.test(D) && (D.match(/aptFeeNote\(\)/g) || []).length === 4 && D.indexOf("छपने-योग्य अभिरुचि-रिपोर्ट PDF ₹125 में") < 0 && D.indexOf("छपने-योग्य रिपोर्ट-PDF ₹125 की है") < 0 && D.indexOf("चाहें तो नतीजे पर छपने-योग्य अभिरुचि-रिपोर्ट ₹125 में") < 0, "dashboard.js : करियर रिपोर्ट की फीस की पंक्ति तारीख़ से (26 जनवरी 2027 से पहले मुफ़्त); बिना तारीख़ वाले पुराने तीन वाक्य नहीं");
ok(/P\.rows\.forEach\(function\(u2,i\)/.test(D) && /rows:P\.udy\.slice\(0,5\)\.map\(/.test(D) && /rp\.rows\.length>5/.test(D) && !/P\.udy\.slice\(0,6\)/.test(D), "dashboard.js : सलाह के कार्ड में भी 5 उद्यम (server के रूप में 5 से ज़्यादा हों तो वह रूप माना ही नहीं जाता)");
(function () { try { var W = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/mg_names.js"), "utf8"))(W); var M = /const MG_EN = (\{[\s\S]*?\});/.exec(D); var E = M ? Object.keys(eval("(" + M[1] + ")")) : []; var bad = 0; for (var k = 1; k <= 24; k++) if (!W.MG_NAMES[k] || W.MG_NAMES[k].n !== E[k - 1]) bad++; ok(E.length === 24 && bad === 0, "dashboard.js : MG_EN का क्रम mg_names.js के 1 से 24 जैसा (सेक्टर का नाम नंबर से सही निकले)"); } catch (e) { ok(false, "dashboard.js : MG_EN का क्रम जाँचा नहीं जा सका: " + e.message); } })();   /* (v1.23) 22-Dec रिपोर्ट-कार्ड: उद्यम के नीचे सेक्टर */   /* (v1.21) 21-Dec नाम «उद्यम यात्रा» · (v1.20) 21-Dec "मेरी भूमिका" ऊपर की पट्टी में · (v1.19) 20-Dec भाषा-जुड़ाव होल 1-2 · (v1.17) 20-Dec नया डैशबोर्ड-रूप चरण-4 · (v1.16) 20-Dec नया डैशबोर्ड-रूप चरण-3 · (v1.15) 19-Dec नया डैशबोर्ड-रूप चरण-2 · (v1.14) 19-Dec नया डैशबोर्ड-रूप चरण-1 · (v1.13) website v1.18, S14 · (v1.10) server zip v1.14 */
/* (v1.10, S05/S06, शिक्षक की कक्षा) */
ok(/else if\(ci\.checking===true\) ct='<span class="lvmut">⏳ ₹125 की वापसी \(refund\) की जाँच चल रही है<\/span>';/.test(D)
   && /if\(ci\.checking===true\)\{ alert\("इस प्रमाणपत्र के ₹125 की वापसी \(refund\) की जाँच चल रही है। जाँच पूरी होने तक यह नहीं निकलता।"\); return; \}/.test(D),
   "(v1.10, S05) dashboard.js : ₹125 की वापसी की जाँच चल रही (checking) = न Download न अवधि बढ़ाने का बटन; दबाने पर साफ़ संदेश");
ok(/if\(v && v\.held==="refunded"\)\{ alert\("आपका भुगतान दर्ज है, पर इस प्रमाणपत्र का ₹125 वापस \(refund\) हो चुका है, इसलिए अवधि नहीं बढ़ी।/.test(D)
   && /if\(v && v\.held\)\{ alert\("आपका भुगतान दर्ज है, पर इस प्रमाणपत्र के ₹125 की वापसी \(refund\) की जाँच चल रही है, इसलिए अवधि अभी नहीं बढ़ी।/.test(D)
   && D.indexOf('if(v && v.held==="refunded")') < D.indexOf("if(v && v.paid===false)") && /held:o\.data\.held\}/.test(D)
   && /if\(xc==="pay-start"\|\|xc==="refunded"\|\|xc==="rzp-slow"\|\|xc==="refund-check"\)/.test(D),
   "(v1.10, S06) dashboard.js : अवधि का भुगतान दर्ज पर server ने रोका (held) = साफ़ संदेश (भुगतान दर्ज, अवधि नहीं बढ़ी, ईमेल); refund-check बिना \"त्रुटि\"");
ok(/if\(!payOpenNow\(\)\)\{ say\(false,"भुगतान 26 जनवरी 2027 से शुरू होगा। तब तक शिक्षक की paid कक्षा में जुड़ने का भुगतान नहीं होता।"\); return; \}/.test(D)
   && /if\(e&&e\.details&&e\.details\.code==="pay-start"\)\{ say\(false,String\(e\.message\|\|""\)\); return; \}/.test(D),
   "(v1.10, Founder) dashboard.js : शिक्षक की paid online कक्षा में जुड़ने का भुगतान 26 जनवरी 2027 से पहले नहीं (बटन पर और server के pay-start पर)");   /* (v1.9) server zip v1.13 */   /* (v1.6, 17-Dec-2026) फ़ीस-नियम v1.9: v6.63.0 → v6.64.0; (v1.5) फ़ीस-नियम v1.8: v6.62.0 → v6.63.0 (v1.4: v6.61.0 → v6.62.0 (v1.3: v6.60.0 → v6.61.0; v1.2: v6.59.0 → v6.60.0) */
ok(/e\.details\.code === "other" \|\| e\.details\.code === "refunded"\)\) pendDrop\(p\.o\)/.test(rd("assets/apt-pay.js")), "apt-pay.js : पैसा वापस हो चुके order (refunded) का फ़ोन-पाठ हटता है");
{ const PJ = rd("assets/apt-pay.js");   /* (v1.7) */
  ok(/var dc = e && e\.details && e\.details\.code;\s*if \(dc === "refunded" && e\.details\.orderId\) pendDropMine\(String\(e\.details\.orderId\), u\.uid\);/.test(PJ)
     && /function pendDropMine\(o, uid\) \{ pendPut\(pendAll\(\)\.filter\(function \(x\) \{ return !\(x && x\.o === o && x\.u === uid\); \}\)\); \}/.test(PJ),
     "apt-pay.js : order माँगते समय refunded = उसी order और उसी खाते की फ़ोन-प्रति तुरंत हटती है (बाक़ी रिपोर्टें सुरक्षित)");
  const PJc = PJ.replace(/\/\*[\s\S]*?\*\//g, "");
  ok(!/legacyAck/.test(PJc) && /function saveReport\(reportText, onDone, rk, opt\)/.test(PJ) && /if \(opt && typeof opt\.legacyOk === "string" && opt\.legacyOk && opt\.forUid === u\.uid\) orderReq\.legacyOk = opt\.legacyOk;/.test(PJ)
     && /if \(dc === "old-receipt" && e\.details\) e\.details\.forUid = u\.uid;/.test(PJ) && (PJc.match(/legacyOk/g) || []).length === 4,
     "(v1.8) apt-pay.js : कोई हामी याद नहीं रखी जाती; legacyOk सिर्फ़ opt से (उसी पुराने order का नंबर), सिर्फ़ उसी खाते में");
}
const A = rd("assets/apt-session.js");
{ const Ac = A.replace(/\/\*[\s\S]*?\*\//g, "");   /* (v1.8) */
  ok(Ac.indexOf("lgBox('<button class=\"apt-btn green\" id=\"apt-report-legacy-btn\">' + L('यह नई परीक्षा है, आगे बढ़ें') + '</button>');") > -1
     && /if \(nb\) nb\.onclick = function \(\) \{ if \(my !== REP_GEN \|\| !legacyPick\) return; var pk = legacyPick; legacyPick = null; lgBox\(''\); go\(\{ legacyOk: pk\.id, forUid: pk\.uid \}\); \};/.test(Ac)
     && /legacyPick = null; lgBox\(''\);[\s\S]{0,1600}?go\(null\);/.test(Ac)   /* (v1.10) बीच में server के नतीजे की प्रतीक्षा */ && (Ac.match(/legacyOk:/g) || []).length === 1 && /'<div id="apt-report-legacy" class="apt-nav"><\/div>'/.test(Ac),
     "(v1.8) apt-session.js : \"पुरानी रसीद\" के नीचे अलग बटन; सिर्फ़ वही हामी भेजता है (उसी पुराने order का नंबर); ऊपर का बटन कभी नहीं");
}
ok(A.indexOf("if (err && /^(check|wait|rzp-down|refunded|rzp-slow|old-receipt|no-test|report-mismatch|no-signal|no-signal-paid|report-data)$/.test(String((err.details && err.details.code) || err.code || ''))) { if (msg) msg.textContent = String(err.message || ''); return; }") > -1, "apt-session.js : रिपोर्ट सेव पर भुगतान-जाँच के जवाब (check, wait, rzp-down, refunded, rzp-slow), (v1.10) no-test, report-mismatch, और (V3) no-signal, report-data वैसे ही दिखते हैं");
/* (v1.10, S04) करियर टेस्ट के जवाब server पर; रिपोर्ट सेव server के नतीजे के बाद */
ok(/tellFinish\(C\.sid, 0, ansOut\(C\.ans\)\);/.test(A) && /PAYAPI\(\)\.finish\(\{ sid: sid, ans: ans \}/.test(A) && /\/assets\/apt-session\.js : v2\.(?:2[6-9]|3[0-5]) /.test(A)
   && A.indexOf("L('यह परीक्षा पूरी नहीं मानी गई (तीनों खंड और कम से कम 100 प्रश्नों के जवाब ज़रूरी हैं)। इसलिए इसकी रिपोर्ट सेव नहीं होती। नतीजा इसी पन्ने पर देख सकते हैं।')") > -1,
   "(v1.10, S04) apt-session.js v2.26 : जवाब aptFinish के साथ server पर; परीक्षा पूरी न मानी गई = साफ़ संदेश, सेव नहीं");
/* (v1.12, S12) apt-session.js v2.28 और apt-pay.js v2.16: आज की सीमा पर पिछला नतीजा */
{ const A8 = rd("assets/apt-session.js"), P8 = rd("assets/apt-pay.js");
  const LIMP = "L('<div class=\"apt-note\">⛔ आज आप 2 परीक्षाएँ दे चुके हैं। अगली परीक्षा कल रात 12 बजे (भारतीय समय) के बाद दे सकेंगे।</div>')";
  ok(/\/assets\/apt-session\.js : v2\.(?:2[89]|3[0-5]) /.test(A8) && A8.indexOf("showLimit: function (q) { gateSeen = true; if (!engineStarted) limitOrLast(q, arguments[1]); },") > -1
     && A8.indexOf("var LS = (g && g.last) || (q && q.last);") > -1 && A8.indexOf("GATE = g || { last: LS, quota: q }; ACCESS_MODE = 'limit'; engineStarted = true;") > -1
     && A8.indexOf("if (ACCESS_MODE === 'limit' && !(C && !C.locked && C.sid)) {") > -1 && A8.indexOf("if (!LAST) { renderGateCard('limit', GATE && GATE.quota); return; }") > -1
     && A8.split(LIMP).length === 3,
     "(v1.12, S12) apt-session.js v2.28 : आज की सीमा + पिछला नतीजा = कार्ड और सीमा-संदेश, शुरू करने का बटन नहीं; वही पुराना सीमा-वाक्य (दो जगह, नया वाक्य नहीं)");
  ok(/\/assets\/apt-pay\.js : v2\.1[6-9] /.test(P8) && P8.indexOf("if (r.quota && !r.quota.canStart) { if (SESS.showLimit) SESS.showLimit(Object.assign({}, r.quota, { last: r.last || null }), r); return; }") > -1,
     "(v1.12, S12) apt-pay.js v2.16 : आज की सीमा पर द्वार इंजन को गिनती के साथ पिछला नतीजा और aptGate का पूरा जवाब देता है"); }
/* (v1.13, S14) साझा फ़ोन: करियर-नतीजा और परीक्षा-सत्र सिर्फ़ उसी खाते का */
{ const A9 = rd("assets/apt-session.js"), P9 = rd("assets/apt-pay.js"), D9 = rd("assets/dashboard.js");
  const A9c = A9.replace(/\/\*[\s\S]*?\*\//g, ""), P9c = P9.replace(/\/\*[\s\S]*?\*\//g, ""), D9c = D9.replace(/\/\*[\s\S]*?\*\//g, "");
  ok(/\/assets\/apt-session\.js : v2\.(?:29|3[0-5]) /.test(A9) && A9c.indexOf("function sessKey(uid) { return uid ? 'acs_apt_sess_v1:' + uid : ''; }") > -1
     && A9c.indexOf("function qsKey(uid) { return uid ? 'acs_apt_qs_v1:' + uid : ''; }") > -1
     && A9c.indexOf("return (o && typeof o === 'object' && o.uid === uid) ? o : {};") > -1
     && A9c.indexOf("var P = sessRead(GATE && GATE.uid).prev || null;") > -1
     && A9c.indexOf("localSid: function (uid, g) {") > -1 && A9c.indexOf("var c0 = sessRead(uid).cur;") > -1
     && A9c.indexOf("var UID = (GATE && GATE.uid) || '';") > -1 && A9c.indexOf("var KEY = sessKey(UID);") > -1 && A9c.indexOf("var QKEY = qsKey(UID);") > -1
     && A9c.indexOf("function load() { sessClaimOld(UID, GATE); return sessRead(UID); }") > -1
     && A9c.indexOf("function save(S) { if (!KEY) return; try { S.uid = UID; localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }") > -1
     && A9c.indexOf("if (info.uid) localStorage.removeItem(qsKey(info.uid));") > -1,
     "(v1.13, S14) apt-session.js v2.29 : हर खाते का अपना डिब्बा (key और अंदर uid); पिछला हिसाब, resume और इंजन सिर्फ़ उसी से; uid न हो = कुछ नहीं");
  const ci = A9c.indexOf("function sessClaimOld(uid, g) {"), ce = A9c.indexOf("\n  }\n", ci);
  const outside = A9c.slice(0, ci) + A9c.slice(ce);
  const claim = A9c.slice(ci, ce);
  ok(ci > 0 && !/['"]acs_apt_sess_v1['"]/.test(outside) && !/['"]acs_apt_qs_v1['"]/.test(outside)
     && claim.indexOf("var takeC = !!(c && c.sid && (c.sid === open || c.sid === last)), takeP = !!(p && p.sid && p.sid === last);") > -1 && claim.indexOf("if (!takeC && !takeP) return;") > -1,
     "(v1.13, S14) apt-session.js : पुराना साझा डिब्बा सिर्फ़ sessClaimOld में, और सिर्फ़ server का openSid/last.sid साबित करे तो (बाक़ी जगह कभी नहीं)");
  ok(/\/assets\/apt-pay\.js : v2\.1[7-9] /.test(P9) && P9c.indexOf("var who = auth.currentUser.uid;") > -1
     && P9c.indexOf("if (!auth.currentUser || auth.currentUser.uid !== who) { location.reload(); return; }") > -1 && P9c.indexOf("r.uid = who;") > -1
     && P9c.indexOf("var loc = SESS.localSid ? SESS.localSid(who, r) : null;") > -1 && P9c.indexOf("SESS.showOpen({ sid: r.openSid, exp: r.openExp, uid: who })") > -1
     && P9c.indexOf("if (seenUid && (!user || user.uid !== seenUid)) { location.reload(); return; }") > -1,
     "(v1.13, S14) apt-pay.js v2.17 : इंजन को खाता (uid); localSid उसी खाते का; खाता बदले या लॉगआउट = पन्ना दोबारा");
  ok(/v6\.(6[7-9]|[7-9]\d)\.\d/.test(D9.slice(0, 600)) && D9c.indexOf('function aptMine(){ const id=vu(auth.currentUser); if(!id) return {};') > -1
     && D9c.indexOf('return (o&&typeof o==="object"&&o.uid===id)?o:{};') > -1 && (D9c.match(/aptMine\(\)/g) || []).length === 2 && D9c.indexOf("P=aptMine().prev;") > -1 && !/["']acs_apt_sess_v1["']/.test(D9c),
     "(v1.13, S14) dashboard.js v6.67.0 : करियर-रिपोर्ट (रिपोर्ट के कोर्स, करियर-पैनल) सिर्फ़ इसी खाते के डिब्बे से; साझा डिब्बा कहीं नहीं");
  const others = fs.readdirSync(path.join(ROOT, "assets")).filter((f) => /\.js$/.test(f) && f !== "apt-session.js")
    .filter((f) => /["']acs_apt_sess_v1["']|["']acs_apt_qs_v1["']/.test(fs.readFileSync(path.join(ROOT, "assets", f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "")));
  ok(others.length === 0, "(v1.13, S14) assets : साझा डिब्बे ('acs_apt_sess_v1', 'acs_apt_qs_v1') को कोई और फ़ाइल नहीं पढ़ती", others.join(", ")); }
/* (v1.11, S10) apt-session.js v2.27 */
{ const A7 = rd("assets/apt-session.js");
  ok(/\/assets\/apt-session\.js : v2\.(?:2[7-9]|3[0-5]) /.test(A7) && A7.indexOf("(!c0.locked || c0.fin === 'wait' || c0.fin === 'err')") > -1
     && A7.indexOf("if (err.code === 'gone') { finSet(sid, 'no'); return; }") > -1
     && A7.indexOf("C0.locked && C0.sid && C0.ans && (C0.fin === 'wait' || C0.fin === 'err') && PAYAPI().finish") > -1
     && A7.indexOf("tellFinish(C0.sid, 0, ansOut(C0.ans));") > -1 && A7.indexOf("if (!C.hooked) { C.hooked = 1;") > -1,
     "(v1.11, S10) apt-session.js v2.27 : जमा का जवाब खोया = पन्ना दोबारा खुलने पर वही जवाब फिर; gone = गिनी नहीं गई; विश्लेषण एक बार");
  ok(A7.indexOf("var LS = GATE && GATE.last;") > -1 && A7.indexOf("wireReportSave(LAST.mgR, LAST.picks, LAST.repS ? { sid: LAST.sid, fin: 'done', repS: LAST.repS, udyS: repUdy(LAST.repS), topS: LAST.topS } : { sid: LAST.sid, fin: 'done' }, LAST.ready);") > -1
     && A7.indexOf("avg: Number(t.score) / 10 - 5") > -1 && A7.indexOf("top.length !== Math.min(5, LS.top.length)") > -1,
     "(v1.11, S10) \"आपका पिछला नतीजा\": aptGate का last, रिपोर्ट उसी sid पर, अंक server वाले, अनजान सेक्टर पर कार्ड नहीं");
  const BAD = ["server आपके जवाब और अंक नहीं रखता", "नतीजा server पर तभी जाता है", "यह नतीजा सिर्फ़ इसी फ़ोन में है", "server इसे बिना ₹125 के सेव नहीं करता"];
  ok(BAD.every(function (b) { return A7.indexOf(b) < 0; }) && A7.indexOf("server उनसे अंक गिनता है और आपके खाते में सिर्फ़ नतीजा रखता है") > -1,
     "(v1.11) निजता-पाठ: पुराना ग़लत पाठ इंजन में नहीं, नया सच्चा पाठ है");
  const PK = ["en", "kn", "bn", "or", "ur", "gu", "ta", "ml", "te", "as", "mr", "pa", "ne", "zh", "es", "ar", "fr", "pt", "ru", "id", "de", "ja", "sd", "fa", "he", "ps", "si", "ms", "tr", "az", "kk", "uz", "vi", "tl", "sw", "ha", "so", "yo", "zu", "am", "ko", "th", "km", "my", "mai", "sa", "gom", "doi", "ks", "mni", "brx", "sat"], bad = [];
  PK.forEach(function (l) {
    const t = rd("assets/apt_session_" + l + ".js"), m = /window\.APT_SX\.[a-z]+=(\{[\s\S]*\});\s*$/.exec(t), X = m ? JSON.parse(m[1]) : {};
    const K39 = Object.keys(X).filter(function (k) { return k.indexOf("🔒 आपका जन्म का साल इसी फ़ोन में रहता है") > -1; })[0];
    const K114 = Object.keys(X).filter(function (k) { return k.indexOf("📱 यह नतीजा (उद्यमों के नाम)") > -1; })[0];   /* (v1.23) वाक्य 22-Dec को बदला: अब "(उद्यमों के नाम)" */
    const KN = Object.keys(X).filter(function (k) { return k.indexOf("📊 आपका पिछला नतीजा") > -1 || k.indexOf("यह नतीजा server पर आपके खाते में दर्ज है") > -1; });
    if (!K39 || !K114 || KN.length !== 2) bad.push(l + ": a new phrase is missing");
    if (Object.keys(X).some(function (k) { return BAD.some(function (b) { return k.indexOf(b) > -1; }); })) bad.push(l + ": an old phrase is still there");
    if (K39 && (/[\u0900-\u0963\u0966-\u097F]/.test(X[K39]) && ["mr","ne","mai","sa","gom","doi","brx"].indexOf(l) < 0)) bad.push(l + ": Devanagari in 39");   /* the danda (U+0964/0965) is shared by bn, or, as, pa */
    if (K39 && X[K39] === K39) bad.push(l + ": 39 not translated");
  });
  ok(!bad.length, "(v1.11) 13 भाषा-पैक: नया निजता-पाठ, नई \"📱\" पंक्ति और कार्ड के दो वाक्य हर पैक में; पुराना ग़लत पाठ किसी में नहीं", bad.join("; "));
}
/* (v1.10, S04/S05) जाँच-पन्ना (हिंदी और English) */
{ const VH = rd("verify/index.html"), VE = rd("en/verify/index.html");
  ok(/<script src="\/assets\/mg_names\.js"><\/script>/.test(VH) && /<script src="\/assets\/mg_names\.js"><\/script>/.test(VE)
     && /return m \? m\.n : String\(k\);/.test(VH) && /return m \? m\.en : String\(k\);/.test(VE) && /esc\(x\.name \|\| mgN\(x\.k\)\)/.test(VH) && /esc\(x\.name \|\| mgN\(x\.k\)\)/.test(VE),
     "(v1.10, S04) जाँच-पन्ना hi/en : रिपोर्ट के सेक्टर server के गिने (कूट k से नाम, /assets/mg_names.js से)");
  ok(/d\.status === "checking" && d\.kind === "course"/.test(VH) && /data-st="checking-report"/.test(VH) && /data-st="checking-course"/.test(VE) && /data-st="checking-report"/.test(VE)
     && VH.indexOf('d.status === "checking"') < VH.indexOf("else if (!d.found)"),
     "(v1.10, S05) जाँच-पन्ना hi/en : ₹125 की वापसी की जाँच चल रही = \"जाँच जारी\" (मान्य नहीं दिखता)");
}
/* (v1.10) 45 करियर-पन्ने और 23 नियम-पत्र: 26 जनवरी 2027 तक मुफ़्त की एक पंक्ति */
{ const fs2 = require("fs"), path2 = require("path"), ROOT2 = process.env.ACS_REPO_ROOT || path2.join(__dirname, "..");
  const car = fs2.readdirSync(path2.join(__dirname)).filter(f => /^career_[a-z]+_strings\.js$/.test(f)).map(f => f.replace(/^career_|_strings\.js$/g, ""));
  const ex = (p) => fs2.existsSync(path2.join(ROOT2, p));
  const careerFree = ["career.html"].concat(car.map(L => L + "/career.html")).filter(ex);
  const cNo = careerFree.filter(p => { const s = rd("generator/data/career_naya/purana/" + (p === "career.html" ? "hi" : p.split("/")[0]) + ".html").replace(/<!--[\s\S]*?-->/g, "").replace(/<\/?bdi[^>]*>/g, ""); return !/2027/.test(s) || !/(^|\D)25(?=\D[^<]{0,40}2027)|2027[^<]{0,14}25/.test(s) || !/(^|\D)26(?=\D[^<]{0,40}2027)|2027[^<]{0,14}26/.test(s); })   /* (V3.2, UDV3-07) हर पन्ने पर दोनों तारीख़ें: 25 तक मुफ़्त, 26 से फीस */;
  ok(rd("generator/data/career_naya/purana/hi.html").indexOf("25 जनवरी 2027 तक प्रमाणपत्र और छपने-लायक़ रिपोर्ट भी मुफ़्त हैं: न Golden Pass चाहिए, न ₹125। उसके बाद ऊपर लिखी फ़ीस लागू होगी।") > -1
     && careerFree.length >= 53 && !cNo.length, "(v1.10) करियर-पन्ने (" + careerFree.length + "): 25 जनवरी 2027 तक मुफ़्त और 26 जनवरी 2027 से फीस, दोनों पंक्तियाँ" + (cNo.length ? " · नहीं मिली: " + cNo.join(", ") : ""));
  const RL = ["rules-consent-learner.html"].concat("or de en gu ne pa ja es ru bn fr kn te id ml pt mr ur as ta zh ar sd fa he ps si ms tr az kk uz vi tl sw ha so yo zu am ko th km my mai sa gom doi ks mni brx sat".split(" ").map(L => L + "/rules-consent-learner.html")).filter(ex);
  const rNo = RL.filter(p => { const t = rd(p), i = t.indexOf('<span id="ruleFee"'); return i < 0 || !/2027/.test(t.slice(Math.max(0, i - 420), i)) || !/<div class="ver">(<bdi dir="ltr">)?<b>[^<]*(<bdi dir="ltr">)?1\.3(<\/bdi>)?<\/b>/.test(t); });
  ok(RL.length === 53 && !rNo.length, "(v1.10) नियम-पत्र (" + RL.length + ", version 1.3 ही): नियम 6 में 26 जनवरी 2027 तक मुफ़्त वाली पंक्ति" + (rNo.length ? " · नहीं मिली: " + rNo.join(", ") : ""));
}
ok(/code === 'pay' \|\| code === 'login' \|\| code === 'reg'/.test(A) && /if \(code === 'reg'\) \{ var bm = document\.getElementById\('apt-buy-msg'\)/.test(A), "apt-session.js : server का \"reg\" = रजिस्ट्रेशन वाला परदा + संदेश");
["student", "jobseeker", "entrepreneur"].forEach(r => { const s = rd("dashboard/" + r + "/index.html");
  ok(/एक दिन में अधिकतम 2 परीक्षा \(करियर टेस्ट और कोर्स-परीक्षा मिलाकर\)/.test(s) && /फुल टेस्ट के लिए ईमेल से रजिस्ट्रेशन ज़रूरी है/.test(s), "dashboard/" + r + " : रजिस्ट्रेशन + दिन में अधिकतम 2"); });
ok(/हर परीक्षा भी मुफ़्त है \(ईमेल से रजिस्ट्रेशन ज़रूरी; एक दिन में अधिकतम 2\)/.test(rd("dashboard/student/index.html")), "dashboard/student : गोल्डन बैज पैनल का नया पाठ");
ok(/फुल टेस्ट मुफ़्त है, पर एक दिन में अधिकतम 2 परीक्षा/.test(rd("hi/salah.html")), "hi/salah.html : दिन में अधिकतम 2");
const WARM = { "": "सिर्फ़ 24-प्रश्न वाली वॉर्म-अप झलक के लिए रजिस्ट्रेशन नहीं चाहिए", "en/": "only the 24-question warm-up needs no registration" };
for (const f of letters) {
  const s = rd(f), dir = f.indexOf("/") > -1 ? f.slice(0, f.indexOf("/") + 1) : "";
  ok(s.indexOf("950") < 0, f + " : \"950\" नहीं (उद्यम-सूची की गिनती अब 950 नहीं)");
  const vm = /<div class="ver">(?:<bdi dir="ltr">)?<b>[^<]*?(?:<bdi dir="ltr">)?(\d+\.\d+)(?:<\/bdi>)?<\/b>/.exec(s);
  ok(!!vm && vm[1] === "1.3", f + " : संस्करण 1.3 ही", vm && vm[1]);
  ok(/24/.test(s.split('id="ruleFee"')[0].slice(-900)), f + " : नियम 6 में 24-प्रश्न वॉर्म-अप की छूट");
  if (WARM[dir] !== undefined) ok(s.indexOf(WARM[dir]) > -1, f + " : वॉर्म-अप छूट का वाक्य हूबहू");
}
const SM = JSON.parse(rd("generator/data/panel_i18n/server_msgs.json"));
ok(SM.msgs.some(m => m.hi === S4) && SM.count === SM.msgs.length, "server_msgs.json : \"have\" संदेश सूची में, गिनती सही");
ok(!SM.msgs.some(m => oldHits(m.hi).length), "server_msgs.json : कोई पुराना दावा नहीं");

/* (v1.1, ChatGPT ऑडिट W01) करियर-रिपोर्ट: ₹125 वाले "रिपोर्ट सेव करें" बटन के ठीक ऊपर सक्रिय गोल्डन बैज की शर्त */
const W01 = '<div class="apt-note">🏅 यह रिपोर्ट सेव करने के लिए सक्रिय गोल्डन बैज (सालाना सदस्यता) ज़रूरी है। बैज न हो, तो ₹125 का भुगतान नहीं खुलता।</div>';
{
  const A2 = rd("assets/apt-session.js"), iN = A2.indexOf("L('" + W01 + "')"), iW = A2.indexOf("<div id=\"apt-report-save-wrap\"");
  ok(iN > 0 && iW > iN && /^'\)\)? \+ +\/\*[^*]*\*\/\s*'$/.test(A2.slice(iN + W01.length + 3, iW)), "apt-session.js : गोल्डन बैज की शर्त ठीक ₹125 बटन के ऊपर (बीच में और कुछ नहीं)");
  const vm = require("vm");
  ["en", "kn", "bn", "mr", "or", "ur", "gu", "ta", "ml", "te", "as", "pa", "ne", "zh", "es", "ar", "fr", "pt", "ru", "id", "de", "ja", "sd", "fa", "he", "ps", "si", "ms", "tr", "az", "kk", "uz", "vi", "tl", "sw", "ha", "so", "yo", "zu", "am", "ko", "th", "km", "my", "mai", "sa", "gom", "doi", "ks", "mni", "brx", "sat"].forEach(l => {
    const f = "assets/apt_session_" + l + ".js"; let t = null;
    try { const w = { APT_SX: {} }; vm.runInNewContext(rd(f), { window: w }); t = (w.APT_SX[l] || {})[W01]; } catch (e) { t = null; }
    ok(typeof t === "string" && t.indexOf("🏅") > -1 && t.indexOf("₹125") > -1 && /^<div class="apt-note">[\s\S]*<\/div>$/.test(t) && t !== W01, f + " : गोल्डन बैज की शर्त उसी भाषा में", t);
  });
}


/* (v1.9) server zip v1.13: मुफ़्त दौर (26 जनवरी 2027 तक), बैज के बिना दोबारा निकालना नहीं, पैसा-वापस प्रमाणपत्र अमान्य, भुगतान की जाँच */
{
  const Dc = D.replace(/\/\*[\s\S]*?\*\//g, "");
  ok(/const PAY_FROM_MS = [^;]*Date\.UTC\(2027,0,25,18,30,0\);/.test(Dc) && /function payOpenNow\(\)/.test(Dc), "(v1.9) dashboard.js : भुगतान की तारीख़ server जैसी (26-01-2027 00:00 भारतीय समय)");
  ok(/createCourseCertOrder"\)\(\{resultId:rid, freeOk:1\}\)/.test(Dc) && Dc.indexOf("if(!payOpenNow()){") > -1, "(v1.9) dashboard.js : मुफ़्त दौर में प्रमाणपत्र freeOk: 1 से, भुगतान-खिड़की नहीं");
  ok(/'📜 लें ₹125':'📜 मुफ़्त लें'/.test(Dc), "(v1.9) dashboard.js : बटन मुफ़्त दौर में \"📜 मुफ़्त लें\"");
  ok(/ci\.refunded===true\) ct='<span class="lvmut">↩️ ₹125 वापस: यह प्रमाणपत्र मान्य नहीं<\/span>'/.test(Dc) && /ci\.dl===false && ci\.status!=="expired"\) ct=/.test(Dc), "(v1.9) dashboard.js : पैसा-वापस = \"↩️\", बैज ख़त्म = \"🔒\" (Download नहीं)");
  ok(/if\(ci\.refunded===true\)\{ alert\(/.test(Dc) && /if\(ci\.dl===false\)\{ alert\(/.test(Dc), "(v1.9) dashboard.js : Download दबाने पर भी वही रोक (server के dl और refunded से)");
  const bb = Dc.slice(Dc.indexOf("async function buyBadge(){"), Dc.indexOf("async function buyBadge(){") + 600);
  ok(/if\(!payOpenNow\(\)\)\{ if\(msg\)\{ msg\.className="msg"; msg\.textContent=PAY_START_HI; \} return; \}/.test(bb) && bb.indexOf("payOpenNow") < bb.indexOf("LEARNER3"), "(v1.9) dashboard.js : बैज: मुफ़्त दौर में पॉप-अप और फ़ोटो से पहले ही संदेश");
  ok(/if\(!payOpenNow\(\)\)\{ alert\(PAY_START_HI\); return; \}/.test(Dc), "(v1.9) dashboard.js : अवधि-विस्तार: मुफ़्त दौर में भुगतान नहीं");
  ok(/latestAptitudeReport"\)\(\{ v: 2 \}\)/.test(Dc) && /d\.locked === "badge"/.test(Dc) && /d\.checking === true/.test(Dc), "(v1.9) dashboard.js : पैनल { v: 2 }: locked और checking");
  const ck = Dc.slice(Dc.indexOf("if (d.found && d.checking === true)"), Dc.indexOf("if (d.found && d.checking === true)") + 900);
  ok(ck.indexOf("reportText") < 0 && ck.indexOf("apt-old-print") < 0 && ck.indexOf("return;") > -1, "(v1.9) dashboard.js : checking में न पाठ, न Print");
  ok(D.indexOf("PAY_START_HI = \"" + PAYMSG.find(x => x.indexOf("भुगतान 26 जनवरी 2027 से") === 0) + "\"") > -1, "(v1.9) dashboard.js : भुगतान-तारीख़ का वाक्य server जैसा हूबहू (पैक उसी से अनुवाद करते हैं)");
  const Ac2 = A.replace(/\/\*[\s\S]*?\*\//g, "");
  ok(/function aptPayOpen\(\) \{[^}]*Date\.UTC\(2027, 0, 25, 18, 30, 0\)/.test(Ac2), "(v1.9) apt-session.js : भुगतान की तारीख़ server जैसी");
  const iF = Ac2.indexOf("🎁 25 जनवरी 2027 तक यह रिपोर्ट मुफ़्त सेव होती है"), iB = Ac2.indexOf("📄 यह रिपोर्ट मुफ़्त सेव करें");
  ok(iF > 0 && iB > iF && Ac2.slice(iF, iB).indexOf("₹125 जमा करें") > -1 && Ac2.slice(iF, iB).indexOf("apt-report-save-wrap") > -1, "(v1.9) apt-session.js : मुफ़्त दौर की पंक्ति और \"मुफ़्त सेव\" बटन (वरना पुरानी चार पंक्तियाँ और ₹125 बटन)");
  const RF = rd("refund.html"), RFe = rd("en/refund.html"), VF = rd("verify/index.html"), VFe = rd("en/verify/index.html");
  ok(RF.indexOf("25 जनवरी 2027 तक कोर्स का प्रमाण पत्र और करियर टेस्ट की रिपोर्ट मुफ़्त हैं।") > -1 && RF.indexOf("भुगतान 26 जनवरी 2027 से शुरू होगा।") > -1 && RF.indexOf("info@ffgpmt.org") > -1 && RF.indexOf("पर तब पहले लिया प्रमाण पत्र या रिपोर्ट दोबारा नहीं निकलता।") > -1 && RF.indexOf("वह प्रमाण पत्र मान्य नहीं रहता।") > -1, "(v1.9) refund.html : मुफ़्त दौर, दोबारा निकालने का बैज-नियम, पैसा-वापस अमान्य, ईमेल");
  ok(RFe.indexOf("Payments will start on 26 January 2027.") > -1 && RFe.indexOf("info@ffgpmt.org") > -1, "(v1.9) en/refund.html : वही (English)");
  ok(VF.indexOf('data-st="refunded-course"') > -1 && VF.indexOf("मदद के लिए सहायता से बात करें: WhatsApp") < 0 && VF.indexOf("25 जनवरी 2027 तक प्रमाण पत्र मुफ़्त है।") > -1, "(v1.9) verify : पैसा-वापस प्रमाणपत्र अमान्य, मदद ईमेल से, मुफ़्त दौर");
  ok(VFe.indexOf('data-st="refunded-course"') > -1 && VFe.indexOf("Until 25 January 2027 the certificate is free.") > -1, "(v1.9) en/verify : वही (English)");
}
console.log(fail ? "⛔ dev_fee_claims_check: " + fail + " जाँच फ़ेल (" + pass + " पास)" : "🏁 ALL PASS (" + pass + " checks) dev_fee_claims_check v1.13");
process.exit(fail ? 1 : 0);
