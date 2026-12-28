/* ============================================================
   /assets/apt-session.js : v2.35 (23-Dec-2026, Founder 18:12 और 20:46: "करियर टेस्ट को भी आवाज सहित इमेज फॉर्मेट में बदल दो"):
     प्रश्न का पर्दा और आवाज़ अब साझा फ़ाइल assets/apt-ui.js से (पूरा पर्दा, पक्की जगह, बड़े अक्षर, प्रश्न अपने-आप बोला जाता है, जवाब दबाते ही अगला
     प्रश्न)। विराम, जमा और नतीजे के पन्ने भी बोलते हैं। जवाब की गिनती, समय, server से बातचीत और रिपोर्ट के नियम नहीं बदले।
   v2.34 (23-Dec-2026, website zip V3.3, server zip v1.20; ChatGPT तीसरा ऑडिट 23-Dec, UDV4-01 से 03):
     (1) फ़ोन में रखे नतीजे ("पिछला हिसाब" और पुराना "पिछला नतीजा") में ACS कोड और कोर्स की कड़ी सिर्फ़ website की मास्टर-सूची से: सूची न उतरे या नंबर
     अनजान हो, तो न कोड, न कड़ी; (2) नतीजे का "rv" ठीक 2 (अंक) ही; rv न हो पर रूप हो = टूटा; (3) 0 उद्यम वाली परीक्षा का पैसा पहले कट चुका हो,
     तो "सेव" का बटन दिखता है और server साफ़ बताता है कि भुगतान दर्ज है (code no-signal-paid)।
   v2.33 (23-Dec-2026, website zip V3.2; ChatGPT पुनः ऑडिट 23-Dec, UDV3-03, 04, 07): (1) नई परीक्षा का पक्का रूप server से
     न आए या टूटा हो, तो फ़ोन की अपनी सूची नतीजा नहीं बनती और "सेव" नहीं दिखता; (2) पुराने नतीजे में भी हर जाने हुए उद्यम के साथ उसका ACS कोड;
     (3) कोई उद्यम न निकले तो "इनमें से किसी 1 से शुरुआत" नहीं लिखा जाता; (4) मुफ़्त का आख़िरी दिन साफ़: "25 जनवरी 2027 तक"।
   v2.32 (22-Dec-2026, website zip V3; ChatGPT संयुक्त ऑडिट 22-Dec-2026, UDV2-01, 02, 07, 08, 09):
     1. रिपोर्ट का मालिक server है (server zip v1.18)। aptFinish और aptGate.last अब server का पक्का रूप "rep" देते हैं: हर उद्यम का
        नंबर, ACS कोड (जैसे U1215), नाम (परीक्षा की भाषा में) और सेक्टर। नतीजा, "पिछला नतीजा" और "पिछला हिसाब" वही दिखाते हैं;
        नाम फ़ोन ख़ुद नहीं बनाता। हर उद्यम के साथ उसका ACS कोड दिखता है। (v2.31 का कच्चा "udy" अब नहीं आता।)
     2. फ़ोन रिपोर्ट का पाठ नहीं बनाता: सेव के समय वह सिर्फ़ "मेल वाला पाठ" (compatText: server के अपने सेक्टर-अंक, पुराने रूप में)
        भेजता है। नया server उसे पढ़ता ही नहीं (अपना पाठ और रिकॉर्ड सेव करता है); पुराना server (zip v1.16, अगर कभी वापस लाना पड़े)
        उसे पहले की तरह जाँचकर सेव करता है, इसलिए रिपोर्ट कभी रुकती नहीं। Print और WhatsApp पहले की तरह server का सेव पाठ ही लगाते हैं।
     3. 5 से कम उद्यम: जितने सच में निकले उतने ही, संख्या साफ़ लिखी जाती है। कोई उद्यम न निकले: साफ़ संदेश, सेव का बटन नहीं।
     4. पुराना server (जवाब में "rep" नहीं): v2.30/v2.31 जैसा (उद्यम फ़ोन के गिने, पाठ में सेक्टर के अंक)।
   v2.31 (22-Dec-2026, live नहीं हुआ; Founder 22-Dec 05:02: "सभी होल को एक साथ बंद करो"; 04:35: "रिपोर्ट में सेक्टर का नाम नहीं;
   5 उद्यम, और हर उद्यम किस सेक्टर से है"):
     1. उद्यम अब server गिनता है (server zip v1.17: aptFinish और aptGate.last के जवाब में "udy": [{n, m, s}])। जवाब में "udy" हो, तो
        नतीजे, रिपोर्ट और "पिछला नतीजा" कार्ड में वही उद्यम (किसी भी फ़ोन पर), और रिपोर्ट का पाठ नए रूप में: सिर्फ़ उद्यम
        ("1) नाम (सेक्टर: …)"), सेक्टर के अंकों की सूची नहीं। जवाब में "udy" न हो (पुराना server, या zip v1.16 के समय पूरी हुई परीक्षा),
        तो पहले जैसा (v2.30): उद्यम फ़ोन के गिने, और पाठ में सेक्टर के अंक भी (पुराना server उन्हीं से जाँचता है)।
     2. नतीजे के पन्ने से "सभी 24 सेक्टर के स्कोर" की सूची और "अनजान क्षेत्र" की पंक्ति हटी: नतीजे में अब सिर्फ़ उद्यम, हर एक के नीचे
        उसका सेक्टर। "पिछला नतीजा" और "पिछला हिसाब" कार्ड: उद्यम हों, तो सिर्फ़ उद्यम (सेक्टर के अंक नहीं)।
     3. "यह नतीजा (5 सेक्टर और अंक) आपके खाते में दर्ज है" -> "(उद्यमों के नाम)"।
   v2.30 (22-Dec-2026, Founder 22-Dec 04:14: "टेस्ट रिपोर्ट 5 सेक्टर का नाम नहीं, 5 उद्यम का नाम बताए:
   पहले उद्यम का नाम, और साथ में यह सूचना कि यह उद्यम किस सेक्टर में आता है"; 20-Dec का नया कोर्स-फ़ॉर्मेट नियम, चरण 1):
   1. नतीजे के पन्ने पर सबसे ऊपर "आपके लिए उद्यम" (रुचि के घटते क्रम में, अधिकतम 5); हर उद्यम के नीचे "सेक्टर: (नाम)"।
      "सबसे मज़बूत 5 सेक्टर" वाला डिब्बा नतीजे के पन्ने से हटा; सभी 24 सेक्टरों के अंक की सूची उद्यमों के नीचे पहले जैसी है।
   2. उद्यमों का क्रम अब सिर्फ़ रुचि के अंक से (पहले: जिस उद्यम का कोर्स बना है, वह ऊपर चला जाता था)। कोर्स बना हो तो उसका बटन पहले जैसा।
   3. सेव होने वाली रिपोर्ट का पाठ: पहले उद्यम ("1) नाम (सेक्टर: …)"), फिर सेक्टर के अंक। सेक्टर-पंक्तियाँ ("1. नाम: अंक") रहती हैं,
      क्योंकि server (zip v1.16, reportTopCheck) रिपोर्ट सेव करते समय इन्हीं को अपने गिने 5 सेक्टरों से मिलाता है। उद्यम-पंक्ति में
      अंक के बाद ")" है और पंक्ति ")" पर ख़त्म होती है, इसलिए server उसे सेक्टर-पंक्ति नहीं समझता। server का कोई बदलाव नहीं।
   4. "आपका पिछला नतीजा" कार्ड: इसी फ़ोन की परीक्षा हो तो पहले उद्यम (सेक्टर के साथ), फिर server के गिने सेक्टर। दूसरे फ़ोन पर
      पहले जैसा (सिर्फ़ सेक्टर: server अभी उद्यम नहीं रखता; उसके लिए server zip चाहिए)।
   5. इस फ़ोन में रखे नतीजे (prev.udy) में हर उद्यम का सेक्टर-अंक "m" भी।
   नया वाक्य 1 ("सेक्टर: "); 2 वाक्य हटे ("आपके लिए कोर्स (घटते क्रम)", "सुझाए कोर्स:")। गिनती, अंक, server से बातचीत, भुगतान: सब पहले जैसे।
   पहले: v2.29 (18-Dec-2026, website v1.18, server zip v1.16, ChatGPT ऑडिट 18-Dec v4 का S14):
   साझा फ़ोन की निजता। इस फ़ोन में रखा परीक्षा-सत्र (चलती परीक्षा, जवाब, जन्म-साल) और पिछला नतीजा अब उसी खाते का है जिसने
   वह परीक्षा दी: हर खाते का अपना डिब्बा 'acs_apt_sess_v1:' + uid (अंदर भी uid लिखा), प्रश्न 'acs_apt_qs_v1:' + uid।
   खाता apt-pay.js v2.17 बताता है (aptGate के जवाब में uid)। दूसरे खाते को उस डिब्बे का कुछ नहीं दिखता: न "पिछला हिसाब",
   न अंक, न उद्यम, न उसकी चलती परीक्षा (वह उसी फ़ोन पर बची रहती है; पहला खाता लौटे तो वहीं से जारी)।
   v2.28 तक का पुराना साझा डिब्बा 'acs_apt_sess_v1' (मालिक लिखा नहीं) किसी खाते को तभी मिलता है, जब server साबित करे कि
   उसमें रखी परीक्षा उसी खाते की है: चलती परीक्षा (openSid) या पिछला नतीजा (last.sid)। जो हिस्सा साबित न हो, वह किसी को
   नहीं दिखता और वहीं पड़ा रहता है। खाता पता न हो (पुराना apt-pay.js), तो फ़ोन का कुछ नहीं पढ़ा जाता। S12 (server का
   "आपका पिछला नतीजा" किसी भी फ़ोन पर) वैसा ही। कोई नया वाक्य नहीं।
   पहले: v2.28 (18-Dec-2026, website v1.17, server zip v1.16, ChatGPT ऑडिट 18-Dec v3 का S12):
   आज की 2 परीक्षाएँ पूरी हों और server के पास इसी खाते का पिछला नतीजा हो (aptGate का "last"), तो दूसरे फ़ोन या
   नए पन्ने पर भी सिर्फ़ "आज की सीमा" वाला संदेश नहीं आता: "आपका पिछला नतीजा" कार्ड और वहीं से रिपोर्ट सेव, और उसके
   नीचे वही सीमा-संदेश। नई परीक्षा का बटन नहीं दिखता (तीसरी परीक्षा server पर भी रुकी रहती है)। पिछला नतीजा न हो
   (या server पुराना हो), तो पहले जैसा सीमा-कार्ड। कोई नया वाक्य नहीं: सीमा-संदेश वही पुराना वाक्य है।
   पहले: v2.27 (18-Dec-2026, website v1.16, server zip v1.15, ChatGPT संयुक्त ऑडिट 19-Dec v2 का S10):
   1. अंतिम जमा का जवाब (aptFinish) फ़ोन तक न पहुँचे ('wait' या 'err'), तो पन्ना दोबारा खुलने पर वह जमा प्रयास फेंका नहीं जाता:
      उसी परीक्षा के वही जवाब फिर भेजे जाते हैं (server v1.15 पहले से दर्ज नतीजा फिर देता है) और नतीजा-पन्ना फिर दिखता है
      (7 दिन तक)। इसके लिए द्वार (localSid) ऐसा जमा प्रयास भी इसी फ़ोन का मानता है। server "gone" कहे = परीक्षा गिनी नहीं गई।
   2. दूसरे फ़ोन पर (या पन्ना दोबारा खुलने पर) "आपका पिछला नतीजा" वाला कार्ड: aptGate का "last" (server के गिने 5 सेक्टर और
      अंक, पिछले 30 दिन), और वहीं से रिपोर्ट सेव (वही रास्ता, उसी परीक्षा का sid; रिपोर्ट के अंक server वाले)।
   3. निजता-पाठ ठीक किया: v2.26 से जवाब server पर जाते हैं और server नतीजा (5 सेक्टर और अंक) रखता है; पुराना पाठ कहता था कि
      नतीजा सिर्फ़ इसी फ़ोन में है। नतीजे के नीचे की "📱" पंक्ति भी।
   4. विश्लेषण-गिनती (hook) एक प्रयास पर एक ही बार (नतीजा-पन्ना दोबारा खुलने पर दोबारा नहीं)।
   पहले: v2.26 (18-Dec-2026, server zip v1.14, ChatGPT संयुक्त ऑडिट 19-Dec का S04; Founder: "जवाब server पर जाएँ,
   अंक server गिने"): अंतिम जमा पर इस परीक्षा के जवाब (सिर्फ़ चुने विकल्पों के अंक-रूप v, v11, first, last) aptFinish के साथ server
   पर जाते हैं; server उन्हीं से सेक्टर गिनता है और सिर्फ़ नतीजा (ऊपर के 5 सेक्टर) रखता है, जवाब नहीं। रिपोर्ट सेव का बटन server का
   जवाब आने तक रुकता है; server कहे कि परीक्षा पूरी नहीं मानी गई (तीनों खंड, कम से कम 100 जवाब), तो साफ़ संदेश, सेव नहीं।
   server के नए जवाब "no-test" और "report-mismatch" का संदेश वैसा ही दिखता है। गिनती में एक सुधार: जिस पैमाने वाले प्रश्न का
   जवाब नहीं चुना गया (समय पूरा होने पर), वह अब किसी सेक्टर में नहीं जुड़ता (पहले अंक "NaN" बन सकते थे); server भी यही करता है।
   पहले: v2.25 (18-Dec-2026, server zip v1.13, Founder 18-Dec: "26 जनवरी तक मुफ़्त"): 26 जनवरी 2027 (रात 00:00,
   भारतीय समय) से पहले नतीजे के नीचे ₹125 और बैज वाली चार पंक्तियों की जगह एक पंक्ति (रिपोर्ट मुफ़्त सेव होती है) और बटन
   "यह रिपोर्ट मुफ़्त सेव करें"। सेव का रास्ता वही (apt-pay.js): server उस दौर में बिना भुगतान "already" कहता है। तारीख़ server की
   PAY_START_MS जैसी (window.ACS_PAY_START_MS सिर्फ़ जाँच-robot के लिए); पक्का फ़ैसला server का।
   पहले: v2.24 (17-Dec-2026, server zip v1.11, ChatGPT संयुक्त ऑडिट v1.10 पर, कमी 04: "पुरानी रसीद" वाला संदेश
   (old-receipt) अब अपने नीचे एक अलग बटन दिखाता है: "यह नई परीक्षा है, आगे बढ़ें"। सिर्फ़ यही बटन नया ₹125 order माँगता है (उसी पुराने
   order के नंबर के साथ); ऊपर का "रिपोर्ट सेव करें" बटन कभी हामी नहीं भेजता (दबाने पर संदेश फिर दिखता है)। हामी इसी रिपोर्ट-पन्ने की है:
   दूसरी रिपोर्ट खुलते ही, या लौटकर पन्ना दोबारा बनते ही, वह नहीं रहती; बीच में आया पुराना जवाब छोड़ दिया जाता है (कहीं याद नहीं रखा जाता))
   पहले: v2.23 (17-Dec-2026, server zip v1.10, ChatGPT ऑडिट v1.9 पर: server का "पुरानी रसीद" वाला जवाब (old-receipt: पहले
   का ₹125 रिपोर्ट-भुगतान बिना परीक्षा-पहचान के; वही रिपोर्ट हो तो दोबारा पैसा न दें; नई परीक्षा हो तो बटन फिर दबाएँ) भी वैसे ही दिखता है,
   "नहीं हो पाया:" के बिना; बटन फिर खुला रहता है)
   पहले: v2.22 (17-Dec-2026, server zip v1.9, ChatGPT ऑडिट v1.8 पर: रिपोर्ट सेव करते समय server के भुगतान-जाँच वाले
   जवाब (check, wait, rzp-down: "एक मिनट बाद इसी बटन से"; refunded: पैसा वापस हो चुका; rzp-slow: Razorpay ने जवाब नहीं दिया, पैसा नहीं कटा)
   अब वैसे ही दिखते हैं, आगे "नहीं हो पाया:" के बिना; बटन फिर खुला रहता है)
   पहले: v2.21 (17-Dec-2026, server zip v1.8, ChatGPT ऑडिट v1.7 पर: दूसरी रिपोर्ट खुलने के बाद भी पहली रिपोर्ट का
   छिपा छपाई-हिस्सा पन्ने में रहता था, तो ब्राउज़र के अपने Print से पुरानी रिपोर्ट छप सकती थी। अब वह हिस्सा और उसकी शैली छपाई ख़त्म या रद्द
   होते ही, पन्ने पर अगली छुअन पर, दूसरी रिपोर्ट खुलते ही और लॉगआउट पर हटते हैं।)
   पहले: v2.20 (17-Dec-2026, server zip v1.7, ChatGPT ऑडिट v1.6 पर: फ़ोन पर छपाई की खिड़की न खुले, तो नतीजे का
   Print पूरा पन्ना भेजता था; अब उसी पन्ने में सिर्फ़ सहेजा पाठ + नंबर-पंक्ति छपती है।)
   पहले: v2.19 (17-Dec-2026, server zip v1.6, ChatGPT ऑडिट v1.5 पर, होल 03: नंबर का जवाब न आए, "नहीं मिला"
   कहे, या तारीख़/स्थिति न हो, तब भी Print और WhatsApp खुल जाते थे; अवधि पूरी होने पर भी "मान्य" लिखा जाता था। अब दोनों तभी खुलते
   हैं जब इसी order का नंबर, तारीख़ और स्थिति तीनों आएँ; न आएँ तो "🔄 दोबारा" सिर्फ़ नंबर की जाँच दोहराता है (दोबारा भुगतान नहीं);
   अवधि पूरी हो तो साफ़ "जाँच की अवधि पूरी हुई"; Print भी वही सहेजा पाठ छापता है जो WhatsApp में जाता है।)
   पहले: v2.18 (17-Dec-2026, server zip v1.5, ChatGPT ऑडिट: (1) उसी परीक्षा की रिपोर्ट अगले दिन खोली, तो WhatsApp में नई तारीख़
   का पाठ गया; (2) रिपोर्ट A का जवाब रिपोर्ट B खुलने के बाद आया, तो B के पन्ने पर A का पाठ और नंबर लग गया। अब Print और WhatsApp में
   सिर्फ़ server में सेव मूल पाठ; हर रिपोर्ट-पन्ने का क्रमांक, पुराना जवाब छूट जाता है; पाठ, नंबर और तारीख़ें आने तक दोनों बटन बंद)
   पहले: v2.17 (17-Dec-2026, server zip v1.4, ChatGPT ऑडिट S05 का दूसरा हिस्सा: रिपोर्ट-नंबर और मान्य तिथि उसी order की, जिस पर यह रिपोर्ट सेव हुई) · v2.16 (17-Dec-2026, server zip v1.3, ChatGPT ऑडिट S05: ₹125 रिपोर्ट-order के साथ इसी परीक्षा का sid जाता है) · v2.15 (16-Dec-2026, फ़ीस-नियम v1.2, ChatGPT ऑडिट W01: ₹125 वाले "रिपोर्ट सेव करें" बटन के ठीक ऊपर साफ़ लिखा कि सक्रिय गोल्डन बैज ज़रूरी है) · v2.14 (16-Dec-2026, फ़ीस-नियम v1.1: server का "reg" जवाब = रजिस्ट्रेशन वाला परदा + server का संदेश) · v2.13 (26-Nov-2026, सेक्टर-नियम v1.2: नतीजे की कोर्स-कड़ी निकली सूची /assets/suchi_index.js से) · v2.12 (17-Nov-2026, कन्नड़ क-4: द्वार के "Login / Dashboard" बटन का नाम वाक्यांश-तालिका के "@login" से, जिस भाषा में वह दिया गया हो;
   न हो तो पहले जैसा "Login / Dashboard"। हिंदी पन्ने पर कुछ नहीं बदला।) · v2.11 (14-Nov-2026; खेप 5-क: नई भाषाओं के लिए उद्यम-नामों की तालिका। जिस भाषा की वाक्यांश-तालिका में "@udyam" का पता है,
   उसके नतीजे पर 951 उद्यमों के नाम उसी भाषा की फ़ाइल /assets/apt_udyam_<भाषा>.js से आते हैं। हिंदी और English पन्नों पर कुछ नहीं बदला।) · v2.10 (14-Nov-2026; खेप 4 भाग 1: ₹125 के भुगतान से पहले "वापस नहीं होती" वाली पंक्ति) · v2.9 (14-Nov-2026; खेप 3-ख भाग 1: सहेजी हुई रिपोर्ट के नीचे जाँच-नंबर और मान्य तिथि) · पहले v2.8 (13-Nov-2026)
   v2.8 (13-Nov-2026, खेप 2 के ऑडिट K2-H03 और Founder का फ़ैसला): ₹100 के बटन के ऊपर लिखा है कि चांस वापस नहीं होता, सिवाय हमारी तकनीकी ग़लती के। बाक़ी सब v2.7 जैसा।
   Founder के 13-Nov-2026 के नियम लागू:
   - पूरा प्रश्न-भंडार अब repo पर नहीं है। हर खंड के 40 प्रश्न server (aptStart, aptNext) से आते हैं।
   - द्वार server तय करता है: सक्रिय बैज, या ₹100 का चांस। फ़ोन का पुराना निशान अब ताला नहीं है।
   - 3 खंड x 40 प्रश्न। हर खंड अधिकतम 40 मिनट, कम से कम 10 मिनट। खंडों के बीच 1 से 5 मिनट का विराम।
   - घड़ी server के समय से चलती है, और पन्ना बंद करने पर नहीं रुकती।
   - जवाब, अंकों की गिनती और नतीजा इसी फ़ोन में रहते हैं। बिना ₹125 के server पर नतीजा नहीं जाता।
   - नतीजे में सबसे मज़बूत 5 सेक्टर अपने स्कोर के साथ दिखते हैं।
   v2.1 (ChatGPT की जाँच के बाद): हर खंड की समय-सीमा server से आती है; "5 साल" वाली बात खेप 3 तक हटाई गई;
        विराम सिर्फ़ पहले और दूसरे खंड के बाद लिखा गया; और यह साफ़ लिखा गया कि अगले खंड के प्रश्न चुनने के लिए
        फ़ोन ऊपर के सेक्टरों और उद्यमों के नंबर server को बताता है (server उन्हें सेव नहीं करता)।
   v2.2 (ChatGPT की दूसरी जाँच के बाद): अगले खंड के प्रश्न अब विराम पूरा होने पर ही server से आते हैं
        (पहली माँग विराम शुरू करती है, दूसरी प्रश्न लाती है); जन्म का साल server को नहीं जाता, सिर्फ़ उम्र-वर्ग जाता है;
        और server को जाने वाली हर चीज़ शुरुआती कार्ड पर साफ़ लिखी है।
   v2.3 (ChatGPT की तीसरी जाँच के बाद): नतीजे में ऊपर के 5 सेक्टरों के नीचे सभी 24 सेक्टरों के स्कोर भी दिखते हैं
        (करियर-पेज यही कहता है)।
   v2.5 (ChatGPT की पाँचवीं जाँच के बाद): शुरुआती कार्ड की निजता-सूचना अब ठीक वही बताती है जो server सचमुच रखता है
        (खाते की पहचान, भाषा, रास्ता, समय, दिए गए प्रश्नों के नंबर, दिन की गिनती), कितनी देर रखता है, और क्या नहीं रखता।
   v2.6 (ChatGPT की छठी जाँच के बाद): निजता-सूचना में यह सच जोड़ा गया कि ऊपर के सेक्टर परीक्षा के दौरान server के रिकॉर्ड में रहते हैं
        (सेक्टर-समूहों के नाम और दिए गए प्रश्नों के नंबर के रूप में)। तीनों बातों के "सेव न होने" वाला ग़लत वाक्य हटाया गया।
   v2.7 (Founder-आदेश): प्रश्न के पाठ पर apt-qt चिह्न जोड़ा गया, ताकि CSS सिर्फ़ प्रश्न के अक्षर बड़े कर सके। और कुछ नहीं बदला।
   नीचे का पुराना शीर्ष-लेख इतिहास के लिए रखा है।
   ============================================================ */
/* ============================================================
   /assets/apt-session.js — v1.4 (12-Nov-2026: भाषा-परत — दूसरी भाषा का पन्ना इसी इंजन से पूरी परीक्षा चलाए;
   हिंदी का व्यवहार वही। वाक्यांश L(…) में; तालिका generator/build_apt_session_en.js बनाता है।)
   v1.3.1 (08-Nov-2026 सफ़ाई: gate-कार्ड कसा पाठ — HTML की 8-पंक्ति info
   हटी, बातें यहीं एक बार; gate-धारकों से झलक-sec भी छिपे।)
   v1.3 (08-Nov-2026: O*NET-शैली app-mode — प्रश्न पूरे पर्दे पर,
   window कभी नहीं कूदती; द्वार/नतीजा सामान्य पन्ने पर। Founder-फ़ैसला: टेस्ट-पेज = सिर्फ़ टेस्ट।)
   v1.2 (नतीजा खाते में भी — server-save · होल-1)
   v1.2 · 30-Jul-2026 (Founder-override v4.0-ख1): final-submit पर नतीजे का सार
   login-खाते में server-save (apt-pay.js → saveAptitudeResult); नए फ़ोन पर
   "पिछला हिसाब" खाते से (latestAptitudeResult)। जवाब यथावत device-local;
   मुफ़्त-झलक (बिना login) यथावत device-local।
   v1.1 · 22-Jul-2026: बैज-द्वार — पूरा टेस्ट सिर्फ़ बैज-निशान (acs_apt_gate_v1)
   वालों को; बिना निशान = द्वार-कार्ड (Jio-नियम v3.7-क अ/ब का अमल)।
   v1.0 (अभिरुचि पूरा-टेस्ट session-इंजन · नींव-दौर)
   20-Jul-2026 · मूल भाषा: हिंदी
   ------------------------------------------------------------
   नियम (Addendum v4.1 + Founder-फ़ैसले 20-Jul):
   - 120 प्रश्न · 90 मिनट · 3 खंड: 40 सेक्टर-पहचान (24-MG फैलाव) →
     40 गहन-जाँच (शीर्ष 3-4 MG, udy-स्तर) → 40 कोर्स-चुनाव।
   - घड़ी रास्ता-अ: सिर्फ़ खुले पन्ने पर चले — पन्ना बंद = घड़ी रुके,
     लौटने पर वहीं से (Founder-फ़ैसला, 20-Jul)।
   - नियंत्रक = शुद्ध गणित (v4.1-क7) — चयन व scoring में AI शून्य।
   - जवाब device-local (localStorage); नतीजे का सार login पर खाते (server)
     में भी — Founder-override 30-Jul (v4.0-ख1 का device-only वाक्य निरस्त)।
   - भंडार आलसी-load: आधार-फ़ाइल का pool-नक़्शा → broad.js (खंड-1) →
     शीर्ष MG के mgNN.js (खंड-2/3) → नतीजे पर udyam_data.js।
   - attempt-घुमाव: इस्तेमाल हुए प्रश्न दर्ज — अगला प्रयास ताज़ा प्रश्न;
     भंडार चुक जाए तो दोबारा-उपयोग (Jio-नियम: असीमित प्रयास)।
   - final-submit = प्रति-attempt lock (v3.7-क4)।
   - नतीजा: 4-5 कोर्स घटते क्रम — उपलब्ध (कड़ी वाले) ऊपर, बाक़ी पर
     ईमानदार "पाठ जल्द जुड़ेंगे" + WhatsApp माँग-कड़ी (v2.7 · url-नियम v2.4)।
   - प-1 (10-13) नरम पाठ; 0 = "जानता नहीं" — औसत में नहीं (v3.8)।
   - बेनाम analytics-hook जन्म से, पर मौन (v4.1-क8)।
   - गूँगा-fallback निषेध (v2.3): फ़ाइल न उतरे तो साफ़ संदेश + दोबारा-बटन।
   ============================================================ */
(function () {
  'use strict';
  var box = document.getElementById('apt-sess-box');
  if (!box) return;
  /* ---- v1.4 भाषा-परत (12-Nov-2026) ----
     हिंदी पन्ने पर (APT_LANG नहीं या "hi") कुछ नहीं बदलता: L() वही लौटाता है, QT/OT/ST/MGN/UN हिंदी लौटाते हैं, कोई अतिरिक्त फ़ाइल नहीं उतरती।
     दूसरी भाषा के पन्ने पर: वाक्यांश window.APT_SX[भाषा] से (/assets/apt_session_<भाषा>.js; generator-निर्मित),
     प्रश्न-पाठ window.APT_EN से (/assets/apt_sets_<भाषा>/<टुकड़ा>.js; हिंदी टुकड़े के साथ उतरता है), झलक-48, कथाएँ और समूह-नाम window.APT_TR से।
     band / mg / udy / अंक / चित्र हमेशा हिंदी टुकड़े से: गिनती का एक ही घर। */
  var LANG = (typeof window.APT_LANG === 'string' && window.APT_LANG) ? window.APT_LANG : 'hi';
  var SX = (LANG !== 'hi' && window.APT_SX && window.APT_SX[LANG]) || null;
  var TRX = (LANG !== 'hi' && window.APT_TR && window.APT_TR.lang === LANG) ? window.APT_TR : null;
  var DLOC = (SX && SX['@dateLocale']) || 'hi-IN';
  /* (16-Dec-2026, हिंदी से English राह) भाषा-पैक चलता हो, तो नीति-पन्नों की कड़ी English पन्ने पर (/en/refund.html आदि) */
  /* (v2.25) भुगतान 26 जनवरी 2027 00:00 (भारतीय समय) से; उससे पहले रिपोर्ट मुफ़्त सेव (server का फ़ैसला पक्का) */
  function aptPayOpen() { var f = (typeof window.ACS_PAY_START_MS === 'number' && window.ACS_PAY_START_MS > 0) ? window.ACS_PAY_START_MS : Date.UTC(2027, 0, 25, 18, 30, 0); return Date.now() >= f; }
  function L(s) { return (SX && Object.prototype.hasOwnProperty.call(SX, s)) ? String(SX[s]).replace(/href="\/(refund|privacy|terms)\.html/g, 'href="/en/$1.html') : s; }
  function enOf(id) {
    var m = window.APT_EN; if (m && m[id] !== undefined) return m[id];
    if (TRX && TRX.q && TRX.q[id]) { var t = TRX.q[id]; return t.opts ? [t.text, t.opts] : t.text; }
    return null;
  }
  function QT(q) { if (LANG === 'hi') return q.text; var e = enOf(q.id); return e ? (typeof e === 'string' ? e : e[0]) : q.text; }
  function OT(q, i, o) {
    var hi = o.t || o.text || o.label || ''; if (LANG === 'hi') return hi;
    var e = enOf(q.id); return (e && typeof e !== 'string' && e[1] && e[1][i] !== undefined) ? e[1][i] : hi;
  }
  function ST(st, key) { if (TRX && TRX.k && TRX.k[st.id] && TRX.k[st.id][key]) return TRX.k[st.id][key]; return st[key]; }
  function MGN(m, hiName) { return (TRX && TRX.mg && TRX.mg[m]) ? TRX.mg[m] : hiName; }
  function UN(name, n) {
    var nm = String(name).replace(/\[/g, '(').replace(/\]/g, ')'); if (LANG === 'hi') return nm;
    /* v2.11: इस भाषा की अपनी उद्यम-नाम तालिका उतरी हो (/assets/apt_udyam_<भाषा>.js) तो नाम वहीं से */
    var T = window.APT_UDN; if (T && T.lang === LANG && T.n && T.n[n]) return T.n[n];
    var mm = /\(([^()]*[A-Za-z][^()]*)\)/.exec(nm); if (!mm) return nm;
    /* कोष्ठक के भीतर English के बाद हिंदी टुकड़ा हो ("Ride Hailing — ओला/उबर मॉडल") तो English हिस्सा ही */
    var en = mm[1].replace(/[\u0900-\u097F][\s\S]*$/, '').replace(/[\s\u2014\u2013\-\/,:;(&]+$/, '');
    return en || nm;
  }
  /* v2.11: उद्यम-नामों की फ़ाइल का पता वाक्यांश-तालिका के "@udyam" से (यंत्र build_apt_lang.js लिखता है); न हो तो कोई अतिरिक्त फ़ाइल नहीं उतरती */
  var UDN_URL = (SX && SX['@udyam']) || '';
  /* चित्र (SVG) के भीतर लिखा हिंदी अक्षर/शब्द: दूसरी भाषा में तालिका का जोड़ ("@art:क" → "A"); तालिका में न हो तो ख़ाली (हिंदी कभी न रिसे)। */
  function AX(svg) {
    if (LANG === 'hi' || !svg) return svg;
    return String(svg).replace(/>([^<]*[\u0900-\u097F][^<]*)</g, function (all, t) { var k = t.replace(/^\s+|\s+$/g, ''); return '>' + ((SX && SX['@art:' + k]) || '') + '<'; });
  }
  /* ---- v1.3 app-mode (O*NET-शैली) ---- */
  function appOn() { try { if (UI) UI.plain(box); document.body.classList.add('apt-app'); box.classList.add('apt-live'); } catch (e) {} }
  var UI = window.ACS_APT_UI;   /* (v2.35) साझा पर्दा और आवाज़: assets/apt-ui.js */
  function appOff() {
    if (UI) { UI.stop(); UI.plain(box); }
    try {
      box.classList.remove('apt-live');
      if (!document.querySelector('.apt-live')) document.body.classList.remove('apt-app');
    } catch (e) {}
  }
  function toTop() {
    if (document.body && document.body.classList && document.body.classList.contains('apt-app')) { box.scrollTop = 0; return; }
    window.scrollTo(0, box.offsetTop - 8);
  }
  var D = window.APT_DATA, ART = window.APT_ART || {}, MG = window.MG_NAMES || {};
  if (!D) { box.innerHTML = L('<p>टेस्ट-सामग्री नहीं खुली — पन्ना दोबारा खोलिए।</p>'); return; }

  /* ---- द्वार (v2.0): server तय करता है कि परीक्षा खुलेगी या नहीं; apt-pay.js उससे पूछता है ---- */
  var ACCESS_MODE = null;
  var engineStarted = false, gateSeen = false, GATE = null;
  /* (v2.34, UDV4-02, 03) website की मास्टर-सूची: has = कौन-से नंबर हैं (null = सूची नहीं उतरी); by = नंबर -> कोर्स का पता (null = नहीं पता) */
  function coursePath(c) { c = String(c || ''); return (/^\/courses\/[A-Za-z0-9_\/-]+(?:\.html)?$/.test(c) && c.indexOf('//') < 0) ? c : ''; }
  function numOk(n) { return typeof n === 'number' && n >= 1 && n === Math.floor(n); }
  function udyIndex(cb) {
    var left = 2;
    function one(url, ready) {
      var fin = false, end = function () { if (fin) return; fin = true; clearTimeout(tm); if (!--left) done(); }, tm = null;
      if (ready()) { end(); return; }
      var sc = document.createElement('script'); tm = setTimeout(end, 25000);
      sc.onload = sc.onerror = end; sc.src = url; document.head.appendChild(sc);
    }
    function done() {
      var S0 = typeof ALL_SECTORS !== 'undefined' ? ALL_SECTORS : window.ALL_SECTORS, has = null, by = null;
      if (Array.isArray(S0) && S0.length) {
        has = {}; S0.forEach(function (u) { has[u.n] = 1; });
        try { if (window.ACS_SUCHI && window.ACS_SUCHI.lagao) { by = {}; window.ACS_SUCHI.lagao(S0.map(function (u) { return { n: u.n, course: u.course }; })).forEach(function (u) { var c = coursePath(u.course); if (c) by[u.n] = c; }); } } catch (e) { by = null; }
      }
      cb({ has: has, by: by });
    }
    one('/assets/udyam_data.js', function () { return typeof ALL_SECTORS !== 'undefined' || !!window.ALL_SECTORS; });
    one('/assets/suchi_index.js', function () { return !!(window.ACS_SUCHI && window.ACS_SUCHI.lagao); });
  }
  function escT(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function regate() { try { if (location.hash !== '#apt-full') location.hash = '#apt-full'; } catch (e) {} location.reload(); }
  /* (v2.36, 28-Dec-2026, Founder 16:42) द्वार और शुरुआत के कार्ड भी दीदी की बात बनकर; नियम एक लाइन के "टेस्ट के नियम" में (दबाने पर खुलते हैं) */
  var BT = window.ACS_APT_BAAT;
  function rules(h) { return '<details class="bt-d"><summary>' + BT.S('fD') + '</summary>' + h + '</details>'; }
  function renderGateCard(kind, info) {
    appOff();
    var known = false; try { known = localStorage.getItem('acs_apt_li') === '1'; } catch (e) {}
    var andar = kind !== 'buy' && (kind !== 'checking' || known); BT.andar(andar);
    if (kind === 'buy') { if (known && window.ACS_APT_PREVIEW) window.ACS_APT_PREVIEW.show(); }
    var extra = '';
    if (kind === 'checking') {
      extra = L('<p id="apt-buy-msg">\uD83D\uDD0E आपका खाता और बैज जाँचा जा रहा है…</p>');
    } else if (kind === 'limit') {
      extra = L('<div class="apt-note">⛔ आज आप 2 परीक्षाएँ दे चुके हैं। अगली परीक्षा कल रात 12 बजे (भारतीय समय) के बाद दे सकेंगे।</div>');
    } else if (kind === 'open') {
      extra = L('<div class="apt-note">⏳ आपकी एक परीक्षा पहले से चल रही है, पर उसके जवाब इस फ़ोन में नहीं हैं। जिस फ़ोन से शुरू की थी, उसी से पूरी कीजिए। चाहें तो उसे यहीं से छोड़ दीजिए: छोड़ी हुई परीक्षा आज की 2 परीक्षाओं में गिनी जाएगी।</div>') +
        L('<div class="apt-nav"><button class="apt-btn ghost" id="apt-drop-open">❌ वह परीक्षा छोड़ें</button></div>') +
        '<p id="apt-buy-msg" style="color:var(--muted,#666);font-size:16px"></p>';
    } else if (kind === 'error') {
      extra = '<div class="apt-note">⚠️ ' + escT(info && info.message ? info.message : L('server से जवाब नहीं मिला।')) + '</div>' +
        L('<div class="apt-nav"><button class="apt-btn blue" id="apt-regate">🔄 दोबारा जाँचें</button></div>');
    } else {   /* 'buy': login नहीं है */
      extra = '<div id="apt-buy-wrap">' +
        L('<p style="font-weight:700;color:var(--navy,#0B1F3A)">फुल टेस्ट मुफ़्त है। बस पहले ईमेल से रजिस्ट्रेशन करके Login कीजिए।</p>') +
        L('<div class="apt-nav"><a class="apt-btn gold" href="/join.html">📝 रजिस्ट्रेशन करें</a></div>') +
        '<p id="apt-buy-msg" style="color:var(--muted,#666);font-size:16px"></p>' +
        '</div>';
    }
    var niyam =
      L('<p class="apt-q">\uD83C\uDF96\uFE0F 120 प्रश्न · 3 खंड · हर खंड में 40 प्रश्न</p>') +
      L('<p>हर खंड के लिए अधिकतम 40 मिनट और कम से कम 10 मिनट हैं।</p>') +
      L('<p>पहले और दूसरे खंड के बाद 1 से 5 मिनट का विराम मिलता है।</p>') +
      L('<p>एक दिन में कुल 2 परीक्षाएँ दी जा सकती हैं।</p>') +
      L('<p><b>रजिस्ट्रेशन हो चुका है?</b> Login कीजिए: फुल टेस्ट अपने-आप खुल जाएगा। यह सबके लिए मुफ़्त है।</p>');
    box.innerHTML = BT.shell(BT.head('h2', BT.S('f1'), ''), extra + rules(niyam) +
      '<div class="apt-nav"><a class="bt-l" href="/dashboard/">\uD83D\uDD11 ' + ((SX && SX['@login']) || 'Login / Dashboard') + '</a></div>');
    if (andar) BT.cr(0, 0);
    var rg = document.getElementById('apt-regate'); if (rg) rg.onclick = regate;
    var dp = document.getElementById('apt-drop-open');
    if (dp) dp.onclick = function () {
      var P = window.ACS_APT_PAY, m = document.getElementById('apt-buy-msg');
      if (!P || !P.finish || !info || !info.sid) { regate(); return; }
      if (!confirm(L('पक्का वह परीक्षा छोड़नी है? वह आज की 2 परीक्षाओं में गिनी जाएगी।'))) return;
      dp.disabled = true; if (m) m.textContent = L('परीक्षा बंद की जा रही है…');
      P.finish({ sid: info.sid, cancel: true }, function () { try { if (info.uid) localStorage.removeItem(qsKey(info.uid)); } catch (e) {} regate(); });   /* (v2.29, S14) सिर्फ़ इसी खाते का प्रश्न-डिब्बा */
    };
  }

  /* पूरा टेस्ट खुलते ही झलक और पन्ने की ऊपरी सूचनाएँ छिप जाती हैं; फ़ोन में रखा पिछला रुझान दिखता है */
  function hideStaticNotices() {
    try {
      window.ACS_APT_FULL_ON = true;   /* पूरा टेस्ट खुल चुका है: झलक दोबारा न दिखे */
      var n1 = document.getElementById('apt-dummy-notice'); if (n1) n1.style.display = 'none';
      var n2 = document.getElementById('apt-full-info'); if (n2) n2.style.display = 'none';
      var n3 = document.getElementById('apt-jhalak-sec'); if (n3) n3.style.display = 'none';
      /* (29-Jul, Founder बिंदु-1/2 — रास्ता-चालित पन्ना) बैज/₹100-धारक को झलक-दुनिया
         दिखे ही नहीं: डिब्बा + "झलक"-पंक्तियाँ ग़ायब; उनकी जगह सिर्फ़ दो चीज़ें —
         📊 पिछला हिसाब (⭐ सेक्टर + 5+ उद्यम) और नया/जारी टेस्ट। */
      var jb = document.getElementById('apt-box');
      if (jb) { if (jb.style) jb.style.display = 'none'; jb.innerHTML = ''; }
      if (document.querySelectorAll) {
        var ps = document.querySelectorAll('.apt-wrap > p, .apt-wrap > .apt-note');
        for (var pi = 0; pi < ps.length; pi++) {
          var pt = ps[pi].textContent; if (pt && (pt.indexOf(L('झलक')) >= 0 || pt.indexOf('वॉर्म-अप') >= 0 || pt.indexOf('Warm-up') >= 0)) ps[pi].style.display = 'none';
        }
        var h1 = document.querySelector('.apt-wrap h1');
        if (h1 && h1.textContent.indexOf(L('फुल टेस्ट')) < 0) h1.textContent += L(' — फुल टेस्ट');
      }
      var sb = document.getElementById('apt-sess-box');
      if (sb && sb.parentNode && document.createElement && !document.getElementById('apt-hisab')) {
        var P = sessRead(GATE && GATE.uid).prev || null;   /* (v2.29, S14) सिर्फ़ इसी खाते का डिब्बा; दूसरे खाते का कभी नहीं */
        var LS = GATE && GATE.last && GATE.last.sid ? GATE.last : null;   /* (v2.27) server का पिछला नतीजा हो, तो वही कार्ड (इंजन में) */
        if (!LS && P && ((P.sec && P.sec.length) || (P.udy && P.udy.length))) {
          var cl = function (t) { return String(t == null ? '' : t).replace(/[<>]/g, ''); };
          var hc = document.createElement('div'); hc.id = 'apt-hisab'; hc.className = 'apt-card';
          var hh = L('<p class="apt-q">📊 पिछला हिसाब (') + new Date(P.at).toLocaleDateString(DLOC) + ')</p>';
          if (P.sec && P.sec.length && !(P.udy && P.udy.length)) {   /* (v2.31) उद्यम हों, तो सेक्टर के अंक नहीं */
            hh += L('<p class="apt-q" style="font-size:19px">⭐ आपके सबसे मज़बूत सेक्टर (स्कोर 100 में से):</p>') + '<div class="apt-opts" style="text-align:left">';
            P.sec.forEach(function (x, i) { hh += '<div class="apt-row">' + (i + 1) + '. ' + cl(x.nm) + ' <span class="apt-chip">' + cl(x.sc) + '</span></div>'; });
            hh += '</div>';
          }
          if (P.udy && P.udy.length) {
            hh += L('<p class="apt-q" style="font-size:19px">🏭 आपके लिए उद्यम:</p><div class="apt-opts" style="text-align:left">') + '<div id="apt-hisab-udy" style="grid-column:1/-1"></div>';
            var hisabRows = function (IX) { var hh = ''; P.udy.slice(0, 5).forEach(function (u, i) {
              /* (v2.34, UDV4-02, 03) कोड और कड़ी सिर्फ़ मास्टर-सूची से; फ़ोन में रखा कोड या पता नहीं */
              var ok = !!(IX && IX.has && numOk(u.n) && IX.has[u.n]), c = (ok && IX.by && IX.by[u.n]) || '';
              var um = Number(u.m), usn = (typeof u.sn === 'string' && u.sn) ? u.sn : ((um >= 1 && um <= 24 && MG[um]) ? ((MG[um].e ? MG[um].e + ' ' : '') + MGN(um, MG[um].n)) : '');   /* (v2.31) इंजन शुरू होने से पहले का कार्ड: mgName यहाँ नहीं पहुँचता; (v2.32) sn: server का भेजा सेक्टर-नाम */
              var ucd = ok ? ('U' + ('000' + u.n).slice(-Math.max(4, String(u.n).length))) : '';   /* (v2.32, UDV2-08) ACS कोड */
              hh += '<div class="apt-row" style="flex-wrap:wrap"><span style="flex-basis:100%">' + (i + 1) + '. ' +
                (c ? '<a href="' + c + '" style="color:inherit;text-decoration:underline">' + cl(u.nm) + '</a>' : cl(u.nm)) + '</span>' +
                (ucd ? '<span class="apt-code" style="flex-basis:100%;font-size:17px;font-weight:700;color:#0B1F3A">' + cl(L('ACS कोड ')) + cl(ucd) + '</span>' : '') +
                (usn ? '<span class="apt-sec" style="flex-basis:100%;font-size:17px;font-weight:700;color:#1565C0">' + L('सेक्टर: ') + cl(usn) + '</span>' : '') + '</div>';
            }); return hh; };
            hh += '</div>';
          }
          hh += L('<p class="apt-hint">यह हिसाब सिर्फ़ इसी फ़ोन में रखा है। नई परीक्षा नीचे से शुरू होगी।</p>');
          hc.innerHTML = hh;
          sb.parentNode.insertBefore(hc, sb);
          if (P.udy && P.udy.length) {
            var hu = document.getElementById('apt-hisab-udy'); if (hu) hu.innerHTML = hisabRows(null);
            udyIndex(function (IX) { var h2 = document.getElementById('apt-hisab-udy'); if (h2) h2.innerHTML = hisabRows(IX); });
          }
        }
      }
    } catch (e) {}
  }

  /* (v2.29, S14) साझा फ़ोन: परीक्षा-सत्र और नतीजा सिर्फ़ उसी खाते का, जिसने वह परीक्षा दी। हर खाते का अपना डिब्बा
     (key में भी uid, अंदर भी uid)। uid न हो = कुछ नहीं पढ़ा जाता। */
  function sessKey(uid) { return uid ? 'acs_apt_sess_v1:' + uid : ''; }
  function qsKey(uid) { return uid ? 'acs_apt_qs_v1:' + uid : ''; }
  function sessRead(uid) {
    if (!uid) return {};
    try { var o = JSON.parse(localStorage.getItem(sessKey(uid))); return (o && typeof o === 'object' && o.uid === uid) ? o : {}; } catch (e) { return {}; }
  }
  /* v2.28 तक का साझा डिब्बा (मालिक लिखा नहीं): उसका जो हिस्सा server इसी खाते का साबित करे, वही इस खाते के डिब्बे में जाता है:
     चलती/जमा परीक्षा (cur) अगर उसका sid इस खाते का openSid या last.sid हो (साथ में उसका जन्म-साल, देखे प्रश्न, प्रयास-गिनती और
     प्रश्न-डिब्बा); पिछला नतीजा (prev) अगर उसका sid इस खाते का last.sid हो। बाक़ी हिस्सा वहीं रहता है, किसी को दिखता नहीं। */
  function sessClaimOld(uid, g) {
    try {
      if (!uid || !g) return;
      var o = JSON.parse(localStorage.getItem('acs_apt_sess_v1') || 'null'); if (!o || typeof o !== 'object') return;
      var open = g.openSid || '', last = (g.last && g.last.sid) || '', c = o.cur, p = o.prev;
      var takeC = !!(c && c.sid && (c.sid === open || c.sid === last)), takeP = !!(p && p.sid && p.sid === last);
      if (!takeC && !takeP) return;
      var n = sessRead(uid); n.uid = uid;
      if (takeC) {
        if (!n.cur) { n.cur = c; if (o.birthYear && !n.birthYear) n.birthYear = o.birthYear; }
        n.used = n.used || {}; for (var k in (o.used || {})) n.used[k] = 1;
        if (!n.attempts && o.attempts) n.attempts = o.attempts;
        delete o.cur; delete o.birthYear; delete o.used; delete o.attempts;
        var q = JSON.parse(localStorage.getItem('acs_apt_qs_v1') || 'null');
        if (q && q.sid === c.sid) { if (!localStorage.getItem(qsKey(uid))) localStorage.setItem(qsKey(uid), JSON.stringify(q)); localStorage.removeItem('acs_apt_qs_v1'); }
      }
      if (takeP) { if (!n.prev) n.prev = p; delete o.prev; }
      localStorage.setItem(sessKey(uid), JSON.stringify(n));
      if (o.cur || o.prev) localStorage.setItem('acs_apt_sess_v1', JSON.stringify(o)); else localStorage.removeItem('acs_apt_sess_v1');
    } catch (e) {}
  }

  /* (v2.28, S12) आज की सीमा पूरी। apt-pay.js v2.16 देता है: q = गिनती और उसमें इसी खाते का पिछला नतीजा (q.last), g = aptGate का पूरा जवाब।
     पिछला नतीजा हो, तो इंजन "limit" में खुलता है: पिछला-नतीजा कार्ड, रिपोर्ट सेव, नीचे सीमा-संदेश; जन्म-साल और "शुरू करें" नहीं।
     नतीजा न हो (या पुराना apt-pay.js, जो सिर्फ़ गिनती देता है), तो पहले जैसा सीमा-कार्ड। */
  function limitOrLast(q, g) {
    var LS = (g && g.last) || (q && q.last);
    if (LS && LS.sid && Array.isArray(LS.top) && LS.top.length) {
      GATE = g || { last: LS, quota: q }; ACCESS_MODE = 'limit'; engineStarted = true;
      hideStaticNotices(); initEngine(); return;
    }
    renderGateCard('limit', q);
  }

  window.ACS_APT_SESSION = {
    unlock: function (mode, g) {
      gateSeen = true; GATE = g || null;
      if (engineStarted) return;
      ACCESS_MODE = mode || 'attempt';
      engineStarted = true;
      hideStaticNotices();
      initEngine();
    },
    showBuy: function () { gateSeen = true; if (!engineStarted) renderGateCard('buy'); },
    showLimit: function (q) { gateSeen = true; if (!engineStarted) limitOrLast(q, arguments[1]); },   /* (v2.28, S12) नीचे limitOrLast */
    showOpen: function (o) { gateSeen = true; if (!engineStarted) renderGateCard('open', o); },
    showError: function (e) { gateSeen = true; if (!engineStarted) renderGateCard('error', e); },
    /* इस फ़ोन में कोई अधूरी परीक्षा रखी है तो उसकी पहचान लौटाता है */
    localSid: function (uid, g) {   /* (v2.29, S14) सिर्फ़ इसी खाते (uid) के डिब्बे से; uid न हो = null */
      sessClaimOld(uid, g);
      var c0 = sessRead(uid).cur; return (c0 && c0.sid && (!c0.locked || c0.fin === 'wait' || c0.fin === 'err')) ? c0.sid : null;   /* (v2.27) जमा पर जवाब खोया: वह भी इसी फ़ोन का */
    }
  };

  renderGateCard('checking');
  setTimeout(function () { if (!engineStarted && !gateSeen) renderGateCard('buy'); }, 9000);
  return; /* नीचे initEngine() परिभाषा है — असली शुरुआत ऊपर से होती है */

  /* ==================== इंजन (द्वार खुलने पर ही चलता है) ==================== */
  function initEngine() {

  var UID = (GATE && GATE.uid) || '';   /* (v2.29, S14) इस खाते का डिब्बा; uid न हो = फ़ोन में कुछ नहीं रखा/पढ़ा जाता */
  var KEY = sessKey(UID);
  var TOTAL = 120, PER_KHAND = 40;
  var RULES = { minSetSec: 600, maxSetSec: 2400, pauseMinSec: 60, pauseMaxSec: 300 };   /* server के जवाब से ताज़ा होते हैं */
  var SKEW = 0;                                   /* server की घड़ी और फ़ोन की घड़ी का अंतर */
  function srvNow() { return Date.now() + SKEW; }
  function sync(r) {
    if (r && typeof r.now === 'number') SKEW = r.now - Date.now();
    if (r && r.rules) { for (var rk in RULES) { if (typeof r.rules[rk] === 'number') RULES[rk] = r.rules[rk]; } }
  }
  function PAYAPI() { return window.ACS_APT_PAY || {}; }
  /* server से आए प्रश्न इसी फ़ोन में रखे जाते हैं, ताकि पन्ना बंद होकर खुले तो परीक्षा वहीं से चले */
  var QKEY = qsKey(UID);
  function qsLoad(sid) { if (!QKEY) return []; try { var o = JSON.parse(localStorage.getItem(QKEY) || 'null'); return (o && o.sid === sid && o.qs) ? o.qs : []; } catch (e) { return []; } }
  function qsPut(sid, list) {
    var seen = {}, out = [];
    qsLoad(sid).concat(list || []).forEach(function (q) { if (q && q.id && !seen[q.id]) { seen[q.id] = 1; out.push(q); } });
    try { if (QKEY) localStorage.setItem(QKEY, JSON.stringify({ sid: sid, qs: out })); } catch (e) {}
    window.APT_POOL = out;
  }
  function qsClear() { try { if (QKEY) localStorage.removeItem(QKEY); } catch (e) {} window.APT_POOL = []; }
  var YEAR_NOW = new Date().getFullYear();

  /* ---------- भंडारण ---------- */
  function load() { sessClaimOld(UID, GATE); return sessRead(UID); }
  function save(S) { if (!KEY) return; try { S.uid = UID; localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  var S = load();
  S.used = S.used || {}; S.attempts = S.attempts || [];

  var loaded = {};
  function loadScript(url, ok, fail) {
    if (loaded[url]) { ok(); return; }
    var sc = document.createElement('script');
    var done = false;
    /* (28-Jul होल-बंदी) कमज़ोर नेट पर फ़ाइल अटके (न onload न onerror) तो पहले
       अनंत सन्नाटा था — "40 पर हैंग"। अब 25 सेकंड में fail → retry-card। */
    var tmr = setTimeout(function () {
      if (done) return; done = true;
      sc.onload = sc.onerror = null;
      fail(url);
    }, 25000);
    sc.src = url;
    sc.onload = function () { if (done) return; done = true; clearTimeout(tmr); loaded[url] = 1; ok(); };
    sc.onerror = function () { if (done) return; done = true; clearTimeout(tmr); fail(url); };
    document.head.appendChild(sc);
  }
  function loadMany(urls, ok) {
    var left = urls.length;
    if (!left) { ok(); return; }
    var failed = false;
    urls.forEach(function (u) {
      loadScript(u, function () { left--; if (!left && !failed) ok(); }, function (bad) {
        failed = true;
        box.innerHTML = L('<div class="apt-card"><p>⚠️ प्रश्न-फ़ाइल नहीं उतरी (network)।</p>') +
          L('<p>net देखकर दोबारा दबाइए।</p><div class="apt-nav"><button class="apt-btn blue" id="apt-retry">🔄 दोबारा</button></div></div>');
        var b = document.getElementById('apt-retry');
        if (b) b.onclick = function () { loadMany(urls, ok); };
      });
    });
  }
  function poolAll() { return window.APT_POOL || []; }
  function byId(list) { var m = {}; list.forEach(function (q) { m[q.id] = q; }); return m; }

  /* ---------- band ---------- */
  function bandOf(age) { return age <= 13 ? 1 : (age <= 17 ? 2 : 3); }
  function mgTags(q) {
    var s = {};
    (q.mg || []).forEach(function (m) { s[m] = 1; });
    (q.opts || []).forEach(function (o) { (o.mg || []).forEach(function (m) { s[m] = 1; }); });
    return Object.keys(s).map(Number);
  }

  /* ---------- चयन (शुद्ध गणित) ---------- */
  /* ---- गिनती (v3.9 विधि; band-चेहरे 3 = −5/0/+5) ---- */
  function tally(qmap, ans) {
    var mg = {}, un = {}, udy = {};
    function add(map, keys, pts) { keys.forEach(function (k) { map[k] = map[k] || { s: 0, t: 0 }; map[k].s += pts; map[k].t++; }); }
    Object.keys(ans).forEach(function (id) {
      var q = qmap[id]; if (!q) return;
      var a = ans[id];
      if (q.type === 'scale') {
        var sc;
        if (typeof a.v11 === 'number') sc = a.v11;
        else sc = (D.scoring.scale.faces)[a.v];
        if (typeof sc !== 'number') return;     /* (v2.26) जवाब चुना ही नहीं गया: कहीं नहीं जुड़ता (server भी यही) */
        if (q.amb) return;                       /* हौसला-प्रश्न — mg-गिनती नहीं */
        if (sc === 0) { mgTags(q).forEach(function (m) { un[m] = (un[m] || 0) + 1; }); return; }
        add(mg, q.mg || [], sc); add(udy, q.udy || [], sc);
      } else if (q.type === 'pick') {
        var f = q.opts[a.first], l = q.opts[a.last];
        if (f) { add(mg, f.mg || [], D.scoring.pick.first); add(udy, f.udy || [], D.scoring.pick.first); }
        if (l) { add(mg, l.mg || [], D.scoring.pick.last); add(udy, l.udy || [], D.scoring.pick.last); }
      } else if (q.type === 'pair') {
        var o = q.opts[a.v];
        if (o) { add(mg, o.mg || [], D.scoring.pair.pick); add(udy, o.udy || [], D.scoring.pair.pick); }
      } else if (q.type === 'story') {
        var so = q.opts && q.opts[a.v];
        if (so) { var p = (typeof so.pts === 'number') ? so.pts : D.scoring.story.defaultPts; add(mg, so.mg || [], p); add(udy, so.udy || [], p); }
      }
    });
    return { mg: mg, un: un, udy: udy };
  }
  function rank(map) {
    return Object.keys(map).map(function (k) { return { k: Number(k), avg: map[k].s / map[k].t, s: map[k].s, t: map[k].t }; })
      .sort(function (a, b) { return b.avg - a.avg || b.s - a.s; });
  }

  /* ---------- घड़ी: रास्ता-अ — सिर्फ़ खुले पन्ने पर चले ---------- */
  var tick = null;
  function beginAt(C) { return (C.begin && C.begin[C.phase]) ? C.begin[C.phase] : srvNow(); }
  /* खंड की सीमा: शुरू + 40 मिनट, पर server की बताई सीमा (dl) से आगे कभी नहीं */
  function setDeadline(C) {
    var d = beginAt(C) + RULES.maxSetSec * 1000, sd = C.dl && C.dl[C.phase];
    return (typeof sd === 'number' && sd < d) ? sd : d;
  }
  function minReadyAt(C) { return beginAt(C) + RULES.minSetSec * 1000; }
  function mmss(ms) {
    var t = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(t / 60), sec = t % 60;
    return m + L(' मिनट ') + (sec < 10 ? '0' : '') + sec + L(' सेकंड');
  }
  function clockText(C) { return '⏱ ' + mmss(setDeadline(C) - srvNow()); }
  function startClock() {
    if (tick) return;
    tick = setInterval(function () {
      var C = S.cur; if (!C || C.locked || C.pause) return;
      var now = srvNow();
      if (now >= C.exp) { finish(true); return; }
      if (now >= setDeadline(C)) { setTimeUp(); return; }
      var el = document.getElementById('apt-clock');
      if (el) el.textContent = clockText(C);
      var w = document.getElementById('apt-wait-left');
      if (w) { if (now >= minReadyAt(C)) renderStep(); else w.textContent = mmss(minReadyAt(C) - now); }
    }, 1000);
  }
  /* खंड के 40 मिनट पूरे: बचे प्रश्न ख़ाली माने जाते हैं ("पता नहीं"), और अगला पड़ाव आता है */
  function setTimeUp() {
    var C = S.cur; if (!C || C.locked) return;
    C.queue = []; C.timeUp = C.timeUp || {}; C.timeUp[C.phase] = 1; save(S);
    if (C.phase < 3) khandBoundary(); else finish(true);
  }

  function hook(payload) { try { if (window.ACS_APT_ANALYTICS) window.ACS_APT_ANALYTICS(payload); } catch (e) {} }

  /* ---------- UI टुकड़े ---------- */
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function art(id) {
    if (id && ART[id]) return '<div class="apt-img">' + AX(ART[id]) + '</div>';
    return '';
  }
  function mgName(m) { var e = MG[m]; return e ? ((e.e ? e.e + ' ' : '') + MGN(m, e.n)) : (L('समूह-') + m); }

  /* ---------- शुरुआत-कार्ड ---------- */
  function renderStart() {
    appOff();
    var C = S.cur;
    var niyam =
      L('<p class="apt-q">🧭 फुल टेस्ट — 120 प्रश्न, 3 खंड</p>') +
      L('<p>हर खंड में 40 प्रश्न हैं। हर खंड के लिए अधिकतम 40 मिनट और कम से कम 10 मिनट हैं।</p>') +
      L('<p>पहले और दूसरे खंड के बाद 1 से 5 मिनट का विराम मिलता है। घड़ी शुरू होने के बाद रुकती नहीं है, पन्ना बंद करने पर भी नहीं।</p>') +
      L('<p>बीच में पन्ना बंद हो जाए तो इसी फ़ोन से लौटिए: परीक्षा वहीं से आगे चलेगी।</p>');
    var html = '';
    var LAST = lastCard(C);
    if (ACCESS_MODE === 'limit' && !(C && !C.locked && C.sid)) {
      /* (v2.28, S12) आज की 2 परीक्षाएँ पूरी: पिछला नतीजा (ऊपर) + सीमा-संदेश; जन्म-साल और "शुरू करें" नहीं।
         पिछले नतीजे का कार्ड न बन सके (अनजान सेक्टर), तो पहले जैसा सीमा-कार्ड। */
      if (!LAST) { renderGateCard('limit', GATE && GATE.quota); return; }
      html += L('<div class="apt-note">⛔ आज आप 2 परीक्षाएँ दे चुके हैं। अगली परीक्षा कल रात 12 बजे (भारतीय समय) के बाद दे सकेंगे।</div>');
    } else if (C && !C.locked && C.sid) {
      html += L('<div class="apt-note">आपका एक प्रयास अधूरा है — प्रश्न ') + (Object.keys(C.ans || {}).length) + ' / ' + TOTAL + L(' हो चुके।</div>') +
        L('<div class="apt-nav"><button class="apt-btn green" id="apt-resume">▶ वहीं से जारी रखें</button> ') +
        L('<button class="apt-btn ghost" id="apt-fresh">🆕 नया प्रयास</button></div>');
    } else {
      html += '<div class="bt-yob">' + L('<p>पहले अपना जन्म का साल चुनिए (सिर्फ़ आपके फ़ोन में रहेगा):</p>') +
        '<div class="apt-nav"><select id="apt-yob" class="apt-sel">' + yearOpts() + '</select> ' +
        L('<button class="apt-btn green" id="apt-go">🚀 शुरू करें</button></div>') + '</div>';
      niyam += L('<div class="apt-note">🔒 आपका जन्म का साल इसी फ़ोन में रहता है। परीक्षा के अंत में आपके चुने हुए विकल्प (सिर्फ़ अंक-रूप) server पर जाते हैं। server उनसे अंक गिनता है और आपके खाते में सिर्फ़ नतीजा रखता है: सबसे मज़बूत 5 सेक्टर और उनके अंक। आपके जवाब server पर सेव नहीं होते। परीक्षा चलाने के लिए server कुछ समय तक परीक्षा का रिकॉर्ड भी रखता है। उस रिकॉर्ड में यह भी रहता है कि आपके अगले खंड किन सेक्टरों से बने।<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">server को क्या जाता है और वह क्या रखता है (पूरा ब्योरा)</summary><p>प्रश्न चुनने के लिए फ़ोन server को तीन बातें बताता है: आपका उम्र-वर्ग, आपकी रुचि के ऊपर के सेक्टरों और उद्यमों के नंबर, और इस फ़ोन पर पहले आ चुके प्रश्नों के नंबर।</p><p>उम्र-वर्ग, उद्यमों के नंबर और पहले आ चुके प्रश्नों की सूची को server अलग से सेव नहीं करता। पर ऊपर के सेक्टर परीक्षा के दौरान रिकॉर्ड में रहते हैं: खंड 2 और 3 के प्रश्न जिन सेक्टर-समूहों से चुने गए, उन सेक्टर-समूहों के नाम server रखता है, ताकि वही खंड दोबारा माँगने पर ठीक वही प्रश्न मिलें। खंड 2 और 3 के प्रश्न आपकी रुचि के सेक्टरों और उद्यमों से चुने जाते हैं। इसलिए सेक्टर-समूहों के नाम और दिए गए प्रश्नों के नंबर से आपकी रुचि की दिशा का अंदाज़ा लग सकता है।</p><p>परीक्षा के दौरान server यह रिकॉर्ड रखता है: आपके खाते की पहचान, परीक्षा की भाषा, परीक्षा का रास्ता, प्रश्न चुनने का एक बेतरतीब नंबर, हर खंड के शुरू और पूरा होने का समय और समय-सीमाएँ, आपको दिए गए प्रश्नों के नंबर, और उनके सेक्टर-समूहों के नाम। आज आपने कितनी परीक्षाएँ शुरू और पूरी कीं, इसकी गिनती भी रहती है।</p><p>परीक्षा पूरी होने, छोड़ने या समय निकलने पर परीक्षा का रिकॉर्ड मिटा दिया जाता है। गिनती आपकी आख़िरी परीक्षा के 48 घंटे बाद मिटती है। भुगतान का रिकॉर्ड हिसाब के लिए रहता है।</p><p>परीक्षा पूरी होने पर server आपके खाते में सिर्फ़ नतीजा रखता है: 5 सेक्टर, उनके अंक और परीक्षा का समय। इसी से रिपोर्ट सेव होती है, और नतीजा दूसरे फ़ोन पर भी दिखता है (पिछले 30 दिन का)। आपके जवाब नहीं रखे जाते।</p></details></div>');
    }
    BT.andar(true); BT.cr(0, 0);
    box.innerHTML = BT.shell(BT.head('h2', BT.S('f1'), BT.S('f2')), html + rules(niyam)) + (LAST ? LAST.html : '');
    if (LAST) { wireReportSave(LAST.mgR, LAST.picks, LAST.repS ? { sid: LAST.sid, fin: 'done', repS: LAST.repS, udyS: repUdy(LAST.repS), topS: LAST.topS } : { sid: LAST.sid, fin: 'done' }, LAST.ready); if (LAST.fill) LAST.fill(); }   /* रिपोर्ट = server का नतीजा; (v2.32) उसका पक्का रूप भी */
    var g = document.getElementById('apt-go');
    if (g) g.onclick = function () {
      var y = Number(document.getElementById('apt-yob').value);
      var age = YEAR_NOW - y;
      if (age < 10) { alert(L('यह टेस्ट 10 साल की उम्र से है।')); return; }
      newAttempt(y);
    };
    var rs = document.getElementById('apt-resume');
    if (rs) rs.onclick = function () { bootQuestions(); };
    var fr = document.getElementById('apt-fresh');
    if (fr) fr.onclick = function () {
      if (!confirm(L('अधूरी परीक्षा छोड़ दी जाएगी, और वह आज की 2 परीक्षाओं में गिनी जाएगी। नई शुरू करें?'))) return;
      var sid = C.sid; S.cur = null; save(S); qsClear();
      box.innerHTML = L('<div class="apt-card"><p>परीक्षा बंद की जा रही है…</p></div>');
      var done = false, go = function () { if (done) return; done = true; regate(); };
      if (PAYAPI().finish) PAYAPI().finish({ sid: sid, cancel: true }, go); else go();
      setTimeout(go, 7000);
    };
  }
  function yearOpts() {
    var out = '', y;
    var def = S.birthYear || (YEAR_NOW - 15);
    for (y = YEAR_NOW - 10; y >= YEAR_NOW - 70; y--) {
      out += '<option value="' + y + '"' + (y === def ? ' selected' : '') + '>' + y + '</option>';
    }
    return out;
  }

  /* ---------- नया प्रयास ---------- */
  /* server की मनाही या network की चूक: साफ़ संदेश और अगला रास्ता */
  function serverFail(e, retry) {
    appOff();
    var code = e && e.code;
    if (code === 'limit') { renderGateCard('limit'); return; }
    /* (v2.14, 16-Dec-2026, फ़ीस-नियम muft-pariksha-v1.1) "reg" = login है पर ईमेल-रजिस्ट्रेशन नहीं मिला (server aptStart v1.9):
       वही "मुफ़्त है, पहले रजिस्ट्रेशन" वाला परदा, और नीचे server का साफ़ संदेश */
    if (code === 'pay' || code === 'login' || code === 'reg') {
      renderGateCard('buy');
      if (code === 'reg') { var bm = document.getElementById('apt-buy-msg'); if (bm) bm.textContent = (e && e.message) || ''; }
      if (PAYAPI().wireBuy) PAYAPI().wireBuy(); return; }
    if (code === 'open') { renderGateCard('open', e); return; }
    box.innerHTML = '<div class="apt-card"><p>⚠️ ' + esc((e && e.message) || L('server से जवाब नहीं मिला।')) + '</p>' +
      L('<p>net देखकर दोबारा दबाइए।</p><div class="apt-nav"><button class="apt-btn blue" id="apt-retry">🔄 दोबारा</button></div></div>');
    var b = document.getElementById('apt-retry'); if (b) b.onclick = retry;
  }

  /* ---- नई परीक्षा: server हक़ और दिन की गिनती जाँचकर पहला खंड देता है ---- */
  function newAttempt(yob) {
    S.birthYear = yob; save(S);
    appOn();
    box.innerHTML = L('<div class="apt-card"><p>प्रश्न आ रहे हैं…</p></div>');
    if (!PAYAPI().start) { serverFail({ message: L('⚠️ भुगतान-सुविधा अभी लोड नहीं हुई — पन्ना दोबारा खोलें।') }, function () { newAttempt(yob); }); return; }
    PAYAPI().start({ lang: LANG, band: bandOf(YEAR_NOW - yob), seen: Object.keys(S.used).slice(-4000) }, function (err, r) {
      if (err) { serverFail(err, function () { newAttempt(yob); }); return; }
      sync(r);
      S.cur = { n: S.attempts.length + 1, sid: r.sid, exp: r.exp, band: bandOf(YEAR_NOW - yob), phase: 1,
                ids: { k1: r.questions.map(function (q) { return q.id; }), k2: [], k3: [] }, begin: { 1: r.releaseAt }, dl: { 1: r.deadline },
                queue: null, doneOrder: null, pos: 0, ans: {}, topMg: [], topU: null, locked: false };
      qsClear(); qsPut(r.sid, r.questions);
      save(S); renderStep(); startClock();
    });
  }

  /* ---- अधूरी परीक्षा पर लौटना: प्रश्न इसी फ़ोन से उठते हैं ---- */
  function bootQuestions() {
    var C = S.cur; if (!C || !C.sid) { S.cur = null; save(S); renderStart(); return; }
    var qs = qsLoad(C.sid);
    if (!qs.length) { renderGateCard('open', { sid: C.sid }); return; }
    window.APT_POOL = qs;
    appOn();
    if (srvNow() >= C.exp) { finish(true); return; }
    startClock();
    if (C.pause) { pauseScreen(); return; }
    renderStep();
  }

  /* ---- खंड-सीमा: रुझान फ़ोन में गिना जाता है; server को सिर्फ़ ऊपर के सेक्टर/उद्यम बताए जाते हैं ---- */
  function khandBoundary() {
    var C = S.cur, qmap = byId(poolAll().concat(D.questions));
    var T = tally(qmap, C.ans);
    if (C.phase === 1) {
      var top = rank(T.mg).filter(function (x) { return x.avg > 0; }).slice(0, 4).map(function (x) { return x.k; });
      if (top.length < 3) top = rank(T.mg).slice(0, 3).map(function (x) { return x.k; });
      C.topMg = top; C.topU = null;
    } else {
      var topU = {}; rank(T.udy).slice(0, 30).forEach(function (x, i) { if (x.avg > 0) topU[x.k] = 30 - i; });
      C.topU = topU;
    }
    C.phase = C.phase + 1; C.queue = null; C.doneOrder = null;
    C.pause = { at: srvNow(), set: C.phase, marked: false }; save(S);
    pauseScreen();
  }

  /* ---- विराम (1 से 5 मिनट): कहानी दिखती है, और इसी बीच अगले खंड के प्रश्न server से आ जाते हैं ---- */
  var pauseTimer = null;
  /* विराम (v2.2): पहली माँग server पर पिछला खंड "पूरा" दर्ज करती है और विराम शुरू करती है।
     विराम के कम से कम 1 मिनट बाद वाली माँग ही अगले खंड के प्रश्न लाती है, और घड़ी उसी पल से 40 मिनट चलती है। */
  function pauseScreen() {
    var C = S.cur; if (!C || !C.pause) { renderStep(); return; }
    var setNo = C.pause.set, kk = 'k' + setNo, failed = false, busy = false, want = false;
    var st = (D.stories || []).filter(function (x) { return (x.mg || []).indexOf(C.topMg[0]) >= 0; })[0] || (D.stories || [])[setNo % ((D.stories || [1]).length)] || null;
    appOn();
    box.innerHTML = '<div class="apt-card apt-katha">' +
      L('<p class="apt-q">☕ विराम: खंड ') + (setNo - 1) + L(' पूरा हुआ</p>') +
      L('<p>कम से कम 1 मिनट रुकिए। 5 मिनट बाद अगला खंड अपने-आप शुरू हो जाएगा।</p>') +
      (st ? art(st.img) + '<p class="apt-q">📖 ' + esc(ST(st, 'title')) + '</p><p>' + esc(ST(st, 'text')) + '</p>' : '') +
      UI.earBtn() + '<p class="apt-prog" id="apt-pause-left"></p>' +
      '<p id="apt-pause-msg" style="color:var(--muted,#666);font-size:16px"></p>' +
      '<div class="apt-nav"><button class="apt-btn blue" id="apt-next" disabled>' + L('⏳ रुकिए…') + '</button></div></div>';
    toTop(); UI.sayBox(box);
    function setMsg(t) { var m = document.getElementById('apt-pause-msg'); if (m) m.textContent = t; }
    function stop() { if (pauseTimer) { clearInterval(pauseTimer); pauseTimer = null; } }
    function ask() {
      if (busy) return;
      busy = true; failed = false; setMsg(''); paint();
      if (!PAYAPI().next) { busy = false; failed = true; paint(); return; }
      PAYAPI().next({ sid: C.sid, set: setNo, band: C.band, topMg: C.topMg, topU: C.topU || {}, seen: Object.keys(S.used).slice(-4000) }, function (err, r) {
        busy = false;
        if (S.cur !== C || C.locked || !C.pause) return;
        if (err) {
          if (err.code === 'early') { C.pause.retryAt = srvNow() + Math.min(60, (err.waitSec || 5)) * 1000 + 500; paint(); return; }
          if (err.code === 'expired' || err.code === 'gone') { stop(); finish(true); return; }
          failed = true; paint(); return;
        }
        sync(r);
        if (r.pause) { C.pause.at = r.doneAt; C.pause.marked = true; delete C.pause.retryAt; save(S); paint(); return; }
        qsPut(C.sid, r.questions);
        C.ids[kk] = r.questions.map(function (q) { return q.id; });
        C.dl = C.dl || {}; C.dl[setNo] = r.deadline; C.begin[setNo] = r.releaseAt;
        stop(); delete C.pause; save(S); renderStep();
      });
    }
    function paint() {
      var btn = document.getElementById('apt-next'), lf = document.getElementById('apt-pause-left');
      if (!btn || S.cur !== C || !C.pause) { stop(); return; }
      if (srvNow() >= C.exp) { stop(); finish(true); return; }
      if (failed) { btn.disabled = false; btn.textContent = L('🔄 दोबारा'); btn.onclick = ask; if (lf) lf.textContent = ''; setMsg(L('⚠️ अगले खंड के प्रश्न नहीं आ पाए। net देखकर "दोबारा" दबाइए।')); return; }
      if (busy) { btn.disabled = true; btn.onclick = null; btn.textContent = C.pause.marked ? L('⏳ अगले खंड के प्रश्न आ रहे हैं…') : L('⏳ रुकिए…'); return; }
      var holding = C.pause.retryAt && srvNow() < C.pause.retryAt;
      if (!C.pause.marked) { btn.disabled = true; btn.onclick = null; btn.textContent = L('⏳ रुकिए…'); if (!holding) ask(); return; }
      var el = srvNow() - C.pause.at, minMs = RULES.pauseMinSec * 1000, maxMs = RULES.pauseMaxSec * 1000;
      if (holding) { btn.disabled = true; btn.onclick = null; btn.textContent = L('⏳ रुकिए…'); return; }
      if (el >= maxMs || (want && el >= minMs)) { ask(); return; }
      if (el >= minMs) {
        btn.disabled = false; btn.textContent = L('अगला खंड शुरू करें ➜'); btn.onclick = function () { want = true; ask(); };
        if (lf) lf.textContent = L('अगला खंड अपने-आप शुरू होगा: ') + mmss(maxMs - el);
      } else {
        btn.disabled = true; btn.onclick = null; btn.textContent = L('⏳ रुकिए…');
        if (lf) lf.textContent = L('विराम का कम से कम समय बाक़ी: ') + mmss(minMs - el);
      }
    }
    stop(); pauseTimer = setInterval(paint, 1000); paint();
  }

  /* ---- खंड के सब प्रश्न हो गए, पर कम से कम समय बाक़ी है: तब तक जवाब देखे और बदले जा सकते हैं ---- */
  function renderWait() {
    var C = S.cur;
    appOn();
    box.innerHTML = '<div class="apt-card">' +
      L('<p class="apt-q">✅ इस खंड के सब प्रश्न हो गए।</p>') +
      L('<p>इस खंड का कम से कम समय अभी बाक़ी है:</p>') +
      '<p class="apt-prog" id="apt-wait-left">' + mmss(minReadyAt(C) - srvNow()) + '</p>' +
      L('<p>तब तक "← पिछला" दबाकर अपने जवाब देख सकते हैं और बदल सकते हैं।</p>') +
      L('<div class="apt-nav"><button class="apt-btn ghost" id="apt-prev">← पिछला</button> ') +
      L('<button class="apt-btn ghost apt-mini" id="apt-cancel">❌ परीक्षा छोड़ें</button></div></div>');
    document.getElementById('apt-prev').onclick = function () {
      if (C.doneOrder && C.doneOrder.length) { var back = C.doneOrder.pop(); C.queue = C.queue || []; C.queue.unshift(back); }
      save(S); renderStep();
    };
    var cb = document.getElementById('apt-cancel'); if (cb) cb.onclick = cancelAttempt;
    UI.sayBox(box);
  }

  function seq() { var C = S.cur; return C.ids.k1.concat(C.ids.k2, C.ids.k3); }
  function currentPhaseIds() {
    var C = S.cur;
    if (C.phase === 1) return C.ids.k1;
    if (C.phase === 2) return C.ids.k2;
    return C.ids.k3;
  }
  function ensureQueue() {
    var C = S.cur;
    if (!C.queue) {
      var ids = currentPhaseIds();
      C.queue = ids.filter(function (id) { return !(C.ans[id] && answeredRaw(C.ans[id])); });
      C.doneOrder = ids.filter(function (id) { return C.ans[id] && answeredRaw(C.ans[id]); });
      save(S);
    }
    if (!C.doneOrder) C.doneOrder = [];
  }
  function answeredRaw(a) {
    if (typeof a.first === 'number' && typeof a.last === 'number') return true;
    return typeof a.v === 'number' || typeof a.v11 === 'number';
  }
  function advance() {
    var C = S.cur;
    var cur = C.queue.shift();
    if (typeof cur !== 'undefined') C.doneOrder.push(cur);
  }
  function renderStep() {
    appOn();
    var C = S.cur;
    ensureQueue();
    if (C.queue.length === 0) {
      if (srvNow() < minReadyAt(C)) { renderWait(); return; }
      if (C.phase === 1 || C.phase === 2) { khandBoundary(); return; }
      renderSubmit(); return;
    }
    var qmap = byId(poolAll().concat(D.questions));
    var qid = C.queue[0];
    var q = qmap[qid];
    if (!q) { C.queue.shift(); save(S); renderStep(); return; }
    var globalDone = (C.phase - 1) * PER_KHAND + C.doneOrder.length;
    if (!C.how && C.phase === 1 && !globalDone) {   /* पहले प्रश्न से पहले एक बार: जवाब कैसे देना है, बोलकर */
      UI.screen(box, UI.howTo({ count: '1 / ' + TOTAL, pct: 0, clock: clockText(C), closeId: 'apt-cancel', closeText: L('❌ परीक्षा छोड़ें'), goId: 'apt-how-go' }));
      UI.say(UI.howSpeech());
      document.getElementById('apt-how-go').onclick = function () { C.how = 1; save(S); renderStep(); };
      document.getElementById('apt-cancel').onclick = cancelAttempt; return;
    }
    /* (v2.35, 23-Dec-2026, Founder: प्रश्न पूरे पर्दे पर, जगह पक्की, अक्षर बड़े, आवाज़ अपने-आप) पर्दा assets/apt-ui.js बनाता है; जवाब की गिनती वही है */
    var a = C.ans[q.id] || {}, dn = answered(q, a);
    var o = { type: q.type, text: QT(q), img: q.img && ART[q.img] ? AX(ART[q.img]) : '', a: { s: a.v11, v: a.v, first: a.first, last: a.last },
      opts: (q.opts || []).map(function (x, k) { return { t: OT(q, k, x), img: x.img && ART[x.img] ? AX(ART[x.img]) : '' }; }),
      count: (globalDone + 1) + ' / ' + TOTAL, pct: globalDone * 100 / TOTAL, clock: clockText(C), closeId: 'apt-cancel', closeText: L('❌ परीक्षा छोड़ें'),
      prev: C.doneOrder.length > 0 ? { id: 'apt-prev', text: L('← पिछला') } : null,
      next: { id: 'apt-skiporgo', go: dn, text: dn ? L('आगे ➜') : L('⏭ अभी छोड़ें (यह प्रश्न फिर आएगा)').replace(/\s*\([^)]*\)\s*$/, '') } };
    UI.screen(box, UI.question(o));
    if (window.APT_PHOTO_PRE) for (var pn = 1; pn < 4; pn++) window.APT_PHOTO_PRE(qmap[C.queue[pn]]);
    UI.say(UI.speech(o));
    bind(q);
    var pv = document.getElementById('apt-prev');
    if (pv) pv.onclick = function () {
      if (!C.doneOrder.length) return;
      var back = C.doneOrder.pop();
      C.queue.unshift(back);
      save(S); renderStep();
    };
    document.getElementById('apt-skiporgo').onclick = function () {
      var aa = C.ans[q.id] || {};
      if (answered(q, aa)) { advance(); }
      else { var cur = C.queue.shift(); C.queue.push(cur); }
      save(S); renderStep();
    };
    var cb = document.getElementById('apt-cancel');
    if (cb) cb.onclick = cancelAttempt;
  }
  /* ---------- परीक्षा-रद्द (Founder-नियम, 22-Jul) ----------
     बीच में कभी भी छोड़ने का विकल्प — पक्का करके प्रयास हटे, dashboard लौटें। */
  function backUrl() {
    try { return sessionStorage.getItem('acs_apt_back') || '/dashboard/'; } catch (e) { return '/dashboard/'; }
  }
  function cancelAttempt() {
    if (!confirm(L('पक्का परीक्षा छोड़नी है? अब तक के जवाब मिट जाएँगे, और यह परीक्षा आज की 2 परीक्षाओं में गिनी जाएगी।'))) return;
    var C = S.cur, sid = C && C.sid;
    appOff();
    if (pauseTimer) { clearInterval(pauseTimer); pauseTimer = null; }
    S.cur = null; save(S); qsClear();
    box.innerHTML = L('<div class="apt-card"><p>परीक्षा बंद की जा रही है…</p></div>');
    var gone = false, go = function () { if (gone) return; gone = true; location.href = backUrl(); };
    if (sid && PAYAPI().finish) PAYAPI().finish({ sid: sid, cancel: true }, go); else go();
    setTimeout(go, 7000);
  }
  function answered(q, a) {
    if (q.type === 'pick') return typeof a.first === 'number' && typeof a.last === 'number';
    return typeof a.v === 'number' || typeof a.v11 === 'number';
  }
  /* (v2.35) पसंद नहीं / पता नहीं / पसंद है = -5 / 0 / +5 (गिनती नहीं बदली); जवाब दबाते ही निशान, फिर अगला प्रश्न अपने-आप */
  function bind(q) {
    var C = S.cur, a = C.ans[q.id] = C.ans[q.id] || {};
    function go(b) { advance(); save(S); UI.press(b, function () { if (S.cur === C && !C.locked && !C.pause) renderStep(); }); }
    Array.prototype.forEach.call(box.querySelectorAll('[data-s]'), function (b) {
      b.onclick = function () { a.v11 = Number(b.getAttribute('data-s')); go(b); };
    });
    Array.prototype.forEach.call(box.querySelectorAll('.aq-o'), function (b) {
      b.onclick = function () {
        var i = Number(b.getAttribute('data-i'));
        if (q.type !== 'pick') { a.v = i; go(b); return; }
        if (typeof a.first !== 'number') a.first = i;
        else if (a.first === i) { delete a.first; delete a.last; }
        else { a.last = i; b.classList.add('last'); go(b); return; }
        save(S); renderStep();
      };
    });
  }

  /* ---------- अंतिम जमा (प्रति-attempt lock) ---------- */
  function renderSubmit() {
    appOn();
    var C = S.cur, got = Object.keys(C.ans).length;
    box.innerHTML = L('<div class="apt-card"><p class="apt-q">🏁 सब खंड पूरे!</p>') +
      L('<p>जवाब मिले: ') + got + ' / ' + TOTAL + L('। जमा करने के बाद यह प्रयास बंद (lock) हो जाएगा।</p>') +
      L('<p>चाहें तो "← पिछला" से पीछे जाकर जवाब बदल लें।</p>') +
      L('<div class="apt-nav"><button class="apt-btn ghost" id="apt-prev">← पिछला</button> ') +
      L('<button class="apt-btn green" id="apt-lock">✅ अंतिम जमा</button> ') +
      L('<button class="apt-btn ghost apt-mini" id="apt-cancel">❌ परीक्षा छोड़ें</button></div></div>');
    document.getElementById('apt-prev').onclick = function () {
      ensureQueue();
      if (C.doneOrder && C.doneOrder.length) {
        var back = C.doneOrder.pop();
        C.queue = C.queue || [];
        C.queue.unshift(back);
      }
      save(S); renderStep();
    };
    document.getElementById('apt-lock').onclick = function () {
      if (confirm(L('पक्का जमा करें? इसके बाद यह प्रयास बदलेगा नहीं।'))) finish(false);
    };
    UI.sayBox(box);
    var cb2 = document.getElementById('apt-cancel');
    if (cb2) cb2.onclick = cancelAttempt;
  }
  function finish(byClock) {
    var C = S.cur; if (!C || C.locked) return;
    C.locked = true; delete C.pause; C.lockedAt = Date.now();   /* (v2.27) जवाब खोने पर 7 दिन तक दोबारा भेजने के लिए */
    if (pauseTimer) { clearInterval(pauseTimer); pauseTimer = null; }
    Object.keys(C.ans).forEach(function (id) { S.used[id] = 1; });
    S.attempts.push({ n: C.n, band: C.band, doneAt: new Date().toISOString().slice(0, 10), byClock: !!byClock });
    save(S);
    C.fin = (C.sid && PAYAPI().finish) ? 'wait' : '';
    tellFinish(C.sid, 0, ansOut(C.ans));   /* (v2.26, S04) जवाब server पर: server अंक गिनता है, सिर्फ़ नतीजा रखता है */
    renderResult(byClock);
  }
  /* (v2.26) server को सिर्फ़ चुने विकल्पों के अंक-रूप जाते हैं (प्रश्न का पाठ या कोई निजी बात नहीं) */
  function ansOut(A) {
    var o = {};
    Object.keys(A || {}).forEach(function (id) {
      var a = A[id] || {}, c = {}, n = 0;
      ['v', 'v11', 'first', 'last'].forEach(function (k) { if (typeof a[k] === 'number') { c[k] = a[k]; n++; } });
      if (n) o[id] = c;
    });
    return o;
  }
  /* (v2.26) server का जवाब: C.fin = 'done' (रिपोर्ट सेव हो सकती है) | 'no' (परीक्षा पूरी नहीं मानी गई) | 'err' (जवाब नहीं मिला) */
  var FIN_WAIT = [];
  /* (v2.32, server zip v1.18; ChatGPT संयुक्त ऑडिट 22-Dec, UDV2-01 और UDV2-08) रिपोर्ट का मालिक server है। server हर नई परीक्षा का
     पक्का रूप "rep" देता है: rows = [{n उद्यम का नंबर, code उसका ACS कोड (U + चार अंक), name नाम (परीक्षा की भाषा में), m सेक्टर 1 से 24,
     e सेक्टर का चिह्न, sec सेक्टर का नाम}]। फ़ोन नाम ख़ुद नहीं बनाता; वह वही दिखाता है जो server ने भेजा। एक भी ग़लत पंक्ति हो, तो पूरा
     रूप नहीं माना जाता (null)। */
  function ucode(n) { n = String(n); while (n.length < 4) n = '0' + n; return 'U' + n; }
  /* (v2.34) पुराने समय की परीक्षा = न rv, न रूप (server का "नहीं है" यहाँ null बनकर आता है)। rv न हो पर रूप हो = टूटा */
  function oldForm(r) { return (r.rv === undefined || r.rv === null) && (r.rep === undefined || r.rep === null); }
  function repClean(r) {
    if (!r || r.rv !== 2 || !Array.isArray(r.rows) || r.rows.length > 5) return null;
    var out = [], bad = false, seen = {};
    r.rows.forEach(function (x) {
      var n = x && x.n, m = x && x.m;
      if (!(typeof n === 'number' && typeof m === 'number' && n >= 1 && n === Math.floor(n) && m >= 1 && m <= 24 && m === Math.floor(m) && !seen[n] && typeof x.name === 'string' && x.name && x.code === ucode(n) && typeof x.sec === 'string' && x.sec)) { bad = true; return; }
      seen[n] = 1; out.push({ n: n, m: m, code: x.code, name: x.name, e: typeof x.e === 'string' ? x.e : '', sec: x.sec });
    });
    return bad ? null : { rows: out, none: out.length === 0 };
  }
  /* server के गिने सेक्टर (कूट k 1 से 24, अंक 0 से 100): पुराने server के लिए बनने वाले पाठ में यही अंक जाते हैं */
  function topClean(t) {
    if (!Array.isArray(t) || !t.length) return null;
    var out = [];
    t.slice(0, 5).forEach(function (x) { var k = x && Number(x.k), sc = x && Number(x.score); if (k >= 1 && k <= 24 && k === Math.floor(k) && sc >= 0 && sc <= 100 && sc === Math.floor(sc)) out.push({ k: k, score: sc }); });
    return out.length === Math.min(5, t.length) ? out : null;
  }
  /* (v2.34, UDV4-01) इसी परीक्षा का पैसा इसी फ़ोन से कट चुका है और रिपोर्ट बाक़ी है (apt-pay.js की अपनी सूची में भुगतान का सबूत)। तब 0 उद्यम पर भी
     बटन रहता है: दबाने पर server बताता है कि भुगतान दर्ज है और सहायता कहाँ से लें (no-signal-paid)। नया पैसा नहीं माँगा जाता। */
  function paidWait(C) {
    try { return JSON.parse(localStorage.getItem('acs_apt_rep_pend_v2') || '[]').some(function (x) { return !!(x && x.p && x.s && x.u === UID && C && x.rk === C.sid); }); } catch (e) { return false; }
  }
  function repUdy(rp) { return rp.rows.map(function (x) { return { n: x.n, m: x.m, s: 0 }; }); }
  function finSet(sid, st, r) {
    var C = S.cur;
    if (C && C.sid === sid) {
      C.fin = st;
      var rp = st === 'done' && r ? repClean(r.rep) : null, tp = st === 'done' && r ? topClean(r.top) : null;
      if (rp && r.rv !== 2) rp = null;
      if (rp) { C.repS = rp; C.udyS = repUdy(rp); }   /* नया server (zip v1.18): उसका पक्का रूप */
      if (tp) C.topS = tp;
      /* (v2.33, UDV3-03) server कहे कि यह नई परीक्षा है (rv), पर पक्का रूप न आए या ठीक न हो: फ़ोन अपनी सूची को नतीजा नहीं बताता */
      C.repBad = (st === 'done' && r && !oldForm(r) && !rp) ? 1 : 0;
      if (C.repBad) { delete C.repS; delete C.udyS; }
      save(S);
    }
    var w = FIN_WAIT; FIN_WAIT = []; w.forEach(function (f) { try { f(); } catch (e) {} });
  }
  function tellFinish(sid, tries, ans) {
    if (!sid || !PAYAPI().finish) return;
    PAYAPI().finish({ sid: sid, ans: ans }, function (err, r) {
      if (!err) { finSet(sid, r && r.done === true ? 'done' : 'no', r); return; }   /* (v2.32) r.rep: server का पक्का रूप (उद्यम, कोड, सेक्टर) */
      if (tries >= 3) { finSet(sid, 'err'); return; }
      if (err.code === 'early') { setTimeout(function () { tellFinish(sid, tries + 1, ans); }, Math.min(60, (err.waitSec || 10)) * 1000 + 500); return; }
      if (!err.code) { setTimeout(function () { tellFinish(sid, tries + 1, ans); }, 15000); return; }
      if (err.code === 'gone') { finSet(sid, 'no'); return; }   /* (v2.27) server पर न परीक्षा, न नतीजा: परीक्षा गिनी नहीं गई */
      finSet(sid, 'err');
    });
  }
  /* सेक्टर का स्कोर 0 से 100: औसत अंक (−5 से +5) को 100 के पैमाने पर रखा जाता है */
  function secScore(x) { return Math.max(0, Math.min(100, Math.round((x.avg + 5) * 10))); }

  /* (v2.30) उद्यम का सेक्टर: उद्यम-सूची (/assets/udyam_data.js) के "mg" से, नाम इसी भाषा में (mgName)। सेक्टर न मिले = ख़ाली। */
  function udySec(u) { var m = u ? Number(u.mg) : 0; return (m >= 1 && m <= 24 && MG[m]) ? mgName(m) : ''; }
  /* (v2.30) शीर्षक "🏭 आपके लिए उद्यम:" का सादा पाठ (रिपोर्ट के लिए): उसी वाक्य से, जो पन्ने पर लिखा जाता है (हर भाषा में वही) */
  function udyHead() { return L('<p class="apt-q" style="font-size:19px">🏭 आपके लिए उद्यम:</p><div class="apt-opts" style="text-align:left">').replace(/<[^>]+>/g, '').replace(/^\s+|\s+$/g, ''); }
  /* (v2.30) रिपोर्ट का पाठ: पहले उद्यम (हर एक के साथ उसका सेक्टर), फिर सेक्टर के अंक।
     उद्यम-पंक्ति "1) नाम (सेक्टर: …)" है: अंक के बाद ")" और अंत में ")"। server की जाँच (index.js parseTopI: "1. नाम: अंक" वाली
     पहली सूची) इसलिए सिर्फ़ नीचे की सेक्टर-पंक्तियाँ पढ़ती है; वे पहले जैसी हैं। */
  /* (v2.32, UDV2-01, UDV2-09) नए server (zip v1.18) पर रिपोर्ट का पाठ server ख़ुद बनाता और सेव करता है; फ़ोन का भेजा पाठ वहाँ पढ़ा ही नहीं
     जाता। इसलिए फ़ोन अब सिर्फ़ "मेल वाला पाठ" (compatText) भेजता है: server के अपने गिने सेक्टर-अंक, पुराने रूप में। नया server इसे
     अनदेखा करता है। अगर server को कभी पीछे (zip v1.16) करना पड़े, तो पुराना server इसी पाठ को पहले की तरह जाँचकर सेव कर लेता है:
     रिपोर्ट रुकती नहीं। उद्यमों के नाम इस पाठ में फ़ोन की ओर से नहीं लिखे जाते। */
  function compatText(top) {
    var lines = [L('ACS अभिरुचि-टेस्ट रिपोर्ट — ') + new Date().toLocaleDateString(DLOC), L('सबसे मज़बूत सेक्टर (स्कोर 100 में से):')];
    top.forEach(function (x, i) { lines.push((i + 1) + '. ' + mgName(x.k) + ': ' + x.score); });
    lines.push(L('(यह रुचि की दिशा है — योग्यता का प्रमाण नहीं।)'));
    return lines.join('\n');
  }
  function buildReportText(mgR, picks, C) {
    var lines = [], nw = !!(C && C.repS);   /* (v2.32) nw: इस परीक्षा का पक्का रूप server ने दिया है (नया server) */
    if (nw) return compatText((C.topS && C.topS.length) ? C.topS : mgR.slice(0, 5).map(function (x) { return { k: x.k, score: secScore(x) }; }));
    lines.push(L('ACS अभिरुचि-टेस्ट रिपोर्ट — ') + new Date().toLocaleDateString(DLOC));
    if (picks && picks.length) {
      lines.push(udyHead());
      /* (v2.33, UDV3-04) नाम के बाद उसका ACS कोड; सिर्फ़ उस उद्यम का, जो उद्यम-सूची में है (p.u.known) */
      picks.forEach(function (p, i) { var sn = udySec(p.u), cd = p.u.known ? ucode(p.u.n) : ''; lines.push((i + 1) + ') ' + UN(p.u.name, p.u.n) + (cd ? ' \u00B7 ' + L('ACS कोड ') + cd : '') + (sn ? ' (' + L('सेक्टर: ') + sn + ')' : '')); });
    }
    /* पुराना server (zip v1.16; उसने पक्का रूप नहीं दिया): पहले जैसा पाठ, सेक्टर के अंकों की सूची के साथ */
    lines.push(L('सबसे मज़बूत सेक्टर (स्कोर 100 में से):'));
    mgR.slice(0, 5).forEach(function (x, i) { lines.push((i + 1) + '. ' + mgName(x.k) + ': ' + secScore(x)); });
    lines.push(L('(यह रुचि की दिशा है — योग्यता का प्रमाण नहीं।)'));
    return lines.join('\n');
  }
  /* (v2.18, 17-Dec-2026, server zip v1.5, ChatGPT ऑडिट) हर नतीजा-पन्ने (रिपोर्ट) का अपना क्रमांक। बीच में दूसरी रिपोर्ट खुल जाए,
     तो पुरानी रिपोर्ट का देर से आया जवाब (सेव या नंबर) नए पन्ने पर कुछ नहीं लिखता: छोड़ दिया जाता है। */
  var REP_GEN = 0;
  function wireReportSave(mgR, picks, C, ready) {
    var btn = document.getElementById('apt-report-save-btn');
    var msg = document.getElementById('apt-report-msg');
    if (!btn) return;
    var my = ++REP_GEN;
    printClear();   /* (v2.21) दूसरी रिपोर्ट खुली: पिछली रिपोर्ट का छपाई-हिस्सा हटे */
    /* (v2.31) पाठ सेव करते समय बनता है (server का जवाब तब तक आ चुका होता है); ready(): उद्यमों की सूची तैयार हो तो true */
    /* (v2.24) "पुरानी रसीद" वाले संदेश के नीचे का अलग बटन: हामी (उसी पुराने order का नंबर, उसी खाते की) सिर्फ़ इसी रिपोर्ट-पन्ने में */
    var legacyPick = null;
    var lgBox = function (h) { var lb = document.getElementById('apt-report-legacy'); if (lb) lb.innerHTML = h || ''; };
    lgBox('');
    btn.onclick = function () {
      if (my !== REP_GEN) return;
      if (!window.ACS_APT_PAY || !window.ACS_APT_PAY.saveReport) {
        if (msg) msg.textContent = L('⚠️ भुगतान-सुविधा अभी लोड नहीं हुई — पन्ना दोबारा खोलें।');
        return;
      }
      legacyPick = null; lgBox('');   /* (v2.24) ऊपर का बटन कभी हामी नहीं भेजता */
      /* (v2.26, S04) रिपोर्ट सिर्फ़ उस परीक्षा की जो server पर पूरी दर्ज है: पहले server का जवाब */
      if (C && C.fin === 'wait') {
        btn.disabled = true;
        if (msg) msg.textContent = L('⏳ परीक्षा का नतीजा server पर दर्ज हो रहा है, रुकिए…');
        FIN_WAIT.push(function () { if (my !== REP_GEN) return; btn.disabled = false; btn.onclick(); });
        return;
      }
      if (C && C.fin === 'no') {
        if (msg) msg.textContent = L('यह परीक्षा पूरी नहीं मानी गई (तीनों खंड और कम से कम 100 प्रश्नों के जवाब ज़रूरी हैं)। इसलिए इसकी रिपोर्ट सेव नहीं होती। नतीजा इसी पन्ने पर देख सकते हैं।');
        btn.disabled = true;
        return;
      }
      go(null);
    };
    function go(opt) {
      if (ready && !ready()) { if (msg) msg.textContent = L('⏳ रुकिए…'); return; }
      /* (v2.32, UDV2-07) server ने कोई उद्यम नहीं गिना: रिपोर्ट नहीं बनती (server भी मना करता है: no-signal)। पैसा नहीं माँगा जाता। */
      if (C && C.repBad) { if (msg) msg.textContent = L('server से जवाब नहीं मिला।'); btn.disabled = true; return; }   /* (v2.33) */
      if (C && C.repS && C.repS.none && !paidWait(C)) { if (msg) msg.textContent = L('इस परीक्षा में किसी उद्यम में साफ़ रुचि नहीं दिखी। आप परीक्षा दोबारा दे सकते हैं।'); btn.disabled = true; return; }
      var reportText = buildReportText(mgR, picks, C);
      btn.disabled = true;
      if (msg) msg.textContent = L('भुगतान तैयार किया जा रहा है…');
      window.ACS_APT_PAY.saveReport(reportText, function (err, info) {
        if (my !== REP_GEN) return;   /* (v2.18) इस बीच दूसरी रिपोर्ट खुल गई: यह पुराना जवाब छोड़ दिया (v2.24: कोई हामी भी कहीं नहीं बची) */
        btn.disabled = false;
        lgBox('');
        if (err && err.code === 'busy') { if (msg) msg.textContent = L('⏳ रुकिए…'); return; }   /* (v2.18) पिछला सेव अभी चल रहा है: थोड़ी देर बाद फिर दबाएँ */
        /* (v2.24) पुरानी रसीद (server बताए कि वह कौन-सा पुराना order है): संदेश, और उसके नीचे अलग बटन। सिर्फ़ वही बटन हामी भेजता है। */
        if (err && String((err.details && err.details.code) || err.code || '') === 'old-receipt' && err.details && err.details.orderId) {
          if (msg) msg.textContent = String(err.message || '');
          legacyPick = { id: String(err.details.orderId), uid: String(err.details.forUid || '') };
          lgBox('<button class="apt-btn green" id="apt-report-legacy-btn">' + L('यह नई परीक्षा है, आगे बढ़ें') + '</button>');
          var nb = document.getElementById('apt-report-legacy-btn');
          if (nb) nb.onclick = function () { if (my !== REP_GEN || !legacyPick) return; var pk = legacyPick; legacyPick = null; lgBox(''); go({ legacyOk: pk.id, forUid: pk.uid }); };
          return;
        }
        if (err && /^(check|wait|rzp-down|refunded|rzp-slow|old-receipt|no-test|report-mismatch|no-signal|no-signal-paid|report-data)$/.test(String((err.details && err.details.code) || err.code || ''))) { if (msg) msg.textContent = String(err.message || ''); return; }   /* (v2.23) old-receipt भी; (v2.26) no-test, report-mismatch भी */   /* (v2.22) भुगतान-जाँच का जवाब (server का code: details.code, या भाषा-पन्ने पर code): वैसे ही, "नहीं हो पाया" के बिना */
        if (err) { if (msg) msg.textContent = L('नहीं हो पाया: ') + (err.message || err); return; }
        showSavedOptions(info && info.reportText, info && info.orderId, my);
      }, C && C.sid, opt);   /* (v2.16, S05) रिपोर्ट की पहचान = इसी परीक्षा का sid: इसी से ₹125 का order बँधता है; (v2.24) opt = अलग बटन की हामी */
    }
  }
  /* (v2.17) orderId = वही order जिस पर यह रिपोर्ट सेव हुई। (v2.18) savedText = उसी order पर server में सेव मूल पाठ (पहली बार का,
     उसकी अपनी तारीख़ के साथ), इस पन्ने पर अभी बना पाठ नहीं। Print और WhatsApp तब तक बंद, जब तक उसी order का पाठ, नंबर और
     तारीख़ें एक साथ हाथ में न हों। server पाठ न बताए, तो दोनों बंद ही रहते हैं (रिपोर्ट "सलाह" पैनल से मिलती है)। */
  function showSavedOptions(savedText, orderId, my) {
    if (my !== REP_GEN) return;
    var wrap = document.getElementById('apt-report-save-wrap');
    var msg = document.getElementById('apt-report-msg');
    if (msg) { msg.textContent = L('✅ रिपोर्ट सेव हो गई।'); msg.className = 'msg ok'; }
    if (!wrap) return;
    wrap.innerHTML =
      L('<button class="apt-btn blue" id="apt-report-print">🖨️ Print करें</button> ') +
      '<a class="apt-btn green" id="apt-report-wa" target="_blank" rel="noopener" href="https://wa.me/?text=' +
      L('">📲 WhatsApp करें</a>');
    var pb = document.getElementById('apt-report-print'), wa = document.getElementById('apt-report-wa');
    var lock = function (on) {
      if (pb) pb.disabled = on;
      if (!wa) return;
      if (on) { wa.removeAttribute('href'); wa.setAttribute('aria-disabled', 'true'); wa.style.opacity = '.5'; wa.style.pointerEvents = 'none'; }
      else { wa.removeAttribute('aria-disabled'); wa.style.opacity = ''; wa.style.pointerEvents = ''; }
    };
    lock(true);
    /* (v2.19, ChatGPT ऑडिट v1.5 पर) छपाई भी वही सहेजा पाठ + नंबर-पंक्ति छापती है जो WhatsApp में जाता है ("सलाह" पैनल जैसा);
       full तभी भरता है जब इसी order का नंबर, तारीख़ और स्थिति, तीनों आ जाएँ। उससे पहले Print कुछ नहीं करता। */
    var full = '';
    if (pb) pb.onclick = function () { if (!pb.disabled && full) printSaved(full); };
    if (typeof savedText !== 'string' || !savedText || !orderId || !window.ACS_APT_PAY || !window.ACS_APT_PAY.reportNumber) return;
    var att = 0;
    var drop = function (id) { var x = document.getElementById(id); if (x && x.parentNode) x.parentNode.removeChild(x); };
    /* (v2.19) नंबर न मिले (कोई ग़लती, समय पूरा, "नहीं मिला", या तारीख़/स्थिति अधूरी): Print और WhatsApp बंद ही रहते हैं।
       रिपोर्ट सेव है (ऊपर लिखा है), दोबारा भुगतान नहीं; "🔄 दोबारा" सिर्फ़ नंबर की जाँच दोहराता है। */
    var fail = function () {
      drop('apt-report-wait'); drop('apt-report-nonote');
      var n = document.createElement('div'); n.id = 'apt-report-nonote'; n.className = 'apt-note';
      n.innerHTML = '⚠️ ' + esc(L('server से जवाब नहीं मिला।')) + ' <button class="apt-btn blue" id="apt-report-retry">' + L('🔄 दोबारा') + '</button>';
      wrap.appendChild(n);
      var rb = document.getElementById('apt-report-retry'); if (rb) rb.onclick = function () { rb.disabled = true; ask(); };
    };
    var ask = function () {
      var me = ++att;
      drop('apt-report-nonote'); drop('apt-report-wait');
      var wait = document.createElement('p'); wait.id = 'apt-report-wait'; wait.textContent = L('⏳ रुकिए…'); wrap.appendChild(wait);
      /* (v2.9, खेप 3-ख भाग 1) सहेजी हुई रिपोर्ट का जाँच-नंबर और मान्य तिथि: पन्ने पर (ताकि छपे) और WhatsApp के संदेश में */
      window.ACS_APT_PAY.reportNumber(function (err, d) {
        if (my !== REP_GEN) return;   /* (v2.18) इस बीच दूसरी रिपोर्ट खुल गई: यह पुराना जवाब छोड़ दिया */
        if (me !== att) return;       /* (v2.19) पुरानी कोशिश का जवाब */
        drop('apt-report-wait');
        var vu = d && typeof d.validUntil === 'string' ? d.validUntil : '', dd = vu.split('-');
        if (err || !d || d.found !== true || typeof d.reportNo !== 'string' || !d.reportNo || !/^\d{4}-\d\d-\d\d$/.test(vu) || (d.status !== 'valid' && d.status !== 'expired')) { fail(); return; }
        var till = dd[2] + '.' + dd[1] + '.' + dd[0];
        /* (v2.19) जाँच की अवधि पूरी हो चुकी हो, तो साफ़ वही लिखा जाता है ("सलाह" पैनल जैसा), "मान्य" नहीं */
        var line = L('रिपोर्ट नंबर: ') + d.reportNo + (d.status === 'valid' ? L(' · online जाँच: acslearn.com/verify · मान्य: ') : L(' · online जाँच: acslearn.com/verify · जाँच की अवधि पूरी हुई: ')) + till;
        /* (v2.30) नंबर की पंक्ति बटनों के नीचे अपनी पूरी पंक्ति में: छोटे फ़ोन पर यह दाईं ओर कट जाती थी */
        wrap.style.flexWrap = 'wrap';
        var el = document.createElement('p'); el.id = 'apt-report-no'; el.style.cssText = 'font-size:17px;font-weight:700;margin:10px 0 0;flex:1 1 100%;min-width:0;overflow-wrap:anywhere;text-align:center';
        el.textContent = line; wrap.appendChild(el);
        full = savedText + '\n' + line;
        if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent(full);
        lock(false);
      }, orderId);
    };
    ask();
  }
  /* (v2.19) सहेजा पाठ + नंबर-पंक्ति एक नई खिड़की में छापना.
     (v2.20, ChatGPT ऑडिट v1.6 पर) खिड़की न खुले (फ़ोन पर pop-up रोक), तो पूरा पन्ना नहीं छपता: इसी पन्ने में सिर्फ़ यही पाठ
     छपने लायक़ रखा जाता है (छपाई में बाक़ी पन्ना छिपा), फिर छपाई; छपाई का पूर्वावलोकन वही रिपोर्ट दिखाता है। */
  function printSaved(t) {
    var w = null; try { w = window.open('', '_blank'); } catch (eW) { w = null; }
    if (w && w.document) { w.document.write('<pre dir="auto" style="font-size:16px;white-space:pre-wrap">' + esc(t) + '</pre>'); w.document.close(); w.print(); return; }
    printHere('<pre dir="auto" style="font-size:16px;white-space:pre-wrap">' + esc(t) + '</pre>');
  }
  /* (v2.21, ChatGPT ऑडिट v1.7 पर) छपाई के लिए रखा हिस्सा (उसकी शैली इसी के भीतर है) छपाई के बाद पन्ने में नहीं रहता:
     छपाई ख़त्म या रद्द होते ही (afterprint), पन्ने पर अगली छुअन या बटन पर, दूसरी रिपोर्ट खुलते ही (wireReportSave) और लॉगआउट पर
     (apt-pay.js) हटता है। वरना ब्राउज़र के अपने Print से पिछली रिपोर्ट छप सकती थी। */
  function printClear() { var o = document.getElementById('acs-print-only'); if (o && o.parentNode) o.parentNode.removeChild(o); }
  function printHere(html) {
    printClear();
    var d = document.createElement('div'); d.id = 'acs-print-only';
    d.innerHTML = '<style>#acs-print-only{display:none}@media print{body>*:not(#acs-print-only){display:none!important}#acs-print-only{display:block!important}}</style>' + html;
    document.body.appendChild(d);
    var EV = ['pointerdown', 'keydown', 'touchstart'];
    var off = function () {
      try { window.removeEventListener('afterprint', off); } catch (e1) {}
      EV.forEach(function (n) { try { document.removeEventListener(n, off, true); } catch (e2) {} });
      if (d.parentNode) d.parentNode.removeChild(d);
    };
    try { window.addEventListener('afterprint', off); } catch (e3) {}
    window.print();
    setTimeout(function () { if (d.parentNode) EV.forEach(function (n) { try { document.addEventListener(n, off, true); } catch (e4) {} }); }, 0);
  }

  function renderResult(byClock) {
    printClear();   /* (v2.21) नया नतीजा: पिछली रिपोर्ट का छपाई-हिस्सा न रहे */
    var C = S.cur, qmap = byId(poolAll().concat(D.questions));
    var T = tally(qmap, C.ans);
    var mgR = rank(T.mg), udyR = rank(T.udy).filter(function (x) { return x.avg > 0; });
    if (!C.hooked) { C.hooked = 1; hook({ band: C.band, top: mgR.slice(0, 4).map(function (x) { return x.k; }), m: new Date().getMonth() + 1 }); }   /* (v2.27) एक प्रयास पर एक बार */
    appOn();
    box.innerHTML = L('<div class="apt-card"><p>नतीजा बन रहा है…</p></div>');
    /* v2.13 (26-Nov-2026, सेक्टर-नियम v1.2): किस उद्यम का कोर्स बना है, यह अब निकली सूची /assets/suchi_index.js से
       (कोर्स के «सेक्टर-कार्ड» कोड से अपने-आप)। सूची न उतरे तो भी नतीजा पहले जैसा बनता है (कार्ड पर लिखी कड़ी से)। */
    var aptGo = function () { loadMany(['/assets/udyam_data.js'].concat(UDN_URL ? [UDN_URL] : []), aptRes); };
    loadScript('/assets/suchi_index.js', aptGo, aptGo);
    function aptRes() {
      var SEC = (window.ALL_SECTORS || (typeof ALL_SECTORS !== 'undefined' ? ALL_SECTORS : []));
      try { if (window.ACS_SUCHI && window.ACS_SUCHI.lagao) window.ACS_SUCHI.lagao(SEC); } catch (eS) {}
      var byN = {}; SEC.forEach(function (u) { byN[u.n] = u; });
      /* (v2.30) क्रम सिर्फ़ रुचि के अंक से (udyR पहले से घटते क्रम में है); कोर्स बना हो या न बना हो, जगह नहीं बदलती */
      var picks = udyR.slice(0, 12).map(function (x) { return { u: byN[x.k], score: x.avg }; }).filter(function (p) { return p.u; }).slice(0, 5);
      picks.forEach(function (p) { p.u.known = 1; });   /* (v2.33) उद्यम-सूची में है: कोड लिखा जा सकता है */
      var top5 = mgR.slice(0, 5);
      /* (v2.31) server के गिने उद्यम (C.udyS) आ चुके हों, तो वही: नाम और कोर्स की कड़ी उद्यम-सूची से, सेक्टर server का */
      function srvPicks() {
        if (!C.repS) return null;
        /* (v2.32) नाम, कोड और सेक्टर server के भेजे हुए; उद्यम-सूची से सिर्फ़ कोर्स की कड़ी */
        return C.repS.rows.map(function (x) { var m0 = byN[x.n] || {}; return { u: { n: x.n, name: x.name, mg: x.m, course: m0.course || '', code: x.code, secS: (x.e ? x.e + ' ' : '') + x.sec, srv: 1 }, score: 0 }; });
      }
      /* पिछला रुझान इसी फ़ोन में भी रखा जाता है ("पिछला हिसाब" और डैशबोर्ड के कार्ड इसे पढ़ते हैं) */
      function keepPrev() {
        S.prev = { at: Date.now(), sid: C.sid || '', bad: C.repBad ? 1 : 0,   /* (v2.27) server के "पिछले नतीजे" से मिलाने के लिए */
          sec: top5.map(function (x) { return { nm: mgName(x.k), sc: secScore(x) }; }),
          mg: mgR.slice(0, 4).map(function (x) { return mgName(x.k); }),
          udy: picks.slice(0, 5).map(function (p) {
            return { n: p.u.n, nm: p.u.srv ? p.u.name : UN(p.u.name, p.u.n), c: p.u.course || '', s: Math.round((p.score || 0) * 10) / 10, m: Number(p.u.mg) || 0,
              cd: p.u.code || ucode(p.u.n), sn: p.u.srv ? p.u.secS : udySec(p.u), srv: p.u.srv ? 1 : 0 }; }) };   /* (v2.30) m: सेक्टर; (v2.32) cd: ACS कोड, sn: सेक्टर का नाम, srv: server का रूप */
        save(S);
      }
      function udyRows() {
        var r = '';
        if (C.repBad) return '<p class="apt-state">\u26A0\uFE0F ' + esc(L('server से जवाब नहीं मिला।')) + '</p>';   /* (v2.33, UDV3-03) */
        if (!picks.length) r += (C.repS && C.repS.none) ? ('<p>' + esc(L('इस परीक्षा में किसी उद्यम में साफ़ रुचि नहीं दिखी। आप परीक्षा दोबारा दे सकते हैं।')) + '</p>') : L('<p>अभी कोई कोर्स-दिशा साफ़ नहीं उभरी — नए प्रयास में और जवाब दीजिए।</p>');
        picks.forEach(function (p, i) {
          var nm = p.u.srv ? p.u.name : UN(p.u.name, p.u.n), sn = p.u.srv ? p.u.secS : udySec(p.u), cd = p.u.code || ucode(p.u.n);   /* (v2.32) server का नाम, कोड, सेक्टर */
          var nmHtml = p.u.course ? ('<a href="' + p.u.course + '" style="color:inherit;text-decoration:underline">' + esc(nm) + '</a>') : esc(nm);
          r += '<div class="apt-row apt-course apt-udy"><span class="nm">' + (i + 1) + '. ' + (i === 0 ? '<b>' + nmHtml + '</b>' : nmHtml) + '</span> ';
          if (p.u.course) r += '<a class="apt-btn apt-mini" href="' + p.u.course + L('">📚 पढ़ें — कोर्स उपलब्ध ✅</a>');
          else r += L('<span class="apt-hint">पाठ जल्द जुड़ेंगे</span> <a class="apt-btn2 apt-mini" href="https://wa.me/919431210092?text=') +
            encodeURIComponent(L('मुझे यह कोर्स चाहिए: ') + nm + L(' (उद्यम ') + p.u.n + ')') + L('">📲 यह कोर्स माँगें</a>');
          r += '<span class="apt-code" style="flex-basis:100%;font-size:17px;font-weight:700;color:#0B1F3A">' + esc(L('ACS कोड ')) + esc(cd) + '</span>';   /* (v2.32, UDV2-08) हर उद्यम के साथ उसका ACS कोड */
          if (sn) r += '<span class="apt-sec" style="flex-basis:100%;font-size:17px;font-weight:700;color:#1565C0">' + L('सेक्टर: ') + esc(sn) + '</span>';
          r += '</div>';
        });
        /* (v2.32, UDV2-07) 5 से कम उद्यम: जितने सच में निकले, उतने ही; संख्या साफ़ लिखी जाती है (कोई उद्यम गढ़ा नहीं जाता) */
        if (C.repS && picks.length && picks.length < 5) r += '<p class="apt-hint" id="apt-udy-count">' + esc(L('इस परीक्षा में इतने उद्यमों में साफ़ रुचि दिखी: ')) + picks.length + '</p>';
        return r;
      }
      /* (v2.35) नतीजा बोलकर: उद्यमों के नाम एक-एक करके, बोलते समय वही पंक्ति चमकती है */
      function tell() {
        var p = [{ t: L('<p class="apt-q" style="font-size:19px">🏭 आपके लिए उद्यम:</p><div class="apt-opts" style="text-align:left">') }], rw = box.querySelectorAll('.apt-udy'), k;
        if (!rw.length) { UI.sayBox(box); return; }
        picks.forEach(function (x, i) { rw[i].className += ' aq-r' + i; p.push({ t: x.u.srv ? x.u.name : UN(x.u.name, x.u.n), el: '.aq-r' + i }); });
        UI.say(p);
      }
      /* server की सूची एक बार लगती है: जवाब नतीजे के बाद आए, तो पंक्तियाँ उसी से दोबारा बनती हैं। रिपोर्ट सेव करने से ठीक पहले भी (ready) */
      var srvOn = false;
      function applySrv() {
        if (srvOn || !S.cur || S.cur.sid !== C.sid) return true;
        if (C.repBad) { picks.length = 0; keepPrev(); var bz = document.getElementById('apt-udy-rows'); if (bz) bz.innerHTML = udyRows(); noneOff(); return true; }
        var sp = srvPicks(); if (!sp) return true;
        srvOn = true; picks.length = 0; sp.forEach(function (x) { picks.push(x); });
        keepPrev();
        var bx = document.getElementById('apt-udy-rows'); if (bx) { bx.innerHTML = udyRows(); tell(); }
        noneOff();
        return true;
      }
      /* (v2.32, UDV2-07) server ने कोई उद्यम नहीं गिना: सेव का बटन बंद (रिपोर्ट नहीं बनती) */
      /* (v2.33, UDV3-07) सूची ख़ाली हो, तो "इनमें से किसी 1 से शुरुआत कीजिए" वाली पंक्ति भी नहीं */
      function startLine() { var rb = document.getElementById('apt-udy-rows'), pl = rb && rb.parentNode ? rb.parentNode.nextElementSibling : null; if (pl && pl.tagName === 'P') pl.style.display = picks.length ? '' : 'none'; }
      function noneOff() { startLine(); if (!(C.repS && C.repS.none && !paidWait(C)) && !C.repBad) return; var sb = document.getElementById('apt-report-save-btn'); if (sb) { sb.disabled = true; sb.style.display = 'none'; } }
      var sp0 = srvPicks(); if (sp0) { srvOn = true; picks = sp0; }
      if (C.repBad) picks = [];
      keepPrev();
      var h = '';
      if (byClock) h += L('<div class="apt-note">⏱ समय पूरा हो गया। जितने जवाब मिले, उन्हीं से नतीजा बना।</div>');
      h += '<p class="apt-q">' + (C.band === 1 ? L('🌟 यह दुनिया तुम्हें बुला रही है!') : L('🏆 आपकी रुचि की दिशा')) + '</p>';
      if (!picks.length && !mgR.length && !C.repBad) {
        h += L('<p>जवाब बहुत कम मिले — नतीजा नहीं बन पाया। नया प्रयास कीजिए।</p>');
      } else {
        /* (v2.30) सबसे ऊपर उद्यम: पहले उद्यम का नाम, उसके नीचे उसका सेक्टर। (v2.31) पंक्तियों का डिब्बा (apt-udy-rows) दो खानों वाली
           जाली .apt-opts का बच्चा है: grid-column:1/-1 से वह पूरी चौड़ाई लेता है (वरना पंक्तियाँ आधी चौड़ाई में सिमट जातीं) */
        h += L('<p class="apt-q" style="font-size:19px">🏭 आपके लिए उद्यम:</p><div class="apt-opts" style="text-align:left">') + '<div id="apt-udy-rows" style="grid-column:1/-1">' + udyRows() + '</div>';
        h += L('</div><p>इनमें से किसी 1 से शुरुआत कीजिए — बाक़ी बाद में।</p>');
        /* (v2.31, Founder 22-Dec: "रिपोर्ट में सेक्टर का नाम नहीं") यहाँ पहले सभी 24 सेक्टरों के अंक और "अनजान क्षेत्र" की पंक्ति थी: दोनों हटीं */
      }
      h += L('<div class="apt-note">📝 यह रुचि की दिशा है — योग्यता का प्रमाण नहीं।</div>') +
        (!aptPayOpen() ? L('<div class="apt-note">🎁 25 जनवरी 2027 तक यह रिपोर्ट मुफ़्त सेव होती है: न गोल्डन बैज चाहिए, न ₹125। सेव होने पर Print और WhatsApp के विकल्प खुल जाएँगे।</div>') :   /* (v2.25) */
        L('<div class="apt-note">📱 यह नतीजा (उद्यमों के नाम) आपके खाते में दर्ज है, और 30 दिन तक दूसरे फ़ोन पर भी दिखता है। Print, WhatsApp और जाँच-नंबर वाली रिपोर्ट ₹125 देकर सेव करने पर ही बनती है।</div>') +
        L('<div class="apt-note">📄 ₹125 जमा करें तो यह रिपोर्ट सेव हो जाएगी, और Print तथा WhatsApp के विकल्प खुल जाएँगे। हर नई परीक्षा की रिपोर्ट अलग ₹125 में सेव होती है।</div>') +
      L('<div class="apt-note">₹125 की यह फ़ीस वापस नहीं होती। तकनीकी ग़लती से पैसा दो बार या ग़लत कट जाए, तो वह अलग से ठीक किया जाता है।</div>') +
        L('<div class="apt-note">🏅 यह रिपोर्ट सेव करने के लिए सक्रिय गोल्डन बैज (सालाना सदस्यता) ज़रूरी है। बैज न हो, तो ₹125 का भुगतान नहीं खुलता।</div>')) +   /* (v2.15, ChatGPT ऑडिट W01) शर्त भुगतान-बटन के ठीक ऊपर */
        '<div id="apt-report-save-wrap" class="apt-nav">' +
        (aptPayOpen() ? L('<button class="apt-btn gold" id="apt-report-save-btn">📄 यह रिपोर्ट सेव करें (₹125)</button></div>') : L('<button class="apt-btn gold" id="apt-report-save-btn">📄 यह रिपोर्ट मुफ़्त सेव करें</button></div>')) +
        '<p id="apt-report-msg" style="color:var(--muted,#666);font-size:16px"></p>' +
        '<div id="apt-report-legacy" class="apt-nav"></div>' +   /* (v2.24) "पुरानी रसीद" के नीचे का अलग बटन यहीं */
        L('<div class="apt-nav"><button class="apt-btn green" id="apt-again">🆕 नया प्रयास (ताज़ा प्रश्न)</button></div>');
      box.innerHTML = '<div class="apt-card">' + UI.earBtn() + h + '</div>'; tell();
      document.getElementById('apt-again').onclick = function () { S.cur = null; save(S); regate(); };
      wireReportSave(mgR, picks, C, applySrv);
      noneOff();
      if (C.fin === 'wait') FIN_WAIT.push(function () { applySrv(); });   /* (v2.31) server का जवाब आते ही उसकी सूची */
      toTop();
    }
  }

  /* (v2.27, S10) "आपका पिछला नतीजा": aptGate का "last" (इसी खाते का, server के गिने 5 सेक्टर और अंक, पिछले 30 दिन)। किसी भी फ़ोन पर।
     चलती (अधूरी) परीक्षा के समय नहीं दिखता। उद्यमों की सूची सिर्फ़ तब, जब वही परीक्षा इसी फ़ोन पर दी गई हो (S.prev.sid)। */
  function lastCard(C) {
    var LS = GATE && GATE.last;
    if (!LS || !LS.sid || !Array.isArray(LS.top) || !LS.top.length || (C && !C.locked && C.sid)) return null;
    var top = LS.top.slice(0, 5).filter(function (t) { return t && MG[Number(t.k)] && typeof t.score === 'number'; });
    if (!top.length || top.length !== Math.min(5, LS.top.length)) return null;   /* एक भी अनजान सेक्टर = कार्ड नहीं (पाठ server से न मिलता) */
    var P = (S.prev && S.prev.sid === LS.sid) ? S.prev : null, dd = String(LS.finishDay || '').split('-');
    var h = '<div class="apt-card" id="apt-last">' + L('<p class="apt-q">📊 आपका पिछला नतीजा</p>') +
      L('<p class="apt-hint">यह नतीजा server पर आपके खाते में दर्ज है, इसलिए यह किसी भी फ़ोन पर दिखता है (पिछले 30 दिन का)। परीक्षा का दिन: ') +
      (dd.length === 3 ? esc(dd[2] + '.' + dd[1] + '.' + dd[0]) : '') + '</p>';
    /* (v2.30) पहले उद्यम (हर एक के नीचे उसका सेक्टर), फिर server के गिने सेक्टर। उद्यम इसी फ़ोन की परीक्षा के हों, तभी (server उद्यम नहीं रखता) */
    var picks = [], srvRep = LS.rv === 2 ? repClean(LS.rep) : null, newNoRep = !oldForm(LS) && !srvRep, ready = null, fill = null;
    if (srvRep) {
      /* (v2.32, UDV2-08) server का पक्का रूप (किसी भी फ़ोन पर वही): नाम, ACS कोड और सेक्टर server के; उद्यम-सूची से सिर्फ़ कोर्स की कड़ी
         (वह बाद में उतरकर जुड़ती है)। सेक्टर के अंक नहीं दिखते। */
      var rowsOf = function (byN) {
        var rows = '';
        srvRep.rows.forEach(function (x, i) {
          var c = coursePath(byN && byN[x.n] && byN[x.n].course);
          rows += '<div class="apt-row" style="flex-wrap:wrap"><span style="flex-basis:100%">' + (i + 1) + '. ' + (c ? '<a href="' + esc(c) + '" style="color:inherit;text-decoration:underline">' + esc(x.name) + '</a>' : esc(x.name)) + '</span>' +
            '<span class="apt-code" style="flex-basis:100%;font-size:17px;font-weight:700;color:#0B1F3A">' + esc(L('ACS कोड ')) + esc(x.code) + '</span>' +
            '<span class="apt-sec" style="flex-basis:100%;font-size:17px;font-weight:700;color:#1565C0">' + L('सेक्टर: ') + esc((x.e ? x.e + ' ' : '') + x.sec) + '</span></div>';
        });
        if (srvRep.none) rows = '<p>' + esc(L('इस परीक्षा में किसी उद्यम में साफ़ रुचि नहीं दिखी। आप परीक्षा दोबारा दे सकते हैं।')) + '</p>';
        else if (srvRep.rows.length < 5) rows += '<p class="apt-hint">' + esc(L('इस परीक्षा में इतने उद्यमों में साफ़ रुचि दिखी: ')) + srvRep.rows.length + '</p>';
        return rows;
      };
      srvRep.rows.forEach(function (x) { picks.push({ u: { name: x.name, n: x.n, mg: x.m, code: x.code, secS: (x.e ? x.e + ' ' : '') + x.sec, srv: 1 } }); });
      h += L('<p class="apt-q" style="font-size:19px">🏭 आपके लिए उद्यम:</p><div class="apt-opts" style="text-align:left">') + '<div id="apt-last-udy" style="grid-column:1/-1">' + rowsOf(null) + '</div></div>';
      ready = function () { return true; };
      fill = function () {
        var go2 = function () { loadMany(['/assets/udyam_data.js'], done2); };
        function done2() {
          var SEC = (window.ALL_SECTORS || (typeof ALL_SECTORS !== 'undefined' ? ALL_SECTORS : [])), byN = {};
          try { if (window.ACS_SUCHI && window.ACS_SUCHI.lagao) window.ACS_SUCHI.lagao(SEC); } catch (eS) {}
          SEC.forEach(function (u) { byN[u.n] = u; });
          var bx = document.getElementById('apt-last-udy'); if (bx) bx.innerHTML = rowsOf(byN);
        }
        loadScript('/assets/suchi_index.js', go2, go2);
      };
    } else if (newNoRep) {
      /* नई परीक्षा, पर server का रूप नहीं आया (या ठीक नहीं आया): कुछ गढ़ा नहीं जाता */
      h += '<div class="apt-note">⚠️ ' + esc(L('server से जवाब नहीं मिला।')) + '</div>';
    } else if (P && P.udy && P.udy.length && !P.bad) {
      /* पुराने समय की परीक्षा, इसी फ़ोन पर दी हुई। (v2.33, UDV3-04) उद्यम-सूची उतरने पर हर जाने हुए उद्यम के साथ उसका ACS कोड; सूची में न हो,
         तो कोड नहीं गढ़ा जाता। नाम, क्रम और पहले से सेव रिपोर्ट का पाठ नहीं बदलता। */
      var known = null, byO = null, oldRows = function () {
        var rw = '';
        P.udy.slice(0, 5).forEach(function (u, i) {
          var sn = udySec({ mg: u.m }), nk = known && numOk(u.n) && known[u.n], c = (nk && byO && byO[u.n]) || '';   /* (v2.34, UDV4-02) कड़ी भी सिर्फ़ मास्टर-सूची से */
          rw += '<div class="apt-row" style="flex-wrap:wrap"><span style="flex-basis:100%">' + (i + 1) + '. ' + (c ? '<a href="' + esc(c) + '" style="color:inherit;text-decoration:underline">' + esc(u.nm) + '</a>' : esc(u.nm)) + '</span>' +
            (nk ? '<span class="apt-code" style="flex-basis:100%;font-size:17px;font-weight:700;color:#0B1F3A">' + esc(L('ACS कोड ')) + esc(ucode(Number(u.n))) + '</span>' : '') +
            (sn ? '<span class="apt-sec" style="flex-basis:100%;font-size:17px;font-weight:700;color:#1565C0">' + L('सेक्टर: ') + esc(sn) + '</span>' : '') + '</div>';
        });
        return rw;
      };
      P.udy.slice(0, 5).forEach(function (u) { picks.push({ u: { name: String(u.nm || ''), n: u.n, mg: Number(u.m) || 0 } }); });
      h += L('<p class="apt-q" style="font-size:19px">🏭 आपके लिए उद्यम:</p><div class="apt-opts" style="text-align:left">') + '<div id="apt-last-old" style="grid-column:1/-1">' + oldRows() + '</div></div>';
      var tried = false;
      ready = function () { return tried; };   /* सेव करने से पहले सूची उतर चुकी हो (या न उतर सकी हो) */
      fill = function () {
        udyIndex(function (IX) {
          tried = true; known = IX.has || {}; byO = IX.by;
          picks.forEach(function (p) { if (Number.isInteger ? Number.isInteger(p.u.n) && known[p.u.n] : known[p.u.n]) p.u.known = 1; });
          var bo = document.getElementById('apt-last-old'); if (bo) bo.innerHTML = oldRows();
        });
      };
    }
    /* (v2.31) सेक्टर के अंक सिर्फ़ पुरानी परीक्षा में (जिसके उद्यम server ने नहीं गिने): उसकी रिपोर्ट पुराने रूप की ही बनती है */
    if (!srvRep && !newNoRep) {
      h += L('<p class="apt-q" style="font-size:19px">⭐ आपके सबसे मज़बूत सेक्टर (स्कोर 100 में से):</p>') + '<div class="apt-opts" style="text-align:left">';
      top.forEach(function (t, i) { h += '<div class="apt-row">' + (i + 1) + '. ' + esc(mgName(Number(t.k))) + ' <span class="apt-chip">' + esc(t.score) + '</span></div>'; });
      h += '</div>';
    }
    /* (v2.32, UDV2-07) कोई उद्यम नहीं, या server का रूप नहीं आया: सेव का बटन नहीं (रिपोर्ट नहीं बनती) */
    if (!((srvRep && srvRep.none && !paidWait(LS)) || newNoRep)) h += (!aptPayOpen() ? L('<div class="apt-note">🎁 25 जनवरी 2027 तक यह रिपोर्ट मुफ़्त सेव होती है: न गोल्डन बैज चाहिए, न ₹125। सेव होने पर Print और WhatsApp के विकल्प खुल जाएँगे।</div>') :
        L('<div class="apt-note">📄 ₹125 जमा करें तो यह रिपोर्ट सेव हो जाएगी, और Print तथा WhatsApp के विकल्प खुल जाएँगे। हर नई परीक्षा की रिपोर्ट अलग ₹125 में सेव होती है।</div>') +
        L('<div class="apt-note">₹125 की यह फ़ीस वापस नहीं होती। तकनीकी ग़लती से पैसा दो बार या ग़लत कट जाए, तो वह अलग से ठीक किया जाता है।</div>') +
        L('<div class="apt-note">🏅 यह रिपोर्ट सेव करने के लिए सक्रिय गोल्डन बैज (सालाना सदस्यता) ज़रूरी है। बैज न हो, तो ₹125 का भुगतान नहीं खुलता।</div>')) +
      '<div id="apt-report-save-wrap" class="apt-nav">' +
      (aptPayOpen() ? L('<button class="apt-btn gold" id="apt-report-save-btn">📄 यह रिपोर्ट सेव करें (₹125)</button></div>') : L('<button class="apt-btn gold" id="apt-report-save-btn">📄 यह रिपोर्ट मुफ़्त सेव करें</button></div>')) +
      '<p id="apt-report-msg" style="color:var(--muted,#666);font-size:16px"></p>' +
      '<div id="apt-report-legacy" class="apt-nav"></div>';
    h += '</div>';
    /* secScore({avg}) = score: रिपोर्ट-पाठ के अंक हूबहू server के */
    return { html: h, sid: LS.sid, picks: picks, mgR: top.map(function (t) { return { k: Number(t.k), avg: Number(t.score) / 10 - 5 }; }), repS: srvRep, topS: top.map(function (t) { return { k: Number(t.k), score: Number(t.score) }; }), ready: ready, fill: fill };
  }
  /* ---- शुरुआत ---- */
  sync(GATE);
  var C0 = S.cur, RESEND_MS = 7 * 86400000;
  /* (v2.27, S10) जमा हो चुका प्रयास, जिसका जवाब फ़ोन तक नहीं पहुँचा: वही जवाब फिर भेजे जाते हैं (7 दिन तक), नतीजा फिर दिखता है */
  if (C0 && C0.locked && C0.sid && C0.ans && (C0.fin === 'wait' || C0.fin === 'err') && PAYAPI().finish && (Date.now() - (C0.lockedAt || (C0.lockedAt = Date.now()))) < RESEND_MS) {
    C0.fin = 'wait'; save(S);
    var qs0 = qsLoad(C0.sid);
    tellFinish(C0.sid, 0, ansOut(C0.ans));
    if (qs0.length) { window.APT_POOL = qs0; renderResult(false); }
    else {   /* प्रश्न इस फ़ोन में नहीं बचे: server का जवाब आते ही पन्ना फिर खुलता है ("आपका पिछला नतीजा" कार्ड) */
      box.innerHTML = '<div class="apt-card"><p>' + L('⏳ परीक्षा का नतीजा server पर दर्ज हो रहा है, रुकिए…') + '</p></div>';
      FIN_WAIT.push(function () { S.cur = null; save(S); regate(); });
    }
  } else {
    if (C0 && (C0.locked || !C0.sid)) { S.cur = null; save(S); }   /* बंद हो चुका, या पुराने इंजन का अधूरा प्रयास */
    renderStart();
  }

  } /* ==== initEngine() समाप्त ==== */
})();
