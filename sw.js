/* sw.js — ACS service-worker (network-first HTML · cache-first असेट · offline.html)
   ⚠️ CSS/JS बदलें तो CACHE_VERSION ज़रूर बढ़ाएँ। पूरा version-इतिहास CHANGELOG-sw.md में (13-Sep ऑडिट H7: 133 KB → छोटा, हर version-जाँच पर हल्का download)। */
/* v724: 20-Oct लाल10-स खेप-1 — kkb Cyrillic-5 (ba sah bua tyv kjh) असली-content regen */
const CACHE_VERSION = 'v1042';  // 2026-12-29 उद्यम पन्ना 24 कार्ड में, 1172 उद्यम हिंदी और English दोनों में, सेक्टर की साझा कंपनी-सूची हटी
// पिछला 'v1040'  // 2026-12-29 सब पन्नों पर ऊपर एक-सी पट्टी, एक ही मेन्यू, नीचे दो लाइन
// पिछला 'v1022'  // 2026-12-28 login किए हुए व्यक्ति को करियर पन्ने पर 10 टेस्ट वाला हिस्सा पल भर नहीं चमकता + सलाह = करियर टेस्ट का वही पन्ना
// पिछला 'v1020'  // 2026-12-28 करियर टेस्ट का एक ही पन्ना (दीदी की बातचीत + 10 टेस्ट की तुलना) + "काम भेजो, जाँच पाओ" बड़े पैनल के अंदर
// पिछला 'v1018';  // 2026-12-28 भारत की 8 और भाषाएँ (अब 53) + होम पर सिर्फ़ 3 काम, नई तिरंगा पट्टी, खेल वाला शीर्षक : cache-first असेट
// पिछला 'v1005';  // 2026-12-24 अरबी (ar) पैनल, नियम-पत्र और करियर टेस्ट: panel_ar.js, panel_i18n.js (भाषा-सूची), apt_ar.js, apt_session_ar.js, apt_udyam_ar.js, apt_srv_ar.js, links.js, apt-ui.js (आवाज़ ar-SA) : cache-first असेट
// पिछला 'v1004';  // 2026-12-24 स्पेनिश (es) पैनल, नियम-पत्र और करियर टेस्ट: panel_es.js, panel_i18n.js v2.6, apt_es.js, apt_session_es.js, apt_udyam_es.js, apt_srv_es.js, links.js, apt-ui.js (आवाज़ es-ES) : cache-first असेट
// पिछला 'v1003';  // 2026-12-24 चीनी (zh) पैनल, नियम-पत्र और करियर टेस्ट: panel_zh.js, panel_i18n.js v2.5, apt_zh.js, apt_session_zh.js, apt_udyam_zh.js, apt_srv_zh.js, links.js, apt-ui.js (आवाज़ zh-CN) : cache-first असेट
// पिछला 'v1002';  // 2026-12-24 करियर टेस्ट में फ़ोटो जैसे 104 चित्र (assets/apt-photo/), न खुलें तो वही रेखा-चित्र: aptitude_art.js v6.0, apt-ui.js v1.1, aptitude-test.js, apt-session.js, aptitude-test.css, aptitude_data.js (4 चित्र-id) : cache-first असेट
// पिछला 'v1001';  // 2026-12-23 करियर टेस्ट आवाज़ और चित्र के साथ (Founder 18:12, 20:46): प्रश्न पूरे पर्दे पर, पक्की जगह, बड़े अक्षर, प्रश्न अपने-आप बोला जाता है; 14 भाषाएँ। नई फ़ाइल assets/apt-ui.js; apt-session.js v2.35, aptitude-test.js v3.0। (v1000 = करियर रिपोर्ट V3.3; ब्योरा CHANGELOG-sw.md में।)
// पिछला 'v998';  // 2026-12-21 नाम बदला (Founder 21-Dec 03:43): हर जगह «उद्यम यात्रा»। /udyam/ पन्ना, 56 उद्यम-पेज, रिफंड पन्ना (हिंदी, English), सिलाई का एक पाठ, तीनों प्रशिक्षु-पैनल, 13 भाषा-पैक; dashboard.js v6.75.0 (सिर्फ़ टिप्पणी और संस्करण)। नियम, शुल्क और तर्क अछूते।
// पिछला 'v997';  // 2026-12-21 "मेरी भूमिका" का dropdown ऊपर की सफ़ेद पट्टी में (dashboard.js v6.74.0; पीली पट्टी हटी; सहमति का वाक्य चुनने पर खुलने वाले डिब्बे में) · पहले: 2026-12-20 भाषा-जुड़ाव होल 1-2 भी (हिंदी पन्ने वाली कड़ियों पर English पता; dashboard.js v6.73.0) · 2026-12-20 तीनों होल भी (13 भाषा-पैक में चरण 2 और 3 के वाक्य, टीम-पैनल सादी भाषा, वाणी 16px; dashboard.js v6.72.0) · 2026-12-20 चरण-4 भी (नया रूप सब 31 घरों में, dashboard.js v6.71.0, 13 समूह) · 2026-12-20 चरण-3 भी (बाक़ी नए बटन: generator/data/nx_charan3.js, dashboard.js v6.70.0) · 2026-12-19 नया डैशबोर्ड-रूप चरण-1 + चरण-2 (चरण-2: मेरी उद्यम सूची, मेरी कमाई की डायरी, करियर-किट का रिज़्यूमे और पढ़ाई-प्रगति हर खाते की अलग; dashboard.js v6.69.0, career-kit.js, नई udyam_kind.js) · चरण-1: v995 + सीखने वालों के 3 घर (विद्यार्थी, नौकरी-इच्छुक, उद्यमी) में पतली पट्टी, समूह वाली काम-सूची, कार्ड-नियम (dashboard.js v6.68.0, dashboard.css, पैनल-पैक en/kn/bn) · पहले v1.18: v994 + साझा फ़ोन की निजता (करियर टेस्ट का रखा नतीजा और चलती परीक्षा सिर्फ़ उसी खाते की; दूसरे खाते को कुछ नहीं; खाता बदले या लॉगआउट = पन्ना दोबारा) · पहले v1.17: v992 + v1.16 (v993 live नहीं गया) + आज की 2 परीक्षाओं के बाद दूसरे फ़ोन पर भी पिछला नतीजा और रिपोर्ट सेव · पहले v1.16: v992 + करियर टेस्ट का नतीजा नहीं खोता (जवाब खोने पर फिर भेजना, दूसरे फ़ोन पर "आपका पिछला नतीजा"), निजता-पाठ ठीक (server नतीजा रखता है) · पहले v1.15: v990 + करियर टेस्ट के जवाब server पर (अंक server गिने); ₹125 की वापसी की जाँच = "जाँच जारी"; शिक्षक की paid कक्षा 26 जनवरी 2027 तक बंद; करियर-पन्ने व नियम-पत्र पर 26 जनवरी 2027 तक मुफ़्त की एक पंक्ति (v991 = v1.14 का वापसी-अंक, live नहीं)
// पिछला 'v988'  // 2026-12-17 एक साथ: फ़ीस-नियम muft-pariksha v1.11 + join-login-bhasha v1.2 (पैनल की भाषा अब एक dropdown, panel_i18n.js v2.4; join सुधार; लॉगिन तेज़)
// पिछला 'v987';  // 2026-12-17 फ़ीस-नियम muft-pariksha v1.11 (ChatGPT का संयुक्त ऑडिट v1.10): "पुरानी रसीद" के नीचे अलग बटन, सिर्फ़ वही हामी भेजता है (apt-pay v2.15, apt-session v2.24, 13 भाषाएँ); जाँच-पन्ना पैसा-वापसी वाली रिपोर्ट को मान्य नहीं दिखाता
// पिछला 'v982';  // 2026-12-17 फ़ीस-नियम muft-pariksha v1.6 (ChatGPT का छठा ऑडिट, होल 03): सहेजी करियर-रिपोर्ट के Print और WhatsApp तभी खुलते हैं जब उसी order का नंबर, तारीख़ और स्थिति आएँ; "🔄 दोबारा"; अवधि पूरी हो तो साफ़ लिखा (apt-session.js v2.19, 13 भाषा-तालिकाएँ, dashboard.js v6.61.0)
// पिछला 'v981';  // 2026-12-17 फ़ीस-नियम muft-pariksha v1.5 (ChatGPT का पाँचवाँ ऑडिट): Print और WhatsApp में server में सेव मूल पाठ; देर से आया पुराना जवाब छूटता है; पाठ, नंबर और तारीख़ें आने तक दोनों बटन बंद (apt-pay.js v2.11, apt-session.js v2.18); v980 का सब काम इसमें
// पिछला 'v980';  // 2026-12-17 फ़ीस-नियम muft-pariksha v1.4 (ChatGPT ऑडिट S05 का दूसरा हिस्सा): सहेजी करियर-रिपोर्ट का नंबर और मान्य तिथि उसी order के (apt-pay.js v2.10, apt-session.js v2.17, dashboard.js v6.60.0); v979 का सब काम इसमें
// पिछला 'v979';  // 2026-12-17 फ़ीस-नियम muft-pariksha v1.3 (ChatGPT ऑडिट S05): करियर-रिपोर्ट का ₹125 order उसी परीक्षा की रिपोर्ट से बँधा (apt-pay.js v2.9, apt-session.js v2.16); v978 का सब काम इसमें
// पिछला 'v978';  // 2026-12-16 फ़ीस-नियम muft-pariksha v1.2 (ChatGPT ऑडिट W01): करियर-रिपोर्ट के ₹125 बटन के ठीक ऊपर गोल्डन बैज की शर्त (apt-session.js v2.15, 13 apt_session भाषा-पैक); v977 का सब काम इसमें
// पिछला 'v976';  // 2026-12-16 फ़ीस-नियम muft-pariksha-v1: हर परीक्षा मुफ़्त (ईमेल-रजिस्ट्रेशन), ₹125 का प्रमाणपत्र सिर्फ़ सक्रिय गोल्डन बैज के साथ, 5 साल मान्य (exam-session.js v1.8, dashboard.js v6.58.0, panel_en/kn/bn)
// पिछला 'v974';  // 2026-12-16 करियर टेस्ट मुफ़्त, गोल्डन बैज का पॉप-अप (उम्र-छूट), वॉर्म-अप/फुल टेस्ट नाम
// पिछला 'v971';  // 2026-12-15 बिज़नेस गेम बटन (तीनों प्रशिक्षु-पैनल)
// पिछला 'v970'  // 2026-12-15 नया उद्यम-कार्ड 1215 बाइक टैक्सी सेवा
// पिछला 'v969'  // 2026-12-15 नया उद्यम-कार्ड 1215 बाइक टैक्सी सेवा
// पिछला 'v968'  // 2026-12-15 बाइक टैक्सी सेवा U1215: assets/udyam_data.js में नई पंक्ति (cache-first असेट)
// पिछला 'v968';  // 2026-12-13 लावारिस-पन्ना सुधार v1.0 (Founder 13-Dec: "बाँकी सब तुम्हारी योजना सही है। शुरू करो।" और "तीसरा बड़ा बटन"): भाषा-खोज में ग्रीनलैंडिक का अपना नाम Kalaallisut (assets/bhasha_khoj_data.js), कोर्स-पन्ने पर तीसरा बटन "स्कूल की पढ़ाई" (35 विषय), कालालिसुत के 6 पन्ने ग्रीनलैंडिक की पर्ची, हिंदी नियम-पत्र पर 22 भाषाओं की पट्टी, केंद्र-पैनल में टीम का पैनल : cache-first JS बदली, इसलिए नया नाम
// पिछला 'v967';  // 2026-12-10 पैनल-ऑडिट v1.1 (Founder 10-Dec: "जीतने भी त्रुटि पकडा चुका है, उसको खतम करने का फूल प्रूफ पैकेज"): v1.0 के सब सुधार + 14 भाषाओं में मेनू-कड़ियाँ अपनी भाषा पर, कोर्स-पन्ना साफ़ (2 बटन), भाषा-खोज बहुत संवेदनशील (bhasha-khoj.js v1.2), जगह से भाषा (acs-universal.js v3.0); पूरा ब्योरा CHANGELOG-sw.md
// पिछला 'v964';  // 2026-12-09 पंजाबी v1.0 (Founder 09-Dec: "अगला काम पंजाबी (गुरमुखी लिपि) है। वह असमिया वाली zip के ऊपर बनेगी।"): पंजाबी पैनल (panel_pa.js, panel_i18n.js तेरहवीं भाषा), पंजाबी करियर टेस्ट (apt_pa.js, apt_session_pa.js, apt_udyam_pa.js; प्रश्न-भंडार server पर), links.js labels.pa, पंजाबी नियम-पत्र 26 + learner नया, career/home पंजाबी शब्द
// पिछला 'v963';  // 2026-12-09 असमिया v1.0 (Founder 09-Dec: "अब तेलुगु, मलयालम, असमिया और पंजाबी भी ऐसा ही तैयार कर दो"): असमिया पैनल (panel_as.js, panel_i18n.js बारहवीं भाषा), असमिया करियर टेस्ट (apt_as.js, apt_session_as.js, apt_udyam_as.js; प्रश्न-भंडार server पर), links.js labels.as, असमिया नियम-पत्र 26 + learner नया, career/home असमिया शब्द
// पिछला 'v962';  // 2026-12-09 मलयालम v1.0 (Founder 09-Dec: "अब तेलुगु, मलयालम, असमिया और पंजाबी भी ऐसा ही तैयार कर दो"): मलयालम पैनल (panel_ml.js, panel_i18n.js ग्यारहवीं भाषा), मलयालम करियर टेस्ट (apt_ml.js, apt_session_ml.js, apt_udyam_ml.js; प्रश्न-भंडार server पर), links.js labels.ml, मलयालम नियम-पत्र 26 + learner नया, career/home मलयालम शब्द
// पिछला 'v961';  // 2026-12-09 तेलुगु v1.0 (Founder 09-Dec: "अब तेलुगु, मलयालम, असमिया और पंजाबी भी ऐसा ही तैयार कर दो"): तेलुगु पैनल (panel_te.js, panel_i18n.js दसवीं भाषा), तेलुगु करियर टेस्ट (apt_te.js, apt_session_te.js, apt_udyam_te.js; प्रश्न-भंडार server पर), links.js labels.te, तेलुगु नियम-पत्र 26 + learner नए सिरे से, career/home तेलुगु शब्द
// पिछला 'v960';  // 2026-12-09 मराठी पैनल v1.0 (Founder 09-Dec: "मराठी को भी लाइव कर ही दो"): मराठी पैनल (panel_mr.js नया, panel_i18n.js v2.1 देवनागरी भाषा dv, dashboard.js v6.55.0), links.js labels.mr, apt_session_mr.js (लॉगिन बटन मराठी में) : cache-first असेट
// पिछला 'v959';  // 2026-12-09 तमिल v1.0 (Founder 09-Dec: "अब पहले तमिल को लाइव कर लो"): तमिल पैनल (panel_ta.js, panel_i18n.js आठवीं भाषा), तमिल करियर टेस्ट (apt_ta.js, apt_session_ta.js, apt_udyam_ta.js; प्रश्न-भंडार server पर), links.js labels.ta, तमिल नियम-पत्र 26 + learner, career/home तमिल शब्द
// पिछला 'v956'  // 2026-12-08 SB-3 website v1.0 (एक व्यक्ति, एक सदस्यता; Founder 07-Dec और 08-Dec "व्यक्ति ख़ुद चुने"; ChatGPT अंतिम ऑडिट 08-Dec): dashboard.js (₹0 वाली सदस्यता-भूमिका हरे संदेश में, RM-अस्वीकृति के बाद चुनाव के दो बटन, Founder की दो-शुल्क सूची, अस्वीकृत बैज अब "जाँच जारी" नहीं दिखता) और चारों पैनल-पैक en/kn/bn/or : cache-first असेट
// पिछला 'v955'  // 2026-12-07 ओड़िया v1.1 (ChatGPT सुधार-आदेश): ओड़िया के 26 नियम-पत्र, शब्दावली (उद्यम = ଉଦ୍ୟୋଗ), Applied Computer School के बाद ® (TM 6167674), करियर टेस्ट का ↩ Dashboard बटन हर भाषा में, बैज की मियाद बीतने पर दोबारा सदस्यता (dashboard.js) : cache-first असेट बदले। v954 कभी live नहीं हुआ (v1.0 zip नहीं चढ़ा)।
// पिछला 'v953'  // 2026-12-07 लॉगिन सिर्फ़ Google से (दूसरी बार; Founder: "लॉगिन की पुरानी व्यवस्था ख़त्म"): ईमेल-पासवर्ड वाला रास्ता लॉगिन और join से हटा (google-join.js v1.2.0, पैनल-पैक en/kn/bn)
// पिछला 'v952'  // 2026-12-06 23:15 वापसी: लॉगिन सिर्फ़ Google से v1.0 (v951) वापस लिया गया; फ़ाइलें v950 जैसी
// पिछला 'v951'  // 2026-12-06 23:08 लॉगिन सिर्फ़ Google से v1.0 (7 मिनट live रहा)
// पिछला 'v950'  // 2026-12-06 Google Join v1.1.4: एक बटन से पैनल; session और OTP का सबूत server पर (gjLogin); पैनल पहले session पक्का करता है; Google वाला रास्ता पहले सिर्फ़ जाँच वाले Gmail के लिए (assets/google-join.js नई, dashboard.js v6.53.0, en/kn/bn पैनल-पैक)
// पिछला 'v949'  // 2026-12-06 SEO-सफ़ाई v3.0 और बिहार की नेटवर्क-सूचियाँ
// पिछला 'v948'  // 2026-12-04 49 नए उद्यम-कार्ड (उद्यम-फ़ैक्टरी)
// पिछला 'v947'  // 2026-12-03 7 नए उद्यम-कार्ड (उद्यम-फ़ैक्टरी)
// पिछला 'v946'  // 2026-12-02 56 new card numbers reserved (U1159-U1214, page pending)
// पिछला 'v945'  // 2026-12-02 गुणवत्ता खेप-2: सिलाई के दोनों भाग पर हर प्रश्न का वीडियो-स्थान (vqr-player v2.0 प्रश्न-वार + course-lesson v3.0) + चालक कोर्स-घर पर प्रमाणपत्र का नमूना
// पिछला 'v944'  // 2026-12-02 गुणवत्ता खेप-1.1: Python का हिंदी नाम «पायथन» (courses_data v2.7: t2, cert_hi) + पायथन कोर्स-घर की बैनर-फ़ोटो (img/pl0-hero.webp)
// पिछला 'v943'  // 2026-12-02 गुणवत्ता खेप-1: सिलाई के दोनों कोर्स में बाईं पाठ-सूची (course-toc v1.4 + toc/SE010, SE027 + course-lesson v2.9) + सब शीर्षक बीच में (course-lesson.css v1.4) + पायथन प्रमाणपत्र-नाम (courses_data v2.6) + प्रिंटर कोर्स का कार्ड 7-1049 (suchi_index)
// पिछला 'v942'  // 2026-12-02 कन्नड़ और बांग्ला पैनल में सिलाई के दोनों कोर्स-नाम अपनी भाषा में + लॉगिन-पन्ने के नीचे की पंक्ति और पता English, कन्नड़, बांग्ला में: assets/i18n/panel_en.js, panel_kn.js, panel_bn.js : cache-first असेट + सेक्टर-पन्ना v1.2 (sector.html)
// पिछला 'v941'  // 2026-12-02 एआई डिजिटल मास्टर (PJ017) नया, डिजिटल मित्र जैसा: vqr-player v1.9 + course-lesson v2.8 + course-toc v1.3 + course-lesson.css v1.3 + courses_data v2.5 + exam_data v2.2 + dashboard v6.49.0 + search_index (cache-first असेट बदले)
// पिछला 'v940'  // 2026-12-02 हुनर-पन्ना: सिलाई कोर्स प्रिंटर के नीचे, कार्ड 2 प्रति पंक्ति; सिलाई कोर्स-घरों पर hero चित्र
// पिछला 'v939'  // 2026-12-02 सिलाई कोर्स चालू (SE010, SE027): courses_data v2.4, exam_data v2.1, dashboard v6.48.2
// पिछला 'v938'  // 2026-12-01 मशरूम (SE023) डिजिटल मित्र जैसा: vqr-player v1.8 + course-lesson v2.7 + courses_data v2.3 + msh-progress v1.3 (cache-first असेट बदले)
// पिछला 'v929'  // 2026-11-30 206 नए उद्यम-कार्ड (953-1158) के परिचय-पन्ने (उद्यम-फ़ैक्टरी) : खोज, सूची, भाषा-नाम, नेटवर्क
// पिछला 'v928'  // 2026-11-30 पायथन (first-code) में laptop की बाईं पाठ-सूची: assets/course-lesson.js v2.0 + assets/course-toc.js v1.1 + assets/toc/SE025.json (नई) + assets/toc/SE026.json (सिर्फ़ made_by) : cache-first असेट
// पिछला 'v927';  // 2026-11-30 वीडियो-रोबोट (VQR) "पहला कोड: पायथन" पर: assets/vqr-player.js v1.2 (दो कोर्स; पायथन में ऊपर के 4) + assets/course-lesson.js v1.9 (first-code पाठों पर player) : cache-first असेट
// पिछला 'v926'  // 2026-11-29 सेक्टर-सुधार v1.1: 5 जुड़वाँ वापस, नए सेक्टर की साझा झलक, नमूना-प्रश्नों के सेक्टर
// पिछला 'v925'  // 2026-11-29 सेक्टर-सुधार v1 (Founder, 29-Nov-2026): 1,158 नंबर की जाँच; 301 का सेक्टर बदला, 205 नाम साफ़, 48 जुड़वाँ; सूची-फ़ैक्टरी और 24 सेक्टर-परिचय
// पिछला 'v924'  // 2026-11-29 एक नंबर-कतार v2.1 (Founder, 29-Nov: "पहले अपना सीरियल फिक्स करो"; रजिस्ट्रेशन में सेवा या वस्तु): नई assets/suchi_data.js (1,158 U-नंबर: 952 पक्के + 206 नए, 63 दूसरे नाम) + assets/suchi_chunav.js v2.1 (चार डिब्बे, दूसरे नाम से खोज, हर लिपि में नया नाम) + roles.js v2.6 (11 भूमिकाओं में खाना) + पैनल-पैक en/kn/bn
// पिछला 'v923'  // 2026-11-28/29 खेप S-2 (v1.1: referral-सीमा का पाठ, पद-नक़्शे की टिप्पणी) "सदस्यता ज़रूरी" (Founder, 27-Nov: सेवा ख़रीदने या बेचने के लिए ₹300 सालाना ज़रूरी; 28-Nov: "सब ठीक"): dashboard.js v6.48.0 (नियोक्ता और उद्यमी की सदस्यता तुरंत, नीला निशान), rules-gate.js v1.6 (नियम-पत्र 1.3), पैनल के भाषा-पैक en/kn/bn
// पिछला 'v922'  // 2026-11-27 एक दर v1.0 (Founder, 27-Nov: "₹300 की एक ही दर रहेगी", "पुरानी दर निरस्त"): बैज की तीन दरें (300/600/1000) हटीं, हर जगह ₹300; dashboard.js v6.47.0 (पुष्टि, खाता-बही और RM की बैज-क़तार से "क्षेत्र" हटा), पैनल के भाषा-पैक en/kn/bn
// पिछला 'v921'  // 2026-11-27 नेटवर्क खेप N-6: बिहार की IT-सूची (1,019 नाम; मोबाइल, कंप्यूटर, प्रिंटर, टीवी मरम्मत) नेटवर्क में; assets/net-praktik.js v1.4 (IT का कार्ड: श्रेणी और फ़ोन), assets/net-nivedan.js v1.3 (IT-सर्वे के सूची-नंबर के रूप)
// पिछला 'v920'  // 2026-11-26 SEO-safai v2.0: course-home addresses in assets/courses_data.js and assets/udyam_data.js without index.html (Search Console, 27-Nov-2026)
// पिछला 'v919'  // 2026-11-26 पिन-घर v1.0 (Founder, 26-Nov: "जहां भी भारतीय पता की बात हो, वहाँ पर इस पिन कोड से ही अपने आप सभी सूचना ले लिया जाए" और "पता को कनफर्म करना का सब उपाय करो"): नया helper assets/acs-pin.js और दो सरकारी सूचियों के टुकड़े (assets/geo/pin = India Post, assets/geo/pinv = LGD के गाँव, पंचायत, प्रखंड); रजिस्ट्रेशन का पता अब बाहरी site से नहीं पूछता; 36 राज्यों की ज़िला-सूचियाँ (76 नए ज़िले; 7 राज्यों की सूची जो लदती नहीं थी); dashboard.js v6.46.0 (बैज के पिन-खाने में जगह); नेटवर्क-निवेदन में पिन की जगह; पैनल के भाषा-पैक en/kn/bn
// पिछला 'v918'  // 2026-11-26 सेक्टर-नियम v1.3: dashboard में «मेरे सेक्टर» पैनल (7 घर; सेक्टर जोड़ना और हटाना; dashboard.js v6.45.0), पैनल के भाषा-पैक en/kn/bn, «मेरे विषय» का सुरक्षा-पहरा
// पिछला 'v917'  // 2026-11-26 सेक्टर-नियम v1.2 (Founder, 26-Nov: पूरा पोर्टल एक ही भाषा बोले; नया कोर्स आए तो पोर्टल अपने-आप अपडेट हो): नई निकली सूची assets/suchi_index.js (कार्ड → कोर्स, कोर्स-पता → कोड); कोर्स-घर पर «सेक्टर और उद्यम» की पट्टी (acs-universal.js v2.10); अभिरुचि का नतीजा निकली सूची से (apt-session.js v2.13); नया कार्ड 952 «डिजिटल सेवा केंद्र» (सेक्टर 7) और उस पर डिजिटल मित्र, DCA, पहला कोड; courses_data.js में top खाना।
// पिछला 'v916'  // 2026-11-26 सेक्टर-नियम v1.1 (Founder: 25वाँ «उपरोक्त में कोई नहीं», रजिस्ट्रेशन में सेक्टर): assets/mg_names.js v1.1 (English नाम, MG_NONE, UDYAM_NONE) + assets/roles.js v2.5 (7 भूमिकाओं के फ़ॉर्म में सेक्टर-खाना) + assets/courses_data.js (3 कोर्स के कोड, 65 के सेक्टर) + तीनों पैनल-पैक (cache-first)
// पिछला 'v915'  // 2026-11-26 सेक्टर-नियम (Founder: 24 सेक्टर पूरी website की नींव): assets/courses_data.js v1.8 में नया खाना "udyam" (कोर्स के उद्यम-कार्ड का serial) 422 चालू कोर्सों पर (cache-first data)
// पिछला 'v914'  // 2026-11-25 नेटवर्क खेप N-4 v1.1 (ChatGPT ऑडिट N4-01, N4-02): "📝 सूची-सुधार निवेदन" पैनल 50-50 की खेप में + "⬇ और निवेदन दिखाएँ" (assets/dashboard.js v6.44.1) + तीनों पैनल-पैक (panel_en.js, panel_kn.js, panel_bn.js; 2 नए टुकड़े, 1 हटा) : cache-first असेट। निवेदन-पन्ने की असेट (net-nivedan.js v1.1) ?v= वाली है। v913 = N-4 v1.0 (CHANGELOG-sw.md)।
// पिछला 'v912'  // 2026-11-25 डिजिटल मित्र पाठ: वीडियो-हिस्सा टेस्ट से पहले, वीडियो पाठ के बीच में (vqr-player.js/.css v1.1), laptop पर बाईं पाठ-सूची (नई course-toc.js/.css; course-lesson.js v1.8) (cache-first असेट)
// पिछला 'v910'  // 2026-11-24 kkb (काम की भाषा) जर्मन और मलय: तीन data-फ़ाइलों (assets/kkb_de_data.js, kkb2_de_data.js, kkb2_ms_data.js) के संस्करण-नोट में यंत्र का पता अब "(यंत्र: dhvani_yantra/…)"; SEO-pahredar का dev_pages_size_check उसे फ़ाइल-माँग समझकर लाल था; उच्चारण, वाक्य, अर्थ अछूते (kkb data cache-first)
// पिछला 'v909'  // 2026-11-24 kkb (काम की भाषा) कोर्स-सूची की सही गिनती (415 भाषाएँ, data से) और site का नारा "अपनी भाषा में, गाँव से ग्लोबल साउथ तक!" (पुरानी गिनती 130 हटी): assets/acs-config.js और तीनों पैनल-पैक (assets/i18n/panel_en.js, panel_bn.js, panel_kn.js) : cache-first असेट
// पिछला 'v908'  // 2026-11-24 kkb (काम की भाषा) जर्मन उच्चारण: assets/kkb_de_data.js और assets/kkb2_de_data.js की देवनागरी विक्षनरी के IPA से, एक यंत्र से (generator/dhvani_yantra/de.js; cache-first असेट)
// पिछला 'v907'  // 2026-11-24 kkb (काम की भाषा) भाषा-खोज और सीधा पहला पाठ: नई assets/bhasha-khoj.js + assets/bhasha_khoj_data.js; assets/kkb2.js v3.4 (कार्ड से सीधे अगला अधूरा दिन, शाबाश-पन्ना, 7 भाषाओं का टूटा 🎧 पन्ना ठीक) + assets/kkb2.css v2.4 (cache-first असेट)
// पिछला 'v906'  // 2026-11-23 kkb (काम की भाषा) मलय: स्तर-1 और स्तर-2 की देवनागरी एक ही यंत्र से (assets/kkb_ms_data.js और kkb2_ms_data.js; kkb data cache-first) + शब्दकोश के अर्थ + चित्र-पुस्तक का E नोट
// पिछला 'v904'  // 2026-11-22 kkb (काम की भाषा) लिपि-परिचय चरण-1 सच्चाई-सुधार: 349 भाषाओं के लिपि-पन्ने दोबारा बने (दोहरी/ग़लत अनुमानित आवाज़, संक्षेप-उदाहरण, अंग्रेज़ी अक्षर-नाम, लंबी डैश, 15-दिन विवरण, बटन-नाम); assets/lipi.js (पहली बार आवाज़-सूची का इंतज़ार) + assets/acs-awaz.js (सच्ची सूचना) cache-first असेट
// पिछला 'v903'  // 2026-11-22 kkb (काम की भाषा) लिपि-परिचय का नया ढाँचा: ध्वनि-कार्ड (पहली भाषा fgc, फ़्रेंच-गयानीज़-क्रियोल): नई assets/lipi-dhvani.css + assets/lipi-dhvani.js (cache-first असेट); fgc का लिपि-पन्ना दोबारा बना (31 आवाज़ों के कार्ड); बाक़ी 353 लिपि-पन्ने और assets/lipi.js, lipi.css अछूते
// पिछला 'v902'  // 2026-11-22 kkb fgc (फ़्रेंच-गयानीज़-क्रियोल, PJ320) पूर्ण-पुनर्लेखन v3.0: assets/kkb_fgc_data.js + kkb2_fgc_data.js नए (2,150 वाक्य स्रोत-आधारित नियमों से, उच्चारण नियम-यंत्र से; हिंदी-स्तंभ मास्टर से हूबहू); assets/courses_data.js में PJ320 का तीन-पंक्ति नाम; चित्र-पुस्तक, व्याकरण, लिपि-परिचय, लिखो-वर्कबुक के पन्ने दोबारा बने
// पिछला 'v901'  // 2026-11-21 मेन्यू-भाषा खेप M-1 (Founder: पैनल की चारों भाषाओं में मेन्यू का हर पन्ना उसी भाषा में): English पन्ने /en/verify/, /contact/en/, /en/network.html (नया generator/build_menu_lang.js); assets/acs-universal.js v2.9 (पते से भाषा, भाषा-घर के मेन्यू href_lang, Login ?lang=), assets/links.js (href_en), assets/net-khoj.js v1.1, script.js v2.1
// पिछला 'v900'  // 2026-11-19 ACS EXAM, खेप E-5b: वेबसाइट पर भी कैमरे से चेहरे की जाँच (नई assets/face-web.js, assets/face-web-worker.js, assets/face/ में YuNet मॉडल; assets/exam-session.js v1.6: कैमरा ज़रूरी, लैपटॉप पर दूसरी खिड़की 2 सेकंड = चेतावनी, बड़े Android टैबलेट पर ऐप की सलाह, "फ़ोन" की जगह सही शब्द; dashboard.js v6.43.0: जाँच-पैनल में ऐप या वेबसाइट; पैनल-पैक en kn bn)
// पिछला 'v899'  // 2026-11-19 ACS EXAM ऐप, खेप E-4b: प्रमाणपत्र पर फ़ोटो और वेबसाइट पर 3 चेतावनी (assets/exam-session.js v1.5: वेबसाइट पर खंड चलते समय पन्ना छोड़ा तो चेतावनी, चौथी बार परीक्षा ख़त्म; चेहरे की जाँच बाक़ी हो तो प्रमाणपत्र जाँच के बाद; dashboard.js v6.42.0: प्रमाणपत्र पर विद्यार्थी की फ़ोटो; panel_i18n.js: ऐप को पैनल की भाषा; पैनल-पैक en kn bn)
// पिछला 'v898'  // 2026-11-19 ACS EXAM ऐप, खेप E-3b: परीक्षा में चेहरे की जाँच (assets/exam-session.js v1.4: कैमरा, चेहरे की जाँच, अभिभावक की सहमति, फ़ोटो server को; dashboard.js v6.41.0: 📷 परीक्षा में चेहरे की जाँच वाला पैनल; पैनल-पैक en kn bn)
// पिछला 'v897'  // 2026-11-19 ACS EXAM ऐप, खेप E-2b: परीक्षा पर ऐप का ताला (assets/exam-session.js v1.3: ऐप में शुरू करने से पहले कॉल रोकने और ऐप पिन करने की अनुमति, ऐप की चाबी, नियम टूटे तो परीक्षा कारण के साथ ख़त्म, घटनाएँ दर्ज) + assets/dashboard.js v6.40.0 (अधूरी परीक्षा का परदा अपने-आप, परीक्षा में logout नहीं) + तीनों पैनल-पैक : cache-first असेट
// पिछला 'v896'  // 2026-11-19 शिक्षक का paid online कोर्स, खेप P-8b: कक्षा न हो सके तो उसकी भरपाई-कक्षा (शिक्षक की कक्षा-सूची में "🚫 यह कक्षा नहीं हो सकेगी" और बिना बताए न हुई कक्षा पर "📅 भरपाई-कक्षा तय करें"); रद्द कक्षाओं की गिनती (बताकर 1, बिना बताए 2; 90 दिन में 3 = निशान, 5 = नए कोर्स पर रोक); विद्यार्थी के कार्ड पर भरपाई-कक्षा और न हुई कक्षा; ACS का नया खाना "🚫 रद्द कक्षाएँ" (गिनती शून्य करना, कारण के साथ)। server: class_server.js v2.6 (खेप P-8a)। dashboard.js v6.39.0, dashboard.css, तीनों पैनल-पैक : cache-first असेट
// पिछला 'v874'  // 2026-11-17 बांग्ला ब-1 (Founder का क्रम: 11 भाषाओं में दूसरी): पैनल की चौथी भाषा बांग्ला: लॉगिन, रजिस्ट्रेशन, रजिस्ट्रेशन गाइड और सब dashboard बांग्ला में (assets/i18n/panel_bn.js नया; assets/panel_i18n.js v1.9); "।" बांग्ला का अपना पूर्ण-विराम है, इसलिए अब "हिंदी बची" नहीं गिना जाता (panel_i18n.js, rules-gate.js v1.5, dashboard.js v6.20.1); बांग्ला के तीन सार्वजनिक पन्नों पर मेन्यू, नीति की कड़ियाँ और बटन बांग्ला में (links.js का labels.bn; apt_session_bn.js)। हिंदी, English और कन्नड़ पहले जैसे।
// पिछला 'v873'  // 2026-11-17 कन्नड़ क-4 (Founder: "कन्नड मे सब कुछ कन्नड मे ही हो"): कन्नड़ के तीन सार्वजनिक पन्नों (भाषा-घर, करियर, करियर टेस्ट) पर मेन्यू, नीचे का मेन्यू, नीति की कड़ियाँ और बटनों के नाम कन्नड़ में (links.js v5 का "labels", acs-universal.js v2.8); करियर टेस्ट के द्वार का Login बटन कन्नड़ में (apt-session.js, apt_session_kn.js); करियर-पन्ने के Golden Pass, Student, Badge, Dashboard कन्नड़ लिपि में। हिंदी, English और बाक़ी भाषा-घर पहले जैसे।
// पिछला 'v872'  // 2026-11-16 कन्नड़ क-3 (Founder: "कन्नड को फूल & फाइनल"): कन्नड़ पैनल में English शब्द नहीं; कोर्स, भाषा, समूह और उद्यम के नाम कन्नड़ में; देश और राज्य के कूट की जगह नाम: assets/panel_i18n.js v1.8, assets/dashboard.js v6.20.0, assets/i18n/panel_kn.js (नाम-तालिका और शब्द-तालिका) : cache-first असेट; v871: 2026-11-16 कन्नड़ क-2ख: server का नया संदेश (PDF न बन पाए) दोनों पैक में: assets/i18n/panel_kn.js, assets/i18n/panel_en.js (+1 टुकड़ा) : cache-first असेट; v870: 2026-11-16 कन्नड़ क-2क-2: कन्नड़ पैनल में प्रमाणपत्र कन्नड़ + English में, और करियर रिपोर्ट की जाँच-पंक्ति कन्नड़ में: assets/dashboard.js v6.19.0 + assets/i18n/panel_kn.js (काग़ज़ों के साँचे) : cache-first असेट; v869: 2026-11-16 कन्नड़ क-2क: 27 नियम-पत्र कन्नड़ में (kn/rules-consent-*.html); रजिस्ट्रेशन, नियम-परदा, गाइड और dashboard की नियम-कड़ी अब कन्नड़ पत्र पर: assets/i18n/panel_kn.js (अपने पन्नों की तालिका में 27 नियम-पत्र जुड़े) : cache-first असेट; v868: 2026-11-16 कन्नड़ क-1 v1.3 (ऑडिट की शर्त): ग़ैर-हिंदी पैनल में हिंदी नियम पन्ने के भीतर कभी नहीं (अनुवाद न मिले तो सूचना + हिंदी नियम-पत्र की अलग कड़ी): assets/rules-gate.js v1.4, assets/i18n/panel_kn.js, assets/i18n/panel_en.js (+5, -1 टुकड़े); v867: 2026-11-16 कन्नड़ क-1 v1.2 (Founder के आदेश: हिंदी के अलावा किसी भाषा में हिंदी नहीं; जो कन्नड़ में है या बन सकता है, वह कन्नड़ में; बाक़ी English में): assets/panel_i18n.js v1.7, assets/dashboard.js v6.18.1, assets/rules-gate.js v1.3, assets/i18n/panel_kn.js, assets/i18n/panel_en.js (+14 टुकड़े); v866: 2026-11-15 कन्नड़ क-1: पैनल की तीसरी भाषा: assets/panel_i18n.js v1.6, assets/i18n/panel_kn.js (नया), assets/i18n/panel_en.js (+2 टुकड़े), assets/dashboard.js v6.18.0; v865: 2026-11-15 प्रमाणपत्र: नाम पूछने का डिब्बा (पिता / माता / अभिभावक; server में एक बार सहेजा) + बहुत लंबा नाम किनारे के भीतर: assets/dashboard.js v6.17.0, assets/i18n/panel_en.js; v864: पैनल-5: 26 भूमिकाओं के English नियम-पत्र (en/rules-consent-*.html); join.html और 13 dashboard नए; v863: प्रमाणपत्र पर नाम की नई पंक्तियाँ (Founder का फ़ैसला): assets/dashboard.js v6.16.0 + assets/i18n/panel_en.js : cache-first असेट
// पिछला 'v862'  // 2026-11-15 पैनल-4ख (सहेजा हुआ data English पैनल में): assets/dashboard.js v6.15.0 + assets/panel_i18n.js v1.5 + assets/exam-session.js v1.2 + assets/courses_data.js (37 English नाम) + assets/i18n/panel_en.js : cache-first असेट
// पिछला 'v861'  // 2026-11-15 पैनल-4 (काग़ज़ English में): assets/dashboard.js v6.14.0 (English प्रमाणपत्र, परिचय-पत्र, WhatsApp-संदेश) + assets/panel_i18n.js v1.4 (बाद में बनी कड़ियाँ) + assets/i18n/panel_en.js : cache-first असेट
// पिछला 'v860'  // 2026-11-15 पैनल-3 (server के संदेश English में): assets/panel_i18n.js v1.3 (साँचे) + assets/i18n/panel_en.js (server के 302 संदेश) : cache-first असेट
// पिछला 'v859'  // 2026-11-15 पैनल-2 (सब 31 dashboard English में): assets/panel_i18n.js v1.2 + assets/i18n/panel_en.js + assets/dashboard.js v6.13.0 + assets/exam-session.js + assets/courses_data.js (भाषा-समूहों के English नाम) : cache-first असेट; पुरानी assets/dash_i18n_en.js हटी
// पिछला 'v855'  // 2026-11-14 खेप 5-ख (करियर टेस्ट कन्नड़ में, /kn/aptitude-test.html): नई कन्नड़ तालिकाएँ (apt_kn.js, apt_session_kn.js, apt_udyam_kn.js) + assets/apt_session_bn.js में दो बांग्ला शब्द-सुधार (cache-first असेट, इसलिए version बढ़ा); इंजन की फ़ाइलें नहीं बदलीं
// पिछला 'v854'  // 2026-11-14 खेप 5-क (करियर टेस्ट बांग्ला में, /bn/aptitude-test.html): apt-session.js v2.11 (नई भाषा के नतीजे पर 951 उद्यमों के नाम उसी भाषा की तालिका से; हिंदी और English का व्यवहार वही) + aptitude-test.js v2.3 (झलक के चित्र के भीतर का अक्षर पन्ने की भाषा में) + नई apt_bn.js, apt_session_bn.js, apt_udyam_bn.js : cache-first असेट। प्रश्न-भंडार server पर है, repo पर नहीं।
// पिछला 'v853'  // 2026-11-14 खेप 3-क (प्रमाणपत्र, Founder-नियम): dashboard.js v6.9.0 (असली परीक्षा-तिथि, जारी और मान्य तिथि, 5 साल का विस्तार) + dash_i18n_en.js v1.2.3 + legal.css v1.1 : cache-first असेट | v848: 2026-11-13 खेप 2 (कोर्स की अंतिम परीक्षा, Founder-नियम): नया इंजन assets/exam-session.js v1.1 + dashboard.js v6.8.0 (सबसे अच्छा अंक, "ब्योरा / दोबारा दें") + dash_i18n_en.js v1.2.2 + apt-session.js v2.8 और apt_session_en.js (₹100 का चांस वापस नहीं होता: बटन के ऊपर लिखा) : cache-first असेट
// पिछला 'v847'  // 2026-11-13 करियर टेस्ट: प्रश्न का पाठ बड़ा (Founder-आदेश): aptitude-test.css v1.5 + apt-session.js v2.7 + aptitude-test.js (apt-qt चिह्न) : cache-first असेट
// पिछला 'v846'  // 2026-11-13 करियर टेस्ट v2.0 (Founder-नियम: फीस वाला content server पर): apt-session.js v2.0 + apt-pay.js v2.0 + aptitude-test.js v2.1 + apt_strings.js v1.1 + apt_en.js + apt_session_en.js; assets/apt_sets और assets/apt_sets_en repo से हटे (भंडार अब server पर)
// पिछला 'v845'  // 2026-11-12 अभिरुचि: English की पूरी 120-प्रश्न परीक्षा — apt-session.js v1.4 + apt-pay.js v1.2 (भाषा-परत; हिंदी का व्यवहार वही), नई apt_session_en.js और assets/apt_sets_en/ (25)
// पिछला 'v844'  // 2026-11-12 acs-universal.js v2.6: 🌐 भाषा-सूची के हर बटन की पृष्ठभूमि पर देवनागरी छाया-नाम (हल्का गुलाबी) : cache-first
// पिछला 'v839'  // 2026-11-11 अभिरुचि-भंडार: assets/apt_sets/broad.js में 3 हिंदी प्रश्न-पाठ सुधार (q235 q258 q459, Founder-मंज़ूर) : cache-first data
// पिछला 'v838'  // 2026-11-11 SEO-सुधार: courses_data.js v1.6 (PJ435 बतक-सिमालुंगुन) : cache-first data
// पिछला 'v837'  // 2026-11-10 build_mirror_homes: भाषा-रजिस्टर 43 mirror (acs-universal ACS_LANG_HOMES + acs-react LX)
// पिछला 'v819'  // 08-Nov DMT lsn-quiz tap-इंजन (course-lesson.js v1.6 + css)
// पिछला 'v818'; // 08-Nov करियर/टेस्ट दो-पेज बँटवारा: aptitude-test.js v2.0 + apt-session.js v1.3 (O*NET app-mode, पूरे पर्दे पर एक-एक प्रश्न) + aptitude-test.css app-mode — cache-first असेट
// पिछला 'v817'; // 07-Nov module-सफ़ाई: 110 kkb data-फ़ाइलों का clone-युग "Surjapuri/Angika for Work" label अपनी भाषा के en_name से (UI-अदृश्य metadata; kachra-audit v1.5 modLeak-पहरा); kkb data cache-first
// पिछला 'v812'; 31-Oct kkb (काम की भाषा) संथाली ओल-चिकी संस्करण (Founder-फ़ैसला): 2,150 वाक्यों का भाषा-स्तंभ ओल-चिकी, उच्चारण देवनागरी + kkb.css/kkb2.css ओल-चिकी फ़ॉन्ट — kkb data cache-first
// पिछला 'v811'; 31-Oct kkb (काम की भाषा) संथाली: 273 वाक्यों में संथाली रूप (कामी, हें, माहा, गोनोङ, सेंगेल, बेस, होर, ऊब) — kkb data cache-first
// पिछला 'v810'; 30-Oct kkb (काम की भाषा) कोमोरियन: maji → madji (शिंगाज़िजा) — kkb data cache-first
// पिछला 'v809'; 30-Oct kkb (काम की भाषा) हज़ारगी v3.0: दारी-आधार + हज़ारगी-निशान (मह/शुमो/मो-/अस्ता) — 1,128 रोमन-हिंदी वाक्य हटे; kkb data cache-first
// पिछला 'v808'; 30-Oct kkb (काम की भाषा) मालागासी-बोलियाँ: tdx/bhr/skg/bzc में दर्ज बोली-निशान (zaho, ty, re, anao, akory) — 2,306 वाक्य; kkb data cache-first
// पिछला 'v807'; 30-Oct kkb (काम की भाषा) क-1 सफ़ाई: आचेनीज़ (212 वाक्य — sebelum/setiap/lebih/ada के असली आचेनीज़ रूप), इबान व तोबा-बाटक (seorang हटा) — kkb data cache-first
// पिछला 'v806'; 29-Oct kkb (काम की भाषा) स्पेनिश/क्वेशुआ/माया/आयमारा उच्चारण-स्तंभ से ¿ ¡ हटे (kkb data cache-first) + स्तर-ग पोथी/व्याकरण खेप-1
// पिछला 'v805'; 29-Oct kkb (काम की भाषा) उच्चारण-सुधार भाग-3: 112 भाषाएँ — हलंत+मात्रा 25,192, स्वर+मात्रा 2,433, अनुस्वार+हलंत 281, अवग्रह+मात्रा 108 (आवाज़ बचाकर) + 6 नक़ली परीक्षा-संवाद कोर्स-वाक्यों से — kkb data cache-first
// पिछला 'v804'; 29-Oct kkb (काम की भाषा) परीक्षा-संवाद असली लिपि में: 25 भाषाएँ, 581+60 पंक्तियाँ (कोर्स-मिलान 228 + लिखी 353 + मलागासी-बोलियाँ) — kkb_*_data cache-first
// पिछला 'v803'; 29-Oct kkb (काम की भाषा) सर्व-भाषा उच्चारण-सुधार: 134 भाषाएँ — दोहरी मात्रा 14,584 + स्वर-पर-हलंत 13,051 (आवाज़ बचाकर) — kkb data cache-first
// पिछला 'v802'; 29-Oct kkb (काम की भाषा) स्तर-क उच्चारण-सुधार: 9 भाषाओं में दोहरी मात्रा 973 + स्वर-पर-हलंत 53 (आवाज़ बचाकर) — kkb data cache-first
// पिछला 'v801'; 29-Oct kkb (काम की भाषा) उच्चारण-सुधार: शब्द-शुरुआत के "अ + मात्रा" (अा, अो…) 5,104 जगह सही स्वर (आ, ओ…) — 55 kkb data फ़ाइलें cache-first
// पिछला 'v800'; 29-Oct kkb (काम की भाषा) मलय स्तर-1: देवनागरी उच्चारण नियम-यंत्र से दोबारा + परीक्षा-संवाद रूमी लिपि में (kkb_ms_data cache-first)
// पिछला 'v799'; 29-Oct kkb (काम की भाषा) स्तर-ख सुधार: मलयालम + उड़िया स्तर-1 पुनर्लेखन (kkb_ml_data, kkb_or_data — cache-first) + दोनों व्याकरण
// पिछला 'v798'; 29-Oct kkb (काम की भाषा) स्तर-ख: 7 भारतीय भाषाओं की पोथी (te bn as pa gu or ml) + 5 व्याकरण (te pa gu bn as) — v797 के स्तर-क लिपि-परिचय समेत
// पिछला 'v797'; 29-Oct kkb (काम की भाषा) स्तर-क लिपि-परिचय: अरबी, ख़ाड़ी-अरबी, हिब्रू, जापानी काना, कोरियाई हंगुल, चीनी — lipi.css (अक्षर-रूप तालिका, दिशा) cache-first असेट
// पिछला 'v796'; 29-Oct kkb (काम की भाषा) आवाज़-ईमानदारी भाग-2: साझा acs-awaz.js — चित्र-पुस्तक, व्याकरण, लिपि-परिचय, बोलो-वर्कबुक, शब्दकोश (lipi.js, bolo-wb.js) — cache-first असेट
// पिछला 'v795'; 29-Oct kkb (काम की भाषा) आवाज़-ईमानदारी: kkb2.js + kkb2.css — फ़ोन में भाषा की आवाज़ न हो तो देवनागरी उच्चारण हिंदी आवाज़ में + सूचना (Founder-पकड़: अरबी में 🔊 पर चुप्पी) — cache-first असेट
// पिछला 'v794'; 29-Oct kkb (काम की भाषा) स्तर-क: 11 भाषाओं की पोथी + व्याकरण, रोमन अक्षर-तालिका, रूसी लिपि-परिचय — chitra/vyakaran/bolo-wb css (दाएँ-से-बाएँ दिशा) cache-first असेट
// पिछला 'v793'; // 29-Oct स्तर-क: 11 भाषाओं की पोथी + व्याकरण, रोमन अक्षर-तालिका, रूसी लिपि-परिचय — chitra.css/vyakaran.css/bolo-wb.css (दाएँ-से-बाएँ दिशा) cache-first असेट // 29-Oct kkb 7-कदम राह: बोलो-वर्कबुक + शब्दकोश (416×2 नए पन्ने, bolo-wb.js/css) + पिछले सुनो-बोलो सुधार — नियम-11 bump
// पिछला 'v773'; // 27-Oct reaction-पट्टी 👍👎💬🔗 (course-lesson.js v1.5 + css) + SE025 50-दिन/t2 — उसी देय में समाहित
// पिछला 'v772'; // 27-Oct SE025: duration 50 दिन + t2 — उसी देय में समाहित
// पिछला 'v771'; // 27-Oct SE025 नाम → "पहला कोड: पायथन (First Code: Python)": courses_data.js + exam_data.js v1.9 — cache-first असेट
// पिछला 'v770'; // 26-Oct पहला कोड (SE025) परीक्षा-द्वार: dashboard.js v6.6.3 + exam_data.js (SE025 द्वार-प्रविष्टि)
// पिछला 'v769'; // 26-Oct pl-0 "पहला कोड" (218 पाठ): course-lesson.css v1.2 (pre.pl-code/pl-err/pl-sample डिब्बे) + courses_data.js में SE025 — cache-first असेट
// पिछला 'v768'; // 25-Oct ज्युला पूरा पुनर्लेखन (kkb_dyu_data.js + kkb2_dyu_data.js): 2,877 पाठ — cache-first data
// पिछला v767; // 25-Oct उत्तरी न्देबेले पूरा पुनर्लेखन (kkb_nd_data.js + kkb2_nd_data.js): 2,876 पाठ — cache-first data
// पिछला v766; // 25-Oct अल्जीरियाई अरबी पूरा पुनर्लेखन (kkb_arq_data.js + kkb2_arq_data.js): 2,876 पाठ असली अल्जीरियाई दारिजा में — cache-first data
// पिछला v765; // 25-Oct मोरक्कन अरबी पूरा पुनर्लेखन (kkb_ary_data.js + kkb2_ary_data.js): 2,876 पाठ असली मोरक्कन दारिजा में — cache-first data
// पिछला v764; // 25-Oct सईदी (ऊपरी मिस्र) अरबी पूरा पुनर्लेखन (kkb_aec_data.js + kkb2_aec_data.js): 2,843 पाठ असली सईदी बोली में — cache-first data
// पिछला v763; // 25-Oct सूडानी अरबी पूरा पुनर्लेखन (kkb_apd_data.js + kkb2_apd_data.js): 2,877 पाठ असली ख़ार्तूम बोली में — cache-first data
// पिछला v762; // 25-Oct हिजाज़ी अरबी पूरा पुनर्लेखन (kkb_acw_data.js + kkb2_acw_data.js): 2,877 पाठ असली जेद्दा-मक्का बोली में — cache-first data
// पिछला v761; // 25-Oct इराक़ी अरबी पूरा पुनर्लेखन (kkb_acm_data.js + kkb2_acm_data.js): 2,877 पाठ असली बग़दादी बोली में — cache-first data
// पिछला v760; // 25-Oct पुनर्लेखन खेप-2 (kkb_acm_data.js): इराक़ी अरबी स्तर-1 पूरा (500/500 + सप्ताह 1-5 परीक्षा) — cache-first data
// पिछला v759; // 25-Oct नक़ल-पुनर्लेखन खेप-1: इराक़ी अरबी (kkb_acm_data.js) स्तर-1 के 200 वाक्य असली बग़दादी बोली में — cache-first data
// पिछला v758; // 25-Oct "अंग्रेज़ी"-दोष खेप-5 (अंतिम): 22 भाषाओं के kkb/kkb2-data में अपना भाषा-नाम — क़र्ज़ शून्य — cache-first data
// पिछला v757; // 25-Oct "अंग्रेज़ी"-दोष खेप-4 (12 बड़ी भाषाएँ + आर्मेनियाई) — kkb/kkb2-data — cache-first data
// पिछला v756; // 25-Oct "अंग्रेज़ी"-दोष खेप-3: 20 यूरोपीय/लैटिन-लिपि भाषाओं के kkb/kkb2-data में अपना भाषा-नाम — cache-first data
// पिछला v755; // 25-Oct "अंग्रेज़ी"-दोष खेप-2: 9 अरबी-रूप + कन्नड़/तेलुगु/गुजराती/मलयालम/कश्मीरी के kkb2-data में अपना भाषा-नाम — cache-first data
// पिछला v754; // 25-Oct "अंग्रेज़ी"-दोष खेप-1: 16 भारतीय भाषाओं के kkb2-data में अपना भाषा-नाम (लक्ष्य+उच्चारण+हिंदी) — cache-first data
// पिछला v753; // 25-Oct (1) भाषा-नाम ताज़ा स्प्रेडशीट v5.8 से: courses_data (196) + exam_data (198) + kkb2.js (दिखने वाला नाम रजिस्टर से) · (2) 90-दिन कोर्स में हर वाक्य पर 🎙️ बोलो: kkb2.js + acs-bolo.js v1.1 — cache-first data/js
// पिछला v752; // 25-Oct व्याकरण-पन्ना v1.3 (SEO): vyakaran.css में h1/परिचय-पंक्ति — cache-first css
// पिछला v751; // 25-Oct व्याकरण-पन्ना v1.2: vyakaran.css सघन-छपाई — हर पाठ एक पन्ने में (फ़ोन-PDF 24 → 13 पन्ने) — cache-first css
// पिछला v750; // 25-Oct व्याकरण-पन्ना v1.1: vyakaran.css आवरण + छपाई-सुधार (पाठ-1 पहले पन्ने पर, तैरते बटन/WhatsApp/तिरंगा न छपें) + नए assets/acs-bolo.js (🎙️ बोलो-अभ्यास) व assets/acs-raay.js (👍👎💬) — cache-first css
// पिछला v749; // 24-Oct kkb सुधार-7 वापसी: मिज़ो की 1,637 पुरानी असली पंक्तियाँ लौटीं (Setswana-दूषित 512 पर नई यथावत) — cache-first data
// पिछला v734; // 21-Oct लाल10-ह: pjt oji lkt rmt kfa dv ain ryu crk iku — 4 नई लिपि-परतें (THAX/JPNX/CANX/KNDX) + D2J/D2C/D2V identity — 🔴 34→24
// पिछला v733; // 21-Oct लाल10-ग: C05 कोंध-गुच्छा uki kxv kfj peg mha kff (Oriya/Telugu block-shift ORYX/TELX) — 🔴 40→34
// पिछला v732; // 21-Oct लाल10-फ: kru kmj kfp biy kfb nit pci gdb brh zum पूर्ण-पुनर्लेखन — 🔴 60→40
// पिछला v731; // 21-Oct लाल10-ई खेप-2+3: ab niv dar haz lrc पूर्ण-पुनर्लेखन — 10/10 नक़ली-मुक्त
/* v719 (20-Oct खेप-2 पूर्ण) grt+tiv: engine-कोश-लूप सुधार (pres/imp टेम्पलेट कोश-generation में जुड़े — grt-kachra 182→148) → kkb/kkb2 data दोबारा-regen + बैंक दोबारा-build; kkb_grt/kkb2_grt data बदले */

const CACHE_NAME    = 'acs-' + CACHE_VERSION;
const OFFLINE_URL   = '/offline.html';

const FONT_URL =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800;900&display=swap';

const PRECACHE_URLS = [
  '/',
  OFFLINE_URL,
  '/manifest.json',
  '/style.css',
  '/acs-universal.css',
  '/acs-style.css',
  '/assets/acs-universal.js',
  '/assets/acs-patti.js',
  '/assets/udyam24.css',
  '/assets/udyam24.js',
  '/assets/udyam-card.css',
  '/assets/udyam-card-lib.js',
  '/assets/udyam-card.js',
  '/script.js',
  '/logo.png',
  '/assets/acs-config.js',
  '/assets/links.js',
  '/assets/acs-translate.js',
  FONT_URL
];

function isPrivatePath(url) {
  return /\/dashboard\/|\/dashboard\.html|\/callcenter\/|\/founder|\/admin|\/manager\/|\/operator\/|\/profile\.html|\/register\.html|register\.html|\/login|\/teacher\/|\/counselor\/|\/employer\/|\/partner\//i.test(url);
}

function isHTMLRequest(request) {
  return request.mode === 'navigate' ||
         (request.headers.get('accept') || '').includes('text/html');
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(PRECACHE_URLS.map(u =>
        cache.add(u).catch(err => console.log('ACS SW precache skip:', u, err))
      ))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  if (isPrivatePath(request.url)) return;

  if (isHTMLRequest(request)) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(c => c.put(request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then(r =>
            r || caches.match(OFFLINE_URL).then(off =>
              off || new Response(
                '<meta charset="utf-8"><div style="font-family:sans-serif;text-align:center;padding:40px;font-size:18px">आप अभी offline हैं। कृपया इंटरनेट जाँचें।</div>',
                { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
              )
            )
          )
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      const network = fetch(request).then(response => {
        if (response && response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(c => c.put(request, clone));
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});

self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(
    self.registration.showNotification(data.title || 'ACS', {
      body: data.body || 'नई सूचना',
      icon: '/logo.png',
      badge: '/logo.png',
      vibrate: [200, 100, 200],
      data: { url: data.url || '/' }
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url || '/'));
});
