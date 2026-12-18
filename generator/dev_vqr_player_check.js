#!/usr/bin/env node
/* ============================================================================
   dev_vqr_player_check.js v3.8 · 16-Dec-2026 (v3.7 · 02-Dec-2026) (v2.0 · 25-Nov-2026) · डिजिटल मित्र वीडियो-player (VQR) + बाईं पाठ-सूची की जाँच
   असली Chromium (playwright) में असली पाठ-पन्ने खोलकर। अपना छोटा server, बाहर कुछ नहीं:
   - सूची (assets/vqr/SE026/*.json), YouTube का iframe_api, i.ytimg चित्र और wa.me
     सब नक़ली (route से)। असली YouTube यहाँ नहीं चलता: यह सच्ची सीमा है।
   - service worker बंद (route उसके पीछे न छिपे)।
   चलाना:  node generator/dev_vqr_player_check.js [--shots <folder>]
   आख़िरी पंक्ति: 🏁 PASS · N पास, 0 fail   (कोई fail = exit 1)
   v3.8 (Founder, 16-Dec-2026 फ़ीस-नियम): मशरूम और एआई डिजिटल मास्टर के कोर्स-घर पर परीक्षा ₹0 सबके लिए,
        ₹100 कहीं नहीं, प्रमाणपत्र ₹125 सक्रिय गोल्डन बैज के साथ और 5 साल मान्य।
   v1.1: ChatGPT-ऑडिट P2 (आख़िरी वीडियो रिपोर्ट से छिपे, तब भी "वापस दिखाएँ") की 5 जाँचें।
   v2.0 (Founder, 25-Nov): वीडियो-हिस्सा टेस्ट से पहले (सब 109 पाठ, सूची हो या न हो) · वीडियो पाठ
        के बीच में (हर वीडियो का अपना डिब्बा; पहले दो पाठ के बीच, आख़िरी वीडियो-हिस्से में) ·
        डिब्बा हटे तो गिनती/खुलासा/पंक्ति फिर सच · छपाई में वीडियो का पता · laptop पर बाईं
        पाठ-सूची (course-toc.js) की पूरी जाँच · फ़ोन पर पाठ-सूची का data उतरता ही नहीं।
   v2.1 (Founder, 30-Nov): दूसरा कोर्स "पहला कोड: पायथन" (SE025, first-code): player v1.2 वहाँ भी, ऊपर के 4;
        218 पाठ-पते = रोबोट के 218 पाठ-ID (generator/data/pl0_vqr_md); वहाँ बाईं पाठ-सूची नहीं;
        डिजिटल मित्र में अब भी ऊपर के 3 (पुरानी सब जाँचें वैसी ही)।
   v2.2 (Founder, 30-Nov): पायथन में भी laptop पर बाईं पाठ-सूची (course-toc.js v1.1, assets/toc/SE025.json):
        data ताज़ा (दोनों कोर्स) · 24 हिस्से, 218 पाठ, हर पाठ-पन्ना · पट्टी "24 हिस्से · 218 पाठ" · सिर्फ़ अभी के पाठ
        का हिस्सा खुला · पढ़े पाठ पर ✓ · पाठ छूकर दूसरे पाठ पर · 4 वीडियो पट्टी के साथ, आड़ा scroll नहीं ·
        फ़ोन पर पट्टी और उसका data नहीं · डिजिटल मित्र की पट्टी अब भी "9 खंड · 109 पाठ"।
   v2.3 (Founder, 30-Nov: "डिजिटल मित्र जैसा ही सभी हुनर कोर्स"): छह और कोर्स में बाईं पाठ-सूची (course-toc v1.2):
        ई-कॉमर्स, वेल्डिंग, टू-व्हीलर, मशरूम, चार-पहिया चालक, DCA — हर एक: data ताज़ा · हर असली पाठ-पन्ना सूची में,
        पुराने पते की पर्ची नहीं · laptop पर पट्टी, सही गिनती, अभी का पाठ और उसका अध्याय/खंड · वहाँ वीडियो-player नहीं
        उतरता · फ़ोन पर पट्टी और data नहीं · टू-व्हीलर अध्याय-13 के 30 पाठ अपनी जगह · वेल्डिंग में "हिस्सा-undefined"
        कहीं नहीं और आख़िरी पाठ पर "कोर्स-सूची पर लौटें" · DCA का "यह कोर्स क्यों" पन्ना और कैथी-पाठ: पट्टी नहीं ·
        (css v1.1) लंबे पाठ-नंबर और शीर्षक के बीच जगह, डिजिटल मित्र का नंबर-खाना पहले जितना (42px)।
        (पहले की जाँच "वेल्डिंग/टू-व्हीलर पर पट्टी नहीं" अब उलटी: वहाँ पट्टी चाहिए।)
   v2.4 (Founder, 30-Nov "डिजिटल मित्र जैसा ही सभी हुनर कोर्स", पहला कोर्स DCA): player v1.3 + loader v2.2 में DCA (PJ016):
        498 पाठ-पते = रोबोट के 498 पाठ-ID (generator/data/dca_vqr_md, build_dca_vqr_md.js --check) · loader/player का
        DCA-नियम एक, सिर्फ़ 498 पाठों पर (परिचय/यह-कोर्स-क्यों पर नहीं) · ऊपर के 3 · सूची न हो/ग़लत हो तो पन्ना वैसा ही ·
        वीडियो पाठ के बीच और वीडियो-हिस्सा छोटे टेस्ट (msh-quiz) से पहले · फ़ोन पर आड़ा scroll नहीं · हर DCA पाठ में
        डिजिटल मित्र जैसी 3-बटन पंक्ति (सुनो | परिचय | सभी पाठ) और पुराना अलग "इस खंड के सब पाठ" डिब्बा नहीं ·
        पाठ-फ़ोटो की फ़ाइल नहीं, तो फ़ोटो का टैग भी नहीं। (14 की DCA-पंक्ति अब "player उतरा"।)
        कोर्स-घर का hero-चित्र (Founder का भेजा): असली WEBP, 1200×675, 200 KB से कम, नाप और alt लिखा, न खुले तो हटे।
   v2.5 (Founder, 01-Dec: क्रम में दूसरा कोर्स ई-कॉमर्स): player v1.4 + loader v2.3 में ई-कॉमर्स (SE009):
        326 पाठ-पते = रोबोट के 326 पाठ-ID (generator/data/ecom_vqr_md, build_ecom_vqr_md.js --check) · loader/player का
        ई-कॉमर्स-नियम एक, सिर्फ़ 326 पाठों पर (कोर्स-घर पर नहीं) · ऊपर के 3 · सूची न हो/ग़लत हो तो पन्ना वैसा ही ·
        वीडियो पाठ के बीच और वीडियो-हिस्सा अभ्यास-प्रश्न (ecm-quiz) से पहले · फ़ोन पर आड़ा scroll नहीं · 3-बटन पंक्ति ·
        पाठ-फ़ोटो की फ़ाइल नहीं, तो टैग नहीं · कोर्स-घर: hero-चित्र की फ़ाइल नहीं तो टैग नहीं, प्रमाणपत्र-नमूना और
        फ़ीस-सारणी, प्रमाणपत्र का नाम courses_data से। (14 की ई-कॉमर्स-पंक्ति अब "player उतरा"।)
   v2.6 (01-Dec, Founder ने ई-कॉमर्स का hero-चित्र भेजा): ई-कॉमर्स कोर्स-घर का hero-चित्र भी DCA वाली जाँच से:
        असली WEBP, 1200×675, 200 KB से कम, पन्ने में ठीक एक बार, नाप और alt लिखा, न खुले तो हटे।
   v2.7 (01-Dec, क्रम में तीसरा कोर्स टू-व्हीलर): player v1.5 + loader v2.4 में टू-व्हीलर (SE022):
        466 पाठ-पते = रोबोट के 466 पाठ-ID (पाठ-ID = पूरा पाठ-पता; generator/data/twv_vqr_md, build_twv_vqr_md.js --check) ·
        loader/player का टू-व्हीलर-नियम एक, सिर्फ़ 466 पाठों पर (कोर्स-घर पर नहीं) · ऊपर के 3 · सूची न हो/ग़लत हो तो पन्ना
        वैसा ही · वीडियो पाठ के बीच और वीडियो-हिस्सा पाठ-परीक्षा (5 प्रश्न, twvQuiz) से पहले · फ़ोन पर आड़ा scroll नहीं ·
        3-बटन पंक्ति (सुनो | परिचय | सभी पाठ), पुराना अलग सूची-डिब्बा और "पढ़ना कठिन लगे" पंक्ति नहीं · वीडियो-हिस्से में
        लंबी रेखा नहीं, सरकारी भारत स्किल्स की कड़ी · पाठ-फ़ोटो की फ़ाइल नहीं तो टैग नहीं · पिछला/अगला = पाठ-सूची का क्रम
        (13.25 → 13.26 … 13.30 → 14.1; आख़िरी 27.6 पर "कोर्स-सूची पर लौटें") · sudhar_twv_mitra.js --check साफ़ ·
        पुराना build_twv_pages.js बिना निशान के नहीं चलता · कोर्स-घर: hero, प्रमाणपत्र-नमूना, फ़ीस-सारणी, नाम courses_data से।
        (8 की "टू-व्हीलर पर player नहीं" अब मशरूम पर; 14 की टू-व्हीलर-पंक्ति अब "player उतरा"।)
   v2.8 (01-Dec, Founder ने टू-व्हीलर का hero-चित्र भेजा): टू-व्हीलर कोर्स-घर का hero-चित्र भी ई-कॉमर्स वाली जाँच से:
        असली WEBP, 1200×675, 200 KB से कम, पन्ने में ठीक एक बार, नाप और alt लिखा, न खुले तो हटे।
   v2.9 (01-Dec, क्रम में चौथा कोर्स वेल्डिंग): player v1.6 + loader v2.5 में वेल्डिंग (SE021), नया हिस्सा 18:
        630 पाठ = रोबोट के 630 पाठ-ID wld-001 से wld-630 (generator/data/wld_vqr_md, build_wld_vqr_md.js --check; खोज-शब्दों में
        रोबोट का मना शब्द "crack" नहीं) · loader/player का वेल्डिंग-नियम एक, सिर्फ़ 630 पाठों पर (कोर्स-घर पर नहीं) · ऊपर के 3 ·
        सूची न हो/ग़लत हो तो पन्ना वैसा ही · वीडियो पाठ के बीच और वीडियो-हिस्सा अभ्यास-प्रश्न (wld-quiz) से पहले · फ़ोन पर आड़ा
        scroll नहीं · 3-बटन पंक्ति, "सभी पाठ" में वही 630 कड़ियाँ · वीडियो-हिस्से में लंबी रेखा नहीं, YouTube-खोज में "वेल्डिंग"
        दो बार नहीं · पाठ-फ़ोटो की फ़ाइल नहीं तो टैग नहीं · कोर्स-घर: hero, प्रमाणपत्र-नमूना, फ़ीस-सारणी, नाम courses_data से,
        12 हिस्से dropdown में (पहला अपने-आप खुला)। 8 की "वेल्डिंग पर player नहीं" अब चालक-पाठ पर; 14 की वेल्डिंग-पंक्ति अब "player उतरा"।
   v3.7 (02-Dec रात, गुणवत्ता-योजना चरण-2): भाग-24 — सिलाई के दोनों भाग पर प्रश्न-वार वीडियो (player v2.0, loader v3.0):
        हर पाठ के 5 प्रश्न-हिस्से = रोबोट की 5 खोज-फ़ाइलें (silai1_vqr_md 1,225 + silai2_vqr_md 420, build_silai_vqr_md --check) ·
        loader का सिलाई-नियम सिर्फ़ 329 पाठ-पतों पर · player की पंक्तियाँ (perQ, हर प्रश्न पर 1) · असली browser: हर प्रश्न की
        अपनी सूची, वीडियो उसी हिस्से में "YouTube पर खोजें" के ठीक ऊपर; सूची न हो/ग़लत/पुरानी/दूसरे कोर्स की तो वह हिस्सा वैसा
        ही; YouTube का player-API एक ही बार; न चलने वाले वीडियो की जगह अगला; रिपोर्ट में प्रश्न की पहचान; कोर्स-घर पर player
        नहीं; फ़ोन पर आड़ा scroll नहीं। हिस्सा 14 में सिलाई पर अब "player उतरा, 5 सूचियाँ माँगी"।
        चालक कोर्स-घर पर अब प्रमाणपत्र का नमूना (build_fwd_pages v1.4): परीक्षा अभी नहीं, इसलिए साफ़ पंक्ति; प्रमाणपत्र पर
        "यह सरकारी ड्राइविंग लाइसेंस नहीं है"; ₹ का कोई वादा नहीं (पुरानी "नमूना नहीं" वाली जाँच उलटी)।
   v3.6 (02-Dec रात, गुणवत्ता खेप-1.1): भाग-21 में पायथन (first-code) की hero-फ़ोटो img/pl0-hero.webp भी (Founder ने भेजी)।
   v3.5 (02-Dec, गुणवत्ता खेप-1): हिस्सा 14 में सिलाई के दोनों कोर्स भी (course-toc v1.4): सिलाई-कटाई SE010 (7 खंड, 245 पाठ)
        और सिलाई व्यवसाय-बुटीक SE027 (4 खंड, 84 पाठ): data ताज़ा, हर पाठ सूची में, laptop पर पट्टी, फ़ोन पर नहीं, वीडियो-player नहीं।
        एआई डिजिटल मास्टर की पता-नियम जाँच अब TOC-नियम में सिलाई के दो पते भी मानती है।
   v3.4 (02-Dec, ChatGPT ऑडिट HOLD के बाद): भाग-23 में 4 नई जाँच: फ़ोटो-श्रेय में लेखक (या «अज्ञात») · शीर्षक बीच में ·
        क़ानून/कर पाठों में «सलाह नहीं» · रेखा-चित्र में दोहरी क्रम-संख्या नहीं; फ़ोटो 59 से 58 (पाठ-29 की बेमेल हटी)।
   v3.3 (02-Dec, Founder 01-Dec: "AI डिजिटल मास्टर ... डिजिटल मित्र के जैसा"): भाग-23 — एआई डिजिटल मास्टर (PJ017) नए सिरे से:
        150 पाठ = पाठ-सूची (aidm_path_suchi.js) के पते = रोबोट की 150 खोज-फ़ाइलें (aidm_lessons_md) · हर पाठ में वीडियो-हिस्सा, 5 प्रश्न,
        3-बटन पंक्ति · पिछला/अगला 1-150 (आख़िरी पर "कोर्स पूरा", "जल्द" कहीं नहीं) · 58 फ़ोटो (v3.4: 59 थीं, पाठ-29 की बेमेल हटी), हर एक का श्रेय · 299 पुराने पते
        पर्ची v2 (noindex नहीं) सीधे नए पते पर, /vc/ की पर्चियाँ भी (ज़ंजीर नहीं) · कोर्स-घर: बैनर 1200×675, प्रमाणपत्र-नाम courses_data से,
        फ़ीस, लंबी रेखा नहीं · बाईं पाठ-सूची PJ017.json ताज़ा · परीक्षा-द्वार (बैंक repo में नहीं) · loader/player का नियम एक, ऊपर के 3 ·
        असली browser: सूची न हो/ग़लत/पुरानी तो पन्ना वैसा ही; 1/3/5 वीडियो; laptop पर पाठ-सूची; फ़ोन पर 3 वीडियो, scroll नहीं; कोर्स-घर फ़ोन पर।
   v3.2 (01-Dec रात, Founder: "क्रम में अगला कोर्स मशरूम ... : Yes"): भाग-22 — मशरूम (SE023) डिजिटल मित्र जैसा: player v1.8 +
        loader v2.7 (627 पाठ-पते = रोबोट के 627 पाठ-ID; कोर्स-घर, यह-कोर्स-क्यों और उद्यम-पन्ने पर नहीं), 3-बटन पंक्ति, फ़ोटो की
        जगह, वीडियो-हिस्सा लंबी रेखा के बिना और छोटे टेस्ट से पहले, कोर्स-घर (hero-फ़ोटो, प्रमाणपत्र-नमूना, फ़ीस-चार्ट, 12 खंड)।
        भाग-8 की "मशरूम पाठ पर player नहीं" वाली जाँच अब मशरूम के "यह कोर्स क्यों" पन्ने पर; भाग-14 में मशरूम पर अब player।
   v3.1 (01-Dec शाम, Founder: "सब बीमारी को खतम करना है"): भाग-21 — वेल्डिंग और चालक की hero-फ़ोटो (असली WEBP,
        1200×675, 200 KB से कम, एक बार, नाप, alt, न खुले तो हटे) · चालक-घर पर पुराना SVG नहीं, कमाई की सीढ़ी HTML के
        4 पायदान, फ़ोन पर हर अक्षर 16px या बड़ा, दिखने वाले पाठ में लंबी रेखा नहीं (पाठ-नाम और लाइसेंस-पंक्ति छोड़कर) ·
        DCA, ई-कॉमर्स, मशरूम और वेल्डिंग के कोर्स-घर: गिनती अलग span में; असली browser में खंड खोलने पर गिनती सीधी, बस ▼
        घूमे · courses के किसी पन्ने पर "इन्होंने अभी तक प्रैक्टिकल" नहीं (17-Nov नियम; डिजिटल मित्र का नमूना भी)।
   v3.0 (01-Dec, क्रम में पाँचवाँ कोर्स चार पहिया पेशेवर चालक): player v1.7 + loader v2.6 में चालक (SE024), नया हिस्सा 19:
        440 पाठ = पाठ-सूची का क्रम = रोबोट के 440 पाठ-ID fwd-CC-NN (generator/data/fwd_vqr_md, build_fwd_vqr_md.js --check; खोज-शब्दों
        में रोबोट के मना, सावधानी और ख़बर वाले शब्द नहीं) · loader/player का चालक-नियम एक, सिर्फ़ 440 पाठों पर (कोर्स-घर पर नहीं) ·
        ऊपर के 3 · सूची न हो/ग़लत हो तो पन्ना वैसा ही · वीडियो पाठ के बीच, आख़िरी वीडियो-हिस्से में, लाइसेंस-हिस्सा उसके बाद ·
        फ़ोन पर आड़ा scroll नहीं · 3-बटन पंक्ति, "सभी पाठ" में अध्याय के बाक़ी पाठ + पूरी सूची · वीडियो-हिस्से, पाठ-नक़्शे की पंक्ति
        और लाइसेंस-शीर्षक में लंबी रेखा नहीं, खोज में "ड्राइविंग" दो बार नहीं · पाठ-फ़ोटो की फ़ाइल नहीं तो टैग नहीं · पिछला/अगला
        क्रम से · कोर्स-घर: hero, फ़ीस-सारणी, अंग्रेज़ी नाम courses_data से, परीक्षा अभी नहीं तो "जल्द" (प्रमाणपत्र-नमूना और फ़ीस का
        वादा नहीं; परीक्षा जुड़ते ही यह जाँच याद दिलाएगी), 28 अध्याय dropdown में, fwd-progress.js से पढ़े पाठ हरे, छूटे लाल, चालू
        अध्याय खुला, कोर्स-घर पर ⏱ नहीं। 8 में अब बस मशरूम-पाठ और डिजिटल मित्र-परिचय "player नहीं"; 14 की चालक-पंक्ति अब "player उतरा"।
   ============================================================================ */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium, devices } = require("playwright");

const ROOT = path.join(__dirname, "..");
const argv = process.argv.slice(2);
const SHOTS = argv.indexOf("--shots") >= 0 ? argv[argv.indexOf("--shots") + 1] : null;
const DMT = "/courses/hi/digital-mitra-basic/";
const pick = (dir, re) => { const f = fs.readdirSync(path.join(ROOT, dir)).filter(x => re.test(x)).sort()[0]; if (!f) throw new Error(dir + ": " + re); return "/" + dir + "/" + f; };
const L611 = pick("courses/hi/digital-mitra-basic", /^dmt-6-11-.*\.html$/);
const L101 = pick("courses/hi/digital-mitra-basic", /^dmt-1-01-.*\.html$/);
const L210 = pick("courses/hi/digital-mitra-basic", /^dmt-2-10-.*\.html$/);
const WLD = pick("courses/hi/welding", /^wld-001-.*\.html$/);
const TWV = pick("courses/hi/two-wheeler", /^twv-01-01-.*\.html$/);
const PL131 = pick("courses/hi/first-code", /^pl0-131-.*\.html$/);   /* v2.1: पायथन का एक पाठ (print) */
const PL001 = pick("courses/hi/first-code", /^pl0-001-.*\.html$/);
const KTH = pick("courses/hi/kaithi-lipi", /^kth-005-.*\.html$/);
const DC250 = pick("courses/hi/digital/dca", /^dca-250-.*\.html$/);   /* v2.4: DCA */
const DC001 = pick("courses/hi/digital/dca", /^dca-001-.*\.html$/);   /* v2.3: जिस कोर्स में पाठ-सूची नहीं */
const EC150 = pick("courses/hi/digital/ecom", /^ecm-150-.*\.html$/);   /* v2.5: ई-कॉमर्स */
const EC001 = pick("courses/hi/digital/ecom", /^ecm-001-.*\.html$/);
const TW134 = pick("courses/hi/two-wheeler", /^twv-13-04-.*\.html$/);   /* v2.7: टू-व्हीलर */
const MSH = pick("courses/hi/mushroom-cultivation-marketing", /^msh-001-.*\.html$/);   /* v3.2: मशरूम का पहला पाठ (अब player है) */
const MS300 = pick("courses/hi/mushroom-cultivation-marketing", /^msh-300-.*\.html$/);   /* v3.2: मशरूम */
const MSKYON = "/courses/hi/mushroom-cultivation-marketing/kyon.html";   /* v3.2: मशरूम का पन्ना जिस पर player नहीं */
const FWD = pick("courses/hi/four-wheeler-driver", /^fwd-01-01-.*\.html$/);   /* v3.0: चालक का पहला पाठ (अब player है) */
const FW105 = pick("courses/hi/four-wheeler-driver", /^fwd-10-05-.*\.html$/);   /* v3.0: चालक */
const WL300 = pick("courses/hi/welding", /^wld-300-.*\.html$/);   /* v2.9: वेल्डिंग */
const INTRO = DMT;
const ORIG_INTRO = "इस पाठ का जाँचा-परखा वीडियो जल्द यहीं जुड़ेगा। तब तक एक जीवित रास्ता:";

let pass = 0, fail = 0;
function t(name, ok, extra) { if (ok) { pass++; console.log("  ✅ " + name); } else { fail++; console.log("  ❌ " + name + (extra ? "  ·  " + extra : "")); } }

/* ---- छोटा static server (सिर्फ़ repo के भीतर) ---- */
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".ico": "image/x-icon" };
const OVR = { "/assets/vqr-player.js": process.env.VQR_PLAYER_FILE, "/assets/course-lesson.js": process.env.VQR_LOADER_FILE,
  "/assets/vqr-player.css": process.env.VQR_CSS_FILE, "/assets/course-toc.js": process.env.CTOC_JS_FILE, "/assets/course-toc.css": process.env.CTOC_CSS_FILE,
  "/assets/toc/SE026.json": process.env.CTOC_JSON_FILE, "/assets/toc/SE025.json": process.env.CTOC_JSON25_FILE };
function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      let p = decodeURIComponent(req.url.split("?")[0]);
      if (p.endsWith("/")) p += "index.html";
      let f = path.normalize(path.join(ROOT, p));
      /* उलटी जाँच के लिए: बदली हुई player/loader/पाठ-सूची फ़ाइल (सिर्फ़ इस जाँच-server में; website पर नहीं) */
      const ovr = OVR[p];
      if (ovr) f = ovr;
      if (f.indexOf(ROOT + path.sep) !== 0 && f !== ovr) { rsp.writeHead(404); return rsp.end("404"); }
      if (!fs.existsSync(f) || !fs.statSync(f).isFile()) { rsp.writeHead(404); return rsp.end("404"); }
      rsp.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(rsp);
    });
    srv.listen(0, "127.0.0.1", () => res(srv));
  });
}

/* ---- नमूने ---- */
const FAR = "2099-01-01";
const V = (id, title, extra) => Object.assign({ id: id, title: title, channel: "नमूना चैनल", duration_sec: 312, made_for_kids: false }, extra || {});
function list(lesson, items, over) {
  return Object.assign({ course_id: "SE026", lesson_id: lesson, language: "hi", checked_on: "2026-11-25", expires_on: FAR, show: 3,
    source: "YouTube", robot_version: "vqr-core v0.4.1-pilot", check_basis: "metadata_only", order_by: "ACS",
    disclosure_hi: "यह सूची और इसका क्रम ACS ने चुना है। यह YouTube का खोज-नतीजा नहीं है। ACS के रोबोट ने वीडियो देखा-सुना नहीं, सिर्फ़ YouTube की दी लिखित जानकारी जाँची। वीडियो YouTube से चलते हैं।",
    list: items }, over || {});
}
const G = n => "GOODvideo0" + n;            /* 11 अक्षर */
const FIVE = [V(G(1), "नमूना वीडियो 1: UPI से सुरक्षित भुगतान"), V(G(2), "नमूना वीडियो 2: QR code की सच्चाई"),
  V(G(3), "नमूना वीडियो 3: ठगी हो तो 1930"), V(G(4), "नमूना वीडियो 4: PIN कब डालें"), V(G(5), "नमूना वीडियो 5: रसीद की आदत")];

const FAKE_YT = `window.YT={Player:function(el,o){(window.__yt=window.__yt||[]).push({id:o.videoId,host:o.host,pv:o.playerVars});
  var f=document.createElement("iframe");f.setAttribute("data-fake","1");f.title="fake "+o.videoId;el.parentNode.replaceChild(f,el);
  if(/^DEAD/.test(o.videoId))setTimeout(function(){o.events.onError({data:100})},40);
  if(/^SOFT/.test(o.videoId))setTimeout(function(){o.events.onError({data:5})},40);
  if(/^TWICE/.test(o.videoId)){setTimeout(function(){o.events.onError({data:100})},40);setTimeout(function(){o.events.onError({data:150})},80);}}};
  setTimeout(function(){window.onYouTubeIframeAPIReady&&window.onYouTubeIframeAPIReady()},10);`;
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR42mMQ0tYDAAEMAI0q4D8wAAAAAElFTkSuQmCC", "base64");

/* sc = { json: obj|string|null(=404)|"HANG"|fn(lessonId), apiFail, noThumb:[ids], toc: undefined(=असली)|null(=404)|obj|string,
          init: {localStorage की कुंजी: मान} } */
async function open(browser, base, url, sc, dev) {
  const ctx = await browser.newContext(Object.assign({ serviceWorkers: "block" }, dev || { viewport: { width: 1366, height: 900 } }));
  if (sc.init) await ctx.addInitScript(o => { try { for (const k in o) localStorage.setItem(k, o[k]); } catch (e) {} }, sc.init);
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);                                      /* ग़ायब बटन पर 30 सेकंड न अटके */
  const seen = { vqrJs: 0, vqrCss: 0, json: [], errors: [], popups: [], toc: 0, tocJs: 0 };
  page.on("pageerror", e => seen.errors.push(String(e && e.message)));
  page.on("request", r => { const u = r.url(); if (/\/assets\/vqr-player\.js/.test(u)) seen.vqrJs++; if (/\/assets\/vqr-player\.css/.test(u)) seen.vqrCss++;
    if (/\/assets\/course-toc\.js/.test(u)) seen.tocJs++; });
  ctx.on("page", p => { if (p !== page) seen.popups.push(p.url()); });
  await ctx.route("**/*", async route => {
    const u = route.request().url();
    if (u.startsWith(base)) {
      if (/\/assets\/vqr\/(SE02[1234567]|PJ01[67]|SE009|SE010)\//.test(u)) {   /* v2.9: + SE021; v3.0: + SE024; v3.2: + SE023; v3.3: + PJ017; v3.7: + SE010, SE027 */
        seen.json.push(u.slice(base.length));
        let j = sc.json;
        if (typeof j === "function") j = j((u.match(/\/(dmt-\d+\.\d+|pl0-\d{3}|dca-\d{3}|ecm-\d{3}|twv-[0-9a-z-]+|wld-\d{3}|fwd-\d{2}-\d{2}|msh-\d{3}|aidm-\d{3}|tg-\d{3}-q\d)\.json/) || [])[1]);
        if (j === "HANG") return;                                    /* कभी जवाब नहीं */
        if (j === null || j === undefined) return route.fulfill({ status: 404, body: "404" });
        return route.fulfill({ status: 200, contentType: "application/json", body: typeof j === "string" ? j : JSON.stringify(j) });
      }
      if (/\/assets\/toc\/[A-Z]{2}\d{3}\.json/.test(u)) {                 /* v2.3: सब कोर्स */
        seen.toc++;
        if (sc.toc === undefined) return route.continue();
        if (sc.toc === null) return route.fulfill({ status: 404, body: "404" });
        return route.fulfill({ status: 200, contentType: "application/json", body: typeof sc.toc === "string" ? sc.toc : JSON.stringify(sc.toc) });
      }
      if (sc.html && u.split("?")[0] === base + url) {                /* नमूना-पन्ना: असली पाठ में एक बदलाव (जाँच-server में ही) */
        const h = fs.readFileSync(path.join(ROOT, url), "utf8");
        return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: sc.html(h) });
      }
      return route.continue();
    }
    if (u === "https://www.youtube.com/iframe_api") return sc.apiFail ? route.abort() : route.fulfill({ status: 200, contentType: "application/javascript", body: FAKE_YT });
    if (u.startsWith("https://i.ytimg.com/vi/")) {
      const id = u.split("/")[4];
      return (sc.noThumb || []).indexOf(id) >= 0 ? route.fulfill({ status: 404, body: "" }) : route.fulfill({ status: 200, contentType: "image/png", body: PNG });
    }
    if (u.startsWith("https://wa.me/")) return route.fulfill({ status: 200, contentType: "text/html", body: "<p>wa</p>" });
    return route.abort();                                            /* बाक़ी बाहर का कुछ नहीं */
  });
  await page.goto(base + url, { waitUntil: "load" });
  return { ctx, page, seen };
}
const settle = (page, ms) => page.waitForTimeout(ms || 600);
/* पन्ने की हालत: वीडियो-हिस्सा, हर वीडियो-डिब्बा (slot), संदेश, खुलासा */
const state = page => page.evaluate(() => {
  const sec = document.querySelector("section.lsn-video"), quiz = document.querySelector("section.lsn-quiz");
  const intro = sec && [].slice.call(sec.querySelectorAll("p")).filter(p => !/lsn-vid(row|note)/.test(p.className))[0];
  const vis = e => !!(e && e.offsetParent !== null && e.getClientRects().length);
  const boxes = [].slice.call(document.querySelectorAll(".vqr-box"));
  const slots = boxes.map(b => ({ inSec: !!(sec && sec.contains(b)), mid: b.classList.contains("vqr-mid"), inArt: !!(sec && b.parentNode === sec.parentNode),
    lab: (b.querySelector(".vqr-lab") || {}).textContent || "", labShown: vis(b.querySelector(".vqr-lab")),
    disc: (b.querySelector(".vqr-disc") || {}).textContent || "", discShown: vis(b.querySelector(".vqr-disc")),
    cards: [].slice.call(b.querySelectorAll(".vqr-card")).map(c => c.getAttribute("data-id")),
    note: vis(b.querySelector(".vqr-note")) ? b.querySelector(".vqr-note").textContent : "",
    prev: b.previousElementSibling ? b.previousElementSibling.className : "", next: b.nextElementSibling ? b.nextElementSibling.className : "" }));
  const shownDiscs = slots.filter(x => x.discShown);
  return { ran: !!(sec && sec.getAttribute("data-vqr")), box: boxes.length > 0, nbox: boxes.length, slots: slots,
    cards: [].slice.call(document.querySelectorAll(".vqr-card")).map(c => c.getAttribute("data-id")),
    intro: intro ? intro.textContent : null, search: !!(sec && sec.querySelector("a.lsn-vidbtn[href^='https://www.youtube.com/results?search_query=']")),
    note: slots.map(x => x.note).filter(Boolean).join(" | "),
    disc: shownDiscs.length ? shownDiscs[shownDiscs.length - 1].disc : "",
    shown: ["vqr-grid", "vqr-note", "vqr-disc", "vqr-undo"].reduce((m, k) => { m[k] = [].some.call(document.querySelectorAll("." + k), vis); return m; }, {}),
    react: !!document.getElementById("lsnReact"), text: (sec ? sec.textContent : "") + boxes.map(b => b.textContent).join(" "),
    vidFirst: !!(sec && quiz && (sec.compareDocumentPosition(quiz) & 4)) };
});
const unchanged = s => s.ran && !s.box && s.cards.length === 0 && s.intro === ORIG_INTRO && s.search && s.vidFirst;
const labs = s => s.slots.filter(x => x.labShown).map(x => (x.lab.match(/वीडियो (\d+ \/ \d+)/) || [])[1]).join(",");

(async () => {
  const srv = await serve();
  const base = "http://127.0.0.1:" + srv.address().port;
  const browser = await chromium.launch();
  const PHONE = devices["Pixel 5"];
  let o, s;
  try {
    console.log("vqr-player जाँच · पाठ " + L611);

    /* ---- 0. बिना browser: पाठ-पते, loader का दायरा ---- */
    const dmtDir = path.join(ROOT, "courses/hi/digital-mitra-basic");
    const pages = fs.readdirSync(dmtDir).filter(f => /^dmt-\d{1,2}-\d{2}-[a-z0-9-]+\.html$/.test(f));
    const ids = pages.map(f => { const q = f.match(/^dmt-(\d{1,2})-(\d{2})-/); return "dmt-" + (+q[1]) + "." + q[2]; });
    const mdDir = path.join(ROOT, "generator/data/dmt_lessons_md");
    const mdIds = fs.readdirSync(mdDir).filter(f => /\.md$/.test(f)).map(f => (fs.readFileSync(path.join(mdDir, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]);
    t("109 पाठ-पन्ने, हर पते से बना पाठ-ID रोबोट के पाठ-ID से मिलता है", pages.length === 109 && new Set(ids).size === 109 && ids.every(x => mdIds.indexOf(x) >= 0) && mdIds.length === 109, pages.length + "/" + mdIds.length);
    const htmls = pages.map(f => fs.readFileSync(path.join(dmtDir, f), "utf8"));
    t("हर पाठ में वीडियो-हिस्सा और course-lesson.js", htmls.every(h => h.indexOf('<section class="lsn-sec lsn-video">') >= 0 && h.indexOf('<script src="/assets/course-lesson.js" defer></script>') >= 0));
    /* वही फ़ाइलें पढ़ो जो server दे रहा है (उलटी जाँच में बदली हुई प्रति) */
    const cl = fs.readFileSync(process.env.VQR_LOADER_FILE || path.join(ROOT, "assets/course-lesson.js"), "utf8"), pl = fs.readFileSync(process.env.VQR_PLAYER_FILE || path.join(ROOT, "assets/vqr-player.js"), "utf8");
    let lre = /^$NAHIN/;
    try { lre = new RegExp((cl.match(/var dmt=\/(\^\\\/courses\\\/hi\\\/digital-mitra-basic[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { lre = /^$NAHIN/; }
    /* v2.1: loader का पायथन-नियम (var pl0=/.../) */
    let pre = /^$NAHIN/;
    try { pre = new RegExp((cl.match(/var pl0=\/(\^\\\/courses\\\/hi\\\/first-code[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { pre = /^$NAHIN/; }
    const all = [];
    (function walk(d, rel) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => { if (e.name[0] === "." || e.name === "node_modules") return;
      const r = rel + "/" + e.name; if (e.isDirectory()) walk(path.join(d, e.name), r); else if (/\.html$/.test(e.name)) all.push(r); }); })(ROOT, "");
    const hit = all.filter(u => lre.test(u));
    t("loader सिर्फ़ इन 109 पाठ-पतों पर (repo के " + all.length + " HTML में से)", hit.length === 109 && hit.every(u => u.indexOf("/courses/hi/digital-mitra-basic/dmt-") === 0), hit.length + "");
    t("loader और player का पता-नियम एक (डिजिटल मित्र)", pl.indexOf("{ re: /^\\/courses\\/hi\\/digital-mitra-basic\\/dmt-(\\d{1,2})-(\\d{2})-[a-z0-9-]+\\.html$/, id: \"SE026\", show: 3,") >= 0 && String(lre) === "/^\\/courses\\/hi\\/digital-mitra-basic\\/dmt-\\d{1,2}-\\d{2}-[a-z0-9-]+\\.html$/");
    /* v2.1: पायथन (SE025) */
    const plDir = path.join(ROOT, "courses/hi/first-code");
    const plPages = fs.readdirSync(plDir).filter(f => /^pl0-\d{3}-[a-z0-9-]+\.html$/.test(f));
    const plIds = plPages.map(f => "pl0-" + f.slice(4, 7));
    const plMdDir = path.join(ROOT, "generator/data/pl0_vqr_md");
    const plMd = fs.existsSync(plMdDir) ? fs.readdirSync(plMdDir).filter(f => /\.md$/.test(f)).map(f => (fs.readFileSync(path.join(plMdDir, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]) : [];
    t("पायथन: 218 पाठ-पन्ने, हर पते से बना पाठ-ID रोबोट के 218 पाठ-ID से मिलता है", plPages.length === 218 && new Set(plIds).size === 218 && plMd.length === 218 && plIds.every(x => plMd.indexOf(x) >= 0), plPages.length + "/" + plMd.length);
    t("पायथन: हर पाठ में वीडियो-हिस्सा और course-lesson.js", plPages.every(f => { const h = fs.readFileSync(path.join(plDir, f), "utf8"); return h.indexOf('<section class="lsn-sec lsn-video">') >= 0 && h.indexOf('<script src="/assets/course-lesson.js') >= 0; }));
    const phit = all.filter(u => pre.test(u));
    t("loader का पायथन-नियम सिर्फ़ इन 218 पाठ-पतों पर; डिजिटल मित्र वाले से कोई साझा नहीं", phit.length === 218 && phit.every(u => /^\/courses\/hi\/first-code\/pl0-\d{3}-/.test(u)) && !phit.some(u => lre.test(u)), phit.length + "");
    t("loader और player का पता-नियम एक (पायथन; ऊपर के 4)", pl.indexOf("{ re: /^\\/courses\\/hi\\/first-code\\/pl0-(\\d{3})-[a-z0-9-]+\\.html$/, id: \"SE025\", show: 4,") >= 0 && String(pre) === "/^\\/courses\\/hi\\/first-code\\/pl0-\\d{3}-[a-z0-9-]+\\.html$/");

    /* ---- 1. शून्य: सूची नहीं / टूटी / पुरानी / ग़लत → पन्ना वैसा ही ---- */
    o = await open(browser, base, L611, { json: null }); await settle(o.page); s = await state(o.page);
    t("सूची नहीं (404): player चला, वीडियो-हिस्सा टेस्ट से पहले, बाक़ी पन्ना वैसा ही, YouTube-खोज बटन बचा", unchanged(s) && o.seen.vqrJs === 1 && o.seen.vqrCss === 1, JSON.stringify(s).slice(0, 200));
    t("सूची का पता: /assets/vqr/SE026/dmt-6.11.json?d=आज", o.seen.json.length === 1 && /^\/assets\/vqr\/SE026\/dmt-6\.11\.json\?d=\d{4}-\d{2}-\d{2}$/.test(o.seen.json[0]), o.seen.json.join());
    t("पुरानी सुविधाएँ चलती रहीं (👍👎 पट्टी) · कोई JS-त्रुटि नहीं", s.react && o.seen.errors.length === 0, o.seen.errors.join());
    await o.ctx.close();
    for (const [name, json] of [["टूटी सूची (JSON नहीं)", "{not json"], ["पुरानी सूची (expires_on बीता)", list("dmt-6.11", FIVE, { expires_on: "2020-01-01" })],
      ["दूसरे पाठ की सूची", list("dmt-6.12", FIVE)], ["दूसरे कोर्स की सूची", list("dmt-6.11", FIVE, { course_id: "SE022" })],
      ["list ग़ायब", list("dmt-6.11", FIVE, { list: "x" })], ["सब ID ग़लत (0 वीडियो)", list("dmt-6.11", [V("abc", "x"), V("<b>x</b>bad1", "y"), V("ABCDEFGHIJKL", "z"), V(G(1), "")])],
      ["ख़ाली list", list("dmt-6.11", [])], ["expires_on ग़लत रूप", list("dmt-6.11", FIVE, { expires_on: "kal" })]]) {
      o = await open(browser, base, L611, { json: json }); await settle(o.page); s = await state(o.page);
      t(name + ": पन्ना वैसा ही", unchanged(s) && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 160) + o.seen.errors.join());
      await o.ctx.close();
    }
    o = await open(browser, base, L611, { json: "HANG" }); await o.page.waitForTimeout(9000); s = await state(o.page);
    t("सूची अटकी (8 सेकंड): पन्ना वैसा ही, पढ़ाई नहीं रुकी", unchanged(s) && s.react && o.seen.errors.length === 0);
    await o.ctx.close();

    /* ---- 2. एक, दो, तीन, और 3 से ज़्यादा: हर वीडियो अपने डिब्बे में, पाठ के बीच ---- */
    const FULL = d => /ACS ने चुना है/.test(d) && /खोज-नतीजा नहीं/.test(d) && /देखा-सुना नहीं/.test(d) && /2026-11-25/.test(d);
    for (const n of [1, 2, 3, 5]) {
      o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE.slice(0, n), { show: 9 }) }); await settle(o.page); s = await state(o.page);
      const want = Math.min(n, 3);
      t(n + " वीडियो की सूची: " + want + " कार्ड (ऊपर के 3 से ज़्यादा कभी नहीं), क्रम वही", s.cards.length === want && s.cards.join() === FIVE.slice(0, want).map(v => v.id).join(), s.cards.join());
      const sl = s.slots;
      t(n + " वीडियो: " + want + " डिब्बे, हर डिब्बे में 1 वीडियो, गिनती " + Array.from({ length: want }, (_, i) => (i + 1) + "/" + want).join(" "),
        s.nbox === want && sl.every(x => x.cards.length === 1) && labs(s) === Array.from({ length: want }, (_, i) => (i + 1) + " / " + want).join(","), labs(s));
      t(n + " वीडियो: पहले " + (want - 1) + " डिब्बे पाठ के बीच (दो पाठ-हिस्सों के बीच), आख़िरी वीडियो-हिस्से में, वीडियो-हिस्सा टेस्ट से पहले",
        sl.slice(0, -1).every(x => !x.inSec && x.inArt && x.mid && /lsn-sec/.test(x.prev) && /lsn-sec/.test(x.next) && !/lsn-video|lsn-quiz|lsn-lead/.test(x.prev) && !/lsn-video|lsn-quiz/.test(x.next)) &&
        sl[sl.length - 1].inSec && !sl[sl.length - 1].mid && s.vidFirst, JSON.stringify(sl.map(x => [x.inSec, x.mid, x.prev, x.next])));
      t(n + " वीडियो: पूरा खुलासा (ACS ने चुना · खोज-नतीजा नहीं · देखा-सुना नहीं · जाँच-तारीख़) आख़िरी डिब्बे में; बाक़ी में छोटी पंक्ति",
        FULL(sl[sl.length - 1].disc) && sl.slice(0, -1).every(x => /खोज-नतीजा नहीं/.test(x.disc) && /पूरी बात नीचे आख़िरी वीडियो के साथ/.test(x.disc)), sl.map(x => x.disc).join(" | "));
      t(n + " वीडियो: ऊपर की पंक्ति सच बताए", s.search && (want === 1 ? s.intro === "नीचे का वीडियो ACS के रोबोट ने चुना है। और वीडियो चाहिए, तो YouTube पर खोजें।"
        : s.intro === "इस पाठ के बीच में ACS के रोबोट के चुने वीडियो लगे हैं। आख़िरी वीडियो यहीं नीचे है। और वीडियो चाहिए, तो YouTube पर खोजें।"), s.intro);
      if (n === 3) t("player छूने से पहले YouTube का कुछ नहीं उतरा (कम data)", (await o.page.evaluate(() => !window.YT && !document.querySelector("script[src*='youtube.com/iframe_api']"))));
      await o.ctx.close();
    }
    /* उलटी जाँच से पकड़ा (25-Nov): पाठ का आख़िरी हिस्सा बहुत लंबा हो, तब भी बीच वाला वीडियो वीडियो-हिस्से से सटे नहीं */
    const bigTail = h => { const i = h.indexOf('<section class="lsn-sec lsn-quiz"'), j = h.lastIndexOf("</section>", i);   /* HTML में टेस्ट पहले, वीडियो बाद: आख़िरी पाठ-हिस्सा = टेस्ट से ठीक पहले वाला */
      return h.slice(0, j) + "<p>" + "लंबा अभ्यास-पाठ ".repeat(2500) + "</p>" + h.slice(j); };
    o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE.slice(0, 3)), html: bigTail }); await settle(o.page); s = await state(o.page);
    const tailW = await o.page.evaluate(() => { const cs = document.querySelectorAll("article > section.lsn-sec:not(.lsn-lead):not(.lsn-quiz):not(.lsn-video)"), p = cs[cs.length - 1]; return p ? p.textContent.split(/\s+/).length : 0; });
    t("पाठ का आख़िरी हिस्सा बहुत लंबा (" + tailW + " शब्द): बीच के 2 वीडियो फिर भी दो पाठ-हिस्सों के बीच, वीडियो-हिस्से से सटे नहीं",
      tailW > 4000 && s.nbox === 3 && s.slots.slice(0, 2).every(x => !x.inSec && /lsn-sec/.test(x.next) && !/lsn-video/.test(x.next)) && s.slots[2].inSec && s.vidFirst, JSON.stringify(s.slots.map(x => [x.inSec, x.next])));
    await o.ctx.close();

    /* ---- 3. ख़राब ID, ख़तरनाक शीर्षक, फ़ालतू खाने ---- */
    const mix = [V("bad", "x"), V("<script>x</s", "y"), V(G(1), '<img src=x onerror="window.__x=1">ठग शीर्षक', { shikshak: "ACS-2026-111111", total: 99 }), V(G(1), "दोहराया"),
      V("GOODvideo0" + "9", "  ", {}), V(G(2), "दूसरा", { channel: { a: 1 } }), V(G(3), "तीसरा", { duration_sec: "abc" })];
    o = await open(browser, base, L611, { json: list("dmt-6.11", mix, { api_key: "AIzaNAMUNA-KUNJI", shikshak_id: "ACS-2026-222222" }) }); await settle(o.page); s = await state(o.page);
    t("ग़लत/दोहराए/ख़ाली-शीर्षक ID छूटे: सिर्फ़ 3 सही", s.cards.join() === [G(1), G(2), G(3)].join(), s.cards.join());
    t("शीर्षक का HTML सिर्फ़ अक्षर बना (img नहीं बना, कोड नहीं चला)", (await o.page.evaluate(() => !document.querySelector(".vqr-title img") && window.__x === undefined)) && /<img src=x/.test(s.text));
    t("फ़ालतू खाने (शिक्षक-ID, कुंजी, अंक) पन्ने पर कहीं नहीं", !/ACS-2026-\d{6}/.test(s.text) && !/AIza/.test(s.text) && !/99/.test(s.text));
    await o.ctx.close();

    /* ---- 4. चलाना: YouTube का अपना player, youtube-nocookie ---- */
    o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='" + G(1) + "'] .vqr-poster"); await settle(o.page, 500);
    const yt = await o.page.evaluate(() => window.__yt || []);
    t("छूने पर YouTube का player: सही ID, youtube-nocookie, playsinline, rel 0", yt.length === 1 && yt[0].id === G(1) && yt[0].host === "https://www.youtube-nocookie.com" && yt[0].pv.playsinline === 1 && yt[0].pv.rel === 0, JSON.stringify(yt));
    t("player कार्ड के भीतर 16:9 में", (await o.page.evaluate(() => { const f = document.querySelector(".vqr-card iframe[data-fake]"); if (!f) return false; const r = f.getBoundingClientRect(); return Math.abs(r.width / r.height - 16 / 9) < 0.05; })));
    await o.page.click(".vqr-card[data-id='" + G(2) + "'] .vqr-poster"); await settle(o.page, 300);
    t("दूसरा वीडियो छूने पर API दोबारा नहीं उतरा", (await o.page.evaluate(() => document.querySelectorAll("script[src*='youtube.com/iframe_api']").length === 1 && window.__yt.length === 2)));
    await o.ctx.close();

    /* ---- 5. हटा वीडियो: उसकी जगह अगला; याद रहे ---- */
    const withDead = [V(G(1), "पहला"), V("DEADvideo01", "हटा हुआ"), V(G(3), "तीसरा"), V(G(4), "चौथा (बचा हुआ)")];
    o = await open(browser, base, L611, { json: list("dmt-6.11", withDead) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='DEADvideo01'] .vqr-poster"); await settle(o.page, 500); s = await state(o.page);
    t("YouTube बोला 'नहीं है' (100): उसकी जगह अगला (चौथा), उसी डिब्बे में, बाक़ी जगह पर", s.cards.join() === [G(1), G(4), G(3)].join() && s.slots[1].cards.join() === G(4) && /अब नहीं चलता/.test(s.slots[1].note) && /अगला वीडियो लगा/.test(s.slots[1].note) && !s.slots[0].note && !s.slots[2].note, s.cards.join() + " | " + s.note);
    t("यह बात इस फ़ोन पर याद (acsVqrDead)", (await o.page.evaluate(() => JSON.parse(localStorage.getItem("acsVqrDead") || "{}").DEADvideo01)) !== undefined);
    await o.page.reload({ waitUntil: "load" }); await settle(o.page); s = await state(o.page);
    t("दोबारा खोलने पर हटा वीडियो नहीं दिखा", s.cards.join() === [G(1), G(3), G(4)].join(), s.cards.join());
    await o.ctx.close();
    o = await open(browser, base, L611, { json: list("dmt-6.11", [V(G(1), "पहला"), V("SOFTvideo01", "अभी अटका"), V(G(3), "तीसरा")]) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='SOFTvideo01'] .vqr-poster"); await settle(o.page, 500); s = await state(o.page);
    t("छोटी त्रुटि (5): बचा वीडियो न हो तो उसका डिब्बा हटा, पर फ़ोन पर हमेशा के लिए याद नहीं", s.cards.join() === [G(1), G(3)].join() && s.nbox === 2 && (await o.page.evaluate(() => !JSON.parse(localStorage.getItem("acsVqrDead") || "{}").SOFTvideo01)));
    t("डिब्बा हटा तो गिनती फिर सही: 1 / 2, 2 / 2", labs(s) === "1 / 2,2 / 2", labs(s));
    await o.ctx.close();
    o = await open(browser, base, L611, { json: list("dmt-6.11", [V("TWICEvideo1", "दो बार"), V(G(2), "दूसरा"), V(G(3), "तीसरा"), V(G(4), "चौथा")]) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='TWICEvideo1'] .vqr-poster"); await settle(o.page, 500); s = await state(o.page);
    t("YouTube दो बार त्रुटि भेजे: एक ही बार बदला (अगला लगा), कोई JS-त्रुटि नहीं", s.cards.join() === [G(4), G(2), G(3)].join() && o.seen.errors.length === 0, s.cards.join() + " " + o.seen.errors.join());
    await o.ctx.close();
    o = await open(browser, base, L611, { json: list("dmt-6.11", [V("DEADvideo01", "क"), V("DEADvideo02", "ख")]) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='DEADvideo01'] .vqr-poster"); await settle(o.page, 400);
    await o.page.click(".vqr-card[data-id='DEADvideo02'] .vqr-poster"); await settle(o.page, 400); s = await state(o.page);
    t("सब वीडियो हटे: सब डिब्बे गए, पुरानी पंक्ति और YouTube-खोज लौटे", !s.box && s.cards.length === 0 && s.intro === ORIG_INTRO && s.search, JSON.stringify(s).slice(0, 160));
    await o.ctx.close();
    /* आख़िरी (वीडियो-हिस्से वाला) डिब्बा हटा, बीच वाले बचे: गिनती, पूरा खुलासा और ऊपर की पंक्ति फिर सच */
    o = await open(browser, base, L611, { json: list("dmt-6.11", [V(G(1), "पहला"), V(G(2), "दूसरा"), V("DEADvideo03", "तीसरा")]) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='DEADvideo03'] .vqr-poster"); await settle(o.page, 500); s = await state(o.page);
    t("वीडियो-हिस्से का वीडियो हटा: बीच के 2 बचे, गिनती 1 / 2, 2 / 2", s.cards.join() === [G(1), G(2)].join() && s.nbox === 2 && s.slots.every(x => !x.inSec) && labs(s) === "1 / 2,2 / 2", labs(s) + " " + s.cards.join());
    t("पूरा खुलासा अब आख़िरी बचे डिब्बे में; 'पूरी बात नीचे' कहीं ख़ाली इशारा नहीं", FULL(s.slots[1].disc) && /पूरी बात नीचे आख़िरी वीडियो के साथ/.test(s.slots[0].disc), s.slots.map(x => x.disc).join(" | "));
    t("ऊपर की पंक्ति अब 'आख़िरी वीडियो यहीं नीचे' नहीं कहती", s.intro === "इस पाठ के बीच में ACS के रोबोट के चुने वीडियो लगे हैं। और वीडियो चाहिए, तो YouTube पर खोजें।", s.intro);
    await o.ctx.close();

    /* ---- 6. रिपोर्ट: WhatsApp से ACS को; सूची नहीं बदलती; इस फ़ोन पर छिपे ---- */
    o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='" + G(2) + "'] .vqr-rep"); await settle(o.page, 200);
    const why = await o.page.$$eval(".vqr-card[data-id='" + G(2) + "'] .vqr-why-a", as => as.map(a => ({ t: a.textContent, h: a.getAttribute("href"), tg: a.target })));
    const txt = why.length ? decodeURIComponent(why[0].h.split("?text=")[1] || "") : "";
    t("⚑ पर 4 कारण, हर एक WhatsApp की कड़ी (ACS का नंबर, नई खिड़की)", why.length === 4 && why.every(w => w.h.indexOf("https://wa.me/919431210092?text=") === 0 && w.tg === "_blank"), JSON.stringify(why).slice(0, 200));
    t("संदेश में पाठ, वीडियो-ID, कारण और पन्ना; और कुछ नहीं", /पाठ: dmt-6\.11/.test(txt) && txt.indexOf("वीडियो: " + G(2)) >= 0 && /कारण: पाठ से मेल नहीं खाता/.test(txt) && /पन्ना: http/.test(txt) && txt.split("\n").length === 5, txt);
    await o.page.click(".vqr-card[data-id='" + G(2) + "'] .vqr-why-a"); await settle(o.page, 500); s = await state(o.page);
    t("कारण दबाया: WhatsApp खुला, वीडियो छिपा, अगला (चौथा) आया, 'भेजें दबाएँ' संदेश", o.seen.popups.some(u => u.indexOf("https://wa.me/") === 0) && s.cards.join() === [G(1), G(4), G(3)].join() && /भेजें/.test(s.note), s.cards.join() + " | " + s.note);
    t("रिपोर्ट ने कोई सूची नहीं बदली (सिर्फ़ GET, website पर कुछ नहीं भेजा)", (await o.page.evaluate(() => JSON.parse(localStorage.getItem("acsVqrHide") || "{}")))["GOODvideo02"] !== undefined && o.seen.json.length === 1);
    await o.page.click(".vqr-undo"); await settle(o.page, 300); s = await state(o.page);
    t("'वापस दिखाएँ': वीडियो लौटा, क्रम पहले जैसा", s.cards.join() === [G(1), G(2), G(3)].join() && (await o.page.evaluate(() => !JSON.parse(localStorage.getItem("acsVqrHide") || "{}").GOODvideo02)), s.cards.join());
    await o.page.click(".vqr-card[data-id='" + G(3) + "'] .vqr-rep"); await o.page.click(".vqr-card[data-id='" + G(3) + "'] .vqr-why-no"); s = await state(o.page);
    t("'रहने दें': कुछ नहीं छिपा", s.cards.join() === [G(1), G(2), G(3)].join() && (await o.page.$$(".vqr-why")).length === 0);
    await o.ctx.close();
    /* ChatGPT-ऑडिट P2 (25-Nov): आख़िरी वीडियो रिपोर्ट से छिपे, तब भी "वापस दिखाएँ" बचे */
    o = await open(browser, base, L611, { json: list("dmt-6.11", [V(G(1), "अकेला")]) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='" + G(1) + "'] .vqr-rep"); await settle(o.page, 200);
    await o.page.click(".vqr-card[data-id='" + G(1) + "'] .vqr-why-a"); await settle(o.page, 500); s = await state(o.page);
    t("आख़िरी वीडियो रिपोर्ट से छिपा: संदेश और 'वापस दिखाएँ' दिखते रहे", s.cards.length === 0 && s.shown["vqr-note"] && s.shown["vqr-undo"] && /भेजें/.test(s.note), JSON.stringify(s.shown) + " | " + s.note);
    t("उसी समय: ख़ाली कार्ड-जगह और ACS-पंक्ति छिपी, पुरानी पंक्ति और YouTube-खोज लौटे", !s.shown["vqr-grid"] && !s.shown["vqr-disc"] && s.intro === ORIG_INTRO && s.search, JSON.stringify(s.shown) + " | " + s.intro);
    if (await o.page.$(".vqr-undo")) { await o.page.click(".vqr-undo"); await settle(o.page, 300); }   /* बटन ही न हो तो अटको नहीं, अगली जाँचें fail बताएँ */
    s = await state(o.page);
    t("'वापस दिखाएँ' दबाया: वीडियो लौटा, कार्ड-जगह व ACS-पंक्ति फिर दिखीं, संदेश गया", s.cards.join() === G(1) && s.shown["vqr-grid"] && s.shown["vqr-disc"] && !s.shown["vqr-note"] && /रोबोट ने चुना है/.test(s.intro) && (await o.page.evaluate(() => !JSON.parse(localStorage.getItem("acsVqrHide") || "{}")["GOODvideo01"])), JSON.stringify(s.shown) + " | " + s.cards.join());
    await o.page.reload({ waitUntil: "load" }); await settle(o.page); s = await state(o.page);
    t("दोबारा खोलने पर भी वीडियो दिखा (छिपाना सच में हटा), कोई JS-त्रुटि नहीं", s.cards.join() === G(1) && o.seen.errors.length === 0, s.cards.join() + " " + o.seen.errors.join());
    await o.ctx.close();
    /* छिपाकर पन्ना बंद किया, फिर खोला: इकलौता वीडियो छिपा है, तो पन्ना पहले जैसा (बटन का काम पूरा) */
    o = await open(browser, base, L611, { json: list("dmt-6.11", [V(G(1), "अकेला")]) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='" + G(1) + "'] .vqr-rep"); await settle(o.page, 200);
    await o.page.click(".vqr-card[data-id='" + G(1) + "'] .vqr-why-a"); await settle(o.page, 500);
    await o.page.reload({ waitUntil: "load" }); await settle(o.page); s = await state(o.page);
    t("रिपोर्ट के बाद पन्ना दोबारा खुला: छिपा वीडियो नहीं, पन्ना पहले जैसा", unchanged(s), JSON.stringify(s).slice(0, 160));
    await o.ctx.close();
    /* P2 बीच वाले डिब्बे पर: पाठ के बीच का वीडियो रिपोर्ट से छिपा (बचा वीडियो नहीं) */
    o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE.slice(0, 3)) }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='" + G(1) + "'] .vqr-rep"); await settle(o.page, 200);
    await o.page.click(".vqr-card[data-id='" + G(1) + "'] .vqr-why-a"); await settle(o.page, 500); s = await state(o.page);
    t("पाठ के बीच का वीडियो रिपोर्ट से छिपा: उसी जगह संदेश और 'वापस दिखाएँ', बाक़ी 2 की गिनती 1 / 2, 2 / 2",
      s.cards.join() === [G(2), G(3)].join() && s.nbox === 3 && !s.slots[0].inSec && /भेजें/.test(s.slots[0].note) && s.slots[0].cards.length === 0 && labs(s) === "1 / 2,2 / 2" && s.shown["vqr-undo"], labs(s) + " | " + JSON.stringify(s.slots[0]));
    await o.page.click(".vqr-undo"); await settle(o.page, 300); s = await state(o.page);
    t("'वापस दिखाएँ': तीनों डिब्बे अपनी जगह लौटे, गिनती 1 / 3, 2 / 3, 3 / 3, कोई JS-त्रुटि नहीं", s.cards.join() === [G(1), G(2), G(3)].join() && labs(s) === "1 / 3,2 / 3,3 / 3" && !s.slots[0].inSec && !s.slots[1].inSec && s.slots[2].inSec && !s.note && o.seen.errors.length === 0, labs(s) + " " + o.seen.errors.join());
    await o.ctx.close();

    /* ---- 7. YouTube न उतरे / चित्र न खुले ---- */
    o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE), apiFail: true }); await settle(o.page);
    await o.page.click(".vqr-card[data-id='" + G(1) + "'] .vqr-poster"); await settle(o.page, 800);
    const na = await o.page.evaluate(() => { const a = document.querySelector(".vqr-noapi a"); return a ? a.getAttribute("href") : ""; });
    t("YouTube का player न उतरा: साफ़ संदेश + YouTube पर खोलने की कड़ी", na === "https://www.youtube.com/watch?v=" + G(1));
    await o.ctx.close();
    o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE), noThumb: [G(2)] }); await settle(o.page, 400);
    await o.page.evaluate(id => document.querySelector(".vqr-card[data-id='" + id + "']").scrollIntoView(), G(2)); await settle(o.page, 900);   /* चित्र lazy हैं: दिखने पर उतरते */
    const fb = await o.page.evaluate(id => { const c = document.querySelector(".vqr-card[data-id='" + id + "']"); const f = c && c.querySelector(".vqr-fb"); return { img: !!(c && c.querySelector("img")), fb: f ? getComputedStyle(f).display : "" }; }, G(2));
    t("चित्र न खुला: ख़ाली नहीं, '▶ वीडियो' लिखा दिखा", !fb.img && fb.fb !== "none", JSON.stringify(fb));
    await o.ctx.close();

    /* ---- 8. पाठ-पते से सही सूची; दूसरे कोर्स और परिचय-पन्ने पर कुछ नहीं ---- */
    for (const [u, id] of [[L101, "dmt-1.01"], [L210, "dmt-2.10"]]) {
      o = await open(browser, base, u, { json: null }); await settle(o.page);
      t(id + " पाठ: सूची का सही पता", o.seen.json.length === 1 && o.seen.json[0].indexOf("/assets/vqr/SE026/" + id + ".json?d=") === 0, o.seen.json.join());
      await o.ctx.close();
    }
    for (const [u, nm] of [[MSKYON, "मशरूम का यह-कोर्स-क्यों पन्ना"], [INTRO, "डिजिटल मित्र परिचय-पन्ना"]]) {   /* v3.2: मशरूम-पाठ पर अब player है (भाग-22 में), इसलिए यहाँ उसका "यह कोर्स क्यों" पन्ना */
      o = await open(browser, base, u, { json: list("dmt-6.11", FIVE) }); await settle(o.page);
      const r = await o.page.evaluate(() => ({ box: !!document.querySelector(".vqr-box"), mark: !!document.querySelector("[data-vqr]"), react: !!document.getElementById("lsnReact") }));
      t(nm + ": player उतरा ही नहीं, सूची माँगी ही नहीं",
        o.seen.vqrJs === 0 && o.seen.vqrCss === 0 && o.seen.json.length === 0 && !r.box && !r.mark && o.seen.errors.length === 0, JSON.stringify(r) + o.seen.errors.join());
      await o.ctx.close();
    }

    /* ---- 9. फ़ोन और laptop पर रूप ---- */
    for (const [nm, dev] of [["फ़ोन (Pixel 5)", PHONE], ["laptop 1366", null], ["laptop 1024", { viewport: { width: 1024, height: 768 } }], ["छोटा फ़ोन 320", { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }]]) {
      o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE) }, dev); await settle(o.page, 900);
      await o.page.click(".vqr-card[data-id='" + G(3) + "'] .vqr-rep"); await settle(o.page, 200);
      const lay = await o.page.evaluate(() => {
        const bad = [], small = [];
        document.querySelectorAll(".vqr-box *").forEach(e => {
          if ([].some.call(e.childNodes, n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 16) bad.push(e.className + ":" + getComputedStyle(e).fontSize);
        });
        document.querySelectorAll(".vqr-rep,.vqr-why-a,.vqr-why-no").forEach(e => { const r = e.getBoundingClientRect(); if (r.height < 44) small.push(e.className + ":" + r.height); });
        const art = document.querySelector("section.lsn-video").parentNode, aw = art.getBoundingClientRect().width;
        const cards = [].map.call(document.querySelectorAll(".vqr-card"), c => c.getBoundingClientRect());
        const aside = document.getElementById("ctoc"), ar = aside && aside.offsetParent !== null ? aside.getBoundingClientRect().right : 0;
        return { over: document.documentElement.scrollWidth - window.innerWidth, bad: bad, small: small, w: window.innerWidth, aside: ar,
                 rows: new Set(cards.map(r => Math.round(r.top))).size, wide: cards.every(r => r.width >= aw * 0.75),
                 inside: cards.every(r => r.left >= ar && r.right <= window.innerWidth + 1) };
      });
      t(nm + ": आड़ा scroll नहीं, कार्ड स्क्रीन के भीतर" + (lay.w >= 1024 ? " (बाईं पाठ-सूची के नीचे नहीं)" : ""), lay.over <= 0 && lay.inside && (lay.w >= 1024 ? lay.aside > 0 : lay.aside === 0), JSON.stringify(lay));
      t(nm + ": सब अक्षर 16px या बड़े", lay.bad.length === 0, lay.bad.join(" "));
      t(nm + ": बटन छूने लायक़ (44px)", lay.small.length === 0, lay.small.join(" "));
      t(nm + ": हर वीडियो अलग जगह, पाठ की पूरी चौड़ाई में", lay.rows === 3 && lay.wide, JSON.stringify(lay));
      if (SHOTS) {
        fs.mkdirSync(SHOTS, { recursive: true });
        await o.page.click(".vqr-card[data-id='" + G(3) + "'] .vqr-rep");      /* कारण-डिब्बा बंद करके फ़ोटो */
        const tag = lay.w >= 1300 ? "laptop" : lay.w >= 1000 ? "laptop-1024" : lay.w <= 320 ? "chhota-fon" : "fon";
        await (await o.page.$(".vqr-mid")).screenshot({ path: path.join(SHOTS, "vqr-" + tag + "-beech.png") });
        await (await o.page.$("section.lsn-video")).screenshot({ path: path.join(SHOTS, "vqr-" + tag + ".png") });
        if (lay.w >= 1000) { await o.page.evaluate(() => window.scrollTo(0, 0)); await o.page.screenshot({ path: path.join(SHOTS, "vqr-" + tag + "-upar.png") }); }
      }
      await o.ctx.close();
    }
    if (SHOTS) {
      o = await open(browser, base, L611, { json: null }, PHONE); await settle(o.page);
      await (await o.page.$("section.lsn-video")).screenshot({ path: path.join(SHOTS, "vqr-fon-suchi-nahin.png") });
      await o.ctx.close();
    }

    /* ---- 10. छपाई (PDF): player नहीं, वीडियो का नाम और पता; पाठ-सूची नहीं ---- */
    o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE) }); await settle(o.page, 900);
    await o.page.emulateMedia({ media: "print" });
    const pr = await o.page.evaluate(() => ({
      lines: [].map.call(document.querySelectorAll(".vqr-print"), e => getComputedStyle(e).display !== "none" ? e.textContent : ""),
      poster: [].some.call(document.querySelectorAll(".vqr-poster,.vqr-rep"), e => getComputedStyle(e).display !== "none"),
      aside: [].some.call(document.querySelectorAll(".ctoc,.ctoc-show"), e => getComputedStyle(e).display !== "none") }));
    t("छपाई: हर वीडियो का YouTube-पता छपे, चित्र/बटन नहीं, बाईं पाठ-सूची नहीं",
      pr.lines.join("|") === [G(1), G(2), G(3)].map(id => "YouTube पर: youtube.com/watch?v=" + id).join("|") && !pr.poster && !pr.aside, JSON.stringify(pr));
    await o.page.emulateMedia({ media: "screen" });
    t("स्क्रीन पर YouTube-पता वाली पंक्ति छिपी", (await o.page.evaluate(() => [].every.call(document.querySelectorAll(".vqr-print"), e => getComputedStyle(e).display === "none"))));
    await o.ctx.close();

    /* ---- 11. सब 109 पाठ: वीडियो-हिस्सा टेस्ट से पहले; 3 वीडियो कहाँ लगते हैं ----
       (उलटी जाँच तेज़ चले, इसलिए VQR_SAMPLE=N हो तो सिर्फ़ N के आसपास नमूना-पाठ; सामान्य दौड़ में सब 109) */
    const SAMPLE = +process.env.VQR_SAMPLE || 0, STEP = SAMPLE ? Math.ceil(pages.length / SAMPLE) : 1;
    const PICK = pages.filter((f, i) => i % STEP === 0 || i % 9 === 0 || i % 9 === 4), ALL = PICK.length === pages.length ? "सब 109 पाठ" : PICK.length + " नमूना-पाठ";
    {
      const ctx = await browser.newContext({ serviceWorkers: "block", viewport: { width: 1366, height: 900 } });
      let mode = 3; const errs = [];
      await ctx.route("**/*", route => { const u = route.request().url();
        if (u.startsWith(base)) {
          if (/\/assets\/vqr\/SE026\//.test(u)) { const id = (u.match(/\/(dmt-\d+\.\d+)\.json/) || [])[1];
            return mode ? route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(list(id, FIVE.slice(0, mode))) }) : route.fulfill({ status: 404, body: "404" }); }
          return route.continue(); }
        if (u.startsWith("https://i.ytimg.com/")) return route.fulfill({ status: 200, contentType: "image/png", body: PNG });
        return route.abort(); });
      const page = await ctx.newPage(); page.on("pageerror", e => errs.push(String(e && e.message)));
      const bad = { first: [], place: [], zero: [], share: [], two: [], one: [] }; let minShare = 1, minWho = "";
      const probe = () => page.evaluate(() => {
        const sec = document.querySelector("section.lsn-video"), quiz = document.querySelector("section.lsn-quiz"), art = sec.parentNode;
        const boxes = [].slice.call(document.querySelectorAll(".vqr-box"));
        const words = n => { const c = n.cloneNode(true); c.querySelectorAll("svg,figure,button").forEach(x => x.remove()); const t = c.textContent.replace(/\s+/g, " ").trim(); return t ? t.split(" ").length : 0; };
        const kids = [].slice.call(art.children), parts = [0]; let past = false;
        kids.forEach(k => { if (k === sec) past = true; if (past) return;
          if (k.classList.contains("vqr-box")) parts.push(0);
          else if (k.matches("section.lsn-sec") && !k.matches(".lsn-lead,.lsn-quiz")) parts[parts.length - 1] += words(k); });
        return { first: !!(quiz && (sec.compareDocumentPosition(quiz) & 4)), n: boxes.length,
          inSec: boxes.map(b => sec.contains(b)), adj: boxes.some(b => b.nextElementSibling && b.nextElementSibling.classList.contains("vqr-box")),
          prevOk: boxes.filter(b => !sec.contains(b)).every(b => b.parentNode === art && b.previousElementSibling.matches("section.lsn-sec:not(.lsn-lead)") && b.nextElementSibling.matches("section.lsn-sec:not(.lsn-video):not(.lsn-quiz)")),
          parts: parts };
      });
      for (const f of PICK) {
        const id = "dmt-" + (+f.match(/^dmt-(\d+)-(\d+)/)[1]) + "." + f.match(/^dmt-(\d+)-(\d+)/)[2], pi = pages.indexOf(f);
        for (const m of [3, 2, 1, 0]) {
          if (m === 2 && pi % 9) continue;                     /* 2 और 1 वीडियो: हर नौवाँ पाठ */
          if (m === 1 && pi % 9 !== 4) continue;
          mode = m;
          await page.goto(base + DMT + f, { waitUntil: "load" }); await page.waitForTimeout(m ? 450 : 250);
          const r = await probe();
          if (!r.first) bad.first.push(id + "/" + m);
          if (m === 0) { if (r.n) bad.zero.push(id); continue; }
          const okPlace = r.n === m && r.inSec.join() === Array.from({ length: m }, (_, i) => i === m - 1).join() && !r.adj && r.prevOk;
          if (!okPlace) (m === 3 ? bad.place : m === 2 ? bad.two : bad.one).push(id + ":" + JSON.stringify(r).slice(0, 120));
          if (m === 3) { const tot = r.parts.reduce((a, b) => a + b, 0), sh = Math.min.apply(null, r.parts) / tot; if (sh < minShare) { minShare = sh; minWho = id + " " + r.parts.join("/"); } if (sh < 0.12) bad.share.push(id + " " + r.parts.join("/")); }
        }
      }
      t(ALL + " (सूची हो या न हो): वीडियो-हिस्सा छोटे टेस्ट से पहले", bad.first.length === 0, bad.first.slice(0, 5).join(" "));
      t(ALL + ", सूची नहीं: कोई वीडियो-डिब्बा नहीं बना", bad.zero.length === 0, bad.zero.slice(0, 5).join(" "));
      t(ALL + ", 3 वीडियो: पहले दो पाठ के बीच (दो पाठ-हिस्सों के बीच, सटे नहीं), तीसरा वीडियो-हिस्से में", bad.place.length === 0, bad.place.slice(0, 3).join(" "));
      t(ALL + ", 3 वीडियो: पाठ लगभग बराबर हिस्सों में बँटा (हर हिस्सा कम से कम 12%) · सबसे छोटा " + Math.round(minShare * 100) + "% (" + minWho + ")", bad.share.length === 0, bad.share.slice(0, 5).join(" "));
      t("2 वीडियो (हर नौवाँ पाठ): पहला बीच में, दूसरा वीडियो-हिस्से में · 1 वीडियो: वीडियो-हिस्से में", bad.two.length === 0 && bad.one.length === 0, bad.two.concat(bad.one).slice(0, 3).join(" "));
      t(ALL + " में कोई JS-त्रुटि नहीं", errs.length === 0, errs.slice(0, 3).join(" "));
      await ctx.close();
    }

    /* ---- 12. laptop पर बाईं पाठ-सूची (course-toc) ---- */
    const tocFile = path.join(ROOT, "assets/toc/SE026.json");
    const chk = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_course_toc.js"), "--check"], { encoding: "utf8" });
    t("पाठ-सूची का data ताज़ा, दोनों कोर्स (build_course_toc.js --check)", chk.status === 0 && /✅ ताज़ा · SE026: /.test(chk.stdout) && /✅ ताज़ा · SE025: /.test(chk.stdout) && !/❌/.test(chk.stdout), (chk.stdout + chk.stderr).trim());
    const toc = JSON.parse(fs.readFileSync(process.env.CTOC_JSON_FILE || tocFile, "utf8"));
    const tocU = [].concat.apply([], toc.chapters.map(c => c.lessons.map(l => l.u)));
    t("पाठ-सूची: 9 खंड, 109 पाठ, हर पता असली पाठ-पन्ना, कोई पन्ना छूटा नहीं", toc.chapters.length === 9 && tocU.length === 109 && new Set(tocU).size === 109 &&
      pages.every(f => tocU.indexOf(DMT + f) >= 0) && tocU.every(u => fs.existsSync(path.join(ROOT, u))), toc.chapters.length + " " + tocU.length);
    const tocState = page => page.evaluate(() => {
      const a = document.getElementById("ctoc"), vis = e => !!(e && getComputedStyle(e).display !== "none" && e.getClientRects().length);   /* fixed बटन का offsetParent null होता है */
      const chs = [].slice.call(document.querySelectorAll(".ctoc-ch"));
      const cur = document.querySelector(".ctoc-cur");
      return { shown: vis(a), show: vis(document.querySelector(".ctoc-show")), n: chs.length,
        open: chs.map(c => vis(c.querySelector(".ctoc-list"))), exp: chs.map(c => c.querySelector(".ctoc-chbtn").getAttribute("aria-expanded")),
        cur: cur ? cur.getAttribute("href") : "", aria: cur ? cur.getAttribute("aria-current") : "", curVis: (() => { if (!cur || !vis(a)) return false; const r = cur.getBoundingClientRect(), q = a.getBoundingClientRect(); return r.top >= q.top && r.bottom <= q.bottom; })(),
        ok: [].map.call(document.querySelectorAll(".ctoc-ok"), e => e.parentNode.getAttribute("href")), sum: (document.querySelector(".ctoc-sum") || {}).textContent || "",
        lens: chs.map(c => c.querySelectorAll(".ctoc-ls").length), path: location.pathname,
        hideKey: (() => { try { return localStorage.getItem("acsTocHide"); } catch (e) { return "x"; } })() };
    });
    const chOf = u => toc.chapters.findIndex(c => c.lessons.some(l => l.u === u));
    o = await open(browser, base, L611, { json: null, init: { acs_learn_progress: JSON.stringify({ read: { [L101]: 1, [L210]: 1 } }) } }); await settle(o.page, 900);
    let ts = await tocState(o.page);
    t("laptop: बाईं पट्टी दिखी, 9 खंड, हर खंड में सही गिनती; ऊपर \"9 खंड · 109 पाठ\"", ts.shown && ts.n === 9 && ts.lens.join() === toc.chapters.map(c => c.lessons.length).join() && /^9 खंड · 109 पाठ · पढ़े: \d+$/.test(ts.sum), JSON.stringify(ts.lens) + " " + ts.sum);
    t("अभी का पाठ (6.11) रंग से चिह्नित (aria-current), पट्टी में दिखता हुआ", ts.cur === L611 && ts.aria === "page" && ts.curVis, ts.cur + " " + ts.curVis);
    t("सिर्फ़ अभी के पाठ का खंड (6) खुला, बाक़ी 8 बंद", ts.open.join() === toc.chapters.map((c, i) => i === chOf(L611)).join() && ts.exp.join() === toc.chapters.map((c, i) => String(i === chOf(L611))).join(), ts.open.join());
    t("पढ़े पाठों पर ✓ और ऊपर 'पढ़े: 2' (इसी computer की प्रगति)", ts.ok.sort().join() === [L101, L210].sort().join() && /9 खंड · 109 पाठ · पढ़े: 2/.test(ts.sum), ts.ok.join() + " | " + ts.sum);
    t("डिजिटल मित्र: पाठ-नंबर का खाना पहले जितना (42px; css v1.1 से नहीं बदला)", await o.page.evaluate(() => [].every.call(document.querySelectorAll("#ctoc .ctoc-ls"), a => {
      if (a.closest("ol").hidden) return true; const n = a.querySelector(".ctoc-n"), x = a.querySelector(".ctoc-t"); return Math.abs(x.getBoundingClientRect().left - n.getBoundingClientRect().left - 42) < 0.6; })), "");
    t("पन्ने में कोई JS-त्रुटि नहीं; पाठ-सूची का data एक बार उतरा", o.seen.errors.length === 0 && o.seen.toc === 1, o.seen.errors.join() + " toc=" + o.seen.toc);
    await o.page.click(".ctoc-ch:nth-child(1) .ctoc-chbtn"); await settle(o.page, 150); ts = await tocState(o.page);
    t("खंड-1 छुआ: उसके 8 पाठ खुले (aria-expanded true), खंड-6 भी खुला रहा", ts.open[0] && ts.exp[0] === "true" && ts.open[chOf(L611)], ts.open.join());
    await o.page.click(".ctoc-ch:nth-child(1) .ctoc-chbtn"); await settle(o.page, 150); ts = await tocState(o.page);
    t("खंड-1 दोबारा छुआ: बंद", !ts.open[0] && ts.exp[0] === "false", ts.open.join());
    const L104 = DMT + pages.filter(f => /^dmt-1-04-/.test(f))[0];
    await o.page.click(".ctoc-ch:nth-child(1) .ctoc-chbtn"); await settle(o.page, 150);
    await Promise.all([o.page.waitForNavigation({ waitUntil: "load" }), o.page.click(".ctoc-ls[href='" + L104 + "']")]); await settle(o.page, 900); ts = await tocState(o.page);
    t("पाठ 1.4 छुआ: वही पाठ दाईं ओर खुला, सूची में वही चिह्नित, खंड-1 खुला", ts.path === L104 && ts.cur === L104 && ts.open[0] && ts.open.filter(Boolean).length === 1, ts.path + " " + ts.open.join());
    const geo = () => o.page.evaluate(() => { const a = document.getElementById("ctoc"), m = document.querySelector("main"), vis = e => !!(e && getComputedStyle(e).display !== "none" && e.getClientRects().length);
      const ar = vis(a) ? a.getBoundingClientRect() : null, fl = [].map.call(document.querySelectorAll(".udy-float,#lsnBackHome"), e => e.getBoundingClientRect().left);
      const bad = [], small = [];
      if (vis(a)) { a.querySelectorAll("*").forEach(e => { if ([].some.call(e.childNodes, n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 16) bad.push(e.className + ":" + getComputedStyle(e).fontSize); });
        a.querySelectorAll(".ctoc-ls,.ctoc-chbtn,.ctoc-hide,.ctoc-course").forEach(e => { if (vis(e) && e.getBoundingClientRect().height < 44 && !e.matches(".ctoc-course")) small.push(e.className + ":" + e.getBoundingClientRect().height); }); }
      const hd = document.querySelector("header.acs-nav");
      return { ar: ar && { l: ar.left, r: ar.right, t: ar.top, b: ar.bottom }, ml: m.getBoundingClientRect().left, fl: fl, over: document.documentElement.scrollWidth - innerWidth,
        bad: bad, small: small, hb: hd ? hd.getBoundingClientRect().bottom : 0, vh: innerHeight }; });
    let g = await geo();
    t("पट्टी पाठ को नहीं ढकती: पाठ पट्टी के दाएँ से; आड़ा scroll नहीं", g.ar && g.ml >= g.ar.r - 1 && g.over <= 0, JSON.stringify(g));
    t("तैरते बटन (⬆, ↩ मेरा पैनल) पट्टी के दाएँ, पाठ-नाम नहीं ढकते", g.fl.length >= 2 && g.fl.every(x => x >= g.ar.r), JSON.stringify(g.fl));
    t("पट्टी के सब अक्षर 16px या बड़े; पाठ/खंड/छिपाएँ बटन छूने लायक़ (44px)", g.bad.length === 0 && g.small.length === 0, g.bad.concat(g.small).slice(0, 5).join(" "));
    /* उलटी जाँच से पकड़ा (25-Nov): खंड-1 के सब पाठ-नाम दो पंक्ति के हैं, इसलिए छोटा बटन छिप जाता था; अब सब 9 खंड खोलकर सब 109 कड़ियाँ नापो */
    await o.page.$$eval(".ctoc-chbtn[aria-expanded='false']", bs => bs.forEach(b => b.click())); await settle(o.page, 200);
    const all109 = await o.page.evaluate(() => { const ls = [].slice.call(document.querySelectorAll("#ctoc .ctoc-ls")), small = [], bad = [];
      ls.forEach(a => { const r = a.getBoundingClientRect(); if (!r.height) bad.push(a.getAttribute("href")); else if (r.height < 44) small.push(a.textContent.slice(0, 20) + ":" + Math.round(r.height)); });
      return { n: ls.length, small: small, bad: bad }; });
    t("सब 9 खंड खोले: सब 109 पाठ-कड़ियाँ दिखीं, हर एक छूने लायक़ (44px)", all109.n === 109 && !all109.bad.length && !all109.small.length, JSON.stringify(all109).slice(0, 200));
    await o.page.evaluate(() => document.querySelector("section.lsn-quiz").scrollIntoView()); await settle(o.page, 300); g = await geo();
    t("पन्ना टेस्ट तक खिसका: पट्टी ऊपर की नीली पट्टी के ठीक नीचे टिकी, स्क्रीन के नीचे तक", g.ar && Math.abs(g.ar.t - g.hb) <= 2 && Math.abs(g.ar.b - g.vh) <= 2, JSON.stringify(g.ar) + " hb=" + g.hb);
    await o.page.click(".ctoc-hide"); await settle(o.page, 150); ts = await tocState(o.page);
    t("'◀ छिपाएँ': पट्टी छिपी, '📚 पाठ-सूची ▶' बटन दिखा, पसंद याद", !ts.shown && ts.show && ts.hideKey === "1", JSON.stringify(ts).slice(0, 120));
    g = await geo();
    t("पट्टी छिपी: तैरते बटन फिर बाएँ किनारे पर", g.fl.every(x => x < 40), JSON.stringify(g.fl));
    await o.page.reload({ waitUntil: "load" }); await settle(o.page, 900); ts = await tocState(o.page);
    t("दोबारा खोलने पर भी छिपी रही", !ts.shown && ts.show, "");
    await o.page.click(".ctoc-show"); await settle(o.page, 150); ts = await tocState(o.page);
    t("'📚 पाठ-सूची ▶': पट्टी लौटी, पसंद याद (0)", ts.shown && !ts.show && ts.hideKey === "0", "");
    await o.ctx.close();
    for (const [nm, dev] of [["laptop 1024", { viewport: { width: 1024, height: 700 } }], ["बड़ी स्क्रीन 1920", { viewport: { width: 1920, height: 1080 } }]]) {
      o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE) }, dev); await settle(o.page, 900); g = await geo();
      t(nm + ": पट्टी दिखी, पाठ उसके दाएँ, आड़ा scroll नहीं", g.ar && g.ml >= g.ar.r - 1 && g.over <= 0, JSON.stringify(g).slice(0, 160));
      await o.ctx.close();
    }
    o = await open(browser, base, L611, { json: null }, PHONE); await settle(o.page, 900); ts = await tocState(o.page);
    t("फ़ोन: पट्टी नहीं, पाठ-सूची का data उतरा ही नहीं (कम data)", !ts.shown && o.seen.toc === 0 && o.seen.errors.length === 0, "toc=" + o.seen.toc);
    await o.ctx.close();
    o = await open(browser, base, L611, { json: null }, { viewport: { width: 800, height: 900 } }); await settle(o.page, 700);
    t("छोटी खिड़की (800): पट्टी नहीं, data नहीं", !(await tocState(o.page)).shown && o.seen.toc === 0, "");
    await o.page.setViewportSize({ width: 1280, height: 900 }); await settle(o.page, 900); ts = await tocState(o.page);
    t("खिड़की चौड़ी की (1280): पट्टी अपने-आप आई", ts.shown && ts.cur === L611 && o.seen.toc === 1, "toc=" + o.seen.toc);
    await o.ctx.close();
    const tocBad = [["data नहीं (404)", null], ["टूटा data", "{bad"], ["यह पाठ data में नहीं", { chapters: [{ name: "x", lessons: [{ n: "1.1", t: "y", u: L101 }] }] }],
      ["ख़तरनाक पता", { chapters: [{ name: "x", lessons: [{ n: "6.11", t: "y", u: L611 }, { n: "1", t: "z", u: "javascript:alert(1)" }] }] }],
      ["दूसरे कोर्स का पता", { chapters: [{ name: "x", lessons: [{ n: "6.11", t: "y", u: L611 }, { n: "1", t: "z", u: WLD }] }] }]];
    for (const [nm, bodyT] of tocBad) {
      o = await open(browser, base, L611, { json: null, toc: bodyT }); await settle(o.page, 900);
      const r = await o.page.evaluate(() => ({ aside: !!document.getElementById("ctoc"), lay: !!document.querySelector(".ctoc-lay"), main: !!document.querySelector("main article") }));
      t("पाठ-सूची " + nm + ": पट्टी नहीं, पाठ पहले जैसा, कोई JS-त्रुटि नहीं", !r.aside && !r.lay && r.main && o.seen.errors.length === 0, JSON.stringify(r) + o.seen.errors.join());
      await o.ctx.close();
    }
    o = await open(browser, base, L611, { json: null, toc: { title: "<img src=x onerror=window.__t=1>", intro: DMT, chapters: [{ name: "<b>खंड</b>", lessons: [{ n: "6.11", t: "<img src=x onerror=window.__t=2>", u: L611 }] }] } }); await settle(o.page, 900);
    t("data में HTML: सिर्फ़ अक्षर बने, कोड नहीं चला", (await o.page.evaluate(() => !!document.getElementById("ctoc") && !document.querySelector("#ctoc img,#ctoc b") && window.__t === undefined)), "");
    await o.ctx.close();
    for (const [u, nm] of [[INTRO, "डिजिटल मित्र परिचय-पन्ना"], [KTH, "कैथी लिपि पाठ"]]) {   /* v2.3: वेल्डिंग/टू-व्हीलर अब पट्टी वाले */
      o = await open(browser, base, u, { json: null }); await settle(o.page, 700);
      t(nm + " (laptop): पट्टी नहीं, पाठ-सूची की फ़ाइल उतरी ही नहीं", !(await o.page.$("#ctoc")) && o.seen.toc === 0 && (nm === "डिजिटल मित्र परिचय-पन्ना" ? true : o.seen.tocJs === 0) && o.seen.errors.length === 0, "tocJs=" + o.seen.tocJs);
      await o.ctx.close();
    }
    const artTxt = async (dev, tocOn) => { const x = await open(browser, base, L611, { json: null, toc: tocOn ? undefined : null }, dev); await settle(x.page, 900);
      const r = await x.page.evaluate(() => document.querySelector("article").textContent.replace(/\s+/g, " ").trim()); await x.ctx.close(); return r; };
    t("पट्टी आने से पाठ का एक भी अक्षर नहीं बदला", (await artTxt(null, true)) === (await artTxt(null, false)), "");

    /* ---- 8. (v2.1) पहला कोड: पायथन (SE025): ऊपर के 4, पाठ के बीच; (v2.2) laptop पर बाईं पाठ-सूची भी ---- */
    const PLL = (lid, items, over) => list(lid, items, Object.assign({ course_id: "SE025" }, over || {}));
    /* पायथन के पाठों की अपनी पुरानी पंक्ति (वहाँ ":" की जगह "—"); player उसे छूता नहीं */
    const PL_ORIG = (fs.readFileSync(path.join(ROOT, PL131), "utf8").match(/<section class="lsn-sec lsn-video">\s*<h2>[^<]*<\/h2>\s*<p>([^<]*)<\/p>/) || [])[1];
    o = await open(browser, base, PL131, { json: null }); await settle(o.page); s = await state(o.page);
    t("पायथन, सूची नहीं (404): player चला, पन्ना वैसा ही, YouTube-खोज बटन बचा", s.ran && !s.box && s.cards.length === 0 && s.intro === PL_ORIG && !!PL_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120) + o.seen.errors.join());
    t("पायथन: सूची का पता /assets/vqr/SE025/pl0-131.json?d=आज", o.seen.json.length === 1 && /^\/assets\/vqr\/SE025\/pl0-131\.json\?d=\d{4}-\d{2}-\d{2}$/.test(o.seen.json[0]), o.seen.json.join());
    t("पायथन laptop: बाईं पाठ-सूची की फ़ाइलें एक-एक बार उतरीं, पट्टी बनी", o.seen.tocJs === 1 && o.seen.toc === 1 && !!(await o.page.$("#ctoc")), "tocJs=" + o.seen.tocJs + " toc=" + o.seen.toc);
    await o.ctx.close();
    for (const n of [1, 3, 4, 5]) {
      o = await open(browser, base, PL131, { json: PLL("pl0-131", FIVE.slice(0, n), { show: 9 }) }); await settle(o.page); s = await state(o.page);
      const want = Math.min(n, 4), sl = s.slots;
      t("पायथन, " + n + " वीडियो की सूची: " + want + " कार्ड (ऊपर के 4 से ज़्यादा कभी नहीं), क्रम वही", s.cards.length === want && s.cards.join() === FIVE.slice(0, want).map(x => x.id).join(), s.cards.join());
      t("पायथन, " + n + " वीडियो: " + want + " डिब्बे, गिनती " + Array.from({ length: want }, (_, i) => (i + 1) + "/" + want).join(" "), s.nbox === want && sl.every(x => x.cards.length === 1) && labs(s) === Array.from({ length: want }, (_, i) => (i + 1) + " / " + want).join(","), labs(s));
      t("पायथन, " + n + " वीडियो: पहले " + (want - 1) + " पाठ के बीच (दो पाठ-हिस्सों के बीच), आख़िरी वीडियो-हिस्से में", sl.slice(0, -1).every(x => !x.inSec && x.inArt && x.mid && /lsn-sec/.test(x.prev) && /lsn-sec/.test(x.next) && !/lsn-video/.test(x.prev) && !/lsn-video/.test(x.next)) && sl[sl.length - 1].inSec && !sl[sl.length - 1].mid, JSON.stringify(sl.map(x => [x.inSec, x.mid, x.prev, x.next])));
      t("पायथन, " + n + " वीडियो: कोई JS-त्रुटि नहीं, पुरानी 👍👎 पट्टी चलती रही", o.seen.errors.length === 0 && s.react, o.seen.errors.join());
      await o.ctx.close();
    }
    for (const [name, json] of [["डिजिटल मित्र (SE026) की सूची", list("pl0-131", FIVE)], ["दूसरे पाठ की सूची", PLL("pl0-132", FIVE)], ["पुरानी सूची", PLL("pl0-131", FIVE, { expires_on: "2020-01-01" })]]) {
      o = await open(browser, base, PL131, { json: json }); await settle(o.page); s = await state(o.page);
      t("पायथन, " + name + ": पन्ना वैसा ही", s.ran && !s.box && s.cards.length === 0 && s.intro === PL_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120));
      await o.ctx.close();
    }
    o = await open(browser, base, PL001, { json: PLL("pl0-001", FIVE) }, PHONE); await settle(o.page, 900); s = await state(o.page);
    t("पायथन पाठ-1, फ़ोन: 4 वीडियो, पाठ-सूची नहीं, आड़ा scroll नहीं", s.cards.length === 4 && o.seen.toc === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && o.seen.errors.length === 0, s.cards.length + "");
    await o.ctx.close();

    /* ---- 13. (v2.2) पायथन की बाईं पाठ-सूची ---- */
    const toc25 = JSON.parse(fs.readFileSync(process.env.CTOC_JSON25_FILE || path.join(ROOT, "assets/toc/SE025.json"), "utf8"));
    const u25 = [].concat.apply([], toc25.chapters.map(c => c.lessons.map(l => l.u)));
    const parts25 = JSON.parse(fs.readFileSync(path.join(ROOT, "generator/data/pl0_parts.json"), "utf8"));
    t("पायथन की पाठ-सूची: 24 हिस्से, 218 पाठ (1 से 218 क्रम से), हर पाठ-पन्ना उसमें, हर पता असली; हिस्सों की सीमा pl0_parts.json जैसी",
      toc25.chapters.length === 24 && u25.length === 218 && new Set(u25).size === 218 && plPages.every(f => u25.indexOf("/courses/hi/first-code/" + f) >= 0) &&
      u25.every(u => fs.existsSync(path.join(ROOT, u))) && [].concat.apply([], toc25.chapters.map(c => c.lessons.map(l => l.n))).join() === Array.from({ length: 218 }, (_, i) => String(i + 1)).join() &&
      toc25.unit === "हिस्सा" && toc25.units === "हिस्से" && parts25.length === 24 && toc25.chapters.every((c, i) => c.name === "हिस्सा-" + parts25[i].n + ": " + parts25[i].name && +c.lessons[0].n === parts25[i].from && +c.lessons[c.lessons.length - 1].n === parts25[i].to),
      toc25.chapters.length + " " + u25.length);
    const ch25 = u => toc25.chapters.findIndex(c => c.lessons.some(l => l.u === u));
    o = await open(browser, base, PL131, { json: PLL("pl0-131", FIVE), init: { acs_learn_progress: JSON.stringify({ read: { [PL001]: 1 } }) } }); await settle(o.page, 900);
    ts = await tocState(o.page); s = await state(o.page);
    t("पायथन laptop: पट्टी दिखी, 24 हिस्से, हर हिस्से में सही गिनती; ऊपर \"24 हिस्से · 218 पाठ · पढ़े: 1\"", ts.shown && ts.n === 24 && ts.lens.join() === toc25.chapters.map(c => c.lessons.length).join() && ts.sum === "24 हिस्से · 218 पाठ · पढ़े: 1", ts.sum + " " + ts.n);
    t("पायथन laptop: अभी का पाठ (131) रंग से, उसी का हिस्सा (16) खुला, बाक़ी 23 बंद, पट्टी में दिखा", ts.cur === PL131 && ts.aria === "page" && ts.curVis && ch25(PL131) === 15 &&
      ts.open.join() === toc25.chapters.map((c, i) => i === 15).join() && ts.exp.join() === toc25.chapters.map((c, i) => String(i === 15)).join(), ts.cur + " " + ts.open.indexOf(true));
    t("पायथन laptop: पढ़े पाठ (1) पर ✓, बस उसी पर", ts.ok.join() === PL001, ts.ok.join());
    const lay25 = await o.page.evaluate(() => { const A = document.getElementById("ctoc"), a = A ? A.getBoundingClientRect() : { right: 1e9 }, cs = [].slice.call(document.querySelectorAll(".vqr-card"));
      return { over: document.documentElement.scrollWidth - innerWidth, n: cs.length, right: cs.every(c => c.getBoundingClientRect().left >= a.right - 1) }; });
    t("पायथन laptop: 4 वीडियो पट्टी के साथ, सब पट्टी के दाएँ, आड़ा scroll नहीं, कोई JS-त्रुटि नहीं", s.cards.length === 4 && lay25.n === 4 && lay25.right && lay25.over <= 0 && o.seen.errors.length === 0, JSON.stringify(lay25) + o.seen.errors.join());
    await o.page.click(".ctoc-ch:nth-child(1) .ctoc-chbtn"); await settle(o.page, 150); ts = await tocState(o.page);
    t("पायथन: हिस्सा-1 छुआ तो खुला (9 पाठ), हिस्सा-16 भी खुला रहा", ts.open[0] === true && ts.open[15] === true && ts.lens[0] === 9, ts.open.slice(0, 1) + "/" + ts.open[15]);
    await Promise.all([o.page.waitForNavigation({ waitUntil: "load" }), o.page.click(".ctoc-ls[href='" + PL001 + "']")]); await settle(o.page, 900); ts = await tocState(o.page);
    t("पायथन: पट्टी से पाठ 1 छुआ तो पाठ 1 खुला; अब हिस्सा-1 खुला, बाक़ी बंद, पाठ 1 रंग से", ts.path === PL001 && ts.cur === PL001 && ts.open.join() === toc25.chapters.map((c, i) => i === 0).join(), ts.path);
    await o.ctx.close();
    o = await open(browser, base, PL131, { json: null }, { viewport: { width: 1024, height: 700 } }); await settle(o.page, 900); ts = await tocState(o.page);
    t("पायथन, laptop 1024: पट्टी दिखी, आड़ा scroll नहीं", ts.shown && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, "");
    await o.ctx.close();
    o = await open(browser, base, L611, { json: list("dmt-6.11", FIVE) }); await settle(o.page); s = await state(o.page);
    t("डिजिटल मित्र में अब भी ऊपर के 3 ही", s.cards.length === 3 && s.cards.join() === [G(1), G(2), G(3)].join(), s.cards.join());
    await o.ctx.close();


    /* ---- 15. (v2.4) DCA (PJ016): player v1.3, ऊपर के 3; 3-बटन पंक्ति; फ़ोटो की जगह ---- */
    const dcDir = path.join(ROOT, "courses/hi/digital/dca");
    const dcPages = fs.readdirSync(dcDir).filter(f => /^dca-\d{3}-[a-z0-9-]+\.html$/.test(f));
    const dcIds = dcPages.map(f => "dca-" + f.slice(4, 7));
    const dcMdDir = path.join(ROOT, "generator/data/dca_vqr_md");
    const dcMd = fs.existsSync(dcMdDir) ? fs.readdirSync(dcMdDir).filter(f => /\.md$/.test(f)).map(f => (fs.readFileSync(path.join(dcMdDir, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]) : [];
    const dcChk = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_dca_vqr_md.js"), "--check"], { encoding: "utf8" });
    t("DCA: 498 पाठ-पन्ने, हर पते से बना पाठ-ID रोबोट के 498 पाठ-ID से मिलता है; खोज-फ़ाइलें बिलकुल वैसी जैसी बनीं",
      dcPages.length === 498 && new Set(dcIds).size === 498 && dcMd.length === 498 && dcIds.every(x => dcMd.indexOf(x) >= 0) && dcChk.status === 0, dcPages.length + "/" + dcMd.length + " " + (dcChk.stdout || "").trim());
    const dcH = dcPages.map(f => fs.readFileSync(path.join(dcDir, f), "utf8"));
    t("DCA: हर पाठ में वीडियो-हिस्सा, course-lesson.js और course-progress.js (छोटा टेस्ट वहीं से)",
      dcH.every(h => h.indexOf('<section class="lsn-sec lsn-video">') >= 0 && h.indexOf('<script src="/assets/course-lesson.js" defer></script>') >= 0 && h.indexOf('<script src="/assets/course-progress.js" defer></script>') >= 0));
    t("DCA: हर पाठ में 3-बटन पंक्ति (सुनो | परिचय | सभी पाठ), पुराना अलग डिब्बा कहीं नहीं",
      dcH.every(h => /<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो<\/button><a class="lsn-toolbtn" href="\.\/">📖 कोर्स-परिचय<\/a><details class="lsn-jump"><summary>📚 सभी पाठ<\/summary>/.test(h) &&
        h.indexOf("इस खंड के सब पाठ") < 0 && (h.match(/class="lsn-jump"/g) || []).length === 1 && (h.match(/<span class="lsn-jumpcur">/g) || []).length === 1));
    const dcImg = fs.existsSync(path.join(dcDir, "img")) ? fs.readdirSync(path.join(dcDir, "img")).filter(f => /^dca-\d{3}\.webp$/.test(f)) : [];
    t("DCA: पाठ-फ़ोटो सिर्फ़ जहाँ फ़ाइल है (अभी " + dcImg.length + "); टूटी तस्वीर कहीं नहीं",
      dcPages.every((f, i) => { const want = dcImg.indexOf("dca-" + f.slice(4, 7) + ".webp") >= 0; return want === (dcH[i].indexOf('<img class="lsn-photo" src="img/dca-' + f.slice(4, 7) + '.webp"') >= 0) && (dcH[i].match(/class="lsn-photo"/g) || []).length === (want ? 1 : 0); }), dcImg.length + "");
    /* v2.4 (01-Dec, दूसरा रूप): कोर्स-घर का hero-चित्र (Founder का भेजा) */
    const dcIdx = fs.readFileSync(path.join(dcDir, "index.html"), "utf8"), heroB = fs.existsSync(path.join(dcDir, "img", "dca-hero.webp")) ? fs.readFileSync(path.join(dcDir, "img", "dca-hero.webp")) : null;
    const heroWH = heroB && heroB.slice(12, 16).toString() === "VP8 " ? [heroB.readUInt16LE(26) & 0x3fff, heroB.readUInt16LE(28) & 0x3fff] : [0, 0];
    t("DCA कोर्स-घर: hero-चित्र img/dca-hero.webp असली WEBP, 1200×675, 200 KB से कम; पन्ने में ठीक एक बार, नाप लिखा (पन्ना न कूदे), alt में वर्णन, न खुले तो हटे",
      !!heroB && heroB.length < 200 * 1024 && heroB.slice(0, 4).toString() === "RIFF" && heroB.slice(8, 12).toString() === "WEBP" && heroWH.join("x") === "1200x675" &&
      (dcIdx.match(/src="img\/dca-hero\.webp"/g) || []).length === 1 && /<img src="img\/dca-hero\.webp" width="1200" height="675" alt="[^"]{10,}" onerror="this\.remove\(\)"/.test(dcIdx),
      heroB ? heroB.length + " bytes, " + heroWH.join("x") : "फ़ाइल नहीं");
    let dre = /^$NAHIN/;
    try { dre = new RegExp((cl.match(/var dca=\/(\^\\\/courses\\\/hi\\\/digital\\\/dca[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { dre = /^$NAHIN/; }
    const allH = [];
    (function walk(d, rel) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => { if (e.name[0] === "." || e.name === "node_modules") return;
      const r = rel + "/" + e.name; if (e.isDirectory()) walk(path.join(d, e.name), r); else if (/\.html$/.test(e.name)) allH.push(r); }); })(ROOT, "");
    const dhit = allH.filter(u => dre.test(u));
    t("loader का DCA-नियम सिर्फ़ इन 498 पाठ-पतों पर (परिचय और यह-कोर्स-क्यों पर नहीं); दूसरे कोर्सों से कोई साझा नहीं",
      dhit.length === 498 && dhit.every(u => /^\/courses\/hi\/digital\/dca\/dca-\d{3}-/.test(u)) && !dhit.some(u => /digital-mitra-basic|first-code/.test(u)), dhit.length + "");
    t("loader और player का पता-नियम एक (DCA; ऊपर के 3)", pl.indexOf("{ re: /^\\/courses\\/hi\\/digital\\/dca\\/dca-(\\d{3})-[a-z0-9-]+\\.html$/, id: \"PJ016\", show: 3,") >= 0 && String(dre) === "/^\\/courses\\/hi\\/digital\\/dca\\/dca-\\d{3}-[a-z0-9-]+\\.html$/");
    const DCL = (lid, items, over) => list(lid, items, Object.assign({ course_id: "PJ016" }, over || {}));
    const DC_ORIG = (fs.readFileSync(path.join(ROOT, DC250), "utf8").match(/<section class="lsn-sec lsn-video">\s*<h2>[^<]*<\/h2>\s*<p>([^<]*)<\/p>/) || [])[1];
    const dcState = page => page.evaluate(() => { const sec = document.querySelector("section.lsn-video"), q = document.querySelector("section.msh-quiz");
      return { quiz: !!q, nq: q ? q.querySelectorAll(".msh-qq").length : 0, vidFirst: !!(sec && q && (sec.compareDocumentPosition(q) & 4)) }; });
    o = await open(browser, base, DC250, { json: null }); await settle(o.page, 900); s = await state(o.page); let dq = await dcState(o.page);
    t("DCA, सूची नहीं (404): player चला, पन्ना वैसा ही, YouTube-खोज बटन बचा", s.ran && !s.box && s.cards.length === 0 && s.intro === DC_ORIG && !!DC_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120) + o.seen.errors.join());
    t("DCA: सूची का पता /assets/vqr/PJ016/dca-250.json?d=आज", o.seen.json.length === 1 && /^\/assets\/vqr\/PJ016\/dca-250\.json\?d=\d{4}-\d{2}-\d{2}$/.test(o.seen.json[0]), o.seen.json.join());
    await o.ctx.close();
    for (const n of [1, 3, 5]) {
      o = await open(browser, base, DC250, { json: DCL("dca-250", FIVE.slice(0, n), { show: 9 }) }); await settle(o.page, 900); s = await state(o.page); dq = await dcState(o.page);
      const want = Math.min(n, 3), sl = s.slots;
      t("DCA, " + n + " वीडियो की सूची: " + want + " कार्ड (ऊपर के 3 से ज़्यादा कभी नहीं), क्रम वही, गिनती " + Array.from({ length: want }, (_, i) => (i + 1) + "/" + want).join(" "),
        s.cards.length === want && s.cards.join() === FIVE.slice(0, want).map(x => x.id).join() && s.nbox === want && labs(s) === Array.from({ length: want }, (_, i) => (i + 1) + " / " + want).join(","), s.cards.join() + " " + labs(s));
      t("DCA, " + n + " वीडियो: पहले " + (want - 1) + " पाठ के बीच, आख़िरी वीडियो-हिस्से में; वीडियो-हिस्सा छोटे टेस्ट (5 प्रश्न) से पहले; कोई JS-त्रुटि नहीं",
        sl.slice(0, -1).every(x => !x.inSec && x.inArt && x.mid && /lsn-sec/.test(x.prev) && /lsn-sec/.test(x.next)) && sl[sl.length - 1].inSec && dq.quiz && dq.nq === 5 && dq.vidFirst && o.seen.errors.length === 0 && s.react,
        JSON.stringify(dq) + o.seen.errors.join());
      await o.ctx.close();
    }
    for (const [name, json] of [["डिजिटल मित्र (SE026) की सूची", list("dca-250", FIVE)], ["पायथन (SE025) की सूची", list("dca-250", FIVE, { course_id: "SE025" })], ["दूसरे पाठ की सूची", DCL("dca-251", FIVE)], ["पुरानी सूची", DCL("dca-250", FIVE, { expires_on: "2020-01-01" })]]) {
      o = await open(browser, base, DC250, { json: json }); await settle(o.page); s = await state(o.page);
      t("DCA, " + name + ": पन्ना वैसा ही", s.ran && !s.box && s.cards.length === 0 && s.intro === DC_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120));
      await o.ctx.close();
    }
    o = await open(browser, base, DC001, { json: DCL("dca-001", FIVE) }, PHONE); await settle(o.page, 900); s = await state(o.page);
    const dcT3 = await o.page.evaluate(() => { const r = document.querySelector(".lsn-tools3"), b = r && [].slice.call(r.children).map(x => x.getBoundingClientRect());
      return b && b.length === 3 ? { one: Math.abs(b[0].top - b[1].top) < 6 && Math.abs(b[1].top - b[2].top) < 6, l: b[0].left, r: innerWidth - b[2].right } : null; });
    t("DCA पाठ-1, फ़ोन: 3 वीडियो, पाठ-सूची नहीं, आड़ा scroll नहीं, 3 बटन एक पंक्ति में", s.cards.length === 3 && o.seen.toc === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && !!dcT3 && dcT3.one && o.seen.errors.length === 0, s.cards.length + " " + JSON.stringify(dcT3));
    await o.page.click(".lsn-tools3 .lsn-jump summary"); await settle(o.page, 300);
    const dj = await o.page.evaluate(() => { const l = document.querySelector(".lsn-tools3 .lsn-jumplist"), b = l && l.getBoundingClientRect(); return l ? { vis: b.width > 0 && b.height > 0, inside: b.left >= 0 && b.right <= innerWidth + 1, cur: (l.querySelector(".lsn-jumpcur") || {}).textContent, n: l.querySelectorAll("a").length } : null; });
    t("DCA फ़ोन: \"सभी पाठ\" छूने पर सूची खुली, स्क्रीन के भीतर, अभी का पाठ रंग से, खंड-1 के पाठ + पूरी सूची की कड़ी", !!dj && dj.vis && dj.inside && dj.cur === "पाठ-1 (यही)" && dj.n === 25, JSON.stringify(dj));
    await o.ctx.close();

    /* ---- 16. (v2.5) ई-कॉमर्स (SE009): player v1.4, ऊपर के 3; 3-बटन पंक्ति; फ़ोटो की जगह; कोर्स-घर ---- */
    const ecDir = path.join(ROOT, "courses/hi/digital/ecom");
    const ecPages = fs.readdirSync(ecDir).filter(f => /^ecm-\d{3}-[a-z0-9-]+\.html$/.test(f));
    const ecIds = ecPages.map(f => "ecm-" + f.slice(4, 7));
    const ecMdDir = path.join(ROOT, "generator/data/ecom_vqr_md");
    const ecMd = fs.existsSync(ecMdDir) ? fs.readdirSync(ecMdDir).filter(f => /\.md$/.test(f)).map(f => (fs.readFileSync(path.join(ecMdDir, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]) : [];
    const ecChk = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_ecom_vqr_md.js"), "--check"], { encoding: "utf8" });
    t("ई-कॉमर्स: 326 पाठ-पन्ने, हर पते से बना पाठ-ID रोबोट के 326 पाठ-ID से मिलता है; खोज-फ़ाइलें बिलकुल वैसी जैसी बनीं",
      ecPages.length === 326 && new Set(ecIds).size === 326 && ecMd.length === 326 && ecIds.every(x => ecMd.indexOf(x) >= 0) && ecChk.status === 0, ecPages.length + "/" + ecMd.length + " " + (ecChk.stdout || "").trim());
    const ecH = ecPages.map(f => fs.readFileSync(path.join(ecDir, f), "utf8"));
    t("ई-कॉमर्स: हर पाठ में वीडियो-हिस्सा, course-lesson.js और ecom-progress.js (अभ्यास-प्रश्न वहीं से)",
      ecH.every(h => h.indexOf('<section class="lsn-sec lsn-video">') >= 0 && h.indexOf('<script src="/assets/course-lesson.js" defer></script>') >= 0 && h.indexOf('<script src="/assets/ecom-progress.js" defer></script>') >= 0));
    t("ई-कॉमर्स: हर पाठ में 3-बटन पंक्ति (सुनो | परिचय | सभी पाठ), एक ही सूची, अभी का पाठ एक बार",
      ecH.every(h => /<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो<\/button><a class="lsn-toolbtn" href="\.\/">📖 कोर्स-परिचय<\/a><details class="lsn-jump"><summary>📚 सभी पाठ<\/summary>/.test(h) &&
        (h.match(/class="lsn-jump"/g) || []).length === 1 && (h.match(/<span class="lsn-jumpcur">/g) || []).length === 1));
    t("ई-कॉमर्स: वीडियो-हिस्से के नए वाक्य में लंबा डैश नहीं",
      ecH.every(h => { const m = h.match(/<section class="lsn-sec lsn-video">[\s\S]*?<\/section>/); return !!m && m[0].indexOf("—") < 0 && m[0].indexOf("तब तक दो जीवित रास्ते:") >= 0; }));
    const ecImg = fs.existsSync(path.join(ecDir, "img")) ? fs.readdirSync(path.join(ecDir, "img")).filter(f => /^ecm-\d{3}\.webp$/.test(f)) : [];
    t("ई-कॉमर्स: पाठ-फ़ोटो सिर्फ़ जहाँ फ़ाइल है (अभी " + ecImg.length + "); टूटी तस्वीर कहीं नहीं",
      ecPages.every((f, i) => { const want = ecImg.indexOf("ecm-" + f.slice(4, 7) + ".webp") >= 0; return want === (ecH[i].indexOf('<img class="lsn-photo" src="img/ecm-' + f.slice(4, 7) + '.webp"') >= 0) && (ecH[i].match(/class="lsn-photo"/g) || []).length === (want ? 1 : 0); }), ecImg.length + "");
    const ecIdx = fs.readFileSync(path.join(ecDir, "index.html"), "utf8"), ecHero = fs.existsSync(path.join(ecDir, "img", "ecom-hero.webp"));
    const ecCert = (fs.readFileSync(path.join(ROOT, "assets/courses_data.js"), "utf8").match(/"id": "SE009"[\s\S]*?"cert_hi": "([^"]+)"/) || [])[1];
    t("ई-कॉमर्स कोर्स-घर: hero-चित्र " + (ecHero ? "ठीक एक बार" : "की फ़ाइल नहीं, तो टैग भी नहीं") + "; प्रमाणपत्र-नमूना, फ़ीस-सारणी; प्रमाणपत्र का नाम courses_data से («" + ecCert + "»); नए हिस्से में लंबा डैश नहीं",
      (ecHero ? (ecIdx.match(/src="img\/ecom-hero\.webp"/g) || []).length === 1 : ecIdx.indexOf("ecom-hero.webp") < 0) && !!ecCert && ecIdx.indexOf(ecCert) >= 0 &&
      ecIdx.indexOf('id="ecom-fees"') >= 0 && /<svg[^>]*>[\s\S]*?नमूना[\s\S]*?<\/svg>/.test(ecIdx) && ecIdx.indexOf("डिप्लोमा कब") < 0 && ecIdx.indexOf("kyon.html") < 0, ecCert + "");
    const ecHB = ecHero ? fs.readFileSync(path.join(ecDir, "img", "ecom-hero.webp")) : null;
    const ecWH = ecHB && ecHB.slice(12, 16).toString() === "VP8 " ? [ecHB.readUInt16LE(26) & 0x3fff, ecHB.readUInt16LE(28) & 0x3fff] : [0, 0];
    t("ई-कॉमर्स कोर्स-घर (v2.6): hero-चित्र img/ecom-hero.webp असली WEBP, 1200×675, 200 KB से कम; पन्ने में ठीक एक बार, नाप लिखा (पन्ना न कूदे), alt में वर्णन, न खुले तो हटे",
      !!ecHB && ecHB.length < 200 * 1024 && ecHB.slice(0, 4).toString() === "RIFF" && ecHB.slice(8, 12).toString() === "WEBP" && ecWH.join("x") === "1200x675" &&
      (ecIdx.match(/src="img\/ecom-hero\.webp"/g) || []).length === 1 && /<img src="img\/ecom-hero\.webp" width="1200" height="675" alt="[^"]{10,}" onerror="this\.remove\(\)"/.test(ecIdx),
      ecHB ? ecHB.length + " bytes, " + ecWH.join("x") : "फ़ाइल नहीं");
    let ere = /^$NAHIN/;
    try { ere = new RegExp((cl.match(/var ecm=\/(\^\\\/courses\\\/hi\\\/digital\\\/ecom[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { ere = /^$NAHIN/; }
    const ehit = allH.filter(u => ere.test(u));
    t("loader का ई-कॉमर्स-नियम सिर्फ़ इन 326 पाठ-पतों पर (कोर्स-घर पर नहीं); दूसरे कोर्सों से कोई साझा नहीं",
      ehit.length === 326 && ehit.every(u => /^\/courses\/hi\/digital\/ecom\/ecm-\d{3}-/.test(u)) && !ehit.some(u => /digital-mitra-basic|first-code|\/dca\//.test(u)) && !allH.some(u => dre.test(u) && ere.test(u)), ehit.length + "");
    t("loader और player का पता-नियम एक (ई-कॉमर्स; ऊपर के 3)", pl.indexOf("{ re: /^\\/courses\\/hi\\/digital\\/ecom\\/ecm-(\\d{3})-[a-z0-9-]+\\.html$/, id: \"SE009\", show: 3,") >= 0 && String(ere) === "/^\\/courses\\/hi\\/digital\\/ecom\\/ecm-\\d{3}-[a-z0-9-]+\\.html$/");
    const ECL = (lid, items, over) => list(lid, items, Object.assign({ course_id: "SE009" }, over || {}));
    const EC_ORIG = (fs.readFileSync(path.join(ROOT, EC150), "utf8").match(/<section class="lsn-sec lsn-video">\s*<h2>[^<]*<\/h2>\s*<p>([^<]*)<\/p>/) || [])[1];
    const ecState = page => page.evaluate(() => { const sec = document.querySelector("section.lsn-video"), q = document.querySelector("section.ecm-quiz");
      return { quiz: !!q, nq: q ? q.querySelectorAll(".ecm-qq").length : 0, vidFirst: !!(sec && q && (sec.compareDocumentPosition(q) & 4)) }; });
    o = await open(browser, base, EC150, { json: null }); await settle(o.page, 900); s = await state(o.page);
    t("ई-कॉमर्स, सूची नहीं (404): player चला, पन्ना वैसा ही, YouTube-खोज बटन बचा", s.ran && !s.box && s.cards.length === 0 && s.intro === EC_ORIG && !!EC_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120) + o.seen.errors.join());
    t("ई-कॉमर्स: सूची का पता /assets/vqr/SE009/ecm-150.json?d=आज", o.seen.json.length === 1 && /^\/assets\/vqr\/SE009\/ecm-150\.json\?d=\d{4}-\d{2}-\d{2}$/.test(o.seen.json[0]), o.seen.json.join());
    await o.ctx.close();
    for (const n of [1, 3, 5]) {
      o = await open(browser, base, EC150, { json: ECL("ecm-150", FIVE.slice(0, n), { show: 9 }) }); await settle(o.page, 900); s = await state(o.page); const eq = await ecState(o.page);
      const want = Math.min(n, 3), sl = s.slots;
      t("ई-कॉमर्स, " + n + " वीडियो की सूची: " + want + " कार्ड (ऊपर के 3 से ज़्यादा कभी नहीं), क्रम वही, गिनती " + Array.from({ length: want }, (_, i) => (i + 1) + "/" + want).join(" "),
        s.cards.length === want && s.cards.join() === FIVE.slice(0, want).map(x => x.id).join() && s.nbox === want && labs(s) === Array.from({ length: want }, (_, i) => (i + 1) + " / " + want).join(","), s.cards.join() + " " + labs(s));
      t("ई-कॉमर्स, " + n + " वीडियो: पहले " + (want - 1) + " पाठ के बीच, आख़िरी वीडियो-हिस्से में; वीडियो-हिस्सा अभ्यास-प्रश्न (5) से पहले; कोई JS-त्रुटि नहीं",
        sl.slice(0, -1).every(x => !x.inSec && x.inArt && x.mid && /lsn-sec/.test(x.prev) && /lsn-sec/.test(x.next)) && sl[sl.length - 1].inSec && eq.quiz && eq.nq === 5 && eq.vidFirst && o.seen.errors.length === 0,
        JSON.stringify(eq) + o.seen.errors.join());
      await o.ctx.close();
    }
    for (const [name, json] of [["DCA (PJ016) की सूची", list("ecm-150", FIVE, { course_id: "PJ016" })], ["डिजिटल मित्र (SE026) की सूची", list("ecm-150", FIVE)], ["दूसरे पाठ की सूची", ECL("ecm-151", FIVE)], ["पुरानी सूची", ECL("ecm-150", FIVE, { expires_on: "2020-01-01" })]]) {
      o = await open(browser, base, EC150, { json: json }); await settle(o.page); s = await state(o.page);
      t("ई-कॉमर्स, " + name + ": पन्ना वैसा ही", s.ran && !s.box && s.cards.length === 0 && s.intro === EC_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120));
      await o.ctx.close();
    }
    o = await open(browser, base, EC001, { json: ECL("ecm-001", FIVE) }, PHONE); await settle(o.page, 900); s = await state(o.page);
    const ecT3 = await o.page.evaluate(() => { const r = document.querySelector(".lsn-tools3"), b = r && [].slice.call(r.children).map(x => x.getBoundingClientRect());
      return b && b.length === 3 ? { one: Math.abs(b[0].top - b[1].top) < 6 && Math.abs(b[1].top - b[2].top) < 6 } : null; });
    t("ई-कॉमर्स पाठ-1, फ़ोन: 3 वीडियो, पाठ-सूची नहीं, आड़ा scroll नहीं, 3 बटन एक पंक्ति में", s.cards.length === 3 && o.seen.toc === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && !!ecT3 && ecT3.one && o.seen.errors.length === 0, s.cards.length + " " + JSON.stringify(ecT3));
    await o.page.click(".lsn-tools3 .lsn-jump summary"); await settle(o.page, 300);
    const ej = await o.page.evaluate(() => { const l = document.querySelector(".lsn-tools3 .lsn-jumplist"), b = l && l.getBoundingClientRect(); return l ? { vis: b.width > 0 && b.height > 0, inside: b.left >= 0 && b.right <= innerWidth + 1, cur: (l.querySelector(".lsn-jumpcur") || {}).textContent, n: l.querySelectorAll("a").length } : null; });
    t("ई-कॉमर्स फ़ोन: \"सभी पाठ\" छूने पर सूची खुली, स्क्रीन के भीतर, अभी का पाठ रंग से, खंड-1 के पाठ + पूरी सूची की कड़ी", !!ej && ej.vis && ej.inside && ej.cur === "पाठ-1 (यही)" && ej.n === 12, JSON.stringify(ej));
    await o.ctx.close();
    o = await open(browser, base, "/courses/hi/digital/ecom/", { json: null }, PHONE); await settle(o.page, 700);
    t("ई-कॉमर्स कोर्स-घर, फ़ोन: player नहीं उतरा, आड़ा scroll नहीं, कोई JS-त्रुटि नहीं", o.seen.vqrJs === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && o.seen.errors.length === 0, o.seen.errors.join());
    await o.ctx.close();

    /* ---- 17. (v2.7) टू-व्हीलर (SE022): player v1.5, ऊपर के 3; 3-बटन पंक्ति; फ़ोटो की जगह; सही क्रम; कोर्स-घर ---- */
    const twDir = path.join(ROOT, "courses/hi/two-wheeler");
    const twRe = /^twv-\d{2}[a-z]?-\d{2}(-\d)?-[a-z0-9-]+\.html$/;
    const twPages = fs.readdirSync(twDir).filter(f => twRe.test(f));
    const twIds = twPages.map(f => f.replace(/\.html$/, ""));
    const twMdDir = path.join(ROOT, "generator/data/twv_vqr_md");
    const twMd = fs.existsSync(twMdDir) ? fs.readdirSync(twMdDir).filter(f => /\.md$/.test(f)).map(f => (fs.readFileSync(path.join(twMdDir, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]) : [];
    const twChk = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_twv_vqr_md.js"), "--check"], { encoding: "utf8" });
    t("टू-व्हीलर: 466 पाठ-पन्ने, हर पाठ-पता = रोबोट का एक पाठ-ID (466); खोज-फ़ाइलें बिलकुल वैसी जैसी बनीं",
      twPages.length === 466 && new Set(twIds).size === 466 && twMd.length === 466 && twIds.every(x => twMd.indexOf(x) >= 0) && twChk.status === 0, twPages.length + "/" + twMd.length + " " + (twChk.stdout || "").trim());
    const twFix = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/sudhar_twv_mitra.js"), "--check"], { encoding: "utf8" });
    t("टू-व्हीलर: sudhar_twv_mitra.js --check साफ़ (466 पाठ + कोर्स-घर ठीक वैसे जैसे script बनाती है)", twFix.status === 0, (twFix.stdout + twFix.stderr).trim().slice(-200));
    const twOld = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_twv_pages.js")], { encoding: "utf8" });
    t("टू-व्हीलर: पुराना build_twv_pages.js बिना निशान के नहीं चलता (पुराना data पन्ने न बिगाड़े)", twOld.status === 1 && /\[STOP\]/.test(twOld.stderr) && twFix.status === 0, "exit " + twOld.status);
    const twH = twPages.map(f => fs.readFileSync(path.join(twDir, f), "utf8"));
    t("टू-व्हीलर: हर पाठ में वीडियो-हिस्सा और course-lesson.js",
      twH.every(h => h.indexOf('<section class="lsn-sec lsn-video">') >= 0 && h.indexOf('<script src="/assets/course-lesson.js" defer></script>') >= 0));
    t("टू-व्हीलर: हर पाठ में 3-बटन पंक्ति (सुनो | परिचय | सभी पाठ), एक ही सूची, अभी का पाठ एक बार; पुराना अलग डिब्बा और \"पढ़ना कठिन लगे\" नहीं",
      twH.every(h => /<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो<\/button><a class="lsn-toolbtn" href="\/courses\/hi\/two-wheeler\/">📖 कोर्स-परिचय<\/a><details class="lsn-jump"><summary>📚 सभी पाठ<\/summary>/.test(h) &&
        (h.match(/class="lsn-jump"/g) || []).length === 1 && (h.match(/<span class="lsn-jumpcur">/g) || []).length === 1 &&
        h.indexOf('<p class="lsn-tools">') < 0 && h.indexOf("इस अध्याय के सब पाठ".normalize("NFC")) < 0 && h.indexOf("<p class=\"lsn-meta\">पढ़ना कठिन लगे?".normalize("NFC")) < 0));
    t("टू-व्हीलर: वीडियो-हिस्से में लंबी रेखा नहीं; दो जीवित रास्ते (YouTube-खोज + सरकारी भारत स्किल्स)",
      twH.every(h => { const m = h.match(/<section class="lsn-sec lsn-video">[\s\S]*?<\/section>/); return !!m && m[0].indexOf("—") < 0 && m[0].indexOf("तब तक दो जीवित रास्ते:") >= 0 &&
        m[0].indexOf('href="https://www.youtube.com/results?search_query=') >= 0 && m[0].indexOf('<a class="lsn-vidbtn lsn-vidgov" href="https://bharatskills.gov.in/Home/CTS" target="_blank" rel="noopener">') >= 0; }));
    const twImg = fs.existsSync(path.join(twDir, "img")) ? fs.readdirSync(path.join(twDir, "img")).filter(f => /^twv-.*\.webp$/.test(f) && f !== "twv-hero.webp") : [];
    t("टू-व्हीलर: पाठ-फ़ोटो सिर्फ़ जहाँ फ़ाइल है (अभी " + twImg.length + "); टूटी तस्वीर कहीं नहीं",
      twPages.every((f, i) => { const want = twImg.indexOf(f.replace(/\.html$/, ".webp")) >= 0; return want === (twH[i].indexOf('<img class="lsn-photo" src="img/' + f.replace(/\.html$/, ".webp") + '"') >= 0) && (twH[i].match(/class="lsn-photo"/g) || []).length === (want ? 1 : 0); }), twImg.length + "");
    const twToc = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/toc/SE022.json"), "utf8"));
    const twOrd = [].concat.apply([], twToc.chapters.map(c => c.lessons.map(l => l.u.split("/").pop())));
    const twNav = f => { const n = (fs.readFileSync(path.join(twDir, f), "utf8").match(/<nav class="lsn-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
      return { prev: (n.match(/<a class="lsn-navbtn" href="([^"]+)">/) || [])[1], next: (n.match(/<a class="lsn-navbtn lsn-next" href="([^"]+)">([^<]*)</) || []).slice(1) }; };
    const twBad = twOrd.filter((f, i) => { const v = twNav(f); return v.prev !== (twOrd[i - 1] || "/courses/hi/two-wheeler/") ||
      (i < twOrd.length - 1 ? v.next[0] !== twOrd[i + 1] || v.next[1] !== "अगला पाठ →" : v.next[0] !== "/courses/hi/two-wheeler/" || v.next[1] !== "🎉 कोर्स-सूची पर लौटें"); });
    t("टू-व्हीलर: पिछला/अगला = पाठ-सूची का क्रम (13.25 → 13.26 … 13.30 → 14.1; आख़िरी पाठ 27.6 पर \"🎉 कोर्स-सूची पर लौटें\"); \"अगला पाठ: जल्द\" कहीं नहीं",
      twOrd.length === 466 && twBad.length === 0 && twH.every(h => h.indexOf("lsn-soon") < 0) && /^twv-27-06-/.test(twOrd[465]) && /^twv-13-30-/.test(twOrd[twOrd.findIndex(f => /^twv-14-01-/.test(f)) - 1]), twBad.slice(0, 3).join(" "));
    const twIdx = fs.readFileSync(path.join(twDir, "index.html"), "utf8"), twHero = fs.existsSync(path.join(twDir, "img", "twv-hero.webp"));
    const twCert = (fs.readFileSync(path.join(ROOT, "assets/courses_data.js"), "utf8").match(/"id": "SE022"[\s\S]*?"cert_hi": "([^"]+)", "cert_en": "([^"]+)"/) || []).slice(1);
    t("टू-व्हीलर कोर्स-घर: hero-चित्र " + (twHero ? "ठीक एक बार" : "की फ़ाइल नहीं, तो टैग भी नहीं") + "; प्रमाणपत्र-नमूना, फ़ीस-सारणी; प्रमाणपत्र का नाम courses_data से (" + twCert[0] + ")",
      (twHero ? (twIdx.match(/src="img\/twv-hero\.webp"/g) || []).length === 1 : twIdx.indexOf("twv-hero.webp") < 0) && twCert.length === 2 && twIdx.indexOf(twCert[0]) >= 0 && twIdx.indexOf(twCert[1].replace(/&/g, "&amp;")) >= 0 &&
      twIdx.indexOf('id="twv-fees"') >= 0 && /<svg[^>]*>[\s\S]*?नमूना[\s\S]*?<\/svg>/.test(twIdx) && twIdx.indexOf("इन्होंने अभी तक प्रैक्टिकल") < 0 && (twIdx.match(/<h1[ >]/g) || []).length === 1 &&
      (twIdx.match(/<section class="lsn-sec">\n<h2>अध्याय-/g) || []).length === 30, twCert.join(" | "));
    const twHB = twHero ? fs.readFileSync(path.join(twDir, "img", "twv-hero.webp")) : null;
    const twWH = twHB && twHB.slice(12, 16).toString() === "VP8 " ? [twHB.readUInt16LE(26) & 0x3fff, twHB.readUInt16LE(28) & 0x3fff] : [0, 0];
    t("टू-व्हीलर कोर्स-घर (v2.8): hero-चित्र img/twv-hero.webp असली WEBP, 1200×675, 200 KB से कम; पन्ने में ठीक एक बार, नाप लिखा (पन्ना न कूदे), alt में वर्णन, न खुले तो हटे",
      !!twHB && twHB.length < 200 * 1024 && twHB.slice(0, 4).toString() === "RIFF" && twHB.slice(8, 12).toString() === "WEBP" && twWH.join("x") === "1200x675" &&
      (twIdx.match(/src="img\/twv-hero\.webp"/g) || []).length === 1 && /<img src="img\/twv-hero\.webp" width="1200" height="675" alt="[^"]{10,}" onerror="this\.remove\(\)"/.test(twIdx),
      twHB ? twHB.length + " bytes, " + twWH.join("x") : "फ़ाइल नहीं");
    let twre = /^$NAHIN/;
    try { twre = new RegExp((cl.match(/var twv=\/(\^\\\/courses\\\/hi\\\/two-wheeler[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { twre = /^$NAHIN/; }
    const twhit = allH.filter(u => twre.test(u));
    t("loader का टू-व्हीलर-नियम सिर्फ़ इन 466 पाठ-पतों पर (कोर्स-घर पर नहीं); दूसरे कोर्सों से कोई साझा नहीं",
      twhit.length === 466 && twhit.every(u => /^\/courses\/hi\/two-wheeler\/twv-/.test(u)) && !allH.some(u => twre.test(u) && (dre.test(u) || ere.test(u) || lre.test(u) || pre.test(u))), twhit.length + "");
    t("loader और player का पता-नियम एक (टू-व्हीलर; ऊपर के 3; पाठ-ID = पूरा पाठ-पता)",
      pl.indexOf("{ re: /^\\/courses\\/hi\\/two-wheeler\\/(twv-\\d{2}[a-z]?-\\d{2}(?:-\\d)?-[a-z0-9-]+)\\.html$/, id: \"SE022\", show: 3,\n      lesson: function (m) { return m[1]; } }") >= 0 &&
      String(twre) === "/^\\/courses\\/hi\\/two-wheeler\\/twv-\\d{2}[a-z]?-\\d{2}(?:-\\d)?-[a-z0-9-]+\\.html$/");
    const TWID = TW134.split("/").pop().replace(/\.html$/, ""), TWID2 = twOrd[twOrd.indexOf(TWID + ".html") + 1].replace(/\.html$/, "");
    const TWL = (lid, items, over) => list(lid, items, Object.assign({ course_id: "SE022" }, over || {}));
    const TW_ORIG = (fs.readFileSync(path.join(ROOT, TW134), "utf8").match(/<section class="lsn-sec lsn-video">\s*<h2>[^<]*<\/h2>\s*<p>([^<]*)<\/p>/) || [])[1];
    const twState = page => page.evaluate(() => { const sec = document.querySelector("section.lsn-video"), q = document.getElementById("twvQuiz");
      return { quiz: !!q, nq: q ? q.querySelectorAll("div").length : 0, vidFirst: !!(sec && q && (sec.compareDocumentPosition(q) & 4)), hero: !!document.getElementById("twvHero") }; });
    o = await open(browser, base, TW134, { json: null }); await settle(o.page, 900); s = await state(o.page);
    t("टू-व्हीलर, सूची नहीं (404): player चला, पन्ना वैसा ही, YouTube-खोज बटन बचा", s.ran && !s.box && s.cards.length === 0 && s.intro === TW_ORIG && !!TW_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120) + o.seen.errors.join());
    t("टू-व्हीलर: सूची का पता /assets/vqr/SE022/" + TWID + ".json?d=आज", o.seen.json.length === 1 && new RegExp("^/assets/vqr/SE022/" + TWID + "\\.json\\?d=\\d{4}-\\d{2}-\\d{2}$").test(o.seen.json[0]), o.seen.json.join());
    await o.ctx.close();
    for (const n of [1, 3, 5]) {
      o = await open(browser, base, TW134, { json: TWL(TWID, FIVE.slice(0, n), { show: 9 }) }); await settle(o.page, 1200); s = await state(o.page); const tq = await twState(o.page);
      const want = Math.min(n, 3), sl = s.slots;
      t("टू-व्हीलर, " + n + " वीडियो की सूची: " + want + " कार्ड (ऊपर के 3 से ज़्यादा कभी नहीं), क्रम वही, गिनती " + Array.from({ length: want }, (_, i) => (i + 1) + "/" + want).join(" "),
        s.cards.length === want && s.cards.join() === FIVE.slice(0, want).map(x => x.id).join() && s.nbox === want && labs(s) === Array.from({ length: want }, (_, i) => (i + 1) + " / " + want).join(","), s.cards.join() + " " + labs(s));
      t("टू-व्हीलर, " + n + " वीडियो: पहले " + (want - 1) + " पाठ के बीच, आख़िरी वीडियो-हिस्से में; वीडियो-हिस्सा पाठ-परीक्षा (5 प्रश्न) से पहले; हीरो-चित्र बचा; कोई JS-त्रुटि नहीं",
        sl.slice(0, -1).every(x => !x.inSec && x.inArt && x.mid && /lsn-sec/.test(x.prev) && /lsn-sec/.test(x.next)) && sl[sl.length - 1].inSec && tq.quiz && tq.nq === 5 && tq.vidFirst && tq.hero && o.seen.errors.length === 0,
        JSON.stringify(tq) + o.seen.errors.join());
      await o.ctx.close();
    }
    for (const [name, json] of [["ई-कॉमर्स (SE009) की सूची", list(TWID, FIVE, { course_id: "SE009" })], ["डिजिटल मित्र (SE026) की सूची", list(TWID, FIVE)], ["दूसरे पाठ की सूची", TWL(TWID2, FIVE)], ["पुरानी सूची", TWL(TWID, FIVE, { expires_on: "2020-01-01" })]]) {
      o = await open(browser, base, TW134, { json: json }); await settle(o.page); s = await state(o.page);
      t("टू-व्हीलर, " + name + ": पन्ना वैसा ही", s.ran && !s.box && s.cards.length === 0 && s.intro === TW_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120));
      await o.ctx.close();
    }
    o = await open(browser, base, TWV, { json: j => TWL(j, FIVE) }, PHONE); await settle(o.page, 1200); s = await state(o.page);
    const twT3 = await o.page.evaluate(() => { const r = document.querySelector(".lsn-tools3"), b = r && [].slice.call(r.children).map(x => x.getBoundingClientRect());
      return b && b.length === 3 ? { one: Math.abs(b[0].top - b[1].top) < 6 && Math.abs(b[1].top - b[2].top) < 6 } : null; });
    t("टू-व्हीलर पाठ 1.1, फ़ोन: 3 वीडियो, पाठ-सूची नहीं, आड़ा scroll नहीं, 3 बटन एक पंक्ति में", s.cards.length === 3 && o.seen.toc === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && !!twT3 && twT3.one && o.seen.errors.length === 0, s.cards.length + " " + JSON.stringify(twT3));
    await o.page.click(".lsn-tools3 .lsn-jump summary"); await settle(o.page, 300);
    const twj = await o.page.evaluate(() => { const l = document.querySelector(".lsn-tools3 .lsn-jumplist"), b = l && l.getBoundingClientRect(); return l ? { vis: b.width > 0 && b.height > 0, inside: b.left >= 0 && b.right <= innerWidth + 1, cur: (l.querySelector(".lsn-jumpcur") || {}).textContent, n: l.querySelectorAll("a").length } : null; });
    t("टू-व्हीलर फ़ोन: \"सभी पाठ\" छूने पर सूची खुली, स्क्रीन के भीतर, अभी का पाठ रंग से, अध्याय-1 के बाक़ी 9 पाठ", !!twj && twj.vis && twj.inside && twj.cur === "पाठ-1 (यही)" && twj.n === 9, JSON.stringify(twj));
    await o.ctx.close();
    o = await open(browser, base, "/courses/hi/two-wheeler/", { json: null }, PHONE); await settle(o.page, 700);
    t("टू-व्हीलर कोर्स-घर, फ़ोन: player नहीं उतरा, आड़ा scroll नहीं, कोई JS-त्रुटि नहीं", o.seen.vqrJs === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && o.seen.errors.length === 0, o.seen.errors.join());
    if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, "twv-ghar-fon.png"), fullPage: false });
    await o.ctx.close();

    /* ---- 18. (v2.9) वेल्डिंग (SE021): player v1.6, ऊपर के 3; 3-बटन पंक्ति; फ़ोटो की जगह; कोर्स-घर ---- */
    const wlDir = path.join(ROOT, "courses/hi/welding");
    const wlPages = fs.readdirSync(wlDir).filter(f => /^wld-\d{3}-[a-z0-9-]+\.html$/.test(f)).sort();
    const wlIds = wlPages.map(f => f.slice(0, 7));
    const wlMdDir = path.join(ROOT, "generator/data/wld_vqr_md");
    const wlMd = fs.existsSync(wlMdDir) ? fs.readdirSync(wlMdDir).filter(f => /\.md$/.test(f)).map(f => (fs.readFileSync(path.join(wlMdDir, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]) : [];
    const wlChk = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_wld_vqr_md.js"), "--check"], { encoding: "utf8" });
    const wlKh = JSON.parse(fs.readFileSync(path.join(ROOT, "generator/data/wld_vqr_khoj.json"), "utf8"));
    t("वेल्डिंग: 630 पाठ-पन्ने wld-001 से wld-630, हर पाठ = रोबोट का एक पाठ-ID; खोज-फ़ाइलें बिलकुल वैसी जैसी बनीं; खोज-शब्दों में मना शब्द \"crack\" नहीं",
      wlPages.length === 630 && wlIds.join() === Array.from({ length: 630 }, (_, i) => "wld-" + String(i + 1).padStart(3, "0")).join() && wlMd.length === 630 && wlIds.every(x => wlMd.indexOf(x) >= 0) &&
      wlChk.status === 0 && wlKh.lessons.length === 630 && !wlKh.lessons.some(r => /crack|क्रैक/i.test([r.q].concat(r.s).join(" "))), wlPages.length + "/" + wlMd.length + " " + (wlChk.stdout || "").trim());
    const wlH = wlPages.map(f => fs.readFileSync(path.join(wlDir, f), "utf8"));
    t("वेल्डिंग: हर पाठ में वीडियो-हिस्सा, course-lesson.js और wld-progress.js (अभ्यास-प्रश्न)",
      wlH.every(h => h.indexOf('<section class="lsn-sec lsn-video">') >= 0 && h.indexOf('<script src="/assets/course-lesson.js" defer></script>') >= 0 && h.indexOf('<script src="/assets/wld-progress.js" defer></script>') >= 0));
    t("वेल्डिंग: हर पाठ में 3-बटन पंक्ति (सुनो | परिचय | सभी पाठ), एक ही सूची में वही 630 कड़ियाँ, अभी का पाठ एक बार; पुराना अलग डिब्बा नहीं",
      wlH.every(h => /<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो<\/button><a class="lsn-toolbtn" href="\/courses\/hi\/welding\/">📖 कोर्स-परिचय<\/a><details class="lsn-jump"><summary>📚 सभी पाठ<\/summary>/.test(h) &&
        (h.match(/class="lsn-jump"/g) || []).length === 1 && (h.match(/<span class="lsn-jumpcur">/g) || []).length === 1 &&
        ((h.match(/<div class="lsn-jumplist">([\s\S]*?)<\/div>/) || [])[1] || "").split('<a href="wld-').length - 1 === 629 &&
        h.indexOf('<p class="lsn-tools">') < 0 && h.indexOf("सब पाठ — किसी भी पाठ पर सीधे जाओ") < 0));
    t("वेल्डिंग: वीडियो-हिस्से में लंबी रेखा नहीं; दो जीवित रास्ते (YouTube-खोज + सरकारी BharatSkills); खोज में \"वेल्डिंग\" दो बार नहीं",
      wlH.every(h => { const m = h.match(/<section class="lsn-sec lsn-video">[\s\S]*?<\/section>/); if (!m) return false; const q = decodeURIComponent((m[0].match(/search_query=([^"]+)"/) || [])[1] || "");
        return m[0].replace(/href="[^"]*"/g, "").indexOf("—") < 0 && m[0].indexOf("तब तक दो जीवित रास्ते:") >= 0 && !!q && q.split("वेल्डिंग").length - 1 >= 1 && !/वेल्डिंग वेल्डिंग/.test(q) &&
          m[0].indexOf('<a class="lsn-vidbtn lsn-vidgov" href="https://bskillforum.bharatskills.gov.in/Home/video?flag=1&amp;pkTrade_ID=Welder&amp;pkCourse_ID=CTS" target="_blank" rel="noopener">') >= 0; }));
    const wlImg = fs.existsSync(path.join(wlDir, "img")) ? fs.readdirSync(path.join(wlDir, "img")).filter(f => /^wld-\d{3}\.webp$/.test(f)) : [];
    t("वेल्डिंग: पाठ-फ़ोटो सिर्फ़ जहाँ फ़ाइल है (अभी " + wlImg.length + "); टूटी तस्वीर कहीं नहीं",
      wlPages.every((f, i) => { const want = wlImg.indexOf(f.slice(0, 7) + ".webp") >= 0; return want === (wlH[i].indexOf('<img class="lsn-photo" src="img/' + f.slice(0, 7) + '.webp"') >= 0) && (wlH[i].match(/class="lsn-photo"/g) || []).length === (want ? 1 : 0); }), wlImg.length + "");
    const wlNav = h => { const n = (h.match(/<nav class="lsn-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
      return { prev: (n.match(/<a class="lsn-navbtn" href="([^"]+)">/) || [])[1], next: (n.match(/<a class="lsn-navbtn lsn-next" href="([^"]+)">([^<]*)</) || []).slice(1) }; };
    const wlBad = wlPages.filter((f, i) => { const v = wlNav(wlH[i]); return v.prev !== (wlPages[i - 1] || "/courses/hi/welding/") ||
      (i < 629 ? v.next[0] !== wlPages[i + 1] || v.next[1] !== "अगला पाठ →" : v.next[0] !== "./" || v.next[1] !== "🎉 कोर्स-सूची पर लौटें"); });
    t("वेल्डिंग: पिछला/अगला 1 से 630 क्रम से (पाठ-1 पर \"कोर्स-परिचय\", पाठ-630 पर \"🎉 कोर्स-सूची पर लौटें\")", wlBad.length === 0, wlBad.slice(0, 3).join(" "));
    const wlIdx = fs.readFileSync(path.join(wlDir, "index.html"), "utf8"), wlHero = fs.existsSync(path.join(wlDir, "img", "wld-hero.webp"));
    const wlCert = (fs.readFileSync(path.join(ROOT, "assets/courses_data.js"), "utf8").match(/"id": "SE021"[\s\S]*?"cert_hi": "([^"]+)", "cert_en": "([^"]+)"/) || []).slice(1);
    const wlDrops = (wlIdx.match(/<details class="ci-drop" data-from="(\d+)" data-to="(\d+)">/g) || []).map(x => x.match(/\d+/g).join("-"));
    t("वेल्डिंग कोर्स-घर: hero-चित्र " + (wlHero ? "ठीक एक बार" : "की फ़ाइल नहीं, तो टैग भी नहीं") + "; प्रमाणपत्र-नमूना, फ़ीस-सारणी; प्रमाणपत्र का नाम courses_data से (" + wlCert[0] + "); 12 हिस्से dropdown में, 630 पाठ-कड़ियाँ; h1 एक",
      (wlHero ? (wlIdx.match(/src="img\/wld-hero\.webp"/g) || []).length === 1 : wlIdx.indexOf("wld-hero.webp") < 0) && wlCert.length === 2 && wlIdx.indexOf(wlCert[0]) >= 0 && wlIdx.indexOf(wlCert[1]) >= 0 &&
      wlIdx.indexOf('id="wld-fees"') >= 0 && /<svg[^>]*>[\s\S]*?नमूना[\s\S]*?<\/svg>/.test(wlIdx) && wlIdx.indexOf("इन्होंने अभी तक प्रैक्टिकल") < 0 && (wlIdx.match(/<h1[ >]/g) || []).length === 1 &&
      wlDrops.join() === "1-20,21-50,51-80,81-160,161-190,191-225,226-275,276-320,321-390,391-470,471-510,511-630" && (wlIdx.match(/<a class="crs-lsn" data-num="\d+" href="wld-/g) || []).length === 630 &&
      wlIdx.indexOf('<script src="/assets/wld-progress.js" defer></script>') >= 0 && wlIdx.indexOf("/assets/course-lesson.js") < 0 &&
      (wlIdx.match(/<span class="ci-rng">पाठ \d+-\d+ <span class="ci-arrow">▼<\/span><\/span>/g) || []).length === 12 && wlIdx.indexOf('<span class="ci-arrow">▼ ') < 0, wlCert.join(" | ") + " drops=" + wlDrops.length);
    let wlre = /^$NAHIN/;
    try { wlre = new RegExp((cl.match(/var wld=\/(\^\\\/courses\\\/hi\\\/welding[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { wlre = /^$NAHIN/; }
    const wlhit = allH.filter(u => wlre.test(u));
    t("loader का वेल्डिंग-नियम सिर्फ़ इन 630 पाठ-पतों पर (कोर्स-घर पर नहीं); दूसरे कोर्सों से कोई साझा नहीं",
      wlhit.length === 630 && wlhit.every(u => /^\/courses\/hi\/welding\/wld-\d{3}-/.test(u)) && !allH.some(u => wlre.test(u) && (dre.test(u) || ere.test(u) || lre.test(u) || pre.test(u) || twre.test(u))), wlhit.length + "");
    t("loader और player का पता-नियम एक (वेल्डिंग; ऊपर के 3; पाठ-ID = wld-NNN)",
      pl.indexOf("{ re: /^\\/courses\\/hi\\/welding\\/wld-(\\d{3})-[a-z0-9-]+\\.html$/, id: \"SE021\", show: 3,   /* v1.6 */\n      lesson: function (m) { return \"wld-\" + m[1]; } }") >= 0 &&
      String(wlre) === "/^\\/courses\\/hi\\/welding\\/wld-\\d{3}-[a-z0-9-]+\\.html$/");
    const WLID = WL300.split("/").pop().slice(0, 7);
    const WLL = (lid, items, over) => list(lid, items, Object.assign({ course_id: "SE021" }, over || {}));
    const WL_ORIG = (fs.readFileSync(path.join(ROOT, WL300), "utf8").match(/<section class="lsn-sec lsn-video">\s*<h2>[^<]*<\/h2>\s*<p>([^<]*)<\/p>/) || [])[1];
    const wlState = page => page.evaluate(() => { const sec = document.querySelector("section.lsn-video"), q = document.querySelector("section.wld-quiz");
      return { quiz: !!q, nq: q ? q.querySelectorAll(".wld-qq").length : 0, vidFirst: !!(sec && q && (sec.compareDocumentPosition(q) & 4)) }; });
    o = await open(browser, base, WL300, { json: null }); await settle(o.page, 900); s = await state(o.page);
    t("वेल्डिंग, सूची नहीं (404): player चला, पन्ना वैसा ही, YouTube-खोज बटन बचा", s.ran && !s.box && s.cards.length === 0 && s.intro === WL_ORIG && !!WL_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120) + o.seen.errors.join());
    t("वेल्डिंग: सूची का पता /assets/vqr/SE021/" + WLID + ".json?d=आज", o.seen.json.length === 1 && new RegExp("^/assets/vqr/SE021/" + WLID + "\\.json\\?d=\\d{4}-\\d{2}-\\d{2}$").test(o.seen.json[0]), o.seen.json.join());
    await o.ctx.close();
    for (const n of [1, 3, 5]) {
      o = await open(browser, base, WL300, { json: WLL(WLID, FIVE.slice(0, n), { show: 9 }) }); await settle(o.page, 1200); s = await state(o.page); const wq = await wlState(o.page);
      const want = Math.min(n, 3), sl = s.slots;
      t("वेल्डिंग, " + n + " वीडियो की सूची: " + want + " कार्ड (ऊपर के 3 से ज़्यादा कभी नहीं), क्रम वही, गिनती " + Array.from({ length: want }, (_, i) => (i + 1) + "/" + want).join(" "),
        s.cards.length === want && s.cards.join() === FIVE.slice(0, want).map(x => x.id).join() && s.nbox === want && labs(s) === Array.from({ length: want }, (_, i) => (i + 1) + " / " + want).join(","), s.cards.join() + " " + labs(s));
      t("वेल्डिंग, " + n + " वीडियो: पहले " + (want - 1) + " पाठ के बीच, आख़िरी वीडियो-हिस्से में; वीडियो-हिस्सा अभ्यास-प्रश्न (5) से पहले; कोई JS-त्रुटि नहीं",
        sl.slice(0, -1).every(x => !x.inSec && x.inArt && x.mid && /lsn-sec/.test(x.prev) && /lsn-sec/.test(x.next)) && sl[sl.length - 1].inSec && wq.quiz && wq.nq === 5 && wq.vidFirst && o.seen.errors.length === 0,
        JSON.stringify(wq) + o.seen.errors.join());
      await o.ctx.close();
    }
    for (const [name, json] of [["टू-व्हीलर (SE022) की सूची", list(WLID, FIVE, { course_id: "SE022" })], ["डिजिटल मित्र (SE026) की सूची", list(WLID, FIVE)], ["दूसरे पाठ की सूची", WLL("wld-301", FIVE)], ["पुरानी सूची", WLL(WLID, FIVE, { expires_on: "2020-01-01" })]]) {
      o = await open(browser, base, WL300, { json: json }); await settle(o.page); s = await state(o.page);
      t("वेल्डिंग, " + name + ": पन्ना वैसा ही", s.ran && !s.box && s.cards.length === 0 && s.intro === WL_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120));
      await o.ctx.close();
    }
    o = await open(browser, base, WLD, { json: j => WLL(j, FIVE) }, PHONE); await settle(o.page, 1200); s = await state(o.page);
    const wlT3 = await o.page.evaluate(() => { const r = document.querySelector(".lsn-tools3"), b = r && [].slice.call(r.children).map(x => x.getBoundingClientRect());
      return b && b.length === 3 ? { one: Math.abs(b[0].top - b[1].top) < 6 && Math.abs(b[1].top - b[2].top) < 6 } : null; });
    t("वेल्डिंग पाठ-1, फ़ोन: 3 वीडियो, पाठ-सूची नहीं, आड़ा scroll नहीं, 3 बटन एक पंक्ति में", s.cards.length === 3 && o.seen.toc === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && !!wlT3 && wlT3.one && o.seen.errors.length === 0, s.cards.length + " " + JSON.stringify(wlT3));
    await o.page.click(".lsn-tools3 .lsn-jump summary"); await settle(o.page, 300);
    const wlj = await o.page.evaluate(() => { const l = document.querySelector(".lsn-tools3 .lsn-jumplist"), b = l && l.getBoundingClientRect(); return l ? { vis: b.width > 0 && b.height > 0, inside: b.left >= 0 && b.right <= innerWidth + 1, cur: (l.querySelector(".lsn-jumpcur") || {}).textContent, n: l.querySelectorAll("a").length } : null; });
    t("वेल्डिंग फ़ोन: \"सभी पाठ\" छूने पर सूची खुली, स्क्रीन के भीतर, अभी का पाठ रंग से, बाक़ी 629 पाठ", !!wlj && wlj.vis && wlj.inside && wlj.cur === "पाठ-1 (यही)" && wlj.n === 629, JSON.stringify(wlj));
    if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, "wld-path-fon.png"), fullPage: false });
    await o.ctx.close();
    o = await open(browser, base, "/courses/hi/welding/", { json: null }, PHONE); await settle(o.page, 900);
    const wlOpen = await o.page.evaluate(() => [].map.call(document.querySelectorAll("details.ci-drop"), d => d.open));
    const wlRot = await o.page.evaluate(() => { const d = document.querySelector("details.ci-drop[open]"); if (!d) return null;
      const r = d.querySelector(".ci-rng"), a = d.querySelector(".ci-arrow"); return { rng: getComputedStyle(r).transform, arrow: getComputedStyle(a).transform, txt: r.textContent }; });
    t("वेल्डिंग कोर्स-घर, फ़ोन: player नहीं उतरा, आड़ा scroll नहीं, कोई JS-त्रुटि नहीं; नए पढ़ने वाले के लिए बस हिस्सा-1 खुला; खुले हिस्से में बस ▼ घूमा, \"पाठ 1-20\" सीधा",
      o.seen.vqrJs === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && o.seen.errors.length === 0 && wlOpen.length === 12 && wlOpen.join() === [true].concat(Array(11).fill(false)).join() &&
      !!wlRot && wlRot.rng === "none" && wlRot.arrow !== "none" && wlRot.txt === "पाठ 1-20 ▼", o.seen.errors.join() + " " + wlOpen.join() + " " + JSON.stringify(wlRot));
    if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, "wld-ghar-fon.png"), fullPage: false });
    await o.ctx.close();

    /* ---- 19. (v3.0) चार पहिया पेशेवर चालक (SE024): player v1.7, ऊपर के 3; 3-बटन पंक्ति; फ़ोटो की जगह; कोर्स-घर (परीक्षा अभी नहीं) ---- */
    const fwDir = path.join(ROOT, "courses/hi/four-wheeler-driver");
    const fwPages = fs.readdirSync(fwDir).filter(f => /^fwd-\d{2}-\d{2}-[a-z0-9-]+\.html$/.test(f)).sort();
    const fwIds = fwPages.map(f => f.slice(0, 9));
    const fwToc = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/toc/SE024.json"), "utf8"));
    const fwOrder = [].concat.apply([], fwToc.chapters.map(x => x.lessons.map(l => l.u.split("/").pop())));
    const fwMdDir = path.join(ROOT, "generator/data/fwd_vqr_md");
    const fwMd = fs.existsSync(fwMdDir) ? fs.readdirSync(fwMdDir).filter(f => /\.md$/.test(f)).map(f => (fs.readFileSync(path.join(fwMdDir, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]) : [];
    const fwChk = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_fwd_vqr_md.js"), "--check"], { encoding: "utf8" });
    const fwKh = JSON.parse(fs.readFileSync(path.join(ROOT, "generator/data/fwd_vqr_khoj.json"), "utf8"));
    const NOW = ["crack", "क्रैक", "betting", "सट्टा", "जुआ", "casino", "rummy", "adult", "sexy", "dating", "hack", "हैक", "trick", "ट्रिक", "jugaad", "जुगाड़", "guarantee", "गारंटी",
      "news", "न्यूज", "समाचार", "खबर", "breaking", "vacancy", "vacancies", "वैकेंसी", "भर्ती", "bharti", "recruitment", "loan app", "admit card", "apply date"];
    const nowHit = x => NOW.some(w => new RegExp("(^|[^a-z0-9\\u0900-\\u097f])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?($|[^a-z0-9\\u0900-\\u097f])", "i").test(x));
    t("चालक: 440 पाठ-पन्ने, पाठ-सूची के क्रम में; हर पाठ = रोबोट का एक पाठ-ID (fwd-CC-NN); खोज-फ़ाइलें बिलकुल वैसी जैसी बनीं; खोज-शब्दों में रोबोट के मना/सावधानी/ख़बर वाले शब्द नहीं",
      fwPages.length === 440 && new Set(fwIds).size === 440 && fwOrder.join() === fwPages.join() && fwMd.length === 440 && fwIds.every(x => fwMd.indexOf(x) >= 0) &&
      fwChk.status === 0 && fwKh.lessons.length === 440 && !fwKh.lessons.some(r => [r.q].concat(r.s).some(nowHit)) && !nowHit("इलेक्ट्रिक") && nowHit("easy trick"), fwPages.length + "/" + fwMd.length + " " + (fwChk.stdout || "").trim());
    const fwH = fwPages.map(f => fs.readFileSync(path.join(fwDir, f), "utf8"));
    t("चालक: हर पाठ में वीडियो-हिस्सा और course-lesson.js; पाठ पर fwd-progress.js नहीं",
      fwH.every(h => h.indexOf('<section class="lsn-sec lsn-video">') >= 0 && h.indexOf('<script src="/assets/course-lesson.js" defer></script>') >= 0 && h.indexOf("fwd-progress.js") < 0));
    const fwCh = f => +f.slice(4, 6), fwSib = f => fwPages.filter(x => fwCh(x) === fwCh(f)).length;
    t("चालक: हर पाठ में 3-बटन पंक्ति (सुनो | परिचय | सभी पाठ), सूची में अध्याय के बाक़ी पाठ + \"पूरी सूची\", अभी का पाठ एक बार; पुराना अलग डिब्बा नहीं",
      fwH.every((h, i) => /<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो<\/button><a class="lsn-toolbtn" href="\/courses\/hi\/four-wheeler-driver\/">📖 कोर्स-परिचय<\/a><details class="lsn-jump"><summary>📚 सभी पाठ<\/summary>/.test(h) &&
        (h.match(/class="lsn-jump"/g) || []).length === 1 && (h.match(/<span class="lsn-jumpcur">/g) || []).length === 1 &&
        ((h.match(/<div class="lsn-jumplist">([\s\S]*?)<\/div>/) || [])[1] || "").split('<a href="fwd-').length - 1 === fwSib(fwPages[i]) - 1 &&
        ((h.match(/<div class="lsn-jumplist">([\s\S]*?)<\/div>/) || [])[1] || "").indexOf('<a href="./">📖 पूरी सूची (440 पाठ)</a>') >= 0 &&
        h.indexOf('<p class="lsn-tools">') < 0 && h.indexOf("इस अध्याय के सब पाठ") < 0));
    const unq = x => x.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    t("चालक: वीडियो-हिस्से, पाठ-नक़्शे की पंक्ति और लाइसेंस-शीर्षक में लंबी रेखा नहीं; दो जीवित रास्ते (YouTube-खोज + सरकारी परिवहन); खोज में \"ड्राइविंग\" दो बार नहीं; लाइसेंस-पंक्ति हर पाठ पर",
      fwH.every(h => { const m = h.match(/<section class="lsn-sec lsn-video">[\s\S]*?<\/section>/); if (!m) return false;
        const q = decodeURIComponent((m[0].match(/search_query=([^"]+)"/) || [])[1] || ""), ti = unq(((h.match(/<h1>पाठ-\d+\.\d+: ([^<]*)<\/h1>/) || [])[1]) || "");
        return !!ti && m[0].replace(/href="[^"]*"/g, "").indexOf("—") < 0 && m[0].indexOf("तब तक दो जीवित रास्ते:") >= 0 &&
          q === (ti.indexOf("ड्राइविंग") >= 0 ? "" : "ड्राइविंग ") + ti + " हिंदी" &&
          m[0].indexOf('<a class="lsn-vidbtn lsn-vidgov" href="https://parivahan.gov.in" target="_blank" rel="noopener">🏛️ परिवहन विभाग (सरकारी): नियम और सेवाएँ</a>') >= 0 &&
          /<figcaption>पाठ-नक़्शा \(एक नज़र में\): [^<]*<\/figcaption>/.test(h) && h.indexOf("<h2>ज़रूरी बात: लाइसेंस (Licence)</h2>") >= 0 &&
          h.indexOf("सरकारी ड्राइविंग लाइसेंस (Driving Licence) का विकल्प नहीं") >= 0; }));
    const fwImg = fs.existsSync(path.join(fwDir, "img")) ? fs.readdirSync(path.join(fwDir, "img")).filter(f => /^fwd-\d{2}-\d{2}\.webp$/.test(f)) : [];
    t("चालक: पाठ-फ़ोटो सिर्फ़ जहाँ फ़ाइल है (अभी " + fwImg.length + "); टूटी तस्वीर कहीं नहीं",
      fwPages.every((f, i) => { const want = fwImg.indexOf(f.slice(0, 9) + ".webp") >= 0; return want === (fwH[i].indexOf('<img class="lsn-photo" src="img/' + f.slice(0, 9) + '.webp"') >= 0) && (fwH[i].match(/class="lsn-photo"/g) || []).length === (want ? 1 : 0); }), fwImg.length + "");
    const fwNav = h => { const n = (h.match(/<nav class="lsn-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
      return { prev: (n.match(/<a class="lsn-navbtn" href="([^"]+)">/) || [])[1], next: (n.match(/<a class="lsn-navbtn lsn-next" href="([^"]+)"[^>]*>([^<]*)</) || []).slice(1) }; };
    const fwBad = fwPages.filter((f, i) => { const v = fwNav(fwH[i]); return v.prev !== (fwPages[i - 1] || "./") ||
      (i < 439 ? v.next[0] !== fwPages[i + 1] || v.next[1] !== "अगला पाठ →" : v.next[0] !== "./" || v.next[1] !== "🎉 कोर्स-सूची पर लौटें"); });
    t("चालक: पिछला/अगला 1.1 से 28.8 क्रम से (पहले पाठ पर \"कोर्स-परिचय\", आख़िरी पर \"🎉 कोर्स-सूची पर लौटें\")", fwBad.length === 0, fwBad.slice(0, 3).join(" "));
    const fwIdx = fs.readFileSync(path.join(fwDir, "index.html"), "utf8"), fwHero = fs.existsSync(path.join(fwDir, "img", "fwd-hero.webp"));
    const fwEn = (fs.readFileSync(path.join(ROOT, "assets/courses_data.js"), "utf8").match(/"id": "SE024"[^}]*?"name_en": "([^"]+)"/) || [])[1];
    const fwExam = /SE024/.test(fs.readFileSync(path.join(ROOT, "assets/exam_data.js"), "utf8")) || /\bSE024: true/.test(fs.readFileSync(path.join(ROOT, "assets/dashboard.js"), "utf8"));
    const fwVis = fwIdx.slice(fwIdx.indexOf("<!-- PAGE-CONTENT-START -->"), fwIdx.indexOf("<!-- PAGE-CONTENT-END -->")).replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ");
    const fwDrops = (fwIdx.match(/<details class="ci-drop" data-ch="(\d+)">/g) || []).map(x => +x.match(/\d+/)[0]);
    t("चालक कोर्स-घर: hero-चित्र " + (fwHero ? "ठीक एक बार" : "की फ़ाइल नहीं, तो टैग भी नहीं") + "; h1 एक; अंग्रेज़ी नाम courses_data से (" + fwEn + "); फ़ीस-सारणी; परीक्षा अभी नहीं (exam_data और dashboard में SE024 नहीं) इसलिए \"जल्द\", प्रमाणपत्र का नमूना (परीक्षा जुड़ने पर मिलने की साफ़ पंक्ति, उस पर \"ड्राइविंग लाइसेंस नहीं\"), ₹100/₹125 का वादा नहीं",
      (fwHero ? (fwIdx.match(/src="img\/fwd-hero\.webp"/g) || []).length === 1 : fwIdx.indexOf("fwd-hero.webp") < 0) && !!fwEn && fwIdx.indexOf(fwEn) >= 0 && (fwIdx.match(/<h1[ >]/g) || []).length === 1 &&
      fwIdx.indexOf('id="fwd-fees"') >= 0 && !fwExam && fwVis.indexOf("ऑनलाइन परीक्षा: जल्द") >= 0 && fwVis.indexOf("परीक्षा अभी नहीं जुड़ी है") >= 0 &&
      fwVis.indexOf("📜 प्रमाणपत्र का नमूना") >= 0 && fwVis.indexOf("परीक्षा जुड़ने पर, उसे पास करने वाले को ऐसा प्रमाणपत्र मिलेगा") >= 0 &&
      (fwIdx.match(/aria-label="प्रमाणपत्र का नमूना \(SAMPLE\)"/g) || []).length === 1 && fwIdx.indexOf(">यह सरकारी ड्राइविंग लाइसेंस (Driving Licence) नहीं है। लाइसेंस सिर्फ़ परिवहन विभाग देता है।</text>") >= 0 &&
      fwIdx.indexOf(">चार पहिया पेशेवर चालक का प्रमाणपत्र: देश से विदेश तक</text>") >= 0 && fwIdx.indexOf(">नमूना SAMPLE</text>") >= 0 &&
      fwIdx.indexOf('id="fwd-fees"') < fwIdx.indexOf("📜 प्रमाणपत्र का नमूना") && !/₹/.test((fwIdx.match(/<svg[^>]*aria-label="प्रमाणपत्र का नमूना \(SAMPLE\)"[\s\S]*?<\/svg>/) || [""])[0]) &&
      !/₹\s*(100|125)\b/.test(fwVis) && fwVis.indexOf("सरकारी ड्राइविंग लाइसेंस (Driving Licence) का विकल्प नहीं") >= 0 && fwVis.indexOf("रंग का मतलब") >= 0, "exam=" + fwExam);
    t("चालक कोर्स-घर: 28 अध्याय dropdown में (1 से 28), 440 पाठ-कड़ियाँ; पाठ-गिनती तीर से बाहर; fwd-progress.js है, course-lesson.js नहीं; पुराना msh-निशान नहीं",
      fwDrops.join() === Array.from({ length: 28 }, (_, i) => i + 1).join() && (fwIdx.match(/<a class="crs-lsn" data-num="\d+\.\d+" href="fwd-/g) || []).length === 440 &&
      (fwIdx.match(/<span class="ci-rng">\d+ पाठ <span class="ci-arrow">▼<\/span><\/span>/g) || []).length === 28 && fwIdx.indexOf('<span class="ci-arrow">▼ ') < 0 &&
      fwIdx.indexOf('<script src="/assets/fwd-progress.js" defer></script>') >= 0 && fwIdx.indexOf("/assets/course-lesson.js") < 0 && fwIdx.indexOf("data-msh-index") < 0 && fwIdx.indexOf("msh-lsn") < 0,
      "drops=" + fwDrops.length);
    let fwre = /^$NAHIN/;
    try { fwre = new RegExp((cl.match(/var fwd=\/(\^\\\/courses\\\/hi\\\/four-wheeler-driver[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { fwre = /^$NAHIN/; }
    const fwhit = allH.filter(u => fwre.test(u));
    t("loader का चालक-नियम सिर्फ़ इन 440 पाठ-पतों पर (कोर्स-घर पर नहीं); दूसरे कोर्सों से कोई साझा नहीं",
      fwhit.length === 440 && fwhit.every(u => /^\/courses\/hi\/four-wheeler-driver\/fwd-\d{2}-\d{2}-/.test(u)) && !allH.some(u => fwre.test(u) && (dre.test(u) || ere.test(u) || lre.test(u) || pre.test(u) || twre.test(u) || wlre.test(u))), fwhit.length + "");
    t("loader और player का पता-नियम एक (चालक; ऊपर के 3; पाठ-ID = fwd-CC-NN)",
      pl.indexOf("{ re: /^\\/courses\\/hi\\/four-wheeler-driver\\/fwd-(\\d{2})-(\\d{2})-[a-z0-9-]+\\.html$/, id: \"SE024\", show: 3,   /* v1.7 */\n      lesson: function (m) { return \"fwd-\" + m[1] + \"-\" + m[2]; } }") >= 0 &&
      String(fwre) === "/^\\/courses\\/hi\\/four-wheeler-driver\\/fwd-\\d{2}-\\d{2}-[a-z0-9-]+\\.html$/");
    const FWID = FW105.split("/").pop().slice(0, 9);
    const FWL = (lid, items, over) => list(lid, items, Object.assign({ course_id: "SE024" }, over || {}));
    const FW_ORIG = (fs.readFileSync(path.join(ROOT, FW105), "utf8").match(/<section class="lsn-sec lsn-video">\s*<h2>[^<]*<\/h2>\s*<p>([^<]*)<\/p>/) || [])[1];
    const fwState = page => page.evaluate(() => { const sec = document.querySelector("section.lsn-video"), lic = document.querySelector("section.lsn-lic");
      return { lic: !!lic, vidFirst: !!(sec && lic && (sec.compareDocumentPosition(lic) & 4)), boxInLic: !!(lic && lic.querySelector(".vqr-box")) }; });
    o = await open(browser, base, FW105, { json: null }); await settle(o.page, 900); s = await state(o.page);
    t("चालक, सूची नहीं (404): player चला, पन्ना वैसा ही, YouTube-खोज बटन बचा", s.ran && !s.box && s.cards.length === 0 && s.intro === FW_ORIG && !!FW_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120) + o.seen.errors.join());
    t("चालक: सूची का पता /assets/vqr/SE024/" + FWID + ".json?d=आज", o.seen.json.length === 1 && new RegExp("^/assets/vqr/SE024/" + FWID + "\\.json\\?d=\\d{4}-\\d{2}-\\d{2}$").test(o.seen.json[0]), o.seen.json.join());
    await o.ctx.close();
    for (const n of [1, 3, 5]) {
      o = await open(browser, base, FW105, { json: FWL(FWID, FIVE.slice(0, n), { show: 9 }) }); await settle(o.page, 1200); s = await state(o.page); const fq = await fwState(o.page);
      const want = Math.min(n, 3), sl = s.slots;
      t("चालक, " + n + " वीडियो की सूची: " + want + " कार्ड (ऊपर के 3 से ज़्यादा कभी नहीं), क्रम वही, गिनती " + Array.from({ length: want }, (_, i) => (i + 1) + "/" + want).join(" "),
        s.cards.length === want && s.cards.join() === FIVE.slice(0, want).map(x => x.id).join() && s.nbox === want && labs(s) === Array.from({ length: want }, (_, i) => (i + 1) + " / " + want).join(","), s.cards.join() + " " + labs(s));
      t("चालक, " + n + " वीडियो: पहले " + (want - 1) + " पाठ के बीच, आख़िरी वीडियो-हिस्से में; लाइसेंस-हिस्सा वीडियो के बाद, उसमें कोई वीडियो नहीं; कोई JS-त्रुटि नहीं",
        sl.slice(0, -1).every(x => !x.inSec && x.inArt && x.mid && /lsn-sec/.test(x.prev) && /lsn-sec/.test(x.next) && !/lsn-lic|lsn-video/.test(x.prev + " " + x.next)) && sl[sl.length - 1].inSec &&
        fq.lic && fq.vidFirst && !fq.boxInLic && o.seen.errors.length === 0, JSON.stringify(fq) + o.seen.errors.join());
      await o.ctx.close();
    }
    for (const [name, json] of [["वेल्डिंग (SE021) की सूची", list(FWID, FIVE, { course_id: "SE021" })], ["डिजिटल मित्र (SE026) की सूची", list(FWID, FIVE)], ["दूसरे पाठ की सूची", FWL("fwd-10-06", FIVE)], ["पुरानी सूची", FWL(FWID, FIVE, { expires_on: "2020-01-01" })]]) {
      o = await open(browser, base, FW105, { json: json }); await settle(o.page); s = await state(o.page);
      t("चालक, " + name + ": पन्ना वैसा ही", s.ran && !s.box && s.cards.length === 0 && s.intro === FW_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120));
      await o.ctx.close();
    }
    o = await open(browser, base, FWD, { json: j => FWL(j, FIVE) }, PHONE); await settle(o.page, 1200); s = await state(o.page);
    const fwT3 = await o.page.evaluate(() => { const r = document.querySelector(".lsn-tools3"), b = r && [].slice.call(r.children).map(x => x.getBoundingClientRect());
      return b && b.length === 3 ? { one: Math.abs(b[0].top - b[1].top) < 6 && Math.abs(b[1].top - b[2].top) < 6 } : null; });
    t("चालक पाठ 1.1, फ़ोन: 3 वीडियो, पाठ-सूची नहीं, आड़ा scroll नहीं, 3 बटन एक पंक्ति में", s.cards.length === 3 && o.seen.toc === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && !!fwT3 && fwT3.one && o.seen.errors.length === 0, s.cards.length + " " + JSON.stringify(fwT3));
    await o.page.click(".lsn-tools3 .lsn-jump summary"); await settle(o.page, 300);
    const fwj = await o.page.evaluate(() => { const l = document.querySelector(".lsn-tools3 .lsn-jumplist"), b = l && l.getBoundingClientRect(); return l ? { vis: b.width > 0 && b.height > 0, inside: b.left >= 0 && b.right <= innerWidth + 1, cur: (l.querySelector(".lsn-jumpcur") || {}).textContent, n: l.querySelectorAll("a").length } : null; });
    t("चालक फ़ोन: \"सभी पाठ\" छूने पर सूची खुली, स्क्रीन के भीतर, अभी का पाठ रंग से, अध्याय-1 के बाक़ी 9 पाठ + पूरी सूची", !!fwj && fwj.vis && fwj.inside && fwj.cur === "पाठ-1.1 (यही)" && fwj.n === 10, JSON.stringify(fwj));
    if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, "fwd-path-fon.png"), fullPage: false });
    await o.ctx.close();
    o = await open(browser, base, "/courses/hi/four-wheeler-driver/", { json: null }, PHONE); await settle(o.page, 900);
    const fwOpen = await o.page.evaluate(() => [].map.call(document.querySelectorAll("details.ci-drop"), d => d.open));
    const fwRot = await o.page.evaluate(() => { const d = document.querySelector("details.ci-drop[open]"); if (!d) return null;
      const r = d.querySelector(".ci-rng"), a = d.querySelector(".ci-arrow"); return { rng: getComputedStyle(r).transform, arrow: getComputedStyle(a).transform, txt: r.textContent }; });
    const fwHome = await o.page.evaluate(() => ({ tick: !!document.getElementById("acsLsnProg"), g: document.querySelectorAll("a.crs-lsn.fwd-g").length, r: document.querySelectorAll("a.crs-lsn.fwd-r").length }));
    t("चालक कोर्स-घर, फ़ोन: player नहीं उतरा, आड़ा scroll नहीं, कोई JS-त्रुटि नहीं, ⏱ पढ़ाई-गिनती का डिब्बा नहीं; नए पढ़ने वाले के लिए बस अध्याय-1 खुला, कोई हरा/लाल नहीं; खुले अध्याय में बस ▼ घूमा, \"10 पाठ\" सीधा",
      o.seen.vqrJs === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && o.seen.errors.length === 0 && !fwHome.tick && fwHome.g === 0 && fwHome.r === 0 &&
      fwOpen.length === 28 && fwOpen.join() === [true].concat(Array(27).fill(false)).join() &&
      !!fwRot && fwRot.rng === "none" && fwRot.arrow !== "none" && fwRot.txt === "10 पाठ ▼", o.seen.errors.join() + " " + JSON.stringify(fwHome) + " " + JSON.stringify(fwRot));
    if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, "fwd-ghar-fon.png"), fullPage: false });
    await o.ctx.close();
    const fwRd = {}; [0, 1, 14].forEach(i => { fwRd["/courses/hi/four-wheeler-driver/" + fwPages[i]] = 1; });   /* 1.1, 1.2 और 2.5 पढ़े */
    o = await open(browser, base, "/courses/hi/four-wheeler-driver/", { json: null, init: { acs_learn_progress: JSON.stringify({ read: fwRd, days: {} }) } }, PHONE); await settle(o.page, 900);
    const fwPr = await o.page.evaluate(() => { const a = [].slice.call(document.querySelectorAll("a.crs-lsn"));
      return { g: a.filter(x => /fwd-g/.test(x.className)).map(x => x.getAttribute("data-num")), r: a.filter(x => /fwd-r/.test(x.className)).map(x => x.getAttribute("data-num")),
        open: [].map.call(document.querySelectorAll("details.ci-drop"), (d, i) => d.open ? i + 1 : 0).filter(Boolean), gc: a[0] ? getComputedStyle(a[0]).color : "" }; });
    t("चालक कोर्स-घर, पढ़ने वाले के फ़ोन पर (1.1, 1.2, 2.5 पढ़े): वही तीन हरे, बीच के छूटे (1.3 से 2.4) लाल, आगे के काले; बस अध्याय-2 खुला",
      fwPr.g.join() === "1.1,1.2,2.5" && fwPr.r.join() === ["1.3", "1.4", "1.5", "1.6", "1.7", "1.8", "1.9", "1.10", "2.1", "2.2", "2.3", "2.4"].join() && fwPr.open.join() === "2" && fwPr.gc === "rgb(46, 125, 50)" && o.seen.errors.length === 0,
      JSON.stringify(fwPr));
    await o.ctx.close();

    /* ---- 14. (v2.3) छह और हुनर-कोर्स: बाईं पाठ-सूची (course-toc v1.2) + वेल्डिंग के दो होल ---- */
    const chk6 = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_course_toc.js"), "--check"], { encoding: "utf8" });
    const SIX = [
      { id: "SE009", nm: "ई-कॉमर्स", dir: "courses/hi/digital/ecom", re: /^ecm-\d{3}-[a-z0-9-]+\.html$/, ch: 24, total: 326, units: "खंड", page: /^ecm-150-/ },
      { id: "SE021", nm: "वेल्डिंग", dir: "courses/hi/welding", re: /^wld-\d{3}-[a-z0-9-]+\.html$/, ch: 12, total: 630, units: "हिस्से", page: /^wld-300-/ },
      { id: "SE022", nm: "टू-व्हीलर", dir: "courses/hi/two-wheeler", re: /^twv-[0-9a-z-]+\.html$/, ch: 30, total: 466, units: "अध्याय", page: /^twv-13-28-/ },
      { id: "SE023", nm: "मशरूम", dir: "courses/hi/mushroom-cultivation-marketing", re: /^msh-\d{3}-[a-z0-9-]+\.html$/, ch: 12, total: 627, units: "खंड", page: /^msh-300-/ },
      { id: "SE024", nm: "चार-पहिया चालक", dir: "courses/hi/four-wheeler-driver", re: /^fwd-[0-9a-z-]+\.html$/, ch: 28, total: 440, units: "अध्याय", page: /^fwd-10-05-/ },
      { id: "PJ016", nm: "DCA", dir: "courses/hi/digital/dca", re: /^dca-\d{3}-[a-z0-9-]+\.html$/, ch: 22, total: 498, units: "खंड", page: /^dca-250-/ },
      /* v3.5 (गुणवत्ता खेप-1): सिलाई के दोनों कोर्स; v3.7: अब यहाँ प्रश्न-वार वीडियो-player (हर पाठ पर 5 सूचियाँ) */
      { id: "SE010", nm: "सिलाई-कटाई", dir: "courses/hi/silai-katai-dress-making", re: /^tg-\d{3}-[a-z0-9-]+\.html$/, ch: 7, total: 245, units: "खंड", page: /^tg-100-/ },
      { id: "SE027", nm: "सिलाई व्यवसाय-बुटीक", dir: "courses/hi/silai-vyavsay-boutique", re: /^tg-\d{3}-[a-z0-9-]+\.html$/, ch: 4, total: 84, units: "खंड", page: /^tg-249-/ } ];
    t("आठों कोर्स (छह + सिलाई के दो) की पाठ-सूची का data ताज़ा (build_course_toc.js --check)", chk6.status === 0 && SIX.every(c => chk6.stdout.indexOf("✅ ताज़ा · " + c.id + ": ") >= 0) && !/❌/.test(chk6.stdout), (chk6.stdout + chk6.stderr).trim().slice(-300));
    for (const c of SIX) {
      const o6 = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/toc/" + c.id + ".json"), "utf8"));
      const us = [].concat.apply([], o6.chapters.map(x => x.lessons.map(l => l.u)));
      const real = fs.readdirSync(path.join(ROOT, c.dir)).filter(f => c.re.test(f) && fs.readFileSync(path.join(ROOT, c.dir, f), "utf8").indexOf("redirect-पर्ची") < 0);
      t(c.nm + ": " + c.ch + " " + c.units + ", " + c.total + " पाठ; हर असली पाठ-पन्ना सूची में, हर पता असली, कोई पुरानी पर्ची नहीं",
        o6.course_id === c.id && o6.chapters.length === c.ch && us.length === c.total && new Set(us).size === c.total && real.length === c.total &&
        real.every(f => us.indexOf("/" + c.dir + "/" + f) >= 0) && us.every(u => fs.existsSync(path.join(ROOT, u))) && o6.units === c.units,
        o6.chapters.length + " " + us.length + " real=" + real.length);
      const P = "/" + c.dir + "/" + real.filter(f => c.page.test(f)).sort()[0], chi = o6.chapters.findIndex(x => x.lessons.some(l => l.u === P));
      let o7 = await open(browser, base, P, { json: null }); await settle(o7.page, 900); let st = await tocState(o7.page);
      t(c.nm + " laptop: पट्टी दिखी, \"" + c.ch + " " + c.units + " · " + c.total + " पाठ\", अभी का पाठ रंग से, बस उसी का हिस्सा खुला",
        chi >= 0 && st.shown && st.n === c.ch && st.sum === c.ch + " " + c.units + " · " + c.total + " पाठ · पढ़े: 0" && st.cur === P && st.aria === "page" && st.curVis &&
        st.open.join() === o6.chapters.map((x, i) => i === chi).join() && st.lens.join() === o6.chapters.map(x => x.lessons.length).join(), st.sum + " cur=" + st.cur + " open=" + st.open.indexOf(true));
      const gap = await o7.page.evaluate(() => { let m = 1e9; [].forEach.call(document.querySelectorAll("#ctoc .ctoc-ls"), a => { if (a.closest("ol").hidden) return;
        const n = a.querySelector(".ctoc-n").getBoundingClientRect(), x = a.querySelector(".ctoc-t").getBoundingClientRect(); m = Math.min(m, x.left - n.right); }); return m; });
      t(c.nm + " laptop: हर पाठ-नंबर और शीर्षक के बीच जगह (\"13.25\" जैसे लंबे नंबर पर भी)", gap >= 4 && gap < 1e9, "कम-से-कम " + gap + "px");
      const vq = { PJ016: "/assets/vqr/PJ016/dca-250.json?d=", SE009: "/assets/vqr/SE009/ecm-150.json?d=", SE022: "/assets/vqr/SE022/" + P.split("/").pop().replace(/\.html$/, "") + ".json?d=", SE021: "/assets/vqr/SE021/wld-300.json?d=", SE024: "/assets/vqr/SE024/fwd-10-05.json?d=", SE023: "/assets/vqr/SE023/msh-300.json?d=",
        SE010: "/assets/vqr/SE010/" + P.split("/").pop().slice(0, 6) + "-q", SE027: "/assets/vqr/SE027/" + P.split("/").pop().slice(0, 6) + "-q" }[c.id];   /* v3.7: सिलाई प्रश्न-वार (5 सूचियाँ) */
      const perQ = c.id === "SE010" || c.id === "SE027";   /* v2.4 DCA, v2.5 ई-कॉमर्स, v2.7 टू-व्हीलर, v2.9 वेल्डिंग, v3.0 चालक */
      t(c.nm + " laptop: " + (perQ ? "वीडियो-player उतरा, हर प्रश्न की अपनी सूची (5) एक-एक बार माँगी" : vq ? "वीडियो-player उतरा, अपनी सूची एक बार माँगी" : "वीडियो-player नहीं उतरा") + ", data एक बार, कोई JS-त्रुटि नहीं, आड़ा scroll नहीं",
        (perQ ? o7.seen.vqrJs === 1 && o7.seen.json.length === 5 && [1, 2, 3, 4, 5].every(k => o7.seen.json.filter(x => x.indexOf(vq + k + ".json?d=") === 0).length === 1) :
         vq ? o7.seen.vqrJs === 1 && o7.seen.json.length === 1 && o7.seen.json[0].indexOf(vq) === 0 : o7.seen.vqrJs === 0) && o7.seen.toc === 1 && o7.seen.errors.length === 0 && (await o7.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0,
        "vqr=" + o7.seen.vqrJs + " toc=" + o7.seen.toc + " " + o7.seen.errors.join());
      await o7.ctx.close();
      o7 = await open(browser, base, P, { json: null }, PHONE); await settle(o7.page, 700);
      t(c.nm + " फ़ोन: पट्टी नहीं, पाठ-सूची का data उतरा ही नहीं", !(await tocState(o7.page)).shown && o7.seen.toc === 0 && o7.seen.errors.length === 0, "toc=" + o7.seen.toc);
      await o7.ctx.close();
    }
    const t22 = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/toc/SE022.json"), "utf8")), c13 = t22.chapters.filter(x => /^अध्याय-13: /.test(x.name))[0];
    t("टू-व्हीलर: अध्याय-13 में 30 पाठ, 13.1 से 13.30 क्रम से (13.26-13.30 अपनी जगह, कोर्स के अंत में नहीं)",
      !!c13 && c13.lessons.map(l => l.n).join() === Array.from({ length: 30 }, (_, i) => "13." + (i + 1)).join() &&
      t22.chapters[t22.chapters.length - 1].lessons.every(l => !/^13\./.test(l.n)), c13 ? c13.lessons.length + "" : "अध्याय-13 नहीं");
    const wDir = path.join(ROOT, "courses/hi/welding"), wAll = fs.readdirSync(wDir).filter(f => /\.html$/.test(f));
    t("वेल्डिंग: 631 पन्नों में कहीं \"हिस्सा-undefined\" नहीं", wAll.length === 631 && wAll.every(f => fs.readFileSync(path.join(wDir, f), "utf8").indexOf("हिस्सा-undefined") < 0), wAll.length + "");
    const w630 = fs.readFileSync(path.join(ROOT, pick("courses/hi/welding", /^wld-630-.*\.html$/)), "utf8");
    t("वेल्डिंग का आख़िरी पाठ: \"🎉 कोर्स-सूची पर लौटें\", \"अगला पाठ: जल्द\" नहीं", /<a class="lsn-navbtn lsn-next" href="\.\/">🎉 कोर्स-सूची पर लौटें<\/a><\/nav>/.test(w630) && w630.indexOf("lsn-soon") < 0, "");
    o = await open(browser, base, "/courses/hi/digital/dca/kyon.html", { json: null }); await settle(o.page, 900);
    t("DCA \"यह कोर्स क्यों\" (laptop): पट्टी नहीं, कोई JS-त्रुटि नहीं", !(await o.page.$("#ctoc")) && o.seen.errors.length === 0, o.seen.errors.join());
    await o.ctx.close();

    /* ---- भाग-21 (v3.1, Founder 01-Dec: "सब बीमारी को खतम करना है") ---- */
    console.log("== भाग-21: hero-फ़ोटो (वेल्डिंग, चालक) · खंड की गिनती सीधी (DCA, ई-कॉमर्स, मशरूम) · चालक-घर की सीढ़ी · प्रमाणपत्र की पंक्ति ==");
    const heroCk = (dir, file, nm) => {
      const idx = fs.readFileSync(path.join(ROOT, dir, "index.html"), "utf8"), fp = path.join(ROOT, dir, "img", file);
      const b = fs.existsSync(fp) ? fs.readFileSync(fp) : null, wh = b && b.slice(12, 16).toString() === "VP8 " ? [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff] : [0, 0];
      const re = new RegExp('<img src="img/' + file.replace(/\./g, "\\.") + '" width="1200" height="675" alt="[^"]{20,}" onerror="this\\.remove\\(\\)"');
      t(nm + " कोर्स-घर (v3.1): hero-चित्र img/" + file + " असली WEBP, 1200×675, 200 KB से कम; पन्ने में ठीक एक बार, नाप लिखा, alt में वर्णन, न खुले तो हटे",
        !!b && b.length < 200 * 1024 && b.slice(0, 4).toString() === "RIFF" && b.slice(8, 12).toString() === "WEBP" && wh.join("x") === "1200x675" &&
        (idx.match(new RegExp('src="img/' + file.replace(/\./g, "\\.") + '"', "g")) || []).length === 1 && re.test(idx), b ? b.length + " bytes, " + wh.join("x") : "फ़ाइल नहीं");
    };
    heroCk("courses/hi/welding", "wld-hero.webp", "वेल्डिंग");
    heroCk("courses/hi/four-wheeler-driver", "fwd-hero.webp", "चालक");
    heroCk("courses/hi/first-code", "pl0-hero.webp", "पायथन");
    const fwI = fs.readFileSync(path.join(ROOT, "courses/hi/four-wheeler-driver/index.html"), "utf8");
    const fwC = fwI.slice(fwI.indexOf("<!-- PAGE-CONTENT-START -->"), fwI.indexOf("<!-- PAGE-CONTENT-END -->"));
    const fwV = fwC.replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<li class="ci-item">[\s\S]*?<\/li>/g, " ").replace(/<[^>]+>/g, "\n").split("\n").map(x => x.trim()).filter(Boolean);
    const fwDash = fwV.filter(x => x.indexOf("—") >= 0 && x.indexOf("सरकारी ड्राइविंग लाइसेंस (Driving Licence) का विकल्प नहीं") < 0);
    t("चालक कोर्स-घर (v3.1): पुराना SVG-चित्र नहीं (फ़ोन पर अक्षर बहुत छोटे थे); कमाई की सीढ़ी असली HTML के 4 पायदान, आख़िरी हरा",
      !/<svg[^>]*viewBox="0 0 800/.test(fwC.replace(/<svg[^>]*aria-label="प्रमाणपत्र का नमूना \(SAMPLE\)"[\s\S]*?<\/svg>/g, "")) && (fwC.match(/<li class="fw-step[^"]*"><span class="fw-step-n">पायदान \d<\/span>/g) || []).length === 4 &&
      (fwC.match(/class="fw-step fw-step-top"/g) || []).length === 1 && fwC.indexOf("🪜 कमाई की सीढ़ी: एक-एक पायदान, साफ़ रास्ता") >= 0, "");
    t("चालक कोर्स-घर (v3.1): पाठों के अपने नाम और लाइसेंस की पक्की पंक्ति छोड़कर, दिखने वाले पाठ में कहीं लंबी रेखा नहीं (अध्याय-नाम, अध्याय-पंक्ति, स्तर-पट्टी, रामदीन चाचा)",
      fwDash.length === 0, fwDash.slice(0, 3).join(" | "));
    const RNG = [["courses/hi/digital/dca", "DCA", 22], ["courses/hi/digital/ecom", "ई-कॉमर्स", 24], ["courses/hi/mushroom-cultivation-marketing", "मशरूम", 12],
                 ["courses/hi/welding", "वेल्डिंग", 12]];
    RNG.forEach(([dir, nm, n]) => {
      const h = fs.readFileSync(path.join(ROOT, dir, "index.html"), "utf8");
      t(nm + " कोर्स-घर: " + n + " खंड, हर एक में गिनती अलग (<span class=\"ci-rng\">पाठ a-b <span class=\"ci-arrow\">▼</span></span>), पुराना \"▼ पाठ\" वाला घूमने वाला रूप कहीं नहीं",
        (h.match(/<details class="ci-drop" data-from="\d+" data-to="\d+">/g) || []).length === n &&
        (h.match(/<span class="ci-rng">पाठ \d+-\d+ <span class="ci-arrow">▼<\/span><\/span><\/summary>/g) || []).length === n && h.indexOf('<span class="ci-arrow">▼ ') < 0 &&
        /\.ci-drop>summary \.ci-rng[^{]*\{[^}]*white-space:nowrap/.test(h) && /\.ci-drop>summary \.ci-rng \.ci-arrow\{display:inline-block\}|\.ci-drop>summary \.ci-arrow\{display:inline-block/.test(h), "");
    });
    const prac = [];
    (function walk(d) { fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).forEach(e => { const r = d + "/" + e.name;
      if (e.isDirectory()) { if (!/^(\.git|node_modules|generator)$/.test(e.name)) walk(r); }
      else if (/\.html$/.test(e.name) && fs.readFileSync(path.join(ROOT, r), "utf8").indexOf("अभी तक प्रैक्टिकल") >= 0) prac.push(r); }); })("courses");
    t("17-Nov नियम: \"इन्होंने अभी तक प्रैक्टिकल नहीं किया\" वाली पंक्ति courses के किसी पन्ने पर नहीं (डिजिटल मित्र का प्रमाणपत्र-नमूना भी)", prac.length === 0, prac.slice(0, 3).join(" "));
    const dmI = fs.readFileSync(path.join(ROOT, "courses/hi/digital-mitra-basic/index.html"), "utf8");
    t("डिजिटल मित्र का प्रमाणपत्र-नमूना: नोट \"यह online पढ़ाई और ऑनलाइन परीक्षा का प्रमाणपत्र है।\" और \"नमूना SAMPLE\" वैसा ही",
      dmI.indexOf(">नोट: यह online पढ़ाई और ऑनलाइन परीक्षा का प्रमाणपत्र है।</text>") >= 0 && dmI.indexOf("नमूना SAMPLE") >= 0, "");
    /* असली browser, फ़ोन: खंड खोलो, बस ▼ घूमे, गिनती सीधी; hero-फ़ोटो सच में खुले; आड़ा scroll नहीं */
    const homes = [["/courses/hi/digital/dca/", "DCA"], ["/courses/hi/digital/ecom/", "ई-कॉमर्स"], ["/courses/hi/mushroom-cultivation-marketing/", "मशरूम"],
                   ["/courses/hi/welding/", "वेल्डिंग"], ["/courses/hi/four-wheeler-driver/", "चालक"]];
    for (const [u, nm] of homes) {
      o = await open(browser, base, u, { json: null }, PHONE); await settle(o.page, 700);
      const d0 = await o.page.$("details.ci-drop:not([open]) > summary");
      if (d0) { await d0.click(); await settle(o.page, 400); }
      const r = await o.page.evaluate(() => { const d = [].slice.call(document.querySelectorAll("details.ci-drop[open]"))[0];
        const rng = d && d.querySelector("summary .ci-rng"), ar = d && d.querySelector("summary .ci-arrow");
        const hero = document.querySelector('img[src$="-hero.webp"]');
        return { open: !!d, rngT: rng ? getComputedStyle(rng).transform : "?", arT: ar ? getComputedStyle(ar).transform : "?", arIn: !!(rng && ar && rng.contains(ar)),
          rngTxt: rng ? rng.textContent.trim() : "", hero: hero ? hero.naturalWidth + "x" + hero.naturalHeight : "नहीं", scroll: document.documentElement.scrollWidth - innerWidth }; });
      const wantHero = /welding|four-wheeler|dca|ecom/.test(u);
      t(nm + " कोर्स-घर, फ़ोन: खंड खोला, गिनती (\"" + r.rngTxt + "\") सीधी (घूमी नहीं), बस ▼ घूमा" + (wantHero ? ", hero-फ़ोटो 1200×675 खुली" : "") + ", आड़ा scroll नहीं, कोई JS-त्रुटि नहीं",
        r.open && r.rngT === "none" && /^matrix\(-1, /.test(r.arT) && r.arIn && /^(पाठ \d+-\d+|\d+ पाठ) ▼$/.test(r.rngTxt) && (!wantHero || r.hero === "1200x675") && r.scroll <= 0 && o.seen.errors.length === 0,
        JSON.stringify(r) + o.seen.errors.join());
      if (SHOTS && /four-wheeler/.test(u)) {
        await o.page.evaluate(() => window.scrollTo(0, 0)); await settle(o.page, 200);
        await o.page.screenshot({ path: path.join(SHOTS, "fwd-ghar-fon-upar.png"), fullPage: false });
        const lad = await o.page.$(".fw-ladder"); if (lad) await lad.screenshot({ path: path.join(SHOTS, "fwd-ghar-fon-seedhi.png") });
      }
      if (SHOTS && /welding/.test(u)) { await o.page.evaluate(() => window.scrollTo(0, 0)); await settle(o.page, 200); await o.page.screenshot({ path: path.join(SHOTS, "wld-ghar-fon-upar.png"), fullPage: false }); }
      if (SHOTS && /digital\/dca/.test(u)) { const sm = await o.page.$("details.ci-drop[open] > summary"); if (sm) await sm.screenshot({ path: path.join(SHOTS, "dca-khand-khula-fon.png") }); }
      await o.ctx.close();
    }
    o = await open(browser, base, "/courses/hi/four-wheeler-driver/", { json: null }, PHONE); await settle(o.page, 600);
    const fs16 = await o.page.evaluate(() => { let m = 99; [].forEach.call(document.querySelectorAll(".fw-ladder, .fw-ladder *"), e => {
      if ([].some.call(e.childNodes, n => n.nodeType === 3 && n.textContent.trim())) m = Math.min(m, parseFloat(getComputedStyle(e).fontSize)); }); return m; });
    t("चालक कोर्स-घर, फ़ोन: कमाई की सीढ़ी का हर अक्षर कम-से-कम 16px (पहले SVG में लगभग 7px)", fs16 >= 16 && fs16 < 99, fs16 + "px");
    await o.ctx.close();

    /* ---- भाग-22 (v3.2, Founder 01-Dec: "क्रम में अगला कोर्स मशरूम ... : Yes"): मशरूम (SE023) डिजिटल मित्र जैसा ---- */
    console.log("== भाग-22: मशरूम (SE023): player v1.8, ऊपर के 3; 3-बटन पंक्ति; फ़ोटो की जगह; कोर्स-घर ==");
    const msDir = path.join(ROOT, "courses/hi/mushroom-cultivation-marketing");
    const msAll = fs.readdirSync(msDir).filter(f => /^msh-\d{3}-[a-z0-9-]+\.html$/.test(f)).sort();
    const msStub = msAll.filter(f => fs.readFileSync(path.join(msDir, f), "utf8").indexOf("redirect-पर्ची") >= 0);   /* पुराने पतों की पर्चियाँ (SEO-सफ़ाई) — पाठ नहीं */
    const msPages = msAll.filter(f => msStub.indexOf(f) < 0);
    const msIds = msPages.map(f => f.slice(0, 7));
    const msMdDir = path.join(ROOT, "generator/data/msh_vqr_md");
    const msMd = fs.existsSync(msMdDir) ? fs.readdirSync(msMdDir).filter(f => /\.md$/.test(f)).map(f => (fs.readFileSync(path.join(msMdDir, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]) : [];
    const msChk = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_msh_vqr_md.js"), "--check"], { encoding: "utf8" });
    t("मशरूम: 627 पाठ-पन्ने, हर पते से बना पाठ-ID (msh-NNN) रोबोट के 627 पाठ-ID से मिलता है; खोज-फ़ाइलें बिलकुल वैसी जैसी बनीं",
      msPages.length === 627 && new Set(msIds).size === 627 && msMd.length === 627 && msIds.every(x => msMd.indexOf(x) >= 0) && msChk.status === 0, msPages.length + "/" + msMd.length + " " + (msChk.stdout || "").trim());
    const msH = msPages.map(f => fs.readFileSync(path.join(msDir, f), "utf8"));
    t("मशरूम: हर पाठ में वीडियो-हिस्सा, course-lesson.js और msh-progress.js (छोटा टेस्ट वहीं से)",
      msH.every(h => h.indexOf('<section class="lsn-sec lsn-video">') >= 0 && h.indexOf('<script src="/assets/course-lesson.js" defer></script>') >= 0 && h.indexOf('<script src="/assets/msh-progress.js" defer></script>') >= 0));
    t("मशरूम: हर पाठ में 3-बटन पंक्ति (सुनो | परिचय | सभी पाठ), पुराना अलग डिब्बा कहीं नहीं, अभी का पाठ एक बार",
      msH.every(h => /<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो<\/button><a class="lsn-toolbtn" href="\.\/">📖 कोर्स-परिचय<\/a><details class="lsn-jump"><summary>📚 सभी पाठ<\/summary>/.test(h) &&
        h.indexOf("इस खंड के सब पाठ") < 0 && h.indexOf('<p class="lsn-tools">') < 0 && (h.match(/class="lsn-jump"/g) || []).length === 1 && (h.match(/<span class="lsn-jumpcur">/g) || []).length === 1));
    const msTi = h => (h.match(/<h1>पाठ-\d+: ([^<]*)<\/h1>/) || [])[1] || "";
    t("मशरूम: वीडियो-हिस्सा लंबी रेखा के बिना; \"दो जीवित रास्ते:\"; DMR सोलन की कड़ी; YouTube-खोज में \"मशरूम\" एक ही बार; पाठ-चित्र की पंक्ति = \"पाठ-चित्र (एक नज़र में): \" + पाठ का नाम (पाठों के अपने नाम की लंबी रेखा अलग खुला होल)",
      msH.every(h => { const m = h.match(/<section class="lsn-sec lsn-video">[\s\S]*?<\/section>/), q = (h.match(/search_query=([^"]+)"/) || [])[1];
        const dq = q ? decodeURIComponent(q) : ""; return !!m && m[0].indexOf("—") < 0 && m[0].indexOf("तब तक दो जीवित रास्ते:") >= 0 &&
        m[0].indexOf('<a class="lsn-vidbtn lsn-vidgov" href="https://dmrsolan.res.in" target="_blank" rel="noopener">') >= 0 &&
        (dq.match(/मशरूम/g) || []).length === 1 && h.indexOf("<figcaption>पाठ-चित्र (एक नज़र में): " + msTi(h) + "</figcaption>") >= 0 && !!msTi(h); }));
    const msImg = fs.existsSync(path.join(msDir, "img")) ? fs.readdirSync(path.join(msDir, "img")).filter(f => /^msh-\d{3}\.webp$/.test(f)) : [];
    t("मशरूम: पाठ-फ़ोटो सिर्फ़ जहाँ फ़ाइल है (अभी " + msImg.length + "); टूटी तस्वीर कहीं नहीं",
      msPages.every((f, i) => { const want = msImg.indexOf(f.slice(0, 7) + ".webp") >= 0; return want === (msH[i].indexOf('<img class="lsn-photo" src="img/' + f.slice(0, 7) + '.webp"') >= 0) && (msH[i].match(/class="lsn-photo"/g) || []).length === (want ? 1 : 0); }), msImg.length + "");
    const msNav = h => { const n = (h.match(/<nav class="lsn-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
      return { prev: (n.match(/<a class="lsn-navbtn" href="([^"]+)">/) || [])[1], next: (n.match(/<a class="lsn-navbtn lsn-next" href="([^"]+)"[^>]*>([^<]*)</) || []).slice(1) }; };
    const msBad = msPages.filter((f, i) => { const v = msNav(msH[i]); return v.prev !== (msPages[i - 1] || "./") ||
      (i < 626 ? v.next[0] !== msPages[i + 1] || v.next[1] !== "अगला पाठ →" : v.next[0] !== "./" || v.next[1] !== "🎉 कोर्स-सूची पर लौटें"); });
    t("मशरूम: पिछला/अगला 1 से 627 क्रम से (पाठ-1 पर \"कोर्स-परिचय\", पाठ-627 पर \"🎉 कोर्स-सूची पर लौटें\")", msBad.length === 0, msBad.slice(0, 3).join(" "));
    const msIdx = fs.readFileSync(path.join(msDir, "index.html"), "utf8");
    const msCert = (fs.readFileSync(path.join(ROOT, "assets/courses_data.js"), "utf8").match(/"id": "SE023"[^}]*?"cert_hi": "([^"]+)", "cert_en": "([^"]+)"/) || []).slice(1);
    const msC = msIdx.slice(msIdx.indexOf("<!-- PAGE-CONTENT-START -->"), msIdx.indexOf("<!-- PAGE-CONTENT-END -->"));
    const msV = msC.replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<li class="ci-item">[\s\S]*?<\/li>/g, " ").replace(/<[^>]+>/g, "\n").split("\n").map(x => x.trim()).filter(Boolean);
    const msDrops = (msIdx.match(/<details class="ci-drop" data-from="(\d+)" data-to="(\d+)">/g) || []).map(x => x.match(/\d+/g).join("-"));
    t("मशरूम कोर्स-घर: h1 एक; प्रमाणपत्र-नमूना (नाम courses_data के SE023 cert_hi/cert_en से: " + msCert[0] + "), फ़ीस-सारणी; practical वाली पंक्ति नहीं; \"यह कोर्स क्यों\" की कड़ी; परीक्षा ₹0 सबके लिए (₹100 कहीं नहीं), ₹125 प्रमाणपत्र सक्रिय गोल्डन बैज के साथ, 5 साल मान्य",
      msCert.length === 2 && msIdx.indexOf(msCert[0]) >= 0 && msIdx.indexOf(msCert[1].replace(/&/g, "&amp;")) >= 0 && (msIdx.match(/<h1[ >]/g) || []).length === 1 &&
      msIdx.indexOf('id="msh-fees"') >= 0 && /<svg[^>]*>[\s\S]*?नमूना[\s\S]*?<\/svg>/.test(msIdx) && msIdx.indexOf("अभी तक प्रैक्टिकल") < 0 &&
      msIdx.indexOf('<a class="lsn-toolbtn" href="kyon.html">💛 पहले यह पढ़ें: यह कोर्स क्यों</a>') >= 0 && /<b>₹0: सबके लिए /.test(msIdx) && !/₹\s*100\b/.test(msIdx) && msIdx.indexOf("सक्रिय गोल्डन बैज") >= 0 && /5 साल/.test(msIdx) && /<b>₹125<\/b>/.test(msIdx), msCert.join(" | "));
    t("मशरूम कोर्स-घर: 12 खंड dropdown में, 627 पाठ-कड़ियाँ, गिनती तीर से बाहर; msh-progress.js; दिखने वाले पाठ में लंबी रेखा नहीं (पाठों के अपने नाम और site का नीचे वाला हिस्सा छोड़कर)",
      msDrops.join() === "1-39,40-73,74-123,124-177,178-233,234-293,294-359,360-413,414-461,462-493,494-559,560-627" && (msIdx.match(/<a class="msh-lsn" data-num="\d+" href="msh-/g) || []).length === 627 &&
      (msIdx.match(/<span class="ci-rng">पाठ \d+-\d+ <span class="ci-arrow">▼<\/span><\/span>/g) || []).length === 12 && msIdx.indexOf('<script src="/assets/msh-progress.js" defer></script>') >= 0 &&
      msV.filter(x => x.indexOf("—") >= 0).length === 0, msV.filter(x => x.indexOf("—") >= 0).slice(0, 2).join(" | "));
    heroCk("courses/hi/mushroom-cultivation-marketing", "msh-hero.webp", "मशरूम");
    const vis = f => { let inC = false; return fs.readFileSync(path.join(ROOT, f), "utf8").split("\n").map(l => {   /* code के दिखने वाले हिस्से: टिप्पणियाँ हटाकर */
      let m = l; if (inC) { if (m.indexOf("*/") < 0) return ""; m = m.slice(m.indexOf("*/") + 2); inC = false; }
      m = m.replace(/\/\*[\s\S]*?\*\//g, ""); if (m.indexOf("/*") >= 0) { inC = true; m = m.slice(0, m.indexOf("/*")); }
      return m.replace(/(^|[^:])\/\/.*$/, "$1"); }).join("\n"); };
    t("मशरूम: छोटे टेस्ट (msh-progress.js v1.3) और course-lesson.js (पढ़ाई-घड़ी, पाठ-परीक्षा, राय, WhatsApp) के दिखने वाले वाक्यों में लंबी रेखा नहीं",
      vis("assets/msh-progress.js").indexOf("—") < 0 && vis("assets/course-lesson.js").indexOf("—") < 0 && /msh-progress\.js v1\.3/.test(fs.readFileSync(path.join(ROOT, "assets/msh-progress.js"), "utf8")));
    /* v3.2: "कमाई के सात रास्ते" (Founder का भेजा मशरूम-मूल्य-शृंखला सर्वे, 01-Dec रात) — data से, हर कड़ी सही खंड/पाठ पर */
    const MSC = require(path.join(ROOT, "generator/data/mushroom_course_data.js")).MUSHROOM_COURSE;
    const msFirst = no => { const p = MSC.parts.find(x => x.no === no); return p && msPages.find(f => +f.slice(4, 7) === p.from); };
    const msRs = (msIdx.match(/<section class="lsn-sec" id="msh-raste">[\s\S]*?<\/section>/) || [""])[0];
    const msRows = msRs.match(/<tr data-rasta="[^"]+">[\s\S]*?<\/tr>/g) || [];
    const msRowOk = MSC.raste.every((x, i) => { const r = msRows[i] || "", hrefs = (r.match(/href="([^"]+)"/g) || []).map(h => h.slice(6, -1));
      return r.indexOf('data-rasta="' + x.r + '"') >= 0 && hrefs.length === x.khand.length && hrefs.every((h, j) => h === msFirst(x.khand[j]) && fs.existsSync(path.join(msDir, h))); });
    const msKis = (msRs.match(/<p id="msh-kisme">[\s\S]*?<\/p>/) || [""])[0];
    const msKisOk = MSC.kisme.every(k => { const f = msPages.find(x => +x.slice(4, 7) === k.n), h = f ? msH[msPages.indexOf(f)] : "";
      return !!f && msKis.indexOf('<a href="' + f + '"') >= 0 && msTi(h).indexOf(k.w) >= 0; });
    t("मशरूम कोर्स-घर: \"कमाई के सात रास्ते\" — 7 पंक्तियाँ data के क्रम से, हर \"पढ़ो\" कड़ी उसी खंड के पहले पाठ पर; पाठ-32 की कड़ी; दूसरी किस्मों की " + MSC.kisme.length + " कड़ियाँ सही पाठ पर (पाठ के शीर्षक में वही नाम); परिचय के बाद, प्रमाणपत्र से पहले; लंबी रेखा नहीं",
      MSC.raste.length === 7 && msRows.length === 7 && msRowOk && msKisOk && msRs.indexOf('<a href="' + msPages[31] + '"') >= 0 &&
      msIdx.indexOf("यह कोर्स किसके लिए है") < msIdx.indexOf('id="msh-raste"') && msIdx.indexOf('id="msh-raste"') < msIdx.indexOf("📜 प्रमाणपत्र का नमूना") && msRs.replace(/<[^>]+>/g, " ").indexOf("—") < 0,
      msRows.length + " " + msRowOk + " " + msKisOk);
    let msre = /^$NAHIN/;
    try { msre = new RegExp((cl.match(/var msh=\/(\^\\\/courses\\\/hi\\\/mushroom-cultivation-marketing[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { msre = /^$NAHIN/; }
    const mshit = allH.filter(u => msre.test(u));
    const mshReal = mshit.filter(u => msStub.indexOf(u.split("/").pop()) < 0);
    t("loader का मशरूम-नियम सिर्फ़ इन 627 पाठ-पतों पर (कोर्स-घर, यह-कोर्स-क्यों और उद्यम-पन्ने पर नहीं; पुराने पतों की " + msStub.length + " पर्चियाँ तुरंत नए पते पर भेजती हैं); दूसरे कोर्सों से कोई साझा नहीं",
      mshReal.length === 627 && mshit.length === 627 + msStub.length && mshit.every(u => /^\/courses\/hi\/mushroom-cultivation-marketing\/msh-\d{3}-/.test(u)) && !allH.some(u => msre.test(u) && (dre.test(u) || ere.test(u) || lre.test(u) || pre.test(u) || twre.test(u) || wlre.test(u) || fwre.test(u))), mshReal.length + "+" + msStub.length);
    t("loader और player का पता-नियम एक (मशरूम; ऊपर के 3; पाठ-ID = msh-NNN)",
      pl.indexOf("{ re: /^\\/courses\\/hi\\/mushroom-cultivation-marketing\\/msh-(\\d{3})-[a-z0-9-]+\\.html$/, id: \"SE023\", show: 3,   /* v1.8 */\n      lesson: function (m) { return \"msh-\" + m[1]; } }") >= 0 &&
      String(msre) === "/^\\/courses\\/hi\\/mushroom-cultivation-marketing\\/msh-\\d{3}-[a-z0-9-]+\\.html$/");
    const MSL = (lid, items, over) => list(lid, items, Object.assign({ course_id: "SE023" }, over || {}));
    const MS_ORIG = (fs.readFileSync(path.join(ROOT, MS300), "utf8").match(/<section class="lsn-sec lsn-video">\s*<h2>[^<]*<\/h2>\s*<p>([^<]*)<\/p>/) || [])[1];
    o = await open(browser, base, MS300, { json: null }); await settle(o.page, 900); s = await state(o.page); let mq = await dcState(o.page);
    t("मशरूम, सूची नहीं (404): player चला, पन्ना वैसा ही, YouTube-खोज बटन बचा; छोटा टेस्ट (5 प्रश्न) वीडियो-हिस्से के बाद",
      s.ran && !s.box && s.cards.length === 0 && s.intro === MS_ORIG && !!MS_ORIG && s.search && mq.quiz && mq.nq === 5 && mq.vidFirst && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120) + JSON.stringify(mq) + o.seen.errors.join());
    t("मशरूम: सूची का पता /assets/vqr/SE023/msh-300.json?d=आज", o.seen.json.length === 1 && /^\/assets\/vqr\/SE023\/msh-300\.json\?d=\d{4}-\d{2}-\d{2}$/.test(o.seen.json[0]), o.seen.json.join());
    await o.ctx.close();
    for (const n of [1, 3, 5]) {
      o = await open(browser, base, MS300, { json: MSL("msh-300", FIVE.slice(0, n), { show: 9 }) }); await settle(o.page, 1100); s = await state(o.page); mq = await dcState(o.page);
      const want = Math.min(n, 3), sl = s.slots;
      t("मशरूम, " + n + " वीडियो की सूची: " + want + " कार्ड (ऊपर के 3 से ज़्यादा कभी नहीं), क्रम वही, गिनती " + Array.from({ length: want }, (_, i) => (i + 1) + "/" + want).join(" "),
        s.cards.length === want && s.cards.join() === FIVE.slice(0, want).map(x => x.id).join() && s.nbox === want && labs(s) === Array.from({ length: want }, (_, i) => (i + 1) + " / " + want).join(","), s.cards.join() + " " + labs(s));
      t("मशरूम, " + n + " वीडियो: पहले " + (want - 1) + " पाठ के बीच, आख़िरी वीडियो-हिस्से में; वीडियो-हिस्सा छोटे टेस्ट (5 प्रश्न) से पहले; 👍👎 पट्टी; कोई JS-त्रुटि नहीं",
        sl.slice(0, -1).every(x => !x.inSec && x.inArt && x.mid && /lsn-sec/.test(x.prev) && /lsn-sec/.test(x.next)) && sl.length === want && sl[sl.length - 1].inSec && mq.quiz && mq.nq === 5 && mq.vidFirst && o.seen.errors.length === 0 && s.react,
        JSON.stringify(mq) + o.seen.errors.join());
      await o.ctx.close();
    }
    for (const [name, json] of [["DCA (PJ016) की सूची", list("msh-300", FIVE, { course_id: "PJ016" })], ["वेल्डिंग (SE021) की सूची", list("msh-300", FIVE, { course_id: "SE021" })], ["दूसरे पाठ की सूची", MSL("msh-301", FIVE)], ["पुरानी सूची", MSL("msh-300", FIVE, { expires_on: "2020-01-01" })]]) {
      o = await open(browser, base, MS300, { json: json }); await settle(o.page); s = await state(o.page);
      t("मशरूम, " + name + ": पन्ना वैसा ही", s.ran && !s.box && s.cards.length === 0 && s.intro === MS_ORIG && s.search && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120));
      await o.ctx.close();
    }
    o = await open(browser, base, MSH, { json: j => MSL(j, FIVE) }, PHONE); await settle(o.page, 1200); s = await state(o.page);
    const msT3 = await o.page.evaluate(() => { const r = document.querySelector(".lsn-tools3"), b = r && [].slice.call(r.children).map(x => x.getBoundingClientRect());
      return b && b.length === 3 ? { one: Math.abs(b[0].top - b[1].top) < 6 && Math.abs(b[1].top - b[2].top) < 6 } : null; });
    t("मशरूम पाठ-1, फ़ोन: 3 वीडियो, पाठ-सूची नहीं, आड़ा scroll नहीं, 3 बटन एक पंक्ति में", s.cards.length === 3 && o.seen.toc === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && !!msT3 && msT3.one && o.seen.errors.length === 0, s.cards.length + " " + JSON.stringify(msT3));
    await o.page.click(".lsn-tools3 .lsn-jump summary"); await settle(o.page, 300);
    const msj = await o.page.evaluate(() => { const l = document.querySelector(".lsn-tools3 .lsn-jumplist"), b = l && l.getBoundingClientRect(); return l ? { vis: b.width > 0 && b.height > 0, inside: b.left >= 0 && b.right <= innerWidth + 1, cur: (l.querySelector(".lsn-jumpcur") || {}).textContent, n: l.querySelectorAll("a").length } : null; });
    t("मशरूम फ़ोन: \"सभी पाठ\" छूने पर सूची खुली, स्क्रीन के भीतर, अभी का पाठ रंग से, खंड-1 के बाक़ी 38 पाठ + पूरी सूची", !!msj && msj.vis && msj.inside && msj.cur === "पाठ-1 (यही)" && msj.n === 39, JSON.stringify(msj));
    if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, "msh-path-fon.png"), fullPage: false });
    await o.ctx.close();
    o = await open(browser, base, "/courses/hi/mushroom-cultivation-marketing/", { json: null }, PHONE); await settle(o.page, 900);
    const msHome = await o.page.evaluate(() => { const f = document.getElementById("msh-fees"), sv = [].slice.call(document.querySelectorAll("svg")).filter(x => /नमूना/.test(x.textContent))[0];
      return { fees: !!f, sample: !!sv && sv.getBoundingClientRect().width > 250, scroll: document.documentElement.scrollWidth - innerWidth }; });
    t("मशरूम कोर्स-घर, फ़ोन: फ़ीस चार्ट और प्रमाणपत्र-नमूना दिखे, आड़ा scroll नहीं, कोई JS-त्रुटि नहीं", msHome.fees && msHome.sample && msHome.scroll <= 0 && o.seen.errors.length === 0, JSON.stringify(msHome) + o.seen.errors.join());
    if (SHOTS) { await o.page.screenshot({ path: path.join(SHOTS, "msh-ghar-fon.png"), fullPage: false }); }
    await o.ctx.close();
    /* ---- भाग-23 (v3.3, Founder 01-Dec: "AI डिजिटल मास्टर ... डिजिटल मित्र के जैसा ... लेसन के नाम गूगल SEO से"): एआई डिजिटल मास्टर (PJ017) ---- */
    console.log("== भाग-23: एआई डिजिटल मास्टर (PJ017): 150 नए पाठ, player v1.9 (ऊपर के 3), बाईं पाठ-सूची, पुराने पतों की पर्ची, कोर्स-घर, परीक्षा-द्वार ==");
    const adDir = path.join(ROOT, "courses/hi/digital/ai-digital-master");
    const adAll = fs.readdirSync(adDir).filter(f => /^aidm-\d{3}-[a-z0-9-]+\.html$/.test(f)).sort();
    const adStub = adAll.filter(f => fs.readFileSync(path.join(adDir, f), "utf8").indexOf("redirect-पर्ची") >= 0);
    const adPages = adAll.filter(f => adStub.indexOf(f) < 0);
    const AP = require(path.join(ROOT, "generator/data/aidm_path_suchi.js")), AOLD = require(path.join(ROOT, "generator/data/legacy_rename_map_aidm.json"));
    const adMdDir = path.join(ROOT, "generator/data/aidm_lessons_md");
    const adMd = fs.readdirSync(adMdDir).filter(f => /\.md$/.test(f)).map(f => (fs.readFileSync(path.join(adMdDir, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]);
    t("एआई डिजिटल मास्टर: 150 पाठ-पन्ने, ठीक पाठ-सूची (aidm_path_suchi.js) के पतों पर; हर पते का पाठ-ID (aidm-NNN) रोबोट की 150 खोज-फ़ाइलों (aidm_lessons_md) में",
      adPages.length === 150 && adPages.join() === AP.LESSONS.map(l => l.file).join() && adMd.length === 150 && adPages.every(f => adMd.indexOf(f.slice(0, 8)) >= 0), adPages.length + "/" + adMd.length);
    const adH = adPages.map(f => fs.readFileSync(path.join(adDir, f), "utf8"));
    t("एआई डिजिटल मास्टर: हर पाठ में वीडियो-हिस्सा, छोटा टेस्ट (5 प्रश्न), course-lesson.js; robots=index; 3-बटन पंक्ति (सुनो | परिचय | सभी पाठ), अभी का पाठ एक बार",
      adH.every(h => h.indexOf('<section class="lsn-sec lsn-video">') >= 0 && (h.match(/<div class="qz" /g) || h.match(/class="qz"/g) || []).length === 5 &&
        h.indexOf('<script src="/assets/course-lesson.js" defer></script>') >= 0 && h.indexOf('name="robots" content="index, follow') >= 0 &&
        /<div class="lsn-tools3"><button type="button" class="lsn-speakall" data-speakall>🔊 पूरा पाठ सुनो<\/button><a class="lsn-toolbtn" href="\/courses\/hi\/digital\/ai-digital-master\/">📖 कोर्स-परिचय<\/a><details class="lsn-jump"><summary>📚 सभी पाठ<\/summary>/.test(h) &&
        (h.match(/<span class="lsn-jumpcur">/g) || []).length === 1));
    const adNav = h => { const n = (h.match(/<nav class="lsn-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
      return { prev: (n.match(/<a class="lsn-navbtn" href="([^"]+)">/) || [])[1], next: (n.match(/<a class="lsn-navbtn lsn-next" href="([^"]+)"[^>]*>([^<]*)</) || []).slice(1), soon: /lsn-soon/.test(n) }; };
    const adBad = adPages.filter((f, i) => { const v = adNav(adH[i]); return v.soon || v.prev !== (adPages[i - 1] || "/courses/hi/digital/ai-digital-master/") ||
      (i < 149 ? v.next[0] !== adPages[i + 1] || v.next[1] !== "अगला पाठ →" : v.next[0] !== "./" || v.next[1] !== "🎉 कोर्स पूरा: कोर्स-घर पर लौटें"); });
    t("एआई डिजिटल मास्टर: पिछला/अगला 1 से 150 क्रम से (पाठ-1 पर \"कोर्स-परिचय\", पाठ-150 पर \"🎉 कोर्स पूरा: कोर्स-घर पर लौटें\", \"अगला पाठ: जल्द\" कहीं नहीं)", adBad.length === 0, adBad.slice(0, 3).join(" "));
    const adImg = fs.readdirSync(path.join(adDir, "img")).filter(f => /^aidm-\d{3}\.webp$/.test(f));
    const AC = JSON.parse(fs.readFileSync(path.join(ROOT, "generator/data/aidm_chitra.json"), "utf8"));
    const acIds = (Array.isArray(AC) ? AC : AC.items || AC.photos || []).map(x => x.id);
    t("एआई डिजिटल मास्टर: पाठ-फ़ोटो सिर्फ़ जहाँ फ़ाइल है (" + adImg.length + "), हर फ़ोटो का श्रेय (aidm_chitra.json) और पन्ने पर श्रेय-पंक्ति; टूटी तस्वीर कहीं नहीं",
      adImg.length === 58 && acIds.length === 58 && adImg.indexOf("aidm-029.webp") < 0 && adPages.every((f, i) => { const id = f.slice(0, 8), want = adImg.indexOf(id + ".webp") >= 0, h = adH[i];
        return want === (h.indexOf('<img class="lsn-photo" src="img/' + id + '.webp"') >= 0) && (h.match(/class="lsn-photo"/g) || []).length === (want ? 1 : 0) &&
          want === (acIds.indexOf(id) >= 0) && (!want || /<figcaption[^>]*>फ़ोटो: /.test(h)); }), adImg.length + " " + acIds.length);
    /* v3.4 (02-Dec, ChatGPT ऑडिट के सुधार M01/M02/M04/L01 का पहरा) */
    const adCap = adH.map(h => (h.match(/<figcaption[^>]*>(फ़ोटो: [\s\S]*?)<\/figcaption>/) || [])[1]).filter(Boolean);
    t("एआई डिजिटल मास्टर (ऑडिट M01): हर फ़ोटो-श्रेय में लेखक लिखा है (नाम, या नाम दर्ज न हो तो «लेखक: अज्ञात»; अनुमान नहीं)",
      adCap.length === 58 && adCap.every(c => /लेखक: (<a [^>]+>\([^)<]+\)<\/a>|\([^)<]+\)|अज्ञात)/.test(c)) && adCap.filter(c => /लेखक: अज्ञात/.test(c)).length === 4, adCap.length + " अज्ञात=" + adCap.filter(c => /लेखक: अज्ञात/.test(c)).length);
    const HC = '<style>.lsn-head h1{text-align:center}.lsn-sec h2{text-align:center;border-left:0;padding-left:0}';
    t("एआई डिजिटल मास्टर (ऑडिट M02, Founder का शीर्षक-केंद्र नियम): सब 150 पाठों और कोर्स-घर में शीर्षक बीच में (सिलाई जैसा नियम); कोर्स-घर का hero भी बीच में",
      adH.every(h => h.indexOf(HC) >= 0) && fs.readFileSync(path.join(adDir, "index.html"), "utf8").indexOf(HC) >= 0 &&
        /<section style="background:linear-gradient\(135deg,#0B1F3A 0%,#1565C0 100%\);[^"]*text-align:center">\s*<p class="lsn-crumb"/.test(fs.readFileSync(path.join(adDir, "index.html"), "utf8")));
    const adDisc = [107, 116, 118, 121, 123, 124, 125, 127, 128, 129].filter(n => { const h = adH[n - 1]; return !new RegExp("(क़ानूनी|कर|वित्तीय)[^<।]{0,20}सलाह नहीं है".normalize("NFD")).test(h.replace(/<[^>]+>/g, "").normalize("NFD")); });
    t("एआई डिजिटल मास्टर (ऑडिट M04): क़ानून/कर/पैसे वाले 10 पाठों (107, 116, 118, 121, 123, 124, 125, 127, 128, 129) में «… सलाह नहीं है» चेतावनी", adDisc.length === 0, adDisc.join(","));
    const adNumDup = adPages.filter((f, i) => (adH[i].match(/<svg[\s\S]*?<\/svg>/g) || []).some(sv => { const seen = {}; let d = false;
      (sv.match(/<text[^>]*>\s*\d+[.-][^<]*/g) || []).forEach(x => { const xm = (x.match(/x="(\d+)"/) || [])[1] || "-", n = (x.match(/>\s*(\d+)\./) || [])[1]; if (!n) return; const k = xm + ":" + n; if (seen[k]) d = true; seen[k] = 1; }); return d; }));
    t("एआई डिजिटल मास्टर (ऑडिट L01): रेखा-चित्रों में एक ही खाने-कतार में क्रम-संख्या दोहराई नहीं (पाठ-27 में 6-क, 6-ख)", adNumDup.length === 0 && /6-क\. स्पॉन्सर/.test(adH[26]) && /6-ख\. एफ़िलिएट/.test(adH[26]), adNumDup.join(" "));
    /* पुराने पते: L001-L150 और 14-Sep वाले aidm-NNN-... = पर्ची v2 (noindex नहीं) सीधे नए पते पर; /vc/ की पर्चियाँ भी सीधे (ज़ंजीर नहीं) */
    const MK2 = "<!-- ACS redirect-पर्ची v2 · build_moved_stubs.js · हाथ से न बदलें -->";
    const slipTo = f => { const h = fs.readFileSync(f, "utf8"); return h.indexOf(MK2) >= 0 && h.indexOf("noindex") < 0 ? (h.match(/http-equiv="refresh" content="0; url=([^"]+)"/) || [])[1] : "बनावट ग़लत"; };
    const adSlipBad = [];
    AP.LESSONS.forEach(l => { const k = "L" + String(l.n).padStart(3, "0"), to = "/courses/hi/digital/ai-digital-master/" + l.file;
      [k + ".html", AOLD[k]].forEach(o => { if (o === l.file) return; const f = path.join(adDir, o); if (!fs.existsSync(f) || slipTo(f) !== to) adSlipBad.push(o); }); });
    t("एआई डिजिटल मास्टर: 299 पुराने पते (L001-L150 और 149 पुराने aidm-NNN-... नाम; पाठ-80 का नाम वही) पर्ची v2 हैं, noindex नहीं, और हर एक उसी पाठ के नए पते पर",
      adSlipBad.length === 0 && adStub.length === 149, adSlipBad.slice(0, 3).join(" ") + " stub=" + adStub.length);
    const vcBad = allH.filter(u => /^\/vc\//.test(u)).filter(u => { const h = fs.readFileSync(path.join(ROOT, u), "utf8"), to = (h.match(/http-equiv="refresh" content="0; url=([^"]+)"/) || [])[1];
      if (!to || to.indexOf("/courses/hi/digital/ai-digital-master/") !== 0) return false; const tf = path.join(ROOT, to.endsWith("/") ? to + "index.html" : to);
      return !fs.existsSync(tf) || /http-equiv="refresh"/.test(fs.readFileSync(tf, "utf8")); });
    t("पुराने /vc/ पते: जो पर्ची एआई डिजिटल मास्टर पर भेजती है, वह सीधे असली पन्ने पर (पर्ची से पर्ची की ज़ंजीर नहीं)", vcBad.length === 0, vcBad.slice(0, 3).join(" "));
    const adIdx = fs.readFileSync(path.join(adDir, "index.html"), "utf8");
    const adCert = (fs.readFileSync(path.join(ROOT, "assets/courses_data.js"), "utf8").match(/"id": "PJ017"[^}]*?"cert_hi": "([^"]+)", "cert_en": "([^"]+)"/) || []).slice(1);
    const adC = adIdx.slice(adIdx.indexOf("<!-- PAGE-CONTENT-START -->"), adIdx.indexOf("<!-- PAGE-CONTENT-END -->"));
    const adV = adC.replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<li class="ci-item">[\s\S]*?<\/li>/g, " ").replace(/<[^>]+>/g, "\n").split("\n").map(x => x.trim()).filter(Boolean);
    t("एआई डिजिटल मास्टर कोर्स-घर: h1 एक; बैनर img/aidm-hero.webp (1200×675 नाप लिखा, alt में वर्णन); प्रमाणपत्र-नमूना (नाम courses_data के PJ017 cert_hi/cert_en से: " + adCert[0] + "); फ़ीस-चार्ट (परीक्षा ₹0 सबके लिए, ₹100 कहीं नहीं; प्रमाणपत्र ₹125 सक्रिय गोल्डन बैज के साथ, 5 साल मान्य); practical वाली पंक्ति नहीं; 150 पाठ-कड़ियाँ; दिखने वाले पाठ में लंबी रेखा नहीं",
      adCert.length === 2 && adCert[0] === "एआई डिजिटल मास्टर में प्रमाणपत्र" && adIdx.indexOf(adCert[0]) >= 0 && adIdx.indexOf(adCert[1]) >= 0 && (adIdx.match(/<h1[ >]/g) || []).length === 1 &&
        /<img src="img\/aidm-hero\.webp" width="1200" height="675" alt="[^"]{40,}"/.test(adIdx) && adIdx.indexOf('id="aidm-fees"') >= 0 && /<svg[^>]*>[\s\S]*?नमूना[\s\S]*?<\/svg>/.test(adIdx) &&
        adIdx.indexOf("अभी तक प्रैक्टिकल") < 0 && /<b>₹0: सबके लिए /.test(adIdx) && !/₹\s*100\b/.test(adIdx) && adIdx.indexOf("सक्रिय गोल्डन बैज") >= 0 && /5 साल/.test(adIdx) && /<b>₹125<\/b>/.test(adIdx) &&
        AP.LESSONS.every(l => adIdx.indexOf('href="' + l.file + '"') >= 0) && adV.filter(x => /[—–]/.test(x)).length === 0, adCert.join(" | ") + " " + adV.filter(x => /[—–]/.test(x)).slice(0, 2).join(" | "));
    const ahero = fs.readFileSync(path.join(adDir, "img/aidm-hero.webp"));
    t("एआई डिजिटल मास्टर बैनर: असली WEBP, 1200×675, 200 KB से कम", ahero.slice(0, 4).toString() === "RIFF" && ahero.slice(8, 12).toString() === "WEBP" && ahero.length < 200 * 1024, ahero.length + " bytes");
    /* पाठ-सूची (laptop) और परीक्षा-द्वार */
    const tocJ = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/toc/PJ017.json"), "utf8"));
    const tocChk = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_course_toc.js"), "--check"], { encoding: "utf8" });
    t("एआई डिजिटल मास्टर: बाईं पाठ-सूची का data PJ017.json ताज़ा (13 खंड, 150 पाठ, क्रम = पाठ-सूची); course-toc.js में इस कोर्स का पता",
      tocChk.status === 0 && tocJ.total === 150 && tocJ.chapters.length === 13 && [].concat.apply([], tocJ.chapters.map(c => c.lessons.map(x => x.u))).join() === adPages.map(f => "/courses/hi/digital/ai-digital-master/" + f).join() &&
        fs.readFileSync(path.join(ROOT, "assets/course-toc.js"), "utf8").indexOf('"/courses/hi/digital/ai-digital-master/": "/assets/toc/PJ017.json"') >= 0, (tocChk.stdout || "").split("\n").filter(x => /PJ017/.test(x)).join(""));
    const exd = fs.readFileSync(path.join(ROOT, "assets/exam_data.js"), "utf8"), dsh = fs.readFileSync(path.join(ROOT, "assets/dashboard.js"), "utf8");
    t("एआई डिजिटल मास्टर: परीक्षा-द्वार (exam_data.js में PJ017, प्रश्न ख़ाली = server-मोड; dashboard में SERVER_EXAM_COURSES PJ017); repo में aidm_bank कहीं नहीं",
      /"PJ017": \{ name: "[^"]+", minLessons: 0, pass: 60, q: \[\s*\/\*[\s\S]*?\*\/\s*\] \}/.test(exd) && /SERVER_EXAM_COURSES = \{[^}]*\bPJ017: true/.test(dsh) &&
        !fs.existsSync(path.join(ROOT, "functions")) && allH.concat(fs.readdirSync(path.join(ROOT, "assets"))).every(u => u.indexOf("aidm_bank") < 0));
    let adre = /^$NAHIN/;
    try { adre = new RegExp((cl.match(/var aidm=\/(\^\\\/courses\\\/hi\\\/digital\\\/ai-digital-master[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { adre = /^$NAHIN/; }
    const adhit = allH.filter(u => adre.test(u)), adReal = adhit.filter(u => adStub.indexOf(u.split("/").pop()) < 0);
    t("loader का एआई-डिजिटल-मास्टर-नियम सिर्फ़ इन 150 पाठ-पतों पर (कोर्स-घर पर नहीं; " + adStub.length + " पुराने-नाम की पर्चियाँ नियम में आती हैं, पर उन पर loader उतरता ही नहीं); किसी और कोर्स का नियम इन पर नहीं",
      adReal.length === 150 && adhit.length === 150 + adStub.length && adhit.every(u => /^\/courses\/hi\/digital\/ai-digital-master\/aidm-\d{3}-/.test(u)) &&
        !allH.some(u => adre.test(u) && (dre.test(u) || ere.test(u) || lre.test(u) || pre.test(u) || twre.test(u) || wlre.test(u) || fwre.test(u) || msre.test(u))) &&
        adStub.every(f => fs.readFileSync(path.join(adDir, f), "utf8").indexOf("course-lesson.js") < 0), adReal.length + "+" + adStub.length);
    t("loader और player का पता-नियम एक (एआई डिजिटल मास्टर; ऊपर के 3; पाठ-ID = aidm-NNN); बाईं पाठ-सूची का नियम भी",
      pl.indexOf("{ re: /^\\/courses\\/hi\\/digital\\/ai-digital-master\\/aidm-(\\d{3})-[a-z0-9-]+\\.html$/, id: \"PJ017\", show: 3,   /* v1.9 */\n      lesson: function (m) { return \"aidm-\" + m[1]; } }") >= 0 &&
        String(adre) === "/^\\/courses\\/hi\\/digital\\/ai-digital-master\\/aidm-\\d{3}-[a-z0-9-]+\\.html$/" && cl.indexOf("|digital\\/dca|digital\\/ai-digital-master|silai-katai-dress-making|silai-vyavsay-boutique)\\/[a-z0-9-]+\\.html$/") >= 0);
    const ADL = (lid, items, over) => list(lid, items, Object.assign({ course_id: "PJ017" }, over || {}));
    const AD030 = "/courses/hi/digital/ai-digital-master/" + adPages[29], AD001 = "/courses/hi/digital/ai-digital-master/" + adPages[0];
    o = await open(browser, base, AD030, { json: null }); await settle(o.page, 900); s = await state(o.page);
    t("एआई डिजिटल मास्टर, सूची नहीं (404): player चला, पन्ना वैसा ही, YouTube-खोज बटन बचा, वीडियो-हिस्सा छोटे टेस्ट से पहले", unchanged(s) && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 140) + o.seen.errors.join());
    t("एआई डिजिटल मास्टर: सूची का पता /assets/vqr/PJ017/aidm-030.json?d=आज", o.seen.json.length === 1 && /^\/assets\/vqr\/PJ017\/aidm-030\.json\?d=\d{4}-\d{2}-\d{2}$/.test(o.seen.json[0]), o.seen.json.join());
    const adToc = await o.page.evaluate(() => { const c = document.getElementById("ctoc"); return c ? { cur: (c.querySelector(".ctoc-cur, [aria-current]") || {}).textContent || "", n: c.querySelectorAll("a").length } : null; });
    t("एआई डिजिटल मास्टर (laptop): बाईं पाठ-सूची आई, उसमें 150 पाठ-कड़ियाँ, data एक बार", !!adToc && adToc.n >= 150 && o.seen.toc === 1, JSON.stringify(adToc) + " toc=" + o.seen.toc);
    await o.ctx.close();
    for (const n of [1, 3, 5]) {
      o = await open(browser, base, AD030, { json: ADL("aidm-030", FIVE.slice(0, n), { show: 9 }) }); await settle(o.page, 1100); s = await state(o.page);
      const want = Math.min(n, 3), sl = s.slots;
      t("एआई डिजिटल मास्टर, " + n + " वीडियो की सूची: " + want + " कार्ड (ऊपर के 3 से ज़्यादा कभी नहीं), क्रम वही; आख़िरी वीडियो-हिस्से में, बाक़ी पाठ के बीच; 👍👎 पट्टी; कोई JS-त्रुटि नहीं",
        s.cards.length === want && s.cards.join() === FIVE.slice(0, want).map(x => x.id).join() && s.nbox === want && labs(s) === Array.from({ length: want }, (_, i) => (i + 1) + " / " + want).join(",") &&
          sl.slice(0, -1).every(x => !x.inSec && x.mid) && sl[sl.length - 1].inSec && s.vidFirst && s.react && o.seen.errors.length === 0, s.cards.join() + " " + labs(s) + o.seen.errors.join());
      await o.ctx.close();
    }
    for (const [name, json] of [["मशरूम (SE023) की सूची", list("aidm-030", FIVE, { course_id: "SE023" })], ["दूसरे पाठ की सूची", ADL("aidm-031", FIVE)], ["पुरानी सूची", ADL("aidm-030", FIVE, { expires_on: "2020-01-01" })]]) {
      o = await open(browser, base, AD030, { json: json }); await settle(o.page); s = await state(o.page);
      t("एआई डिजिटल मास्टर, " + name + ": पन्ना वैसा ही", unchanged(s) && o.seen.errors.length === 0, JSON.stringify(s).slice(0, 120));
      await o.ctx.close();
    }
    o = await open(browser, base, AD001, { json: j => ADL(j, FIVE) }, PHONE); await settle(o.page, 1200); s = await state(o.page);
    const adT3 = await o.page.evaluate(() => { const r = document.querySelector(".lsn-tools3"), b = r && [].slice.call(r.children).map(x => x.getBoundingClientRect());
      return b && b.length === 3 ? Math.abs(b[0].top - b[1].top) < 6 && Math.abs(b[1].top - b[2].top) < 6 : false; });
    t("एआई डिजिटल मास्टर पाठ-1, फ़ोन: 3 वीडियो, पाठ-सूची का data नहीं उतरा, आड़ा scroll नहीं, 3 बटन एक पंक्ति में", s.cards.length === 3 && o.seen.toc === 0 && (await o.page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && adT3 && o.seen.errors.length === 0, "");
    if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, "aidm-path-1-fon.png"), fullPage: false });
    await o.ctx.close();
    o = await open(browser, base, "/courses/hi/digital/ai-digital-master/", { json: null }, PHONE); await settle(o.page, 900);
    const adHome = await o.page.evaluate(() => { const f = document.getElementById("aidm-fees"), sv = [].slice.call(document.querySelectorAll("svg")).filter(x => /नमूना/.test(x.textContent))[0], hi = document.querySelector('img[src="img/aidm-hero.webp"]');
      return { fees: !!f, sample: !!sv && sv.getBoundingClientRect().width > 250, hero: !!hi && hi.naturalWidth === 1200, scroll: document.documentElement.scrollWidth - innerWidth }; });
    t("एआई डिजिटल मास्टर कोर्स-घर, फ़ोन: बैनर खुला, फ़ीस-चार्ट और प्रमाणपत्र-नमूना दिखे, आड़ा scroll नहीं, कोई JS-त्रुटि नहीं", adHome.fees && adHome.sample && adHome.hero && adHome.scroll <= 0 && o.seen.errors.length === 0, JSON.stringify(adHome) + o.seen.errors.join());
    if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, "aidm-ghar-fon.png"), fullPage: false });
    await o.ctx.close();

    /* ---- 24. (v3.7, गुणवत्ता-योजना चरण-2) सिलाई: प्रश्न-वार वीडियो (player v2.0, loader v3.0) ---- */
    console.log("\n== भाग-24: सिलाई के दोनों भाग, हर प्रश्न पर वीडियो (प्रश्न-वार) ==");
    const tgChk = require("child_process").spawnSync(process.execPath, [path.join(ROOT, "generator/build_silai_vqr_md.js"), "--check"], { encoding: "utf8" });
    t("सिलाई: रोबोट की खोज-फ़ाइलें ताज़ा (build_silai_vqr_md.js --check: भाग-1 1,225 और भाग-2 420)",
      tgChk.status === 0 && tgChk.stdout.indexOf("silai1_vqr_md: 1225 files exactly as made") >= 0 && tgChk.stdout.indexOf("silai2_vqr_md: 420 files exactly as made") >= 0, (tgChk.stdout || "") + (tgChk.stderr || ""));
    const TGC = [{ id: "SE010", nm: "सिलाई-कटाई", dir: "courses/hi/silai-katai-dress-making", md: "generator/data/silai1_vqr_md", n: 245 },
                 { id: "SE027", nm: "सिलाई व्यवसाय-बुटीक", dir: "courses/hi/silai-vyavsay-boutique", md: "generator/data/silai2_vqr_md", n: 84 }];
    for (const c of TGC) {
      const tp = fs.readdirSync(path.join(ROOT, c.dir)).filter(f => /^tg-\d{3}-[a-z0-9-]+\.html$/.test(f)).sort(), qids = [], badP = [];
      tp.forEach(f => { const h = fs.readFileSync(path.join(ROOT, c.dir, f), "utf8");
        const ks = (h.match(/<section class="lsn-sec tg-ans" id="prashn-\d+">/g) || []).map(x => x.match(/prashn-(\d+)/)[1]);
        if (ks.join() !== "1,2,3,4,5" || (h.match(/<p><a class="tg-vid" href="https:\/\/www\.youtube\.com\/results\?search_query=/g) || []).length !== 5 || h.indexOf('class="lsn-sec lsn-video"') >= 0) badP.push(f);
        ks.forEach(k => qids.push(f.slice(0, 6) + "-q" + k)); });
      const mdF = fs.readdirSync(path.join(ROOT, c.md)).filter(f => /\.md$/.test(f)), mdIds = mdF.map(f => (fs.readFileSync(path.join(ROOT, c.md, f), "utf8").match(/^lesson_id:\s*(\S+)/m) || [])[1]);
      t(c.nm + ": " + c.n + " पाठ × 5 प्रश्न-हिस्से (हर एक में YouTube-खोज बटन) = " + (5 * c.n) + "; हर प्रश्न की पहचान tg-NNN-qK रोबोट की खोज-फ़ाइल से मिलती है, उलटा भी",
        tp.length === c.n && badP.length === 0 && qids.length === 5 * c.n && new Set(qids).size === 5 * c.n && mdIds.length === 5 * c.n &&
          qids.every(x => mdIds.indexOf(x) >= 0) && mdIds.every(x => qids.indexOf(x) >= 0) && mdF.every(f => mdIds[mdF.indexOf(f)] + ".md" === f),
        tp.length + " पाठ, " + qids.length + " प्रश्न, md " + mdIds.length + (badP.length ? " · बिगड़े: " + badP.slice(0, 3).join(" ") : ""));
    }
    let tgre = /^$NAHIN/;
    try { tgre = new RegExp((cl.match(/var tg=\/(\^\\\/courses\\\/hi\\\/\(silai-katai-dress-making\|silai-vyavsay-boutique\)[^\n]*?)\/\.test\(location\.pathname\);/) || [])[1] || "^$NAHIN"); } catch (e) { tgre = /^$NAHIN/; }
    const tghit = allH.filter(u => tgre.test(u));
    t("loader का सिलाई-नियम सिर्फ़ इन 329 पाठ-पतों पर (दोनों कोर्स-घर पर नहीं); दूसरे किसी कोर्स के नियम से कोई साझा नहीं",
      tghit.length === 329 && tghit.every(u => /^\/courses\/hi\/(silai-katai-dress-making|silai-vyavsay-boutique)\/tg-\d{3}-/.test(u)) &&
        !tghit.some(u => [dre, ere, lre, pre, twre, wlre, fwre, msre, adre].some(r => r.test(u))) && !tgre.test("/courses/hi/silai-katai-dress-making/index.html"), tghit.length + "");
    t("player की दो पंक्तियाँ (SE010, SE027): प्रश्न-वार (perQ), हर प्रश्न पर 1, पाठ-ID tg-NNN; loader और player का पता-नियम एक",
      pl.indexOf('{ re: /^\\/courses\\/hi\\/silai-katai-dress-making\\/tg-(\\d{3})-[a-z0-9-]+\\.html$/, id: "SE010", show: 1, perQ: true,\n      lesson: function (m) { return "tg-" + m[1]; } },') >= 0 &&
        pl.indexOf('{ re: /^\\/courses\\/hi\\/silai-vyavsay-boutique\\/tg-(\\d{3})-[a-z0-9-]+\\.html$/, id: "SE027", show: 1, perQ: true,\n      lesson: function (m) { return "tg-" + m[1]; } }') >= 0 &&
        String(tgre) === "/^\\/courses\\/hi\\/(silai-katai-dress-making|silai-vyavsay-boutique)\\/tg-\\d{3}-[a-z0-9-]+\\.html$/");
    const TGL = (course, lid, items, over) => list(lid, items, Object.assign({ course_id: course, show: 1 }, over || {}));
    const tp1 = fs.readdirSync(path.join(ROOT, TGC[0].dir)).filter(f => /^tg-\d{3}-[a-z0-9-]+\.html$/.test(f)).sort();
    const tp2 = fs.readdirSync(path.join(ROOT, TGC[1].dir)).filter(f => /^tg-\d{3}-[a-z0-9-]+\.html$/.test(f)).sort();
    const T1 = "/" + TGC[0].dir + "/" + tp1[0], T1id = tp1[0].slice(0, 6), T2 = "/" + TGC[1].dir + "/" + tp2[0], T2id = tp2[0].slice(0, 6);
    const T1h = fs.readFileSync(path.join(ROOT, T1), "utf8");
    const T1heads = (T1h.match(/<p class="tg-qhead">[^<]*<\/p>/g) || []).map(x => x.replace(/<[^>]+>/g, ""));
    const tgState = page => page.evaluate(() => [1, 2, 3, 4, 5].map(k => {
      const sec = document.getElementById("prashn-" + k), bx = sec ? sec.querySelectorAll(".vqr-box") : [], b = bx[0], ln = sec && sec.querySelector("a.tg-vid");
      return { ran: !!(sec && sec.getAttribute("data-vqr")), n: bx.length, cards: b ? [].map.call(b.querySelectorAll(".vqr-card"), x => x.getAttribute("data-id")) : [],
        lab: b ? (b.querySelector(".vqr-lab") || {}).textContent || "" : "", disc: b ? (b.querySelector(".vqr-disc") || {}).textContent || "" : "",
        before: !!(b && ln && b.nextElementSibling === ln.parentNode), mid: !!(b && b.classList.contains("vqr-mid")), link: !!ln,
        note: b && b.querySelector(".vqr-note") && b.querySelector(".vqr-note").style.display !== "none" ? b.querySelector(".vqr-note").textContent : "",
        head: sec ? (sec.querySelector(".tg-qhead") || {}).textContent || "" : "" }; }));
    const LAB1 = "🎬 इस प्रश्न का वीडियो: ACS के रोबोट ने चुना";
    const mixed = lid => { const k = +lid.slice(-1);
      if (k === 1) return TGL("SE010", lid, [V(G(1), "सिलाई में सुरक्षा: नमूना वीडियो 1"), V(G(2), "नमूना वीडियो 2")]);
      if (k === 2) return null;
      if (k === 3) return TGL("SE010", lid, [V(G(3), "जोखिम का दर्जा: नमूना वीडियो 3")]);
      if (k === 4) return TGL("SE010", T1id + "-q5", [V(G(4), "दूसरे प्रश्न की सूची")]);
      return TGL("SE010", lid, [V(G(5), "पुरानी सूची")], { expires_on: "2020-01-01" }); };
    o = await open(browser, base, T1, { json: mixed }); await settle(o.page, 1300); let tgs = await tgState(o.page);
    const want24 = [1, 2, 3, 4, 5].map(k => "/assets/vqr/SE010/" + T1id + "-q" + k + ".json?d=");
    t("सिलाई-कटाई पाठ (laptop): player उतरा, हर प्रश्न की अपनी सूची एक-एक बार माँगी (" + T1id + "-q1 से q5)",
      o.seen.vqrJs === 1 && o.seen.json.length === 5 && want24.every(w => o.seen.json.filter(x => x.indexOf(w) === 0 && /\?d=\d{4}-\d{2}-\d{2}$/.test(x)).length === 1) && tgs.every(x => x.ran), o.seen.json.join(" "));
    t("प्रश्न-1 (2 वीडियो की सूची): सिर्फ़ 1 वीडियो (हर प्रश्न पर 1), सुनहरे डिब्बे में, \"YouTube पर खोजें\" बटन के ठीक ऊपर; पंक्ति \"" + LAB1 + "\"; पूरा खुलासा",
      tgs[0].n === 1 && tgs[0].cards.join() === G(1) && tgs[0].before && tgs[0].mid && tgs[0].lab === LAB1 && tgs[0].disc.indexOf("ACS ने चुना") >= 0 && tgs[0].link, JSON.stringify(tgs[0]));
    t("प्रश्न-3 (1 वीडियो): वही ढंग · प्रश्न-2 (सूची नहीं), प्रश्न-4 (दूसरे प्रश्न की सूची), प्रश्न-5 (पुरानी सूची): हिस्सा वैसा ही, बटन बचा",
      tgs[2].n === 1 && tgs[2].cards.join() === G(3) && tgs[2].before && tgs[2].lab === LAB1 && [1, 3, 4].every(i => tgs[i].n === 0 && tgs[i].link), tgs.map(x => x.n).join());
    const tgOut = await o.page.evaluate(() => [].filter.call(document.querySelectorAll(".vqr-box"), b => !b.closest("section.tg-ans")).length);
    t("सिलाई पाठ: वीडियो-डिब्बा सिर्फ़ प्रश्न-हिस्सों में (कहीं और नहीं); प्रश्न की पंक्तियाँ (\"प्रश्न K / 5 · …\") बिना बदले; कोई JS-त्रुटि नहीं",
      tgOut === 0 && T1heads.length === 5 && tgs.map(x => x.head).join("|") === T1heads.join("|") && o.seen.errors.length === 0, tgOut + " " + o.seen.errors.join());
    await o.page.click("#prashn-1 .vqr-poster"); await settle(o.page, 500);
    await o.page.click("#prashn-3 .vqr-poster"); await settle(o.page, 500);
    const tgYT = await o.page.evaluate(() => ({ yt: (window.__yt || []).map(x => x.id).join(), api: document.querySelectorAll('script[src="https://www.youtube.com/iframe_api"]').length,
      host: (window.__yt || []).every(x => x.host === "https://www.youtube-nocookie.com") }));
    t("दो प्रश्नों के वीडियो चलाए: दोनों अपनी जगह चले (youtube-nocookie), YouTube का player-API सिर्फ़ एक बार उतरा", tgYT.yt === G(1) + "," + G(3) && tgYT.api === 1 && tgYT.host, JSON.stringify(tgYT));
    await o.page.click("#prashn-3 .vqr-rep"); await settle(o.page, 200);
    const tgRep = await o.page.evaluate(() => [].map.call(document.querySelectorAll("#prashn-3 .vqr-why-a"), a => decodeURIComponent(a.getAttribute("href"))));
    t("प्रश्न-3 की रिपोर्ट: 4 कारण, हर संदेश में उसी प्रश्न की पहचान (पाठ: " + T1id + "-q3) और वीडियो-ID",
      tgRep.length === 4 && tgRep.every(h => h.indexOf("पाठ: " + T1id + "-q3\n") >= 0 && h.indexOf("वीडियो: " + G(3)) >= 0), tgRep[0] || "");
    await o.ctx.close();
    o = await open(browser, base, T1, { json: lid => +lid.slice(-1) === 2 ? TGL("SE010", lid, [V("DEADvideo01", "यह नहीं चलेगा"), V(G(7), "अगला अच्छा वीडियो")]) : null }); await settle(o.page, 1200);
    await o.page.click("#prashn-2 .vqr-poster"); await settle(o.page, 700); tgs = await tgState(o.page);
    t("प्रश्न-2 का वीडियो YouTube पर नहीं चलता: उसकी जगह सूची का अगला वीडियो, संदेश के साथ; बाक़ी प्रश्न वैसे ही",
      tgs[1].n === 1 && tgs[1].cards.join() === G(7) && tgs[1].note.indexOf("यह वीडियो YouTube पर अब नहीं चलता।") >= 0 && [0, 2, 3, 4].every(i => tgs[i].n === 0) && o.seen.errors.length === 0, JSON.stringify(tgs[1]));
    await o.ctx.close();
    o = await open(browser, base, T2, { json: lid => TGL("SE010", lid, [V(G(1), "दूसरे कोर्स की सूची")]) }); await settle(o.page, 1100); tgs = await tgState(o.page);
    t("सिलाई व्यवसाय-बुटीक पाठ, भाग-1 (SE010) की सूची परोसी: हर हिस्सा वैसा ही (कोर्स का मिलान ज़रूरी); सूचियाँ SE027 के पते से माँगी",
      tgs.every(x => x.ran && x.n === 0 && x.link) && o.seen.json.length === 5 && o.seen.json.every(x => x.indexOf("/assets/vqr/SE027/" + T2id + "-q") === 0), o.seen.json.join(" "));
    await o.ctx.close();
    o = await open(browser, base, T2, { json: lid => TGL("SE027", lid, FIVE.slice(0, 3)) }, PHONE); await settle(o.page, 1300); tgs = await tgState(o.page);
    const tgPh = await o.page.evaluate(() => ({ sc: document.documentElement.scrollWidth - innerWidth, small: [].filter.call(document.querySelectorAll(".vqr-box *"), e => e.childNodes.length && [].some.call(e.childNodes, n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 16 && e.offsetParent !== null).length }));
    t("सिलाई व्यवसाय-बुटीक पाठ, फ़ोन: पाँचों प्रश्नों पर 1-1 वीडियो (सूची में 3 हों तब भी 1), आड़ा scroll नहीं, कोई अक्षर 16px से छोटा नहीं, कोई JS-त्रुटि नहीं",
      tgs.every(x => x.n === 1 && x.cards.join() === G(1) && x.before && x.lab === LAB1) && tgPh.sc <= 0 && tgPh.small === 0 && o.seen.errors.length === 0, JSON.stringify(tgPh) + " " + tgs.map(x => x.n).join());
    if (SHOTS) { await o.page.locator("#prashn-1 .vqr-box").scrollIntoViewIfNeeded(); await o.page.screenshot({ path: path.join(SHOTS, "silai-prashn-video-fon.png"), fullPage: false }); }
    await o.ctx.close();
    for (const c of TGC) {
      o = await open(browser, base, "/" + c.dir + "/", { json: null }); await settle(o.page, 700);
      t(c.nm + " कोर्स-घर: वीडियो-player नहीं उतरा, कोई सूची नहीं माँगी, कोई JS-त्रुटि नहीं", o.seen.vqrJs === 0 && o.seen.json.length === 0 && o.seen.errors.length === 0, "vqr=" + o.seen.vqrJs);
      await o.ctx.close();
    }
  } catch (e) { t("जाँच-यंत्र ख़ुद अटका: " + (e && e.message), false); }
  await browser.close(); srv.close();
  console.log("\n" + (fail ? "⛔ FAIL · " + pass + " पास, " + fail + " fail" : "🏁 PASS · " + pass + " पास, 0 fail") + " · vqr-player v2.0 · course-toc v1.4 (css v1.4)");
  process.exit(fail ? 1 : 0);
})();
