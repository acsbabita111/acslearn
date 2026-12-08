/* ════════════════════════════════════════════════════════════
   dashboard.js — 31-dashboard परिवार का एकमात्र साझा JS (परत-1) · ES-module
   v6.54.0 · 08-Dec-2026 (उर्दू पैनल उ-0; Founder 08-Dec 15:15: "उर्दू, गुजराती, फिर तमिल"): दाएँ से बाएँ लिखी जाने वाली भाषा
            (उर्दू) का प्रमाणपत्र: नाम-पंक्ति और प्रमाणीकरण-वाक्य के शब्द दाएँ से बाएँ रखे जाते हैं (richDrawRtl); रोमन नाम और
            अंकों के टुकड़े अपने क्रम में रहते हैं; उस भाषा की हर पंक्ति rtl दिशा में, English पंक्ति हमेशा ltr।
            प्रमाणपत्र और परिचय-पत्र का canvas पैनल उर्दू होने पर भी ltr से शुरू होता है। DASH_VER भी v6.54.0।
   v6.53.0 · 05-Dec-2026 (Google Join v1.1.3; चौथा स्वतंत्र ऑडिट GJ112-H02-B, H04): (1) OTP का सबूत अब server पर:
            सीखने वाली 3 भूमिकाओं के अलावा हर पैनल sessions/{uid} में server (gjLogin) के लिखे otp, otpExp और otpRoles
            से ही खुलता है (browser वाला acs_otp_sid निशान अब कहीं नहीं; मिलता है तो हटाया जाता है)। otpExp बीतते ही पर्दा।
            Founder के देखने वाले मोड (?nazar=) में भी OTP वाला session ज़रूरी। (2) session पहले, फिर सब: पैनल पहले session
            की पुष्टि करता है (server से, cache या अधूरी लिखाई से नहीं), उसके बाद ही अपना data पढ़ता और दिखाता है; पुष्टि न हो,
            तो कुछ नहीं पढ़ा जाता। (3) "दोबारा कोशिश करें" उसी session को दोबारा जाँचता है; session ग़ायब हो, तो सीखने वाले पैनल
            नया session (gjLogin) बनाते हैं, staff-पैनल पर सिर्फ़ "बाहर निकलें"। पुष्टि के बाद इंटरनेट कटे, तो पैनल खुला
            रहता है (हर सुरक्षित काम server और Firestore के नियम ही करते हैं), लौटते ही दोबारा जाँच। (4) भूमिका-पट्टी
            googleSetRole को session-नंबर भी भेजती है। DASH_VER भी v6.53.0।
   v6.52.0 · 05-Dec-2026 (Google Join v1.1.2; तीसरा स्वतंत्र ऑडिट): (1) रजिस्ट्रेशन की स्थिति की तय सूची (REG_OK, server जैसी):
            निलंबित या अनजान स्थिति वाला रजिस्ट्रेशन पैनल नहीं खोलता। (2) session का पहरा "पक्का होने तक बंद": पैनल पर पारदर्शी
            परदा रहता है, जब तक server का sessions/{uid} इसी session-नंबर की पुष्टि न करे; पत्र ग़ायब, ख़ाली session, सुनने में
            ग़लती, या 15 सेकंड में जवाब नहीं = "दोबारा कोशिश करें / बाहर निकलें" वाला पर्दा; पुराना listener बंद होता है।
            (3) सीखने वाली 3 भूमिकाओं के अलावा हर पैनल (शिक्षक, केंद्र, टीम ...) सिर्फ़ उसी session में खुलता है जिसमें OTP सही
            डला (localStorage acs_otp_sid = acs_sid, लॉगिन पन्ना रखता है); वरना पर्दा और "बाहर निकलें"।
            DASH_VER भी v6.52.0।
   v6.51.0 · 05-Dec-2026 (Google Join v1.1.1; Founder 11:44: नया यूजर = नौकरी-इच्छुक पैनल; दूसरा स्वतंत्र ऑडिट):
            (1) भूमिका-पट्टी में सहमति की पंक्ति + नियम-पत्र की कड़ी; नई सीखने वाली भूमिका पर server को consent:true, ui:"panel"।
            (2) विद्यार्थी, नौकरी-इच्छुक, उद्यमी के अलावा हर भूमिका (शिक्षक, केंद्र, टीम ...) लॉगिन-पन्ने से होकर खुलती है
                (/dashboard/?go=1&sw=1), ताकि पुराने नियम का Email-OTP वहीं हो। (3) नई ग़लतियाँ: पुराना रजिस्ट्रेशन बंद,
                रजिस्ट्रेशन में गड़बड़ी। (4) session शुरू न हो सके (पन्ने पर session-नंबर नहीं, और server से भी न मिले),
                तो पूरा पैनल ढक जाता है: "दोबारा कोशिश करें" और "बाहर निकलें" (पहले चुपचाप बिना पहरे के खुल जाता था)।
            बाक़ी कुछ नहीं बदला। DASH_VER भी v6.51.0।
   v6.50.0 · 05-Dec-2026 (Google Join v1.1; Founder: "पैनल पर ही भूमिका सेट है। जो भूमिका सेट हुई, वही बार-बार खुलेगी।"
            और "पूरा प्रोसेस आसान"): Google से आए यूजर के पैनल में सबसे ऊपर "मेरी भूमिका" का dropdown (सब 14 भूमिकाएँ, matrix से);
            बदलते ही server googleSetRole, फिर उसी भूमिका का पैनल (या शिक्षक-केंद्र जैसी भूमिका का आवेदन-फ़ॉर्म)।
            ईमेल-पासवर्ड वालों को, और Founder के देखने वाले मोड में, नहीं दिखता। बाक़ी कुछ नहीं बदला। DASH_VER भी v6.50.0।
   v6.49.0 · 02-Dec-2026 (Founder, 01-Dec: "AI डिजिटल मास्टर को डिजिटल मित्र जैसा"): एआई डिजिटल मास्टर की server-परीक्षा:
            PJ017 SERVER_EXAM_COURSES में (aidm_bank 750 = 150 पाठ x 5, server-निजी; वही generic इंजन, 120 प्रश्न, pass 60%)।
            प्रमाणपत्र का नाम courses_data के cert_hi/cert_en से («एआई डिजिटल मास्टर में प्रमाणपत्र»)। कोई नया दिखने वाला वाक्य नहीं।
            DASH_VER भी v6.48.2 (सिलाई) से v6.49.0।
   v6.48.2 · 02-Dec-2026 (सिलाई server-परीक्षा: SE010 भाग-1 और SE027 भाग-2 SERVER_EXAM_COURSES और CRS_ICON (🧵 👗) में;
            silai1_bank 1225, silai2_bank 420; server-पंक्तियाँ functions/index.js में। DASH_VER भी v6.48.2, शीर्ष के साथ।)
   v6.48.1 · 01-Dec-2026 (Founder का फ़ैसला, विकल्प-अ: DCA की ऑनलाइन परीक्षा पास = «कंप्यूटर एप्लिकेशन में प्रमाणपत्र»;
            प्रमाणपत्र पर कोर्स का नाम अब courses_data के cert_hi/cert_en से, जहाँ वह खाना हो; अभी सिर्फ़ DCA में।
            बाक़ी कोर्सों पर वही नाम जो पहले छपता था। सिर्फ़ findCourseName बदला, कोई नया दिखने वाला वाक्य नहीं।)
   v6.48.0 · 28-Nov-2026 (खेप S-2 "सदस्यता ज़रूरी"; Founder, 27-Nov: "सेवा ख़रीदने या बेचने के लिए ₹300 सालाना ज़रूरी", 28-Nov: "सब ठीक"):
            बैज-इंजन में नियोक्ता और उद्यमी (IS_NOW): भुगतान होते ही सदस्यता चालू, पिन नहीं, RM की क़तार नहीं, निशान नीला (💳 सदस्य);
            हरा ✔ = RM-सत्यापित, गोल्डन = विद्यार्थी (Founder का फ़ैसला 5: "सदस्य" और "सत्यापित" अलग निशान)। स्थिति के वाक्य "लेना वैकल्पिक" की जगह
            "सेवा के लिए ज़रूरी"; खाता-बही में सदस्यता की पंक्ति; खाता-बही और RM-क़तार में 4 भूमिकाओं के नाम (विद्यार्थी, उद्यमी, नियोक्ता, स्वयंसेवक)।
   v6.47.0 · 27-Nov-2026 (एक दर v1.0; Founder, 27-Nov: "₹300 की एक ही दर रहेगी", "पुरानी दर निरस्त"):
            बैज की पुष्टि में "आपका क्षेत्र: गाँव/क़स्बा/महानगर" की जगह "हर जगह एक ही दर"; खाता-बही और RM की बैज-क़तार की पंक्ति से "क्षेत्र" हटा;
            पिन अब दर के लिए नहीं, RM की जाँच के लिए पूछा जाता है (संदेश का वाक्य बदला)। तीनों TIER_HI तालिकाएँ हटीं। रक़म पहले की तरह server ही तय करता है।
   v6.46.0 · 26-Nov-2026 (पिन-घर v1.0; Founder, 26-Nov: "जहां भी भारतीय पता की बात हो, वहाँ पर इस पिन कोड से ही अपने आप सभी सूचना ले लिया जाए"):
            बैज के पिन-खाने में पिन भरते ही ज़िला और राज्य दिखते हैं (helper assets/acs-pin.js माँग पर लदता है; कोई बाहरी site नहीं);
            पिन सूची में न मिले तो चेतावनी, रोक नहीं (शुल्क server तय करता है)।
   v6.45.0 · 26-Nov-2026 (सेक्टर-नियम v1.3; Founder, 26-Nov: "बाद में चाहे तो 1 से अधिक सेक्टर ऐड कर सके और मिटा सके"):
            नया पैनल "🧩 मेरे सेक्टर" (pnl-mysec) 7 घरों में: शिक्षक, उस्ताद, सलाहकार, केंद्र, वर्कशॉप, नियोक्ता, विक्रेता।
            सेक्टर के नाम assets/mg_names.js से (पैनल खुलने पर ही लदती है); पहचान कूट (1 से 25) से; पहला कूट = मुख्य सेक्टर।
            सहेजना server के saveMySectors से (office का sector_server.js)। पैनल खुलते ही server से पूछा जाता है कि
            सुविधा चालू है या नहीं; "हाँ" पर ही "सहेजें" बटन खुलता है (ईमानदार-पैनल नियम: मरा बटन नहीं)।
            सुरक्षा-पहरा: "📚 मेरे विषय" की सूची बाहरी घरों में भरती ही नहीं (दर्ज होल: सूची सिर्फ़ टीम-रास्ते से भरती है, और
            विषयों का घर academic_subjects.js v2.0 में बदल चुका है)। विद्यार्थी, नौकरी-इच्छुक और उद्यमी के घर में "सहेजें" दबाने पर
            ख़ाली सूची server को चली जाती थी। अब सूची न खुली हो तो कुछ नहीं जाता, और साफ़ लिखा आता है। पैनल की पूरी मरम्मत अलग खेप में।
   v6.44.1 · 25-Nov-2026 (N-4 v1.1, ChatGPT ऑडिट N4-02): "📝 सूची-सुधार निवेदन" की सूची अब server से 50-50 की खेप में
            (server: network_nivedan.js v1.1, अपने दायरे की चाबी से)। नीचे "⬇ और निवेदन दिखाएँ" (next से अगली खेप)।
            "सिर्फ़ नए 100" वाली सूचना हटी। क्रम: पुराने निवेदन पहले (जाँच की क़तार)। DASH_VER v6.43.0 → v6.44.1 (v6.44.0 में बढ़ाना छूटा था)।
   v6.44.0 · 25-Nov-2026 (खेप N-4, नेटवर्क का "सुधार का निवेदन"): Founder, Admin, ZM और RM के घर में नया पैनल
            "📝 सूची-सुधार निवेदन" (pnl-nvq; TEAM_PANEL_IDS में भी): नाम में सुधार या नया फ़र्म, पहले-अब, धंधा (24 सेक्टर/951 उद्यम),
            फ़ाइलें (15 मिनट की कड़ी), स्वीकार / अस्वीकार (कारण के साथ)। server: office का network_nivedan.js v1.0।
   v6.43.0 · 19-Nov-2026 (खेप E-5, वेबसाइट पर भी कैमरे से चेहरे की जाँच): "📷 परीक्षा में चेहरे की जाँच" पैनल में हर परीक्षा के साथ
            बताया जाता है कि वह ACS EXAM ऐप से हुई या वेबसाइट से (और किस device से: माउस वाला कंप्यूटर, या फ़ोन/टैबलेट)।
            वेबसाइट की परीक्षा में पन्ना छोड़ने की चेतावनियों की गिनती, और नया झंडा "वेबसाइट पर कैमरा बंद रहा"। server: exam_server.js v1.5।
   v6.42.0 · 19-Nov-2026 (खेप E-4, प्रमाणपत्र पर फ़ोटो): ऐप की कैमरे वाली परीक्षा से बने नतीजे के प्रमाणपत्र पर विद्यार्थी की एक फ़ोटो
            (QR और हस्ताक्षर के बीच; server: examCertPhoto)। चेहरे की जाँच बाक़ी हो, तो "मेरे कोर्स" में प्रमाणपत्र की जगह "⏳ चेहरे की जाँच बाक़ी";
            "गड़बड़" वाला नतीजा सबसे अच्छे में नहीं गिना जाता। प्रमाणपत्र का order रुके, तो server का साफ़ संदेश।
   v6.41.0 · 19-Nov-2026 (खेप E-3, परीक्षा में चेहरे की जाँच): Founder, Admin और एग्जामिनेशन Head के घर में नया पैनल
            "📷 परीक्षा में चेहरे की जाँच" (pnl-xface): ACS EXAM ऐप की वे कोर्स-परीक्षाएँ जिनमें मशीन ने झंडा उठाया; फ़ोटो देखना
            (15 मिनट वाली कड़ी) और फ़ैसला "सही है" या "गड़बड़" (कारण के साथ)। server: exam_server.js v1.3। परीक्षा का इंजन अब v1.4।
   v6.40.0 · 19-Nov-2026 (खेप E-2, ACS EXAM ऐप का ताला): ऐप में परीक्षा के बीच ऐप बंद होकर दोबारा खुले, या पन्ना दोबारा
            खुले, तो विद्यार्थी के पैनल खुलते ही परीक्षा का परदा अपने-आप खुलता है (बंद हुई परीक्षा का कारण server तक जाता है,
            या चलती परीक्षा जारी होती है)। परीक्षा चलते समय 10 मिनट वाला अपने-आप logout नहीं होता (window.__acsExamActive)।
            परीक्षा का इंजन /assets/exam-session.js v1.3।
   v6.39.0 · 19-Nov-2026 (P-8b, Founder के "अ" वाले फ़ैसले): कक्षा न हो सके तो उसकी भरपाई-कक्षा (शिक्षक की कक्षा-सूची में "🚫 यह कक्षा नहीं हो सकेगी" और
            बिना बताए न हुई कक्षा पर "📅 भरपाई-कक्षा तय करें"); रद्द कक्षाओं की गिनती (बताकर 1, बिना बताए 2; 90 दिन में 3 = निशान, 5 = नए कोर्स पर रोक);
            विद्यार्थी के कार्ड पर भरपाई-कक्षा और न हुई कक्षा; ACS का नया खाना "🚫 रद्द कक्षाएँ" (गिनती शून्य करना, कारण के साथ)।
   v6.38.0 · 19-Nov-2026 (P-7b, Founder की माँग 17-Nov: "किसी 1 विद्यार्थी से सवाल, बाक़ी सब देखें"): "🎤 कक्षा-पट" (LIVEB): शिक्षक के मंज़ूर कोर्स के कार्ड पर और
            विद्यार्थी के कार्ड पर कक्षा के समय; हाथ उठाना, एक विद्यार्थी से सवाल, सिर्फ़ उसी का उत्तर, सबको दिखे; listener + 15 सेकंड वाला fallback।
   v6.37.0 · 19-Nov-2026 (N-2b, Founder की सलाह का दूसरा हिस्सा): प्रोफ़ाइल में "🏷️ बैनर का नाम" का डिब्बा (पहले से जुड़ा केंद्र, वर्कशॉप, शिक्षक या उस्ताद नया नाम माँगे;
            ACS की जाँच के बाद ही लगे); ACS के "💻 online कोर्स की जाँच" में नया खाना "🏷️ बैनर-नाम" (मंज़ूर करें या कारण लिखकर लौटाएँ; Founder का "🔧 पुराने नाम ठीक करें")।
   v6.36.0 · 19-Nov-2026 (N-1b, Founder की सलाह "बोर्ड और बैनर वाला नाम"): पहचान-कार्ड पर "🏷️ बैनर का नाम" (केंद्र, वर्कशॉप, शिक्षक, उस्ताद); online कोर्स के कार्डों पर "कक्षा का नाम" (शिक्षक, ACS, विद्यार्थी); पहचान-पत्र (ID कार्ड) पर केंद्र का अपना नाम (org_name) — पहले मालिक का नाम छपता था
   v6.35.0 · 19-Nov-2026 (P-6b: नया पैनल "✉️ संदेश" (om-block): शिक्षक और उसके online कोर्स के विद्यार्थी के बीच निजी संदेश; 18 से कम उम्र के विद्यार्थी का अभिभावक-email (code से पक्का); विद्यार्थी की शिकायत; शिक्षक की विद्यार्थी-सूची और विद्यार्थी के कोर्स-कार्ड से सीधी बातचीत; ACS का खाना "🚩 शिकायतें": पूरी बातचीत पढ़ना, शिकायत बंद करना, शिक्षक के संदेश रोकना और फिर खोलना)
   v6.34.0 · 18-Nov-2026 (P-5b: शिक्षक और ACS के कार्ड पर "👥 विद्यार्थी-सूची" और "⛔ कोर्स रद्द करें (पूरी फ़ीस वापस)"; ACS की "⛔ रद्द" सूची और "💸 वापसी आगे बढ़ाएँ"; अटकी वापसी की पहचान; विद्यार्थी के कार्ड पर रद्द कोर्स, कारण और वापसी)
   v6.33.0 · 18-Nov-2026 (P-3b: विद्यार्थी के घरों में "💻 शिक्षकों के online कोर्स" (ol-block): खुले कोर्स, फ़ीस देकर जुड़ना, कक्षा खोलना, पहली कक्षा से पहले छोड़ना; शिक्षक/ACS के कार्ड पर जुड़े विद्यार्थी और पैसा; ACS की "वापसी बाक़ी" सूची; खाता-बही में हर भुगतान अपने नाम से)
   v6.32.0 · 18-Nov-2026 (P-2b: मंज़ूर online कोर्स की कक्षाएँ और हर कक्षा की YouTube कड़ी)
   v6.31.0 · 18-Nov-2026 (P-1b: शिक्षक का paid online कोर्स (oc-block): प्रस्ताव और ACS की जाँच)
   v6.30.0 · 18-Nov-2026 (design D-4: टीम के पैनल: सेवा-क़तार में भूमिका का पूरा नाम (कूट-नाम नहीं); "ना" वाले बटन एक ही class से; "ब्योरा देखें")
   v6.29.0 · 18-Nov-2026 (design D-3: फ़ॉर्म का "बंद करें" बटन रेखा वाला)
   v6.28.0 · 18-Nov-2026 (design D-2: विद्यार्थी का "मेरा केंद्र": कक्षा नए कार्ड में, सूचनाएँ, हाज़िरी और काम मुड़ने वाले हिस्सों में)
   v6.27.0 · 18-Nov-2026 (design D-1: कक्षा-कार्ड का नया रूप (पाँच खाने, एक बार में एक; बटन के चार दर्जे; ख़तरे वाले काम "और विकल्प" के भीतर) और "मेरा रूप" (रंग, बटन का आकार, काम-सूची से छिपाना, ऊपर की पट्टी; पसंद इसी फ़ोन में))
   v6.26.0 · 18-Nov-2026 (कक्षा-परत K-5b: प्रगति और सूचना-पट; server: class_server.js v1.7): k1-block में "प्रगति" (हाज़िरी और अंक एक जगह;
     शिक्षक और केंद्र) और "सूचना-पट" (शिक्षक या केंद्र पूरे बैच को सूचना भेजे; विद्यार्थी "मेरा केंद्र" में पढ़े)।
   v6.25.0 · 18-Nov-2026 (कक्षा-परत K-4b: काम व अंक; server: class_server.js v1.6): k1-block में "काम व अंक"।
     शिक्षक और उस्ताद: काम दें, हर विद्यार्थी का नतीजा और अंक लिखें। केंद्र और वर्कशॉप: देखें। विद्यार्थी: अपना काम और अंक।
   v6.24.0 · 18-Nov-2026 (कक्षा-परत K-3b: हाज़िरी; server: class_server.js v1.5): k1-block में हाज़िरी।
     शिक्षक और उस्ताद ("मेरी कक्षाएँ"): आज या पिछले 3 दिन की हाज़िरी लगाएँ या सुधारें। केंद्र और वर्कशॉप ("कक्षा व बैच"): हाज़िरी देखें।
     विद्यार्थी ("मेरा केंद्र"): अपनी हाज़िरी। Founder के देखने के मोड में तीनों सूचियाँ पढ़ी जाती हैं (VIEW_READ)।
   v6.23.0 · 17-Nov-2026 (Founder का आदेश: "Founder को सभी पैनल देखने का अधिकार दो"): Founder का देखने वाला मोड।
     Founder हर बाहरी घर खोल सकता है: नमूना-रूप में, या किसी खाते की नज़र से (?nazar=<ACS नंबर>)। देखने के मोड में लिखने वाला हर काम बंद।
     httpsCallable अब एक दरवाज़े से (fbCallable का लिफ़ाफ़ा); data की पहचान vu(u) से; ऊपर पट्टी #nazarBar; Founder के घर में पैनल "सभी घर"।
     server: class_server.js v1.4 (listMyClasses और classRoster में viewAs, सिर्फ़ Founder)। DASH_VER अब फिर header के साथ चलता है।
   v6.22.0 · 17-Nov-2026 (कक्षा-परत K-2b; Founder का फ़ैसला "अ"): k1-block में "शिक्षक बिना सूचना आना बंद कर चुका है" वाली शिकायत:
     केंद्र दर्ज करे, वापस ले, 7 दिन बाद निशान लगाए; शिक्षक जवाब दे; Founder और Admin का नया पैनल "कक्षा की शिकायतें" (pnl-abandon) फ़ैसले के लिए।
     server: class_server.js v1.3 के 6 functions।
   v6.21.0 · 17-Nov-2026 (कक्षा-परत K-1b; Founder के नियम 17-Nov): नया k1-block (फ़ाइल के अंत में): केंद्र/वर्कशॉप का पैनल
     "कक्षा व बैच" (बैच तय करना, बैच सौंपना, समय सुझाना, विद्यार्थी-सूची, माफ़ी), शिक्षक/उस्ताद का पैनल "मेरी कक्षाएँ"
     (हाँ/ना, विद्यार्थी-सूची, 15 दिन की सूचना, रोक और दोबारा आवेदन), और विद्यार्थी के "मेरा केंद्र" में शिक्षक का नाम और समय।
     server: class_server.js v1.2 के 13 functions। पुराना कोई block नहीं बदला।
   v6.20.1 · 17-Nov-2026 (बांग्ला ब-1): "अनुवाद मिला या नहीं" की छह जाँचों (काग़ज़ों के साँचे, नाम, पक्के वाक्य, WhatsApp के संदेश) में "।" और "॥"
     अब "देवनागरी बची" नहीं गिने जाते: ये बांग्ला, असमिया, ओड़िया और पंजाबी का अपना पूर्ण-विराम भी हैं। देवनागरी का हर अक्षर पहले की तरह
     गिना जाता है; हिंदी, English और कन्नड़ में बर्ताव वही।
   v6.20.0 · 16-Nov-2026 (कन्नड़ क-3; Founder: "कन्नड को फूल & फाइनल" · "कन्नड मे सब कुछ कन्नड मे ही हो"):
     (1) data के नाम (कोर्स, भाषा) पैनल की भाषा में, जहाँ पैक में नाम-तालिका हो: प्रमाणपत्र के वाक्य में कोर्स का नाम (नीचे की English पंक्ति में
         English नाम), पहचान-पत्र पर कोर्स का नाम, WhatsApp के पहले से लिखे संदेशों के बाक़ी टुकड़े (nameOwn)।
     (2) देश और राज्य के कूट ("in · bihar") की जगह उनके नाम ("भारत · बिहार"): प्रोफ़ाइल, सार्वजनिक कार्ड और आवेदन-सूची में (geoPretty; हर भाषा में)।
     हिंदी और English के प्रमाणपत्र, और बाक़ी सब कुछ, पहले जैसा।
   v6.19.0 · 16-Nov-2026 (कन्नड़ क-2क-2; Founder का फ़ैसला 16-Nov-2026: "कन्नड़ उपयोगकर्ता का प्रमाणपत्र कन्नड़ + English में"):
     जिस भाषा के पैक में काग़ज़ों के साँचे हैं (पैक का "C" खाना), उसके पैनल में प्रमाणपत्र उसी भाषा + English में बनता है (certTextOwn);
     करियर रिपोर्ट के जाँच-नंबर वाली पंक्ति (पन्ने पर, छपाई में और WhatsApp के संदेश में) उसी भाषा में। पैक में "C" न हो, या प्रमाणपत्र का
     कोई वाक्य उस भाषा में न मिले, तो पहले जैसा: सिर्फ़ English। हिंदी और English पैनल में कुछ नहीं बदला।
   v6.18.1 · 16-Nov-2026 (कन्नड़ क-1 v1.1; Founder का फ़ैसला 16-Nov-2026): जिस भाषा के अपने काग़ज़ अभी नहीं बने, उसके पैनल में काग़ज़
     (प्रमाणपत्र, रिपोर्ट की छपाई) English में, हिंदी में नहीं: docEn() अब हर ग़ैर-हिंदी पैनल में हाँ कहता है।
     Founder का दूसरा आदेश (16-Nov-2026): जो उस भाषा में बन सकता है, वह उसी भाषा में: परिचय-पत्र के पक्के वाक्य (DT) और WhatsApp के
     पहले से लिखे संदेश (ownMsgHref, data-href-<भाषा>) पैनल के पैक से उसी भाषा में। हिंदी और English पैनल में कुछ नहीं बदला।
   v6.18.0 · 15-Nov-2026 (कन्नड़ क-1: पैनल की तीसरी भाषा): कोर्स, परीक्षा और प्रमाणपत्र-सूची के नामों पर English नाम (data-tr-en) अब हर
     ग़ैर-हिंदी पैनल में जुड़ता है (panelOther), सिर्फ़ English में नहीं; जिस भाषा का अपना नाम अभी नहीं, वहाँ इंजन English नाम दिखाता है।
     काग़ज़ (प्रमाणपत्र, परिचय-पत्र, WhatsApp के संदेश, छपाई) का नियम नहीं बदला: English पैनल में English, बाक़ी सब में हिंदी (docEn)।
   v6.17.0 · 15-Nov-2026 (Founder का आदेश + ऑडिट की पकड़): (1) प्रमाणपत्र निकालते समय नाम पूछने का डिब्बा: पिता / माता / अभिभावक में से
     एक बिंदु और नाम; नाम server में एक ही बार सहेजा जाता है (certGuardianSave) और प्रमाणपत्र पर छपता है (ख़ाली रेखा हटी)।
     (2) बहुत लंबा नाम किनारे से बाहर जाता था: नाम की हर पंक्ति अब fitRich से (अक्षर छोटे → 2 पंक्तियाँ → लंबा शब्द टुकड़ों में)।
   v6.16.0 · 15-Nov-2026 (Founder का फ़ैसला): प्रमाणपत्र पर विद्यार्थी के आगे "नाम :" और नीचे "माता / पिता / अभिभावक का नाम : ____" (हिंदी रूप में "पिता ____ / S/o ____" की जगह; English रूप में "Name:" और "Mother / Father / Guardian's name: ____")।
   v6.15.0 · 15-Nov-2026 (पैनल-4ख): सहेजा हुआ data English पैनल में: उपयोगकर्ता का लिखा पाठ (केंद्र/विद्यार्थी का नाम, टिप्पणी, कारण, काम, रिपोर्ट) जैसा है वैसा (US: कभी आधा-अनूदित नहीं);
     कोर्स का सहेजा नाम कोर्स-सूची के English नाम में (CN); करियर टेस्ट के नतीजे के उद्यम/क्षेत्र-नाम English में; परीक्षा के प्रश्न और विकल्प कोर्स की भाषा में, बिना छेड़छाड़।
   v6.14.0 · 15-Nov-2026 (पैनल-4): काग़ज़ भी English में (Founder का फ़ैसला: पैनल English हो, तो सब काग़ज़ सिर्फ़ English; देवनागरी कहीं नहीं):
     प्रमाणपत्र का चित्र/PDF (certTextEn), परिचय-पत्र का चित्र, WhatsApp के पहले से लिखे संदेश, रिपोर्ट की छपाई; अभिरुचि-परीक्षण की कड़ी English पन्ने पर।
     हिंदी पैनल में ये सब जैसे थे वैसे ही। नाम के रोमन रूप में "ऑ/ॉ" (डॉली, ऑस्कर) अब ठीक बदलते हैं।
   v6.13.0 · 15-Nov-2026 (पैनल-2): सब 31 dashboard English में, पैनल के साझा भाषा-इंजन /assets/panel_i18n.js से (पुरानी learner-परत dash_i18n_en.js हटी)।
     Founder-नियम (15-Nov): भाषा-कार्ड और भाषा-कोर्स के कार्ड पर भाषा का नाम हमेशा देवनागरी + रोमन (+ अपनी लिपि का अक्षर), हर पैनल-भाषा में (LN)।
   v6.12.1 · 14-Nov-2026 (खेप 4 भाग 2 v1.3): दोबारा सहमति का परदा अब साझा फ़ाइल /assets/rules-gate.js से (v6.12.0 में वह इसी फ़ाइल के भीतर था); वह फ़ाइल न लदे तो भी परदा।
   v6.12.0 · 14-Nov-2026 (खेप 4 भाग 2): विद्यार्थी का नियम-पत्र बदला हो, तो dashboard खुलते ही दोबारा सहमति का परदा (Founder का फ़ैसला 2-ब); सहमति server पर दर्ज होती है।
   v6.11.0 · 14-Nov-2026 (खेप 4 भाग 1): कोर्स के प्रमाण पत्र (₹125) के भुगतान से पहले पूछना और बताना कि यह फ़ीस वापस नहीं होती (Founder का फ़ैसला 1-अ)।
   v6.10.0 · 14-Nov-2026 (खेप 3-ख भाग 1): "सलाह" पैनल में सहेजी हुई करियर रिपोर्ट के साथ उसका जाँच-नंबर और मान्य तिथि (server के reportNumber से); छपाई में QR; WhatsApp के पाठ में नंबर।
   v6.9.0 · 14-Nov-2026 (खेप 3-क v1.1, Founder-नियम और ऑडिट K3A-H01, H03, H04): परीक्षा-तिथि का रिकॉर्ड न हो तो प्रमाणपत्र रुकता है (जारी होने की तिथि उसकी जगह नहीं छपती); विस्तार से पहले लिखा दिखता है कि फ़ीस वापस नहीं होती; फ़ीस बढ़ गई हो तो बाक़ी रक़म माँगी जाती है। प्रमाणपत्र पर अब परीक्षा की असली तिथि, जारी होने की तिथि, online जाँच की मान्य तिथि (जारी से 5 साल) छपते हैं; विस्तार की फ़ीस प्रमाणपत्र पर नहीं छपती (Founder का आदेश, 14-Nov-2026: "सिर्फ़ validity"), वह dashboard, जाँच वाले पन्ने और वापसी-नीति में लिखी है (पहले हर प्रमाणपत्र पर "31 जुलाई 2026" छपता था)। तिथियाँ और विस्तार का हिसाब server (certList) से आता है। "मेरे कोर्स" की तालिका में मान्य तिथि और "5 साल बढ़ाएँ" बटन। मान्य तिथि निकलने पर प्रमाणपत्र विस्तार के बाद ही निकलता है।
   v6.8.0 · 13-Nov-2026 (खेप 2, Founder-नियम): कोर्स की अंतिम परीक्षा अब नए इंजन /assets/exam-session.js से चलती है (बैज या ₹100 · दिन में 2 · 3 खंड x 40 · हर खंड 20 से 40 मिनट · सबसे अच्छा अंक दर्ज · 5 हिस्सों का ब्योरा 7 दिन)। "मेरे कोर्स" की तालिका में सबसे अच्छा अंक (पास या फेल) और "ब्योरा / दोबारा दें" बटन। पुराना परीक्षा-परदा अब नहीं खुलता।
   v6.7.2 · 10-Nov-2026 — v1.2.1: Hindi-source Career-शब्दावली canonical (अभिरुचि-परीक्षण/सक्रिय Golden Pass/छपने-योग्य रिपोर्ट); DASH_VER v6.7.2।
   v6.7.1 · 09-Nov-2026 (learner English-परत — early-boot import: NO_GATEWAY_EXT पर dash_i18n_en.js dynamic-import — student/jobseeker/entrepreneur का पूरा UI English, toggle से; hi default अटल)
   v6.6.4 · 08-Nov-2026 (डिजिटल मित्र server-परीक्षा: SE026 SERVER_EXAM_COURSES + CRS_ICON 💻 में — dmt_bank 545 = 109 पाठ x 5; वही generic इंजन)
   v6.6.3 · 26-Oct-2026 (पहला कोड server-परीक्षा: SE025 SERVER_EXAM_COURSES + CRS_ICON 🧩 में — pl0_bank 1,090; वही generic इंजन)
   v6.6.2 · 02-Sep-2026 (संस्करण-पट्टी पन्ने के नीचे — cache-पुराना/नया एक नज़र में; DASH_VER नियम)
   v6.6.1 · 02-Sep-2026 (Founder-screenshot: बोलो-प्रश्न पर "अगला" रुकता था — radio-जाँच में पहचाना-text उत्तर मान्य; भरे-गिनती; 2-कोशिश संदेश एक बार, बटन धूसर)
   v6.6 · 01-Sep-2026 (Founder-नियम 40/40/40: 🎤 बोलो-प्रश्न — ((MIC)) → SpeechRecognition, पहचाना text उत्तर; 2 कोशिश)
   v6.5 · 01-Sep-2026 (Founder-आदेश: "मेरे कोर्स" प्रजेंटेशन v2 — पूरे-बने कोर्स रेल · 90-दिन भाषा रेल · 120 भाषा चिप-ग्रिड+खोज (KKB_GROUPS एक-घर courses_data) · जल्द-आने-वाले गिनती)
   v7.9 (04-Sep: +मैथिली PJ042) · v7.8 (04-Sep: +तुर्की PJ030) · v7.7 (04-Sep: +इंडोनेशियाई PJ025) · v7.6 (04-Sep: +चीनी PJ020) · v7.5 (03-Sep: +भोजपुरी PJ038) · v7.4 · 03-Sep-2026 (4-भाषा खेप: PJ032 स्वाहिली परीक्षा-द्वार, Latin) · v7.3 · 03-Sep-2026 (4-भाषा खेप: PJ047 नेपाली परीक्षा-द्वार) · v7.2 · 03-Sep-2026 (4-भाषा खेप: PJ027 मराठी परीक्षा-द्वार) · v7.1 · 03-Sep-2026 (RTL-परिवार: PJ046 कश्मीरी परीक्षा-द्वार) · v7.0 · 03-Sep-2026 (RTL-परिवार: PJ049 सिंधी परीक्षा-द्वार) · v6.9 · 02-Sep-2026 (RTL-परिवार: PJ035 फ़ारसी परीक्षा-द्वार) · v6.8 · 02-Sep-2026 (RTL-परिवार: PJ055 उर्दू परीक्षा-द्वार) · v6.7 · 02-Sep-2026 (10-भाषा परीक्षा-द्वार: PJ024/019/029/028/023/057/041/039/033/056 SERVER_EXAM_COURSES+EXAM_TTS+CRS_ICON में)
   v6.4 · 01-Sep-2026 (हिब्रू परीक्षा-द्वार: PJ137 SERVER_EXAM_COURSES में, आवाज़ he-IL)
   v6.3 · 31-Aug-2026 (रूसी सिरिलिक: PJ052 आवाज़ ru-RU) · v6.2 (KKB मास्टर-प्रतिकृति) — 7 भाषा-परीक्षा द्वार (PJ022/086/021/026/031/125/052)
        SERVER_EXAM_COURSES में + __examSay की आवाज़ कोर्स-वार (EXAM_TTS; रूसी=hi-IN — देवनागरी-फ़ोनेटिक)
   v6.1 · 13-Aug-2026 (मशरूम server-परीक्षा) — SE023 SERVER_EXAM_COURSES में:
        627 पाठ के quiz-भंडार (server-निजी msh_bank, 3135) से हर attempt 120
        बेतरतीब; सही-उत्तर client को कभी नहीं; इंजन/जमा-रास्ता byte-अपरिवर्तित
        (SE022 वाला ही generic इंजन — सिर्फ़ courseId नया)।
   v6.0 · 05-Aug-2026 (टू-व्हीलर server-परीक्षा) — SE022 SERVER_EXAM_COURSES में:
        466 पाठ के quiz-भंडार (server-निजी twv_bank, 2330) से हर attempt 120
        बेतरतीब; सही-उत्तर client को कभी नहीं; इंजन/जमा-रास्ता byte-अपरिवर्तित।
   v5.9 · 30-Jul-2026 (DCA-परीक्षा) — बड़े प्रश्न-बैंक (setSize) पर परीक्षा 3-सेट
        शीर्षकों में बँटी दिखे (सेट-1/2/3 × 40); इंजन/जमा-रास्ता अपरिवर्तित।
   v5.8 · 30-Jul-2026 (Founder-सुधार-8, ⏱ समय-तंत्र) — पाठ-घड़ी का समय
        syncLearnProgress से delta-रूप में खाते में (दो फ़ोन के समय जुड़ें,
        दोहरा-जोड़ असंभव: acs_time_sent बहीखाता); तालिका-पंक्ति में
        '⏱ Xघं Yमि' = server-योग + बिना-भेजा हिस्सा — मशीन बदलो, समय वही।
   v5.7.1 · 30-Jul-2026 (होल-बंदी, ई-कॉमर्स जाँच से) — प्रगति-गिनती अब कोर्स-घर
        (crsHome/cntRead) exact-मिलान से: 3-स्तरीय पथ (/hi/digital/ecom/) व
        index.html-वाले url (printer/dca/ai) पर पुराना prefix-regex श्रेणी-स्तर पर
        कटता था — printer कभी गिना ही नहीं जा सकता था; अब सब सही।
   v5.7 · 30-Jul-2026 (सुधार-6, Founder: "लैपटॉप 4 / मोबाइल 2 — माजरा?") —
        ➕-जुड़ाव (acs_my_courses) भी अब syncLearnProgress-union में: हर फ़ोन
        पर एक ही कोर्स-सूची (v302 का दर्ज enroll-होल बंद)। पुराना server
        enr न लौटाए तो local यथावत (पिछड़ा-संगत)।
   v5.6.2 · 30-Jul-2026 (होल-बंदी) — "rb is not defined": rb k9-IIFE (1943) में
        क़ैद, ext-block उसे नहीं देखता — तालिका (v5.3 से!) व crsCenterFill चुपचाप
        मरते थे; readable-त्रुटि नियम ने उजागर किया; दोनों जगह उसी scope का noSq।
   v5.6.1 · 30-Jul-2026 (Founder-सुधार-5) — (क) तालिका दो-चरण: पहले इसी फ़ोन से
        तुरंत (4 कोर्स फ़ौरन), फिर खाते से अंतिम; sync पर 8s-घड़ी; त्रुटि अब
        readable (गूँगा-fallback निषेध)। (ख) कोर्स-कार्ड में "✅ जुड़ गया" नीचे
        1 पूरी लाइन (block) + पहले-से-जुड़े पर सीधे chip (बटन नहीं)।
   v5.6 · 30-Jul-2026 (Founder-सुधार-4) — "मेरी कोर्स प्रगति" तालिका (LearnVern-
        रूप): स्तंभ कोर्स|प्रगति|परीक्षा|प्रमाणपत्र|कार्रवाई; प्रगति अब server-सच
        (syncLearnProgress — local∪server, मशीन बदले तो भी वही); profile-tile भी
        उसी sync से; पुराना crsgraph/lvrow रूप निरस्त।
   v5.5 · 30-Jul-2026 (Founder-सुधार-3, student काम-सूची) — MERGED_LAZY: मिले-जुले
        पैनल A खुलते ही B का आलसी-इंजन भी चले (status→badge · pay→ledger);
        updateAcctNav: खाता-पैनल का मेनू-नाम = बैज-स्थिति (कोई बैज नहीं /
        ग्रीन बैज / गोल्डन बैज — नया 3-नियम); सिर्फ़ मिले-जुले घर पर सक्रिय।
   v5.4.1 · 30-Jul-2026 (Founder-सुधार-2) — परफ़ॉर्मेंस-कार्ड सिर्फ़ 3 बक्से:
        कोर्स रजिस्टर्ड · कोर्स पूरे · बैज (पाठ/दिन/रुचि-दिशा प्रोफ़ाइल से हटे;
        server-नतीजा-इंजन यथावत — टेस्ट-पन्ना उसे पढ़ता रहेगा)।
   v5.4 · 30-Jul-2026 (2-होल दौर, Founder) — होल-1: perfSector अब खाते (server)
        से भी (latestAptitudeResult — फ़ोन बदलने पर भी रुचि-दिशा वही); होल-2:
        6-tile परफ़ॉर्मेंस (कोर्स रजिस्टर्ड/पूरे) + "मेरे कोर्स" प्रगति-ग्राफ +
        center-align; ensureCoursesData = courses_data का एक-दरवाज़ा loader
        (const दो-बार load = crash — तीनों जगहें अब इसी से)।
   v5.3 · 28-Jul-2026 (काम-9अ) — नामांकन-इंजन k9: केंद्र/वर्कशॉप pnl-enroll
        (घोषणा·seat-graph·दो-दरवाज़ा·फीस-record) + learner pnl-myctr। नीचे की
        सूची अधूरी थी — v4.7 से v5.2 (काम-5/7/8: IS_GOLD·sevaQueue·referral)
        भी इसी फ़ाइल में जीवित हैं (बासी-टिप्पणी सुधार, v3.0-घ4)।
   v4.6 · 20-Jul-2026 (काम-13 कदम-1) — XSS-बंद: हर user-field अब esc() से (आवेदन-सूची · टीम · काम/रिपोर्ट · बैज-क़तार · docChips)
   v4.5 · 19-Jul-2026 — null-सुरक्षित setters (setTxt/setHTML): guard-render व
          loadRegistration की profile-भराई अब किसी सजावटी element के ग़ायब होने
          (बासी-cache/CDN-मिश्रण) पर पूरा dashboard नहीं गिराती — console-चेतावनी
          + बाक़ी सब चालू। fillPubCard भी null-सुरक्षित। तर्क/पाठ बाक़ी byte-अछूता।
   v4.4.1 · 19-Jul-2026 — showLoadError में अब e.stack की पहली 3 पंक्तियाँ भी दिखतीं
          (फ़ाइल:लाइन-नंबर समेत) — अगली बार कोई crash आए तो पहले ही प्रयास में
          सटीक जड़ पकड़ में आए, कोई अटकल/और screenshot-चक्र न चाहिए पड़े।
   v4.7 · 22-Jul-2026 — बैज-द्वार निशान (acs_apt_gate_v1): Jio-नियम v3.7 —
        learner-बैज सक्रिय → पूरा अभिरुचि-परीक्षण खुले; न रहे तो निशान हटे।
   v4.6 · 20-Jul-2026 — ✔-बचाव: फ़ोटो-load पर लगा हुआ बैज-निशान न मिटे (cache-दौड़ दोष बंद)।
   v4.4 · 19-Jul-2026 — गूँगा-fallback निषेध का स्थायी पहरा (v3.5-घ, Laxmi-केस से):
          guardTeam/guardExternal का पूरा profile-भरने वाला हिस्सा अब try-catch में
          (guardTeamRender/guardExternalRender अलग functions) — कोई भी अनपेक्षित
          data अब चुप्पी में "जाँच हो रही है" पर हमेशा के लिए नहीं अटकाएगी; दिखता
          त्रुटि-संदेश + पुनः-कोशिश बटन + सहायता-नंबर हमेशा (showLoadError साझा helper)।
          बाक़ी तर्क byte-अछूता — पहले जैसा ही व्यवहार, बस अब सुरक्षा-जाल के साथ।
   v4.3 · 16-Jul-2026 (काम-6 चरण-6) — dual-घर नियम: initNav अब boot-रास्ते से
          छनती काम-सूची बनाता है — external-boot पर team-पैनल छिपे, team-boot पर
          external-पैनल छिपे (साझा-scope नियम: TEAM_PANEL_IDS module-स्तर पर)।
          बाक़ी घरों पर व्यवहार हूबहू वही (उनके पेज में दूसरा block होता ही नहीं)।
   v4.2 · 16-Jul-2026 (काम-6 चरण-2) — प्रशिक्षु-इंजन अब तीनों घरों पर
          (student/jobseeker/entrepreneur): मुफ़्त कोर्स-सूची साझा; Guardian-नोट
          role-अनुसार (विद्यार्थी 10-18 · नौकरी 16-18 job-नियम · उद्यम 16-18)।
   v4.1 · 16-Jul-2026 (काम-6 चरण-1) — (1) guardExternal: प्रशिक्षु-roles
          (student/jobseeker/entrepreneur) पर provisional-पर्दा व "अस्थायी" pill
          अब कभी नहीं — v1.3-(क) "खाता सीधा चालू" का प्रदर्शन-रूप; (2) विद्यार्थी-इंजन:
          मुफ़्त कोर्स-सूची (courses_data.js आलसी-load, url-नियम v2.4-क8, 50-50 खेप)
          + 10-18 Guardian-नोट (dob से)। बाक़ी तर्क byte-अछूता।
   v4.0.1 · 15-Jul-2026 — hotfix: CAN_FINAL/MYDESIG साझा-क्षेत्र में (दो team-block
          के अलग scope से strict-mode ReferenceError — dashboards "जाँच" पर अटकते थे)।
   v4.0 · 15-Jul-2026 — Founder-आदेश: "32 घरों के लिए एक ही CSS/JS"।
   बदला: (1) per-page मूल्य window.ACS_DASH से (पतला खोखा) ·
   (2) build-time TEAM-कटाई → runtime-gate if(MODE==="team") ·
   (3) docChips/fmtDate साझा — external-dashboards का छिपा ReferenceError बंद।
   बाक़ी तर्क टेम्पलेट v3.4 से हूबहू (guards · hold-पट्टी · provisional-पर्दा ·
   पैनल-इंजन · single-session · 10-मिनट auto-logout)।
   असली रोक server (Firestore rules) पर — यह सिर्फ़ पर्दा (matrix-सुरक्षा नियम)।
   ════════════════════════════════════════════════════════════ */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, getDocs, collection, query, where, onSnapshot, orderBy, limit, startAfter } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getFunctions, httpsCallable as fbCallable } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";

const app = initializeApp({apiKey:"AIzaSyCpn4m76f-hIFgiWKoWAPYgD8lBmJaO-PM",authDomain:"acslearn-platform.firebaseapp.com",projectId:"acslearn-platform",storageBucket:"acslearn-platform.firebasestorage.app",messagingSenderId:"435395814481",appId:"1:435395814481:web:655f99452a90f8efbc4470"});
const auth = getAuth(app), db = getFirestore(app);
const functions = getFunctions(app, "us-central1");
const $ = (id)=>document.getElementById(id);
/* ═══ (v6.23.0 · 17-Nov-2026, Founder का आदेश: "Founder को सभी पैनल देखने का अधिकार") Founder का देखने वाला मोड ═══
   Founder हर बाहरी घर (विद्यार्थी, केंद्र, शिक्षक ...) खोल सकता है: नमूना-रूप में, या किसी खाते की नज़र से (?nazar=<ACS नंबर>)।
   VIEW चालू हो तो:  (1) data उस खाते की पहचान से पढ़ा जाता है (vu) : database के नियम Founder को यह पढ़ने देते हैं;
                    (2) server का हर लिखने वाला काम यहीं रुक जाता है : देखने के मोड में कुछ नहीं बदलता;
                    (3) VIEW_READ के काम server को viewAs के साथ जाते हैं; server (class_server.js v1.4) ख़ुद जाँचता है कि बुलाने वाला Founder है।
   यह सिर्फ़ पर्दा है: जो Founder नहीं है, उसे database और server दोनों मना करते हैं (matrix-सुरक्षा नियम)। */
let VIEW = null;                                   /* { uid, regNo, sample } */
const VIEW_OWN  = { claimSession:1, gjLogin:1 };    /* Founder के अपने खाते का काम: ज्यों का त्यों (v6.53.0: gjLogin = session) */
const VIEW_READ = { listMyClasses:1, classRoster:1, listAttendance:1, myAttendance:1, listWork:1, myWork:1, listNotices:1, myNotices:1, listMyOnlineCourses:1, listOnlineClasses:1, listOnlineCatalog:1, myOnlineCourses:1, listOnlineLearners:1, listMyThreads:1, openThread:1, myGuardianContact:1, myBannerRequest:1, liveBoardState:1, listLiveHands:1 };
/* पहरा जब तक तय न कर ले कि पन्ना किस रूप में खुला है (अपना खाता, या देखने का मोड), server का कोई काम आगे नहीं जाता:
   वरना पन्ना खुलते ही चलने वाला काम Founder के अपने खाते से चल जाता और दूसरे की नज़र वाले पर्दे पर Founder का data दिखता। */
let modeKnown; const MODE_READY = new Promise(function(r){ modeKnown=r; });
function httpsCallable(fns, name){
  if(VIEW_OWN[name]) return fbCallable(fns, name);
  return function(data){ return MODE_READY.then(function(){
    if(!VIEW) return fbCallable(fns, name)(data);
    if(!VIEW_READ[name]) throw new Error("देखने के मोड में यह काम नहीं होता");
    return fbCallable(fns, name)(Object.assign({}, data||{}, { viewAs: VIEW.uid })).then(function(o){
      if(!(o && o.data && o.data.viewed===true)) throw new Error("server का यह हिस्सा अभी देखने के मोड के लिए तैयार नहीं है");
      return o; });
  }); };
}
function vu(u){ return VIEW ? VIEW.uid : (u ? u["uid"] : ""); }   /* u["uid"]: ताकि "u.uid → vu(u)" वाला नियम इसी पंक्ति को कभी न छुए */
let NZ = null; try{ NZ = new URLSearchParams(location.search).get("nazar"); }catch(e){}
/* (02-Sep) संस्करण-पट्टी: पन्ने के नीचे "dashboard v…" — cache-पुराना है या नया, Founder एक नज़र में देख सके
   (आज की सीख: live पर v6.6.1 था, फ़ोन पुराना v6.6 दिखा रहा था — sw cache-first)। नियम: हर dashboard.js बदलाव पर DASH_VER बढ़े। */
const DASH_VER = "v6.54.0";
try { const vp = document.createElement("div"); vp.id = "dashVer"; vp.style.cssText = "text-align:center;font-size:16px;color:#7a8aa0;padding:10px 0 18px";
  vp.textContent = "dashboard " + DASH_VER + " · " + (navigator.serviceWorker ? "sw ✔" : "sw ✖");
  if (document.body) document.body.appendChild(vp); else document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(vp); }); } catch (e) {}
/* v4.5 (19-Jul-2026, Laxmi-केस राउंड-2 की सीख): null-सुरक्षित setters —
   बासी-cache/CDN-मिश्रण से कोई सजावटी element ग़ायब हो तो पूरा dashboard न गिरे;
   console में चेतावनी दर्ज हो (गूँगा-fallback निषेध: चुप्पी नहीं, पर मौत भी नहीं)। */
function setTxt(id,v){ const el=$(id); if(el){ el.textContent=v; } else { try{console.warn("ACS element ग़ायब:",id);}catch(e){} } return el; }
function setHTML(id,v){ const el=$(id); if(el){ el.innerHTML=v; } else { try{console.warn("ACS element ग़ायब:",id);}catch(e){} } return el; }

/* ── generator-भरे consts — जिन designations/roles को यह dashboard
   देखने की छूट (display-gate)। असली रोक server (Firestore rules) पर —
   यह सिर्फ़ पर्दा है (matrix-सुरक्षा नियम)। ── */
/* v4.0: per-page मूल्य अब पतले खोखे के window.ACS_DASH से (generator भरता है) */
const CFG = window.ACS_DASH || {};
const MODE = CFG.mode || "external";
const ALLOWED = CFG.allowed || [];
const EXT_ROLES = CFG.extRoles || [];   /* team-mode में external-fallback roles (जैसे volunteer) */
const ROLE_LABEL = CFG.roleLabel || ""; /* external-mode में pill-label */
const HOME = CFG.home || "/dashboard/";

/* ── matrix से label/चौकी-सूची (सिर्फ़ दिखाने के लिए) ── */
const MX = (window.ACS_DESIGNATIONS && window.ACS_DESIGNATIONS.teams) || [];
const mxRow = (key)=> MX.find(t=>t.key===key) || null;
const mxLabel = (key)=>{ const r=mxRow(key); return r ? r.label : (key||"—"); };
/* v3.4 (14-Jul-2026, मिलान-सुधार): कूट-नाम कभी UI पर नहीं (v1.9-क1) —
   public_label सर्वोपरि; cards भी पढ़ो ताकि बाहरी role का सुंदर नाम मिले */
const MXC = (window.ACS_DESIGNATIONS && window.ACS_DESIGNATIONS.cards) || [];
const mxPub = (key)=>{ const r=mxRow(key); return r ? (r.public_label||r.label) : null; };
const cardPub = (key)=>{ const c=MXC.find(x=>x.key===String(key||"").toLowerCase()); return c ? (c.public_label||c.label) : null; };
function pubName(a){
  const d=String(a.designation||"").toLowerCase();
  if(d && mxRow(d)) return mxPub(d);
  const cl=cardPub(a.role); if(cl) return cl;
  const lv=String(a.staff_level||"").toLowerCase();
  const LVL={hq:"मुख्यालय (HQ)",zm:"राज्य/देश-स्तर (ZM)",rm:"क्षेत्रीय (RM)"};
  return LVL[lv] || a.role || "—";
}
/* v1.3-(क) की तीन प्रशिक्षु-श्रेणियाँ — approval-द्वार नहीं (login के NO_OTP जैसा दर्ज-स्थिरांक) */
const NO_GATEWAY_EXT = ["student","jobseeker","entrepreneur"];
/* (v6.52.0) पैनल खोलने वाली रजिस्ट्रेशन-स्थितियाँ (server google_join.js का ROUTABLE भी यही) */
const REG_OK_SET = ["", "provisional", "pending", "approved", "rejected", "active", "verified"];
function REG_OK(st){ return REG_OK_SET.indexOf(String(st||"").toLowerCase())>-1; }
/* (v6.52.0) इस पैनल के लिए इसी session का OTP चाहिए? (सीखने वाली 3 भूमिकाओं के अपने पैनल को छोड़कर सब)
   (v6.53.0) Founder का देखने वाला मोड (?nazar=) भी: वह किसी और का data दिखाता है। */
const NEED_OTP = !(MODE==="external" && ALLOWED.length===1 && NO_GATEWAY_EXT.indexOf(ALLOWED[0])>-1) || NZ!==null;
/* (v6.13.0, 15-Nov-2026, पैनल-2) English अब पैनल के साझा भाषा-इंजन /assets/panel_i18n.js से (सब 31 dashboard,
   पन्ने के <head> में)। पुरानी learner-परत (dash_i18n_en.js) हटी। भाषा वही localStorage "acs_dash_lang"। */

function show(id){
  ["loadView","denyView","appView"].forEach(v=>$(v).classList.add("hidden"));
  $(id).classList.remove("hidden");
}
/* (19-Jul-2026, v3.5-घ — गूँगा-fallback निषेध का स्थायी पहरा) किसी भी अनपेक्षित data/
   त्रुटि से dashboard चुपचाप "जाँच हो रही है" पर हमेशा के लिए न अटके — दिखता संदेश +
   पुनः-कोशिश बटन + सहायता-नंबर, हमेशा। साझा — team व external दोनों रास्तों पर। */
function showLoadError(context, e){
  show("loadView");
  const box = $("loadView");
  if(box){
    box.innerHTML =
      '<div class="cbox"><div class="bigicon">⚠️</div>' +
      '<div class="s">कुछ गड़बड़ हुई — ' + context + '</div>' +
      '<div class="note" style="font-size:15px;color:#B71C1C;margin-top:8px;word-break:break-word">' +
        esc((e && e.message) || String(e)) +
      '</div>' +
      '<div class="note" style="font-size:12px;color:#888;margin-top:4px;word-break:break-word;font-family:monospace;white-space:pre-wrap">' +
        esc((e && e.stack) ? String(e.stack).split("\n").slice(0,3).join("\n") : "") +
      '</div>' +
      '<button type="button" style="margin-top:14px;padding:10px 20px;border-radius:10px;border:none;background:var(--blue);color:#fff;font-size:17px;cursor:pointer" onclick="location.reload()">🔄 फिर कोशिश करें</button>' +
      '<div class="note" style="margin-top:10px">बार-बार यही आए तो सहायता से संपर्क करें: <a href="tel:+919431210092">+91-9431210092</a></div>' +
      '</div>';
  }
  console.error("[ACS guard]", context, e);
}
function esc(s){ return String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
/* (v6.13.0, पैनल-2) data का English रूप: भाषा-इंजन (panel_i18n.js) English में data-tr-en वाला पाठ दिखाता है;
   हिंदी में कुछ नहीं बदलता। TT = English मालूम हो तो; HIDE = English में न दिखे (जैसे दोहराया Roman नाम);
   US = उपयोगकर्ता का अपना लिखा (नाम आदि): कभी नहीं बदलता। */
function TT(hi, en){ en=(en==null)?"":String(en).trim(); return en ? '<span data-tr-en="'+esc(en)+'">'+hi+'</span>' : hi; }
function HIDE(hi){ return '<span data-tr-en="">'+hi+'</span>'; }
function US(t){ return '<span data-i18n-skip>'+esc(t)+'</span>'; }
/* (v6.13.0, Founder-नियम 15-Nov-2026) भाषा के बटन/कार्ड पर भाषा का नाम हमेशा देवनागरी · रोमन · अपनी लिपि में:
   यह नाम किसी भी पैनल-भाषा में नहीं बदलता (हिंदी नाम English में भी दिखता है)। सिर्फ़ भाषा के नाम के लिए। */
function LN(t){ return '<span data-i18n-skip data-lname>'+t+'</span>'; }
function bracketEn(t){ const m=/\[([^\]]+)\]\s*$/.exec(String(t||"")); return m ? m[1].trim() : ""; }
/* (v6.14.0, पैनल-4) काग़ज़ की भाषा। प्रमाणपत्र, परिचय-पत्र, WhatsApp का पहले से लिखा संदेश और छपाई DOM में नहीं होते,
   इसलिए भाषा-इंजन इन्हें नहीं बदल सकता। Founder का फ़ैसला (15-Nov-2026): पैनल English हो, तो ये काग़ज़ सिर्फ़ English में।
   docEn = अभी पैनल English में, या किसी ऐसी भाषा में चल रहा है जिसके अपने काग़ज़ अभी नहीं बने (पैक आ चुका है); पैक न आए तो पन्ना हिंदी में रहता है, काग़ज़ भी हिंदी में। */
function docEn(){ try{ const P=window.ACS_PANEL_I18N; return !!(P && P.active && P.lang()!=="hi"); }catch(e){ return false; } }   /* (v6.18.1, Founder का फ़ैसला 16-Nov-2026) हर ग़ैर-हिंदी पैनल में काग़ज़ English में, जब तक उस भाषा के अपने काग़ज़ न बनें */
/* (v6.19.0, कन्नड़ क-2क-2) उस भाषा के अपने काग़ज़। पैक के "C" खाने में काग़ज़ों के साँचे हैं (generator/data/panel_i18n/<भाषा>.json का "docs";
   कुंजियाँ और उनके {खाने} generator/build_panel_i18n.js जाँचता है)। docOwn = वह खाना, अगर पैनल हिंदी और English के अलावा किसी भाषा में है
   और खाना पूरा है; वरना null (तब काग़ज़ पहले जैसे English में)। docFill = साँचे के {खाने} भरना। docTr = पैक से उस भाषा का पक्का वाक्य ("" = नहीं मिला)। */
const DOC_KEYS=["cert_sentence","cert_date","cert_issued","cert_details","report_valid","report_expired"];
function docOwn(){
  try{ const P=window.ACS_PANEL_I18N; if(!(P && P.active)) return null; const L=P.lang(); if(L==="hi"||L==="en") return null;
    const pk=(window.ACS_PANEL_PACKS||{})[L], C=pk&&pk.C; if(!C) return null;
    for(const k of DOC_KEYS) if(typeof C[k]!=="string" || !C[k].trim() || /[\u0900-\u0963\u0966-\u097F]/.test(C[k])) return null;
    return C; }catch(e){ return null; }
}
function docFill(t, o){ return String(t).replace(/\{([a-z]+)\}/g, function(m,k){ return Object.prototype.hasOwnProperty.call(o,k) ? String(o[k]) : m; }); }
/* (v6.20.0, कन्नड़ क-3) data का नाम (कोर्स, भाषा) पैनल की भाषा में: पैक की नाम-तालिका से (ACS_PANEL_I18N.name); तालिका में न हो, तो वही English नाम */
function nameOwn(en){ try{ const P=window.ACS_PANEL_I18N; if(en && P && P.active && typeof P.name==="function"){ const t=P.name(String(en)); if(t && !/[\u0900-\u0963\u0966-\u097F]/.test(t)) return t; } }catch(e){} return en; }
function docTr(hi){ try{ const t=window.ACS_PANEL_I18N.tr(hi); return (t && t!==hi && !/[\u0900-\u0963\u0966-\u097F]/.test(t)) ? t : ""; }catch(e){ return ""; } }
/* (v6.18.0, कन्नड़ क-1) पैनल हिंदी के अलावा किसी भी भाषा में चल रहा है। data के नाम (कोर्स) तब English में दिखते हैं (data-tr-en),
   जब तक उस भाषा का अपना नाम data में न हो। काग़ज़ (प्रमाणपत्र, परिचय-पत्र, संदेश) की भाषा इससे नहीं, docEn से तय होती है। */
function panelOther(){ try{ const P=window.ACS_PANEL_I18N; return !!(P && P.active && P.lang()!=="hi"); }catch(e){ return false; } }
/* काग़ज़ों के पक्के वाक्य: हिंदी → English। पहरेदार (dev_panel_dash_check) मिलाता है कि English पैक में भी ठीक यही अनुवाद है। */
const DOC_EN = {
  "मुझे यह कोर्स चाहिए: ": "I want this course: ",
  "ACS में मुफ़्त पढ़ाई! मेरे link से जुड़ो: ": "Free learning at ACS! Join with my link: ",
  "मेरे केंद्र से जुड़ने के लिए ACS पर यह ID खोजें: ": "To join my center, search this ID on ACS: ",
  "ACS रसीद — ": "ACS receipt: ",
  "कोई फीस-प्रविष्टि नहीं": "No fee entries",
  "नाम": "Name",
  "ACS केंद्र": "ACS Center",
  "अप्लाइड कंप्यूटर स्कूल®": "Applied Computer School®",
  "🎓 विद्यार्थी परिचय-पत्र": "🎓 Student ID Card",
  "👨‍🏫 Staff परिचय-पत्र": "👨‍🏫 Staff ID Card",
  "📅 वैध: जारी-तिथि से 365 दिन": "📅 Valid: 365 days from issue date"
};
function DE(hi){ return Object.prototype.hasOwnProperty.call(DOC_EN,hi) ? DOC_EN[hi] : hi; }   /* हमेशा English */
/* पैनल की भाषा में। (v6.18.1) हिंदी और English के अलावा किसी भाषा में: पैनल के पैक से उसी भाषा का वाक्य (काग़ज़ों के ये पक्के वाक्य हर पैक में हैं);
   पैक में न मिले (देवनागरी बचे), तो English */
function DT(hi){
  if(!docEn()) return hi;
  try{ const P=window.ACS_PANEL_I18N; if(P.lang()!=="en"){ const t=P.tr(hi); if(t && t!==hi && !/[\u0900-\u0963\u0966-\u097F]/.test(t)) return t; } }catch(e){}
  return DE(hi);
}
/* (v6.18.1) पहले से लिखे संदेश (WhatsApp) की कड़ी, पैनल की अपनी भाषा में: English संदेश की शुरुआत का पक्का वाक्य (DOC_EN का मान) उसी भाषा के वाक्य से
   बदला जाता है; बाक़ी हिस्सा (नाम, संख्या, link) वैसा ही। नतीजा data-href-<भाषा> में; भाषा-इंजन उसे पहले चुनता है, न हो तो English (data-href-en)। */
function ownMsgHref(en){
  try{ const P=window.ACS_PANEL_I18N; if(!(P && P.active)) return ""; const L=P.lang(); if(L==="hi"||L==="en") return "";
    const m=/^(https:\/\/wa\.me\/[^?]*\?text=)(.*)$/.exec(String(en||"")); if(!m) return "";
    const txt=decodeURIComponent(m[2]); let best="";
    for(const k in DOC_EN) if(txt.indexOf(DOC_EN[k])===0 && DOC_EN[k].length>best.length) best=k;
    if(!best) return ""; const t=P.tr(best); if(!t || t===best || /[\u0900-\u0963\u0966-\u097F]/.test(t)) return "";
    /* (v6.20.0) संदेश के बाक़ी टुकड़े (" · " से अलग): पक्का वाक्य हो तो उस भाषा में, कोर्स का नाम हो तो नाम-तालिका से; बाक़ी (नाम, संख्या, link) वैसे ही */
    const rest=txt.slice(DOC_EN[best].length).split(" · ").map(function(seg){
      for(const k in DOC_EN) if(DOC_EN[k]===seg){ const t2=P.tr(k); return (t2 && t2!==k && !/[\u0900-\u0963\u0966-\u097F]/.test(t2)) ? t2 : seg; }
      return nameOwn(seg); }).join(" · ");
    return m[1]+encodeURIComponent(t+rest);
  }catch(e){ return ""; }
}
function ownMsgSync(){
  try{ const P=window.ACS_PANEL_I18N; if(!P) return; const L=P.active?P.lang():"hi";
    const others=(P.langs||[]).map(function(x){ return x[0]; }).filter(function(c){ return c!=="hi" && c!=="en" && c!==L; });
    document.querySelectorAll('a[data-href-en*="wa.me"]').forEach(function(a){
      others.forEach(function(c){ if(a.hasAttribute("data-href-"+c)) a.removeAttribute("data-href-"+c); });   /* भाषा बदली: पिछली भाषा का संदेश हटे (हिंदी पर लौटने पर पन्ना पहले जैसा) */
      if(L==="hi"||L==="en") return;
      const h=ownMsgHref(a.getAttribute("data-href-en")); if(h && a.getAttribute("data-href-"+L)!==h) a.setAttribute("data-href-"+L,h); });
  }catch(e){}
}
document.addEventListener("acs-panel-lang", ownMsgSync);
/* नाम के कोष्ठक का English: "धान/चावल (Rice)" → "Rice" (उद्यम और कोर्स के नाम data में ऐसे ही लिखे हैं) */
function parenEn(t){
  const m=/[(\[]([^()\[\]]*[A-Za-z][^()\[\]]*)[)\]]/.exec(String(t||"")); if(!m) return "";
  return m[1].replace(/[\u0900-\u097F][\s\S]*$/,"").replace(/[\s\u2014\u2013\-\/,:;(&]+$/,"").trim();
}
/* कोर्स का English नाम: कोर्स-सूची (courses_data.js) से; सूची न आई हो या नाम में देवनागरी हो, तो नाम के कोष्ठक से */
function courseEn(id, nm){
  let en="";
  try{ if(id){ const L=[].concat(
      (typeof SELF_EMP_COURSES!=="undefined")?SELF_EMP_COURSES:[], (typeof PRIVATE_JOB_COURSES!=="undefined")?PRIVATE_JOB_COURSES:[],
      (typeof LOCAL_JOB_COURSES!=="undefined")?LOCAL_JOB_COURSES:[], (typeof GOVT_JOB_COURSES!=="undefined")?GOVT_JOB_COURSES:[],
      (typeof GOVT_SCHOLAR_COURSES!=="undefined")?GOVT_SCHOLAR_COURSES:[], (typeof ACADEMIC_COURSES!=="undefined")?ACADEMIC_COURSES:[]);
    const hit=L.find(function(x){ return x.id===id; }); if(hit && hit.name_en) en=String(hit.name_en).trim(); } }catch(e){}
  if(!en || /[\u0900-\u097F]/.test(en)) en=parenEn(nm);
  return /[\u0900-\u097F]/.test(en) ? "" : en;
}
/* कड़ी जिसका पता भाषा से बदलता है: हिंदी href + data-href-en (भाषा-इंजन English में यही पता लगा देता है) */
function HREF2(hi, en){ let own=""; try{ const o=ownMsgHref(en); if(o) own=' data-href-'+window.ACS_PANEL_I18N.lang()+'="'+esc(o)+'"'; }catch(e){}
  return 'href="'+esc(hi)+'"'+((en && en!==hi)?' data-href-en="'+esc(en)+'"':'')+own; }
/* (v6.15.0, पैनल-4ख) सहेजा हुआ data जो पन्ने पर दिखता है।
   CN = कोर्स का सहेजा नाम (नामांकन/घोषणा में हिंदी में सहेजा जाता है): English में कोर्स-सूची का name_en। कोर्स-सूची अभी न आई हो,
   तो English पैनल में वह मँगाई जाती है और नाम अपने-आप ठीक हो जाते हैं (cnSync)। CNA = वही, <option> के attribute के रूप में। */
function GE(t){ return '<span>'+esc(t)+'</span>'; }   /* जगह का नाम अपने अलग टुकड़े में: भाषा-इंजन उसे सूची से ठीक-ठीक बदलता है ("खगड़िया / bihar" जैसे जोड़ में नहीं बदल पाता था) */
function rbx(t){ return String(t==null?"":t).replace(/\[/g,"(").replace(/\]/g,")"); }
function CN(id, nm, f){ const hi=(f||rbx)(nm), en=courseEn(id, hi); cnWant(); return '<span data-cid="'+esc(id||"")+'"'+(en?' data-tr-en="'+esc(en)+'"':'')+'>'+esc(hi)+'</span>'; }
function CNA(id, nm){ const en=courseEn(id, rbx(nm)); cnWant(); return ' data-cid="'+esc(id||"")+'"'+(en?' data-tr-en="'+esc(en)+'"':''); }
function cnLoaded(){ return typeof SELF_EMP_COURSES!=="undefined"; }
function cnSync(){
  const P=window.ACS_PANEL_I18N;
  document.querySelectorAll("[data-cid]").forEach(function(el){
    const hi=(P&&P.src)?P.src(el):el.textContent, en=courseEn(el.getAttribute("data-cid"), hi);
    if(en && el.getAttribute("data-tr-en")!==en){ el.setAttribute("data-tr-en",en); el.textContent=hi; }   /* पाठ दोबारा लिखने से भाषा-इंजन नया English लगा देता है */
  });
}
let CN_ASKED=false;
function cnWant(){ if(CN_ASKED || cnLoaded() || !panelOther()) return; CN_ASKED=true; ensureCoursesData(function(){ cnSync(); }); }
document.addEventListener("acs-panel-lang", function(){ if(!panelOther()) return; if(cnLoaded()) cnSync(); else { CN_ASKED=true; ensureCoursesData(function(){ cnSync(); }); } });
/* करियर टेस्ट के 24 क्षेत्रों के English नाम (स्रोत: generator/data/aptitude/en/apt_en_strings.js; पहरेदार मिलाता है)।
   नतीजा फ़ोन में "🌾 कृषि" जैसे रूप में सहेजा जाता है (हिंदी में दिया टेस्ट) */
const MG_EN = {"कृषि":"Agriculture","खनन":"Mining","विनिर्माण":"Manufacturing","निर्माण":"Construction","वस्त्र":"Textiles","स्वास्थ्य":"Health","प्रौद्योगिकी":"Technology","परिवहन":"Transport",
  "व्यापार":"Trade","सेवाएं":"Services","शिक्षा":"Education","हस्तशिल्प":"Handicrafts","रसायन":"Chemicals","वैश्विक":"Global","भविष्य":"Future","विधिक":"Legal",
  "सरकार":"Government","डेटा":"Data","रोबोटिक्स":"Robotics","जलवायु":"Climate","धार्मिक":"Religious","खेल":"Sports","डिजिटल वित्त":"Digital Finance","सुरक्षा":"Security"};
function mgEn(t){ t=String(t||""); const i=t.indexOf(" "), e=(i>0 && !/[\u0900-\u097F]/.test(t.slice(0,i)))?t.slice(0,i+1):"", n=e?t.slice(i+1):t;
  return Object.prototype.hasOwnProperty.call(MG_EN,n) ? e+MG_EN[n] : ""; }

/* ═══ सार्वजनिक पहचान-कार्ड भरना (v3.2) ═══ */
/* registration-दस्तावेज़ से DP (Founder-आदेश 19-Jul: व्यक्ति का upload किया
   professional-फ़ोटो ही DP — ख़ाली चौखट निषेध; verify-नियम सार्वजनिक-सूचियों
   के photo_public पर यथावत) */
function regDocPhoto(reg){
  try{
    const d=(reg&&(reg.documents||reg.docs))||{};
    const p=d.doc_photo||d.photo||null;
    return (p&&p.url)?p.url:"";
  }catch(e){ return ""; }
}
/* ACS DP-सजावट: gradient-ring + नाम-अक्षर placeholder + (verified) ऊपर-दाएँ हरा बैज */
/* (29-Jul स्थायी-इलाज) decor-याददाश्त: रंग का फ़ैसला एक बार बैज-इंजन करता है,
   बाक़ी बुलाने वाले (फ़ोटो-load आदि) याद दोहराते हैं — झिलमिल (हरा↔गोल्डन) बंद। */
let DECOR = { on:false, gold:false };
let BADGE_INFO = null;   /* (29-Jul K1) {kind,till,from,code} — timing-दौड़ में आख़िरी सच यही */
function setBadgePerf(kind, tillMs, code){ setBadgePerfFrom(kind, tillMs, 0, code); }
function setBadgePerfFrom(kind, tillMs, fromMs, code){
  BADGE_INFO = { kind:kind, till:tillMs||0, from:fromMs||0, code:code||"" };
  applyBadgePerf();
}
/* (29-Jul रात, Founder) referral-घड़ी: खिड़की = बैज के पहले 3 सप्ताह; slot-जीवन 1 सप्ताह */
function refClock(){
  if(!BADGE_INFO || !BADGE_INFO.from) return null;
  const WK=7*24*60*60*1000, now=Date.now(), from=BADGE_INFO.from;
  const wk=Math.floor((now-from)/WK)+1;
  if(wk>3) return { over:true };
  const endWin=from+3*WK, endWk=from+wk*WK;
  return { over:false, wk:wk,
    dWin:Math.max(0,Math.ceil((endWin-now)/86400000)),
    dWk:Math.max(0,Math.ceil((endWk-now)/86400000)) };
}
/* (30-Jul सुधार-3, नया 3-नियम नाम) खाता-पैनल का मेनू-नाम = बैज-स्थिति:
   कोई बैज नहीं / ग्रीन बैज / गोल्डन बैज। सिर्फ़ मिले-जुले घर पर सक्रिय
   (पहचान: pnl-status के भीतर pnl-badge) — बाक़ी 12 घर byte-व्यवहार अछूते। */
function updateAcctNav(){
  const p=document.getElementById("pnl-status");
  if(!p || !p.querySelector("#pnl-badge")) return;
  let label="✅ खाता: कोई बैज नहीं";
  if(BADGE_INFO && BADGE_INFO.kind==="gold") label="🏅 खाता: गोल्डन बैज";
  else if(BADGE_INFO && BADGE_INFO.kind==="green") label="✅ खाता: ग्रीन बैज";
  p.setAttribute("data-nav",label);
  const b=document.querySelector('.side .si[data-go="pnl-status"]');
  if(b) b.textContent=label;
}
function applyBadgePerf(){
  if(!BADGE_INFO) return;
  const d = BADGE_INFO.till ? new Date(BADGE_INFO.till).toLocaleDateString("hi-IN") : "";
  setTxt("perfBadge", BADGE_INFO.kind==="gold" ? ("Golden 🏅"+(d?(" · "+d):"")) :
    BADGE_INFO.kind==="green" ? ("Green ✔"+(d?(" · "+d):"")) :
    BADGE_INFO.kind==="member" ? ("सदस्य 💳"+(d?(" · "+d):"")) : "—");
  updateAcctNav();   /* (सुधार-3) मेनू-नाम = बैज-स्थिति */
  const code = BADGE_INFO.code || window.ACS_REGNO || "";
  if(!code) return;
  const rc = refClock();
  if(rc && rc.over) setTxt("pubRef", code + " · referral-समय पूरा");
  else if(rc) setTxt("pubRef", code + " · हफ़्ता "+rc.wk+"/3 · बचा समय "+rc.dWin+" दिन");
  else setTxt("pubRef", code);
}
function ensurePhotoDecor(verified, gold){ /* v4.8: gold=true ⇒ Student Golden (v3.7) — हरा ✔ सेवा-भूमिकाओं की अटूट पहचान, विद्यार्थी पर गोल्डन 🏅;
     (v6.48.0, खेप S-2) gold="blue" ⇒ सालाना सदस्य (नियोक्ता, उद्यमी: भुगतान होते ही चालू) — नीला निशान, "सत्यापित" से अलग */
  if(verified===true){ DECOR.on=true; if(typeof gold==="boolean" || gold==="blue") DECOR.gold=gold; }
  verified = verified || DECOR.on;
  gold = DECOR.gold;
  try{
    const im=$("pPhoto"), fb=$("pPhotoFb");
    const target=(im && im.style.display!=="none") ? im : fb;
    if(!target) return;
    let wrap=document.getElementById("pubPhotoWrap");
    if(!wrap){
      wrap=document.createElement("div"); wrap.id="pubPhotoWrap";
      target.parentNode.insertBefore(wrap, target);
      wrap.appendChild(target);
      if(im && fb && !wrap.contains(im)) wrap.appendChild(im);
      if(im && fb && !wrap.contains(fb)) wrap.appendChild(fb);
    }
    wrap.style.cssText="position:relative;display:inline-block;padding:5px;border-radius:22px;"+
      (gold==="blue" ? "background:linear-gradient(135deg,#90CAF9 0%,#1565C0 55%,#0B1F3A 100%);"
       : gold ? "background:linear-gradient(135deg,#FACC15 0%,#F9A825 55%,#B8860B 100%);"
            : "background:linear-gradient(135deg,#F9A825 0%,#2E7D32 55%,#0B1F3A 100%);")+
      "box-shadow:0 4px 14px rgba(11,31,58,.25);"+
      "height:fit-content;width:fit-content;line-height:0;align-self:flex-start";
    [im,fb].forEach(el=>{ if(!el) return;
      el.style.borderRadius="16px"; el.style.display=el.style.display; });
    if(im && im.style.display!=="none"){
      im.style.width="200px"; im.style.height="250px"; im.style.objectFit="cover";
      im.style.display="block"; im.style.background="#fff"; im.style.margin="0";
      if(fb){ fb.style.display="none"; fb.style.height="0"; fb.style.padding="0"; fb.style.margin="0"; }
    } else if(fb){
      const nm=($("pubName")&&$("pubName").textContent)||"";
      const ch=(nm.trim()[0]||"👤");
      fb.textContent=ch;
      fb.style.cssText="width:200px;height:250px;border-radius:16px;display:flex;"+
        "align-items:center;justify-content:center;font-size:88px;font-weight:800;color:#fff;"+
        "background:linear-gradient(160deg,#1565C0,#0B1F3A);";
    }
    let t=document.getElementById("pubBadgeTick");
    if(verified){
      if(!t){
        t=document.createElement("span"); t.id="pubBadgeTick";
        wrap.appendChild(t);
      }
      t.title = gold==="blue" ? "ACS सालाना सदस्य: सदस्यता सक्रिय" : gold ? "ACS Student Golden Badge — सक्रिय" : "ACS Verified Badge — सत्यापित (Green Tick)";
      t.textContent = gold==="blue" ? "💳" : gold ? "🏅" : "✔";
      t.style.cssText="position:absolute;top:-10px;right:-10px;width:40px;height:40px;"+
        "border-radius:50%;background:"+(gold==="blue"?"#1565C0":gold?"#F9A825":"#2E7D32")+";color:#fff;display:flex;align-items:center;"+
        "justify-content:center;font-size:22px;font-weight:900;border:3px solid #fff;"+
        "box-shadow:0 2px 8px rgba(0,0,0,.4);z-index:5";
    } else if(t){ t.remove(); }
  }catch(e){}
}
/* (v6.20.0, कन्नड़ क-3) देश और राज्य के कूट ("in", "bihar") की जगह उनके नाम (भारत · बिहार): /assets/geo/ की सूचियों से, ज़रूरत पर ही load।
   नाम हिंदी में लिखे जाते हैं; भाषा-इंजन उन्हें पैनल की भाषा में दिखाता है। सूची न मिले, तो पहले जैसा कूट ही रहता है। */
const GEO_WAIT={};
function geoScript(src, ready, cb){
  if(ready()) return cb();
  if(GEO_WAIT[src]){ GEO_WAIT[src].push(cb); return; }
  GEO_WAIT[src]=[cb];
  const sc=document.createElement("script"); sc.src=src;
  sc.onload=sc.onerror=function(){ const L=GEO_WAIT[src]||[]; GEO_WAIT[src]=null; L.forEach(function(f){ try{ f(); }catch(e){} }); };
  document.head.appendChild(sc);
}
function geoNames(cc, st, cb){
  cc=String(cc||"").toLowerCase(); st=String(st||"");
  if(!/^[a-z]{2}$/.test(cc)) return;
  geoScript("/assets/geo/countries.js", function(){ return Array.isArray(window.ACS_GEO_COUNTRIES); }, function(){
    const C=(window.ACS_GEO_COUNTRIES||[]).find(function(x){ return x.v===cc; }), cn=(C&&C.hi)||"";
    if(!st) return cb(cn,"");
    geoScript("/assets/geo/states/"+cc+".js", function(){ return !!((window.ACS_GEO_STATES||{})[cc]); }, function(){
      const S=((window.ACS_GEO_STATES||{})[cc]||[]).find(function(x){ return x.v===st; }); cb(cn,(S&&S.name)||""); }); });
}
function geoPretty(el, cc, st){
  if(!el || !cc) return;
  geoNames(cc, st, function(cn, sn){
    if(!cn && !sn) return;
    const parts=String(el.textContent||"").split(" · "); let hit=false;
    for(let i=0;i<parts.length;i++){
      if(cn && parts[i]===String(cc)){ parts[i]=cn; hit=true; }
      else if(sn && parts[i]===String(st)){ parts[i]=sn; hit=true; } }
    if(hit) el.textContent=parts.join(" · "); });
}
/* (v6.36, 19-Nov-2026, Founder की सलाह) बोर्ड और बैनर वाला नाम (केंद्र, वर्कशॉप, शिक्षक या उस्ताद की online कक्षा):
   registration में लिखा, ACS की मंज़ूरी के बाद यही नाम खोज में। पहचान-कार्ड पर नाम के ठीक नीचे। */
function showBannerName(bn){
  const old=$("pubBannerRow"); if(old) old.remove();
  bn=String(bn||"").trim(); const nm=$("pubName"); if(!bn||!nm) return;
  const row=document.createElement("div"); row.className="pubrow"; row.id="pubBannerRow";
  row.innerHTML='<b>🏷️ बैनर का नाम:</b> '+US(bn.slice(0,60));
  nm.insertAdjacentElement("afterend", row);
}
/* (v6.37, N-2b) बैनर-नाम माँगना: पहले से जुड़ा केंद्र, वर्कशॉप, शिक्षक या उस्ताद अपना बैनर-नाम जोड़ता या बदलता है।
   नया नाम ACS (Founder या Admin) की जाँच के बाद ही लगता है और तभी नेटवर्क की खोज में दिखता है। server: class_server.js v2.4।
   देखने के मोड में सिर्फ़ स्थिति दिखती है; लिखने का खाना नहीं। */
const BN_ROLE = { center:"जैसे: ज्ञान ज्योति कंप्यूटर केंद्र", workshop:"जैसे: रहमान सिलाई वर्कशॉप", teacher:"जैसे: शर्मा गणित कक्षा", ustad:"जैसे: रफ़ीक़ बढ़ईगीरी कक्षा" };
function bannerBoxDraw(box, reg, d){
  const r=d.request, cur=String(d.banner||"");
  let h='<div class="ct"><span>🏷️ बैनर का नाम</span></div>'+
    '<div class="cs" style="font-size:18px;font-weight:800">'+(cur?US(cur):'<span>अभी कोई बैनर-नाम नहीं है।</span>')+'</div>';
  if(r&&r.status==="pending") h+='<div class="cs"><span>⏳ नया नाम जाँच में है:</span> '+US(r.name)+'</div>';
  if(r&&r.status==="rejected") h+='<div class="cs" style="color:#B71C1C"><span>↩ यह नाम लौटाया गया:</span> '+US(r.name)+'</div><div class="cs"><span>लौटाने का कारण:</span> '+US(r.reason)+'</div>';
  if(!VIEW) h+='<div class="k9f" style="margin-top:8px"><label>नया बैनर-नाम (3 से 60 अक्षर)</label><input id="bnIn" type="text" maxlength="60" placeholder="'+esc(BN_ROLE[reg.role]||"")+'"></div>'+
    '<div class="k1foot"><button type="button" class="abtn k1b ok" data-bn="send"><span>📤 नया नाम जाँच के लिए भेजें</span></button></div>'+
    '<div class="note"><span>नया नाम ACS की जाँच के बाद ही लगेगा। तब तक पुराना नाम ही दिखेगा।</span></div>'+
    '<div class="note"><span>30 दिन में 3 बार तक नया नाम माँगा जा सकता है।</span></div>'+
    '<div class="msg" id="bnMsg"></div>';
  box.innerHTML=h;
}
async function bannerBox(reg){
  const old=$("bnBox"); if(old) old.remove();
  if(!BN_ROLE[String(reg.role||"")] || reg.status!=="approved" || !reg.regNo) return;
  const at=$("photoUpMsg")||$("pubName"); if(!at) return;
  const box=document.createElement("div"); box.id="bnBox"; box.className="k1call";
  box.innerHTML='<span class="note">…</span>'; at.insertAdjacentElement("afterend", box);
  const load=async()=>{ const d=((await httpsCallable(functions,"myBannerRequest")({ regNo:reg.regNo })).data)||{}; bannerBoxDraw(box, reg, d); };
  box.addEventListener("click", async function(ev){
    const b=ev.target&&ev.target.closest?ev.target.closest('[data-bn="send"]'):null; if(!b) return;
    const inp=$("bnIn"), v=String(inp?inp.value:"").trim(), say=(ok,t)=>{ const m=$("bnMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.textContent=t; } };
    if(v.length<3){ say(false,"नया नाम लिखें (कम से कम 3 अक्षर)।"); return; }
    b.disabled=true;
    try{ await httpsCallable(functions,"requestBannerName")({ regNo:reg.regNo, name:v }); await load(); say(true,"✅ नया नाम जाँच के लिए भेज दिया गया।"); }
    catch(e){ b.disabled=false; say(false,String((e&&e.message)||e)); }
  });
  try{ await load(); }catch(e){ box.innerHTML='<span class="note" style="color:#B71C1C">नहीं खुला: '+esc((e&&e.message)||e)+'</span>'; }
}
/* ═══ (v6.38, P-7b) live कक्षा का पट ("🎤 कक्षा-पट") ═══
   Founder (17-Nov-2026): online कक्षा में शिक्षक किसी 1 विद्यार्थी से सवाल पूछे, और बाक़ी सब विद्यार्थी देखें, चाहे लाखों हों।
   वीडियो YouTube पर ही; यह उसके साथ का पट है। server: class_server.js v2.5 (liveBoardState, raiseHand, listLiveHands,
   askLearner, answerLiveTurn, closeLiveTurn)। पट liveBoards/{courseId} से listener से पढ़ा जाता है (हर बदलाव पर हर विद्यार्थी
   का एक read); listener न चले, तो हर 15 सेकंड server से। Founder के देखने के मोड में सिर्फ़ पढ़ना (server से), कोई बटन नहीं।
   शिक्षक: हाथ उठाने वाले, ACS नंबर से एक विद्यार्थी को सवाल, "👏 शाबाश" या "✔ बंद करें"। विद्यार्थी: "✋ मुझसे पूछिए",
   और सवाल उसी से पूछा गया हो, तो उत्तर लिखने का खाना (सिर्फ़ उसी को)। हर हिंदी टुकड़ा अपने <span> में। */
const LIVEB = (function(){
  const ST = {};
  const call = (n, d) => httpsCallable(functions, n)(d).then(r => (r && r.data) || {});
  const sp = t => '<span>'+t+'</span>';
  const st = cid => (ST[cid] = ST[cid] || { role:"learner", open:false, res:null, hands:null, inp:{ reg:"", q:"", a:"" }, unsub:null, poll:null, hpoll:null, busy:false, msg:null });
  function btn(cid, role){ const s=ST[cid];
    return '<button type="button" class="abtn k1b ol" data-lb="toggle" data-id="'+esc(cid)+'" data-lbrole="'+role+'" aria-expanded="'+(s&&s.open?'true':'false')+'">'+sp(s&&s.open?'✖ कक्षा-पट बंद करें':'🎤 कक्षा-पट')+'</button> '; }
  function slot(cid){ const s=ST[cid], on=!!(s&&s.open); return '<div id="lbP-'+esc(cid)+'" class="'+(on?'k1pane lbp':'lbp')+'">'+(on?inner(cid):'')+'</div>'; }
  function paint(cid){ const el=document.getElementById("lbP-"+cid); if(!el) return; const on=!!(ST[cid]&&ST[cid].open);
    el.className=on?'k1pane lbp':'lbp'; el.innerHTML=on?inner(cid):'';
    document.querySelectorAll('[data-lb="toggle"][data-id="'+cid+'"]').forEach(b=>{ b.setAttribute("aria-expanded",on?"true":"false"); b.innerHTML=sp(on?'✖ कक्षा-पट बंद करें':'🎤 कक्षा-पट'); }); }
  function when(ms){ if(!ms) return "—"; const d=new Date(Number(ms)+5.5*3600000).toISOString(); return d.slice(8,10)+"-"+d.slice(5,7)+"-"+d.slice(0,4)+" "+d.slice(11,16); }
  function turnBox(cid, t){
    const s=ST[cid], teacher=s.role==="teacher", mine=!teacher&&s.res&&s.res.tok&&t.forTok===s.res.tok, id=' data-id="'+esc(cid)+'" data-t="'+esc(t.id)+'"';
    let h='<div class="k1call'+(t.status==="answered"?' gn':'')+'"><div class="ct">❓ '+US(t.question)+'</div>'+
      '<div class="cs">'+sp('सवाल किससे:')+' <b>'+US(t.name)+'</b>'+(mine?' '+sp('(आपसे)'):'')+'</div>'+
      (t.status==="answered"?'<div class="cs">💬 '+sp('उत्तर:')+' <b>'+US(t.answer)+'</b></div>':'<div class="cs">'+sp('⏳ उत्तर का इंतज़ार है।')+'</div>');
    if(mine&&t.status==="asked"&&!VIEW) h+='<div class="k9f" style="margin-top:8px"><label>'+sp('उत्तर लिखें (ज़्यादा से ज़्यादा 300 अक्षर)')+'</label>'+
      '<textarea data-lbin="a" data-id="'+esc(cid)+'" maxlength="300" rows="2">'+esc(s.inp.a)+'</textarea></div>'+
      '<div class="k1foot"><button type="button" class="abtn k1b ok" data-lb="ans"'+id+'>'+sp('📤 उत्तर भेजें')+'</button></div>';
    if(teacher&&!VIEW) h+='<div class="k1foot">'+(t.status==="answered"?'<button type="button" class="abtn k1b ok" data-lb="good"'+id+'>'+sp('👏 शाबाश कहकर बंद करें')+'</button> ':'')+
      '<button type="button" class="abtn k1b ol" data-lb="close"'+id+'>'+sp(t.status==="answered"?'✔ बंद करें':'✔ बंद करें (उत्तर नहीं आया)')+'</button></div>';
    return h+'</div>';
  }
  function inner(cid){
    const s=ST[cid], r=s.res, teacher=s.role==="teacher";
    let h='<div class="lbh">'+sp('🎤 कक्षा-पट')+(r&&r.live?' · '+sp('कक्षा')+' '+r.live.n:'')+'</div>'+
      '<div class="note">'+sp('शिक्षक किसी एक विद्यार्थी से सवाल पूछते हैं। सवाल और उत्तर कक्षा के सब विद्यार्थी देखते हैं।')+'</div>';
    if(!r) return h+'<div class="note">…</div>'+msgHtml(s);
    if(!r.live){ const nx=s.hands&&s.hands.next;
      return h+'<div class="k1call"><div class="ct">'+sp('कक्षा-पट कक्षा के समय ही खुलता है (कक्षा शुरू होने से 15 मिनट पहले से)।')+'</div>'+
        (nx?'<div class="cs">'+sp('अगली कक्षा:')+' '+sp('कक्षा')+' '+nx.n+' · '+when(nx.startMs)+'</div>':'')+'</div>'+msgHtml(s); }
    if(teacher){
      const H=s.hands||{ hands:[], total:0 };
      h+='<div class="r2" style="margin-top:8px">'+sp('✋ हाथ उठाए:')+' <b>'+(H.total||0)+'</b></div>';
      (H.hands||[]).slice(0,30).forEach(x=>{ h+='<div class="k1meta"><span class="mi">✋</span><span>'+US(x.name)+' · '+esc(x.regNo)+
        (VIEW?'':' <button type="button" class="abtn k1b ol" data-lb="pick" data-id="'+esc(cid)+'" data-reg="'+esc(x.regNo)+'">'+sp('❓ इनसे पूछें')+'</button>')+'</span></div>'; });
      if((H.hands||[]).length>30) h+='<div class="note">'+sp('पहले 30 हाथ दिख रहे हैं।')+'</div>';
      h+='<div class="k1foot"><button type="button" class="abtn k1b ol" data-lb="hands" data-id="'+esc(cid)+'">'+sp('🔄 हाथ फिर देखें')+'</button></div>';
      if(!VIEW) h+='<div class="k9grid" style="margin-top:8px"><div class="k9f"><label>'+sp('विद्यार्थी का ACS नंबर')+'</label>'+
        '<input data-lbin="reg" data-id="'+esc(cid)+'" type="text" maxlength="40" placeholder="ACS-ST-2026-XXXXXX" value="'+esc(s.inp.reg)+'"></div>'+
        '<div class="k9f k9full"><label>'+sp('सवाल (ज़्यादा से ज़्यादा 300 अक्षर)')+'</label><textarea data-lbin="q" data-id="'+esc(cid)+'" maxlength="300" rows="2">'+esc(s.inp.q)+'</textarea></div></div>'+
        '<div class="k1foot"><button type="button" class="abtn k1b ok" data-lb="ask" data-id="'+esc(cid)+'">'+sp('📢 सवाल पूछें')+'</button></div>'+
        '<div class="note">'+sp('किसी भी विद्यार्थी का ACS नंबर "👥 विद्यार्थी-सूची" में मिलता है।')+'</div>';
    } else if(!VIEW){
      h+='<div class="k1foot">'+(r.raised?'<button type="button" class="abtn k1b ol" data-lb="down" data-id="'+esc(cid)+'">'+sp('✋ हाथ नीचे करें')+'</button>'+' <span class="chip appr">'+sp('✋ आपका हाथ उठा है')+'</span>'
        :'<button type="button" class="abtn k1b ok" data-lb="hand" data-id="'+esc(cid)+'">'+sp('✋ मुझसे पूछिए')+'</button>')+'</div>';
    }
    const b=r.board||{}, past=b.past||[];
    if(b.turn) h+=turnBox(cid, b.turn); else h+='<div class="note">'+sp('अभी कोई सवाल खुला नहीं है।')+'</div>';
    if(past.length) h+='<details class="k1more"><summary>'+sp('इस कक्षा के पहले के सवाल')+' ('+past.length+')</summary><div>'+past.slice().reverse().map(p=>
      '<div class="lbpast"><div>❓ '+US(p.question)+'</div><div class="cs">👤 '+US(p.name)+' · '+(p.answer?'💬 '+US(p.answer):sp('उत्तर नहीं आया'))+(p.good?' · '+sp('👏 शाबाश'):'')+'</div></div>').join("")+'</div></details>';
    return h+msgHtml(s);
  }
  function msgHtml(s){ return s.msg?'<div class="msg '+(s.msg.ok?'ok':'err')+'">'+(s.msg.html||esc(s.msg.t))+'</div>':''; }
  function say(cid, ok, t){ st(cid).msg={ ok:ok, html:'<span>'+esc(t)+'</span>' }; paint(cid); }
  function stop(cid){ const s=ST[cid]; if(!s) return; if(s.unsub){ try{ s.unsub(); }catch(e){} s.unsub=null; } if(s.poll){ clearInterval(s.poll); s.poll=null; } if(s.hpoll){ clearInterval(s.hpoll); s.hpoll=null; } }
  async function refresh(cid){ const s=st(cid);
    s.res=await call("liveBoardState",{ courseId:cid });
    if(s.role==="teacher") s.hands=await call("listLiveHands",{ courseId:cid });
    paint(cid); }
  function listen(cid){ const s=st(cid); stop(cid);
    if(!s.open||!s.res||!s.res.live) return;
    const poll=()=>{ if(!s.poll) s.poll=setInterval(()=>{ if(!s.open){ stop(cid); return; } refresh(cid).catch(()=>{}); }, 15000); };
    if(s.role==="teacher"&&!VIEW) s.hpoll=setInterval(()=>{ if(!s.open) return; call("listLiveHands",{ courseId:cid }).then(h=>{ s.hands=h; paint(cid); }).catch(()=>{}); }, 20000);
    if(VIEW){ poll(); return; }
    try{ s.unsub=onSnapshot(doc(db,"liveBoards",cid), function(snap){
        const live=s.res&&s.res.live; if(!live) return;
        if(Date.now()>live.endMs){ refresh(cid).then(()=>listen(cid)).catch(()=>{}); return; }
        const d=snap&&snap.exists&&snap.exists()?snap.data():null;
        s.res.board=(d&&d.classNo===live.n)?{ classNo:d.classNo, turn:d.turn||null, past:d.past||[] }:{ classNo:live.n, turn:null, past:[] };
        paint(cid); }, function(){ s.unsub=null; poll(); });
    }catch(e){ s.unsub=null; poll(); }
  }
  async function toggle(cid, role){ const s=st(cid); s.role=role;
    if(s.open){ s.open=false; stop(cid); paint(cid); return; }
    s.open=true; s.msg=null; s.res=null; paint(cid);
    try{ await refresh(cid); listen(cid); }catch(e){ say(cid,false,String((e&&e.message)||e)); }
  }
  document.addEventListener("input", function(ev){ const t=ev.target; if(!t||!t.getAttribute) return; const k=t.getAttribute("data-lbin"); if(!k) return; st(t.getAttribute("data-id")||"").inp[k]=t.value; });
  document.addEventListener("click", async function(ev){
    const b=ev.target&&ev.target.closest?ev.target.closest("[data-lb]"):null; if(!b) return;
    const act=b.getAttribute("data-lb"), cid=b.getAttribute("data-id")||"", s=st(cid);
    if(act==="toggle"){ await toggle(cid, b.getAttribute("data-lbrole")||"learner"); return; }
    if(act==="pick"){ s.inp.reg=b.getAttribute("data-reg")||""; s.msg=null; paint(cid); const q=document.querySelector('#lbP-'+cid+' [data-lbin="q"]'); if(q) q.focus(); return; }
    if(s.busy) return; s.busy=true; b.disabled=true;
    try{
      if(act==="hands"){ s.hands=await call("listLiveHands",{ courseId:cid }); s.msg=null; paint(cid); }
      else if(act==="hand"||act==="down"){ await call("raiseHand",{ courseId:cid, down:act==="down" }); await refresh(cid); say(cid,true, act==="down"?"हाथ नीचे हो गया।":"✋ आपका हाथ उठ गया। शिक्षक आपसे पूछ सकते हैं।"); }
      else if(act==="ask"){
        const reg=String(s.inp.reg||"").trim(), q=String(s.inp.q||"").trim();
        if(!reg){ say(cid,false,"विद्यार्थी का ACS नंबर लिखें।"); return; }
        if(q.length<2){ say(cid,false,"सवाल लिखें।"); return; }
        const r=await call("askLearner",{ courseId:cid, regNo:reg, question:q }); s.inp.q=""; s.inp.reg="";
        await refresh(cid); s.msg={ ok:true, html:'<span>📢 सवाल पूछा गया:</span> <b>'+US(r.name||"")+'</b>' }; paint(cid); }
      else if(act==="ans"){
        const a=String(s.inp.a||"").trim(); if(a.length<2){ say(cid,false,"उत्तर लिखें।"); return; }
        await call("answerLiveTurn",{ courseId:cid, turnId:b.getAttribute("data-t")||"", answer:a }); s.inp.a="";
        await refresh(cid); say(cid,true,"✅ आपका उत्तर सबके सामने है।"); }
      else if(act==="good"||act==="close"){
        await call("closeLiveTurn",{ courseId:cid, turnId:b.getAttribute("data-t")||"", good:act==="good" });
        await refresh(cid); say(cid,true, act==="good"?"👏 शाबाश कहकर सवाल बंद हुआ।":"✔ सवाल बंद हुआ।"); }
    }catch(e){ say(cid,false,String((e&&e.message)||e)); }
    finally{ s.busy=false; b.disabled=false; }
  });
  return { btn:btn, slot:slot, _st:ST };
})();
function fillPubCard(name, photoUrl, desigLabel, area, district, state){
  setTxt("pubName",  name || "—");
  setTxt("pubDesig", desigLabel || "—");
  setTxt("pubArea",  area || "—");
  setTxt("pubDist",  district || "—");
  setTxt("pubState", state || "—");
  const im=$("pPhoto");
  /* (v4.6, 20-Jul-2026) ✔-बचाव: लगे हुए बैज-निशान को फ़ोटो-load कभी न मिटाए —
     पहले false भेजने से देर-से-आई फ़ोटो हरा ✔ हटा देती थी (cache-दौड़ दोष)। */
  const keepTick=()=>!!document.getElementById("pubBadgeTick");
  if(photoUrl && im){
    im.onload=()=>{ im.style.display="block"; const fb=$("pPhotoFb"); if(fb) fb.style.display="none"; ensurePhotoDecor(keepTick()); };
    im.onerror=()=>{ im.style.display="none"; const fb=$("pPhotoFb"); if(fb) fb.style.display="flex"; ensurePhotoDecor(keepTick()); };
    im.src=photoUrl;
  }
  ensurePhotoDecor(keepTick());
  perfFill();
}
/* (29-Jul K4, Founder-आदेश) फ़ोटो-स्विच चालू: फ़ाइल → canvas-छोटा (~500px) →
   server-function updateProfilePhoto। प्रशिक्षु का अपना कार्ड ⇒ फ़ोटो तुरंत बदले;
   सेवा-भूमिका पर DP-नीति यथावत — नया फ़ोटो जाँच के बाद ही public (v1.8-ख3)। */
document.addEventListener("click", function(ev){
  if(!ev.target.closest("#photoUpBtn")) return;
  const fi=$("photoUpFile"); if(fi) fi.click();
});
document.addEventListener("change", async function(ev){
  if(!ev.target || ev.target.id!=="photoUpFile") return;
  const f=ev.target.files && ev.target.files[0]; if(!f) return;
  const msg=$("photoUpMsg");
  function say(t,ok){ if(msg){ msg.style.color = ok?"var(--green)":"#B71C1C"; msg.textContent=t; } }
  say("⏳ फ़ोटो छोटा करके भेजा जा रहा है…", true);
  try{
    const img=new Image();
    const url=URL.createObjectURL(f);
    await new Promise((res,rej)=>{ img.onload=res; img.onerror=rej; img.src=url; });
    const M=500, r=Math.min(1, M/Math.max(img.width,img.height));
    const cv=document.createElement("canvas");
    cv.width=Math.round(img.width*r); cv.height=Math.round(img.height*r);
    cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
    URL.revokeObjectURL(url);
    const b64=cv.toDataURL("image/jpeg",0.85).split(",")[1];
    const out=await httpsCallable(functions,"updateProfilePhoto")({ photo_b64:b64 });
    const d=(out&&out.data)||{};
    if(d.liveNow && d.url){
      const im=$("pPhoto"); if(im){ im.src=d.url; im.style.display="block"; const fb=$("pPhotoFb"); if(fb) fb.style.display="none"; }
      say("✅ नया फ़ोटो लग गया!", true);
    } else {
      say("✅ फ़ोटो पहुँच गया — जाँच के बाद कार्ड पर लगेगा; तब तक पुराना ही दिखेगा।", true);
    }
  }catch(e){ say("नहीं भेज पाए: "+((e&&e.message)||e), false); }
});
/* (30-Jul सुधार-4, Founder बिंदु-3) पढ़ाई-प्रगति की server-सच्चाई — "मशीन बदल
   जाए, ग्राफ न बदले"। एक बार प्रति-boot: local∪server → server (union), जवाब
   local में भी। function deploy न हो/offline = local से (चुपचाप, कभी न अटके)।
   नोट: read/days के मान 1 पर सामान्यीकृत (गिनती key-आधारित ही थी)। */
/* (v5.7.1) कोर्स-घर पथ: url से index.html/फ़ाइल-नाम हटाकर folder/ — गिनती
   exact-startsWith से (prefix-regex 3-स्तरीय पथों पर ग़लत कटता था)। */
function crsHome(u){ u=String(u||""); if(!u) return "";
  u=u.split("#")[0].split("?")[0];
  if(u.charAt(u.length-1)!=="/") u=u.slice(0,u.lastIndexOf("/")+1);
  return u; }
function cntRead(read,u){ const h=crsHome(u); if(!h) return 0;
  let n=0; for(const k in read){ if(String(k).indexOf(h)===0) n++; } return n; }
/* (v5.8) कोर्स पर बिताया समय = खाते का योग + अभी का बिना-भेजा हिस्सा */
function courseTimeSec(u){
  const h=crsHome(u); if(!h) return 0;
  let srv=0,loc=0,sent=0;
  try{ srv=Number((JSON.parse(localStorage.getItem("acs_time_srv")||"{}"))[h])||0; }catch(e){}
  try{ const d=JSON.parse(localStorage.getItem("acs_learn_progress")||"{}"); loc=Number(((d&&d.time)||{})[h])||0; }catch(e){}
  try{ sent=Number((JSON.parse(localStorage.getItem("acs_time_sent")||"{}"))[h])||0; }catch(e){}
  return srv+Math.max(0,loc-sent);
}
function fmtMinHi(s){ s=Math.max(0,Math.floor(Number(s)||0));
  if(s<60) return "1 मि से कम";
  const m=Math.round(s/60); if(m<60) return m+" मि";
  return Math.floor(m/60)+" घं "+(m%60)+" मि"; }
let LP_SYNC=null;
function syncLearnProgress(){
  if(LP_SYNC) return LP_SYNC;
  LP_SYNC=(async ()=>{
    let d={}; try{ d=JSON.parse(localStorage.getItem("acs_learn_progress")||"{}"); }catch(e){}
    const read=Object.keys(d.read||{}), days=Object.keys(d.days||{});
    /* (v5.7) ➕-जुड़ाव भी खाते में — id+जुड़ने-तारीख़ */
    let E0={}; try{ E0=JSON.parse(localStorage.getItem("acs_my_courses")||"{}"); }catch(e){}
    const enr=Object.keys(E0).slice(0,300).map(k=>({id:k, at:(E0[k]&&E0[k].at)||Date.now()}));
    /* (v5.8) समय-delta — पिछली-भेजी के बाद का नया समय ही जाए (दोहरा-जोड़ रोक) */
    let SENT={}; try{ SENT=JSON.parse(localStorage.getItem("acs_time_sent")||"{}"); }catch(e){}
    const TL=d.time||{}, timeAdd={};
    Object.keys(TL).slice(0,50).forEach(k=>{
      const dv=Math.floor((Number(TL[k])||0)-(Number(SENT[k])||0));
      if(dv>0) timeAdd[k]=dv; });
    try{
      const r=await Promise.race([
        httpsCallable(functions,"syncLearnProgress")({read:read,days:days,enr:enr,timeAdd:timeAdd}),
        new Promise(function(_,rj){ setTimeout(function(){ rj(new Error("समय-सीमा")); },8000); })
      ]);
      const x=(r&&r.data)||{};
      if(x.ok && Array.isArray(x.read)){
        const nr={},nd={}; x.read.forEach(u=>{nr[u]=1;}); (x.days||[]).forEach(u=>{nd[u]=1;});
        const out={read:nr,days:nd,time:TL};   /* (v5.8) घड़ी-योग मिटे नहीं */
        try{ localStorage.setItem("acs_learn_progress",JSON.stringify(out)); }catch(e){}
        /* (v5.8) खाते का समय-योग + भेजा-बहीखाता */
        if(x.time && typeof x.time==="object" && !Array.isArray(x.time)){
          try{ localStorage.setItem("acs_time_srv",JSON.stringify(x.time)); }catch(e){}
          const ns={}; Object.keys(TL).forEach(k=>{ ns[k]=Number(TL[k])||0; });
          try{ localStorage.setItem("acs_time_sent",JSON.stringify(ns)); }catch(e){}
        }
        /* (v5.7) खाते की ➕-सूची local में — पुराना server enr न दे तो local यथावत */
        if(x.enr && typeof x.enr==="object" && !Array.isArray(x.enr)){
          try{
            const ne={}; Object.keys(x.enr).slice(0,300).forEach(k=>{ ne[k]={at:Number(x.enr[k])||Date.now()}; });
            localStorage.setItem("acs_my_courses",JSON.stringify(ne));
          }catch(e){}
        }
        return {srv:true,d:out};
      }
    }catch(e){}
    return {srv:false,d:{read:d.read||{},days:d.days||{}}};
  })();
  return LP_SYNC;
}
/* (30-Jul होल-2) courses_data.js का एक-दरवाज़ा loader — top-level const वाली
   फ़ाइल दो script-tag से load हो तो दूसरा re-declare पर मरता है; पूरा dashboard
   अब इसी एक दरवाज़े से data माँगे (एक चीज़ = एक जगह)। in-flight माँगें क़तार में। */
let CRSDATA_CBS=null;
function ensureCoursesData(cb){
  if(typeof SELF_EMP_COURSES!=="undefined"){ try{cb(true);}catch(e){} return; }
  if(CRSDATA_CBS){ CRSDATA_CBS.push(cb); return; }
  CRSDATA_CBS=[cb];
  const sc=document.createElement("script"); sc.src="/assets/courses_data.js";
  sc.onload=function(){ const L=CRSDATA_CBS||[]; CRSDATA_CBS=null; L.forEach(f=>{ try{f(true);}catch(e){} }); };
  sc.onerror=function(){ const L=CRSDATA_CBS||[]; CRSDATA_CBS=null; L.forEach(f=>{ try{f(false);}catch(e){} }); };
  document.body.appendChild(sc);
}
/* (30-Jul होल-2, Founder) कोर्स रजिस्टर्ड / पूरे — गिनती वही जो "मेरे कोर्स"
   पैनल की (➕ से जुड़े + पाठ-खुले कोर्स; पूरे = सब पाठ पढ़े) — एक चीज़ = एक हिसाब। */
function perfCourseStats(){
  ensureCoursesData(function(ok){
    if(!ok){ setTxt("perfCrsReg","—"); setTxt("perfCrsDone","—"); return; }
    syncLearnProgress().then(function(sp){ try{
      const L=[(typeof SELF_EMP_COURSES!=="undefined")?SELF_EMP_COURSES:[],
               (typeof PRIVATE_JOB_COURSES!=="undefined")?PRIVATE_JOB_COURSES:[],
               (typeof LOCAL_JOB_COURSES!=="undefined")?LOCAL_JOB_COURSES:[],
               (typeof GOVT_JOB_COURSES!=="undefined")?GOVT_JOB_COURSES:[]];
      let E={}; try{ E=JSON.parse(localStorage.getItem("acs_my_courses")||"{}"); }catch(e){}
      const read=(sp.d&&sp.d.read)||{};
      let reg=0, done=0;
      L.forEach(arr=>(arr||[]).forEach(c=>{
        if(!c) return;
        const started=cntRead(read,c.url);   /* (v5.7.1) exact-मिलान */
        if(E[c.id]||started){ reg++; const t=Number(c.lessons)||0; if(t&&started>=t) done++; }
      }));
      setTxt("perfCrsReg",String(reg)); setTxt("perfCrsDone",String(done));
    }catch(e){} });
  });
}
/* (29-Jul) ⚡ परफ़ॉर्मेंस-परत — पाठ-गिनती · लगातार-दिन · कोर्स-आँकड़े device-local;
   रुचि-दिशा: पहले device, फिर खाता (server) जीतता है (30-Jul होल-1) · बैज-स्थिति */
function perfFill(){
  try{
    /* (30-Jul Founder-सुधार-2) कार्ड पर सिर्फ़ 3 बक्से — कोर्स रजिस्टर्ड/पूरे + बैज।
       पाठ-गिनती/लगातार-दिन/रुचि-दिशा का ब्योरा "📈 मेरी प्रगति" व टेस्ट-पन्ने पर;
       खाता-नतीजा (server) इंजन यथावत जीवित — यहाँ सिर्फ़ प्रदर्शन हटा। */
    perfCourseStats();   /* कोर्स रजिस्टर्ड / पूरे */
    if(BADGE_INFO){ applyBadgePerf(); }
    else{
      let g=null; try{ g=JSON.parse(localStorage.getItem("acs_apt_gate_v1")||"null"); }catch(e){}
      setTxt("perfBadge", (g && g.until>Date.now()) ? "सक्रिय ✅" : "—");
    }
  }catch(e){}
}

/* ═══ काम-सूची इंजन (v3.1) — पैनल click-पर, data आलसी-load ═══ */
window.toggleSide = function(){
  document.getElementById("sideNav").classList.toggle("open");
  document.getElementById("sideVeil").classList.toggle("open");
};
const LAZY = {}; /* team-mode अपनी entries नीचे (team-only block में) भरता है */
/* v4.0.1 (15-Jul-2026): guard-block व engines-block अलग scope थे — guardTeam का
   CAN_FINAL/MYDESIG भरना strict-mode ReferenceError देता था ("जाँच हो रही है" पर
   अटकना)। साझा state अब यहाँ — दोनों block एक ही घर पढ़ें-लिखें। */
let CAN_FINAL = false;
let MYDESIG = "";
/* (v6.17.0) प्रमाणपत्र पर छपने वाला नाम: रिश्ते के लेबल (विद्यार्थी का अपना चुनाव; "S/o" या "D/o" कभी नहीं)। module के ऊपर, ताकि हर काम को पहले से मिलें */
const CERT_REL_HI={father:"पिता का नाम :", mother:"माता का नाम :", guardian:"अभिभावक का नाम :"};
const CERT_REL_EN={father:"Father's name:", mother:"Mother's name:", guardian:"Guardian's name:"};
let EXT_REG = null;   /* (काम-11+) बाहरी-boot का reg — बैज/खाता-बही इंजन के लिए (साझा-scope नियम) */
let OM_OPEN = null;   /* (P-6b) "✉️ संदेश" की बातचीत खोलने का दरवाज़ा: om-block भरता है, oc-block और ol-block बुलाते हैं (साझा-scope नियम) */
/* v4.3 dual-नियम: team-block के पाँच पैनल — external-boot पर काम-सूची से बाहर */
const TEAM_PANEL_IDS = ["pnl-apps","pnl-exo","pnl-team","pnl-tasks","pnl-reports","pnl-badgeq","pnl-sevaq","pnl-abandon","pnl-ocq","pnl-ghar","pnl-xface","pnl-nvq"]; /* E1: nav-whitelist नियम — नया team-पैनल = id यहाँ भी */
/* (30-Jul सुधार-3) मिले-जुले पैनल: A खुले तो B के आलसी-इंजन भी चलें —
   B का panel-वर्ग गया पर id/इंजन जीवित (generator applyStudentMerges)। */
const MERGED_LAZY = { "pnl-status": ["pnl-badge"], "pnl-pay": ["pnl-ledger"] };
/* ⚠️ nav-whitelist नियम (19-Jul सीख): नया team-पैनल जोड़ो तो उसका id ऊपर की सूची में भी —
   वरना पेज में होते हुए भी काम-सूची से छँट जाएगा (badgeq-प्रकरण, Founder ने Notepad से पकड़ा)। */
function initNav(boot){
  const nav=$("sideNav"); nav.innerHTML="";
  document.querySelectorAll(".panel").forEach(p=>{
    /* वाणी सार्वभौम — किसी भी boot में कभी न छँटे */
    if(p.id!=="pnl-vani" && p.id!=="pnl-roop"){
      if(boot==="ext" && TEAM_PANEL_IDS.indexOf(p.id)>-1) return;
      if(boot==="team" && p.id!=="pnl-profile" && TEAM_PANEL_IDS.indexOf(p.id)===-1) return;
    }
    const b=document.createElement("button");
    b.className="si"; b.textContent=p.getAttribute("data-nav")||p.id;
    b.setAttribute("data-go",p.id);
    b.addEventListener("click",()=>navGo(p.id));
    nav.appendChild(b);
  });
  roopBoot();
  navGo("pnl-profile");
}
function navGo(id){
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("on",p.id===id));
  document.querySelectorAll(".side .si").forEach(b=>b.classList.toggle("on",b.getAttribute("data-go")===id));
  const nv=$("sideNav"); if(nv.classList.contains("open")) window.toggleSide();
  window.scrollTo(0,0);
  const fn=LAZY[id]; if(typeof fn==="function") fn();
  (MERGED_LAZY[id]||[]).forEach(x=>{ const g=LAZY[x]; if(typeof g==="function") g(); });
}

/* ═══ (design D-1 · 18-Nov-2026) "मेरा रूप": हर उपयोगकर्ता अपना पैनल अपने हिसाब से रखे ═══
   पैनल का रंग, बटन का रंग और आकार, काम-सूची में क्या दिखे, ऊपर की पट्टी के बटन।
   पसंद इसी फ़ोन या computer में (localStorage) रहती है: server पर कुछ नहीं जाता।
   रंग चुनी हुई सूची से ही: हर रंग पर सफ़ेद अक्षर साफ़ पढ़े जाते हैं (जाँचा हुआ)।
   देखने के मोड में घर का मूल रूप ही दिखता है और कुछ सहेजा नहीं जाता। */
const ROOP_KEY="acs_roop_v1", ROOP_MAXPIN=6;
const ROOP_PC=[ {k:"",n:"नीला",a:"#0B1F3A",b:"#1565C0"}, {k:"g",n:"हरा",a:"#0F3B22",b:"#2E7D32"}, {k:"p",n:"बैंगनी",a:"#2A1B4D",b:"#5E35B1"},
  {k:"m",n:"गहरा लाल",a:"#4A1220",b:"#AD1457"}, {k:"t",n:"समुद्री हरा",a:"#06343A",b:"#00796B"}, {k:"s",n:"स्लेटी",a:"#1F2A33",b:"#455A64"} ];
const ROOP_BC=[ {k:"",n:"नीला",c:"#1565C0"}, {k:"g",n:"हरा",c:"#2E7D32"}, {k:"p",n:"बैंगनी",c:"#5E35B1"}, {k:"m",n:"गहरा लाल",c:"#AD1457"},
  {k:"t",n:"समुद्री हरा",c:"#00796B"}, {k:"o",n:"नारंगी",c:"#BF360C"}, {k:"s",n:"स्लेटी",c:"#455A64"} ];
const ROOP_BZ=[ {k:"s",n:"छोटा",f:"16px",h:"44px"}, {k:"",n:"सामान्य",f:"18px",h:"48px"}, {k:"l",n:"बड़ा",f:"21px",h:"56px"} ];
const ROOP_LOCK={ "pnl-profile":1, "pnl-roop":1, "pnl-help":1, "pnl-rules":1 };   /* ये पैनल काम-सूची से कभी नहीं छिपते */
const ROOP_HOME=(window.ACS_DASH&&window.ACS_DASH.home)||location.pathname;
let ROOP_UID="";
function roopAll(){ try{ const a=JSON.parse(localStorage.getItem(ROOP_KEY)||"{}"); return (a&&typeof a==="object")?a:{}; }catch(e){ return {}; } }
function roopGet(){
  const a=(!VIEW&&ROOP_UID&&roopAll()[ROOP_UID])||{}, L=x=>Array.isArray(x)?x.filter(y=>typeof y==="string"):[];
  return { pc:String(a.pc||""), bc:String(a.bc||""), bz:String(a.bz||""), hide:L(a.hide&&a.hide[ROOP_HOME]), pins:L(a.pins&&a.pins[ROOP_HOME]) };
}
function roopSave(r){
  if(VIEW||!ROOP_UID) return false;
  try{ const all=roopAll(), a=all[ROOP_UID]||{};
    a.pc=r.pc; a.bc=r.bc; a.bz=r.bz; a.hide=a.hide||{}; a.pins=a.pins||{}; a.hide[ROOP_HOME]=r.hide; a.pins[ROOP_HOME]=r.pins;
    all[ROOP_UID]=a; localStorage.setItem(ROOP_KEY, JSON.stringify(all)); return true;
  }catch(e){ return false; }
}
function roopNavIds(){ return Array.prototype.map.call(document.querySelectorAll("#sideNav .si"), b=>b.getAttribute("data-go")); }
function roopLabel(id){ const p=document.getElementById(id); return (p&&p.getAttribute("data-nav"))||id; }
function roopApply(){
  const r=roopGet(), st=document.documentElement.style, pick=(L,k)=>L.filter(x=>x.k===k)[0]||L.filter(x=>x.k==="")[0];
  const pc=pick(ROOP_PC,r.pc), bc=pick(ROOP_BC,r.bc), bz=pick(ROOP_BZ,r.bz);
  if(pc.k){ st.setProperty("--navy",pc.a); st.setProperty("--hd2",pc.b); } else { st.removeProperty("--navy"); st.removeProperty("--hd2"); }
  if(bc.k) st.setProperty("--blue",bc.c); else st.removeProperty("--blue");
  if(bz.k){ st.setProperty("--bfs",bz.f); st.setProperty("--bh",bz.h); } else { st.removeProperty("--bfs"); st.removeProperty("--bh"); }
  document.querySelectorAll("#sideNav .si").forEach(b=>{ const id=b.getAttribute("data-go"); b.classList.toggle("rhide", r.hide.indexOf(id)>-1 && !ROOP_LOCK[id]); });
  const bar=$("roopBar"), ids=roopNavIds();
  if(bar){ bar.innerHTML="";
    r.pins.filter(id=>ids.indexOf(id)>-1).slice(0,ROOP_MAXPIN).forEach(id=>{
      const t=document.createElement("button"); t.type="button"; t.className="rpin"; t.textContent=roopLabel(id);
      t.addEventListener("click",()=>navGo(id)); bar.appendChild(t); });
    bar.classList.toggle("on", bar.children.length>0); }
}
function roopSay(ok,t){ const m=$("roopMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.textContent=t; } }
function roopDraw(){
  const box=$("roopBox"); if(!box) return;
  const r=roopGet(), ids=roopNavIds();
  const sw=(kind,L,cur)=>'<div class="rsw">'+L.map(x=>'<button type="button" class="rswb'+(x.k===cur?' on':'')+'" data-roop="'+kind+'" data-v="'+x.k+'" aria-pressed="'+(x.k===cur)+'">'+
    '<i style="background:'+(x.c||('linear-gradient(135deg,'+x.a+','+x.b+')'))+'"></i><span>'+x.n+'</span></button>').join("")+'</div>';
  let h=VIEW?'<div class="note">देखने के मोड में रूप नहीं बदला जाता। यहाँ घर का मूल रूप दिखता है।</div>':'';
  h+='<div class="rsec"><div class="rh">1. पैनल का रंग</div>'+sw("pc",ROOP_PC,r.pc)+'</div>'+
     '<div class="rsec"><div class="rh">2. बटन का रंग</div>'+sw("bc",ROOP_BC,r.bc)+'</div>'+
     '<div class="rsec"><div class="rh">3. बटन का आकार</div><div class="rseg">'+ROOP_BZ.map(x=>'<button type="button" class="rsg'+(x.k===r.bz?' on':'')+'" data-roop="bz" data-v="'+x.k+'" aria-pressed="'+(x.k===r.bz)+'">'+x.n+'</button>').join("")+'</div>'+
     '<div class="rtry"><button type="button" class="abtn k1n">नमूना बटन</button></div></div>'+
     '<div class="rsec"><div class="rh">4. काम-सूची और ऊपर की पट्टी</div>'+
     '<div class="pd">जो पैनल आप नहीं चलाते, उसे काम-सूची से छिपा दें।</div><div class="pd">जो पैनल रोज़ चलाते हैं, उसका बटन ऊपर की पट्टी में जोड़ लें (ज़्यादा से ज़्यादा 6)।</div>';
  ids.forEach(id=>{ const hid=r.hide.indexOf(id)>-1&&!ROOP_LOCK[id], pin=r.pins.indexOf(id)>-1;
    h+='<div class="rrow"><div class="rn">'+esc(roopLabel(id))+'</div><div class="rb">'+
      (ROOP_LOCK[id]?'<span class="rlk">🔒 हमेशा दिखता है</span>'
        :'<button type="button" class="rtg'+(hid?'':' on')+'" data-roop="hide" data-v="'+id+'" aria-pressed="'+(!hid)+'">'+(hid?'🚫 छिपा है':'👁 दिखता है')+'</button>')+
      '<button type="button" class="rtg'+(pin?' on':'')+'" data-roop="pin" data-v="'+id+'" aria-pressed="'+pin+'">'+(pin?'📌 ऊपर है':'➕ ऊपर जोड़ें')+'</button></div></div>'; });
  h+='</div><div class="rsec"><button type="button" class="abtn ol" data-roop="reset">↩ सब पहले जैसा करें</button></div>';
  box.innerHTML=h;
}
function roopBoot(){
  ROOP_UID=(auth.currentUser&&auth.currentUser["uid"])||"";
  const tb=$("tbRoop"); if(tb) tb.style.display="";
  LAZY["pnl-roop"]=roopDraw;
  roopApply();
}
window.openRoop=function(){ if(document.querySelector("#sideNav .si")) navGo("pnl-roop"); };
document.addEventListener("click", function(ev){
  const b=ev.target&&ev.target.closest&&ev.target.closest("[data-roop]"); if(!b) return;
  if(VIEW){ roopSay(false,"देखने के मोड में यह काम नहीं होता"); return; }
  const kind=b.getAttribute("data-roop"), v=b.getAttribute("data-v")||"", r=roopGet();
  if(kind==="pc"||kind==="bc"||kind==="bz") r[kind]=v;
  else if(kind==="hide"){ if(ROOP_LOCK[v]) return; const i=r.hide.indexOf(v); if(i>-1) r.hide.splice(i,1); else r.hide.push(v); }
  else if(kind==="pin"){ const j=r.pins.indexOf(v);
    if(j>-1) r.pins.splice(j,1);
    else { const live=roopNavIds(); r.pins=r.pins.filter(x=>live.indexOf(x)>-1);
      if(r.pins.length>=ROOP_MAXPIN){ roopSay(false,"ऊपर की पट्टी में 6 से ज़्यादा बटन नहीं जुड़ते।"); return; } r.pins.push(v); } }
  else if(kind==="reset"){ if(!confirm("आपकी सब पसंद हटाकर पहले जैसा रूप करें?")) return; r.pc=""; r.bc=""; r.bz=""; r.hide=[]; r.pins=[]; }
  else return;
  if(!roopSave(r)){ roopSay(false,"यह पसंद इस फ़ोन में सहेजी नहीं जा सकी।"); return; }
  roopApply(); roopDraw(); roopSay(true, kind==="reset"?"↩ रूप पहले जैसा हो गया।":"✔ आपकी पसंद सहेज ली गई।");
});

/* ═══ पहरा (display-gate) — MODE से शाखा ═══ */
let BOOTED = false;
onAuthStateChanged(auth, async (user)=>{
  if(!user){ location.href="/dashboard/index.html"; return; }
  if(BOOTED) return; BOOTED = true;
  /* (v6.53.0) session पहले: पुष्टि होने तक न कुछ पढ़ा जाता है, न दिखता है (पर्दा/परदा startSessionWatch में) */
  startSessionWatch(user);
  await SS_READY;
  try{
    if(MODE==="external"){ await guardExternal(user); return; }
    await guardTeam(user);
  } finally { modeKnown(); if(!VIEW && !NZ) addRoleBar(user); }
});

/* (v6.50.0, 05-Dec-2026, Google Join v1.1) पैनल में सबसे ऊपर "मेरी भूमिका" का dropdown।
   Founder: "पैनल पर अभी वाले सभी बटन dropdown में, एक बार जो भूमिका सेट करेगा, वही सेव हो जाए।"
   बदलते ही server googleSetRole (functions/google_join.js): भूमिका सेव (अगली बार लॉगिन पर वही पैनल)।
   सीखने वाली भूमिका: रजिस्ट्रेशन (न हो तो तुरंत), फिर उसका पैनल। शिक्षक, केंद्र, टीम जैसी भूमिका का रजिस्ट्रेशन न हो:
   उसका आवेदन-फ़ॉर्म (join.html?role=…), क्योंकि वहाँ दस्तावेज़ और जाँच ज़रूरी है।
   सिर्फ़ Google से आए यूजर को (server भी सिर्फ़ Google-खाते की बात मानता है); Founder के देखने वाले मोड में नहीं। */
const RB_T = {
  lbl: "मेरी भूमिका:",
  g1: "सीखने वाले", g2: "सेवा देने वाले", g3: "ACS टीम",
  save: "आपकी भूमिका सेव हो रही है। कृपया रुकें।",
  apply: "इस भूमिका का आवेदन-फ़ॉर्म खुल रहा है। कृपया रुकें।",
  other: "यह ईमेल इस भूमिका में किसी दूसरे खाते से जुड़ा है। ACS से संपर्क करें।",
  net: "इंटरनेट ठीक से नहीं चल रहा। थोड़ी देर बाद दोबारा कोशिश करें।",
  later: "अभी हमारी तरफ़ से दिक़्क़त है। थोड़ी देर बाद दोबारा कोशिश करें।",
  relog: "कृपया एक बार बाहर निकलकर दोबारा लॉगिन करें।",
  gen: "कुछ गड़बड़ हुई। दोबारा कोशिश करें।",
  closed: "इस भूमिका का आपका पुराना रजिस्ट्रेशन बंद है। ACS से संपर्क करें।",
  mism: "आपके रजिस्ट्रेशन में गड़बड़ी है। ACS से संपर्क करें।",
  cons: "नई भूमिका चुनने का अर्थ है कि आप ACS का नियम-पत्र मानते हैं।",
  rules: "📜 नियम-पत्र पढ़ें"
};
const RB_LEARN = ["student","jobseeker","entrepreneur"];
function rbCurrent(){
  const keys = MXC.map(c=>c.key), all = (CFG.allowed||[]).concat(CFG.extRoles||[]);
  for(const k of all) if(k!=="team" && keys.indexOf(k)>-1) return k;
  return MODE==="team" ? "team" : "";
}
function rbErr(e){
  const r = e && e.details && e.details.reason, c = String((e && e.code) || "");
  if(r==="otherAccount") return RB_T.other;
  if(r==="regClosed") return RB_T.closed;
  if(r==="regMismatch") return RB_T.mism;
  if(r==="notMember"||r==="googleOnly"||r==="login"||r==="session") return RB_T.relog;
  if(r==="rulesUnavailable"||r==="busy"||r==="internal"||r==="notOpen"||r==="notReady") return RB_T.later;
  if(/unavailable|network|deadline/.test(c)) return RB_T.net;
  return RB_T.gen;
}
/* सीखने वाली भूमिका: सीधे उसका पैनल। बाक़ी (शिक्षक, केंद्र, टीम ...): लॉगिन-पन्ने से होकर (वहीं Email-OTP, पुराने नियम जैसा) */
function rbGo(role){
  if(RB_LEARN.indexOf(role)>-1){ const c=MXC.find(x=>x.key===role); location.href=(c&&c.dashboard)||"/dashboard/"; return; }
  location.href="/dashboard/?go=1&sw=1";
}
function addRoleBar(user){
  try{
    if(document.getElementById("rbBar")) return;
    const g=(user&&user.providerData||[]).some(function(p){ return p&&p.providerId==="google.com"; });
    if(!g) return;
    const tb=document.querySelector(".topbar"); if(!tb) return;
    if(!document.getElementById("rbCss")){
      const st=document.createElement("style"); st.id="rbCss";
      st.textContent=".rbBar{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;background:#FFF8E1;border-bottom:2px solid var(--gold,#F9A825);padding:8px 12px;font-size:16px}"
        +".rbBar label{font-weight:800;color:var(--navy,#0B1F3A)}"
        +".rbBar select{font:inherit;font-size:17px;padding:7px 10px;border:2px solid var(--blue,#1565C0);border-radius:9px;background:#fff;max-width:100%}"
        +".rbCons{width:100%;text-align:center;font-size:16px;line-height:1.6;color:var(--navy,#0B1F3A)}.rbCons a{color:var(--blue,#1565C0);font-weight:700}"
        +".rbMsg{display:none;width:100%;text-align:center;font-weight:700;line-height:1.6}.rbMsg.ok{color:var(--green,#2E7D32)}.rbMsg.bad{color:#B71C1C}";
      document.head.appendChild(st);
    }
    const bar=document.createElement("div"); bar.id="rbBar"; bar.className="rbBar";
    const lb=document.createElement("label"); lb.setAttribute("for","rbSel"); lb.textContent=RB_T.lbl;
    const sel=document.createElement("select"); sel.id="rbSel";
    const msg=document.createElement("div"); msg.id="rbMsg"; msg.className="rbMsg"; msg.setAttribute("role","status"); msg.setAttribute("aria-live","polite");
    const groups=[[RB_T.g1, MXC.filter(c=>RB_LEARN.indexOf(c.key)>-1)],
                  [RB_T.g2, MXC.filter(c=>RB_LEARN.indexOf(c.key)<0 && c.key!=="team")],
                  [RB_T.g3, MXC.filter(c=>c.key==="team")]];
    groups.forEach(function(gr){
      if(!gr[1].length) return;
      const og=document.createElement("optgroup"); og.label=gr[0];
      gr[1].forEach(function(c){ const o=document.createElement("option"); o.value=c.key; o.textContent=c.public_label||c.label||c.key; og.appendChild(o); });
      sel.appendChild(og);
    });
    const cur=rbCurrent();
    if(cur && sel.querySelector('option[value="'+cur+'"]')) sel.value=cur;
    else { const o=document.createElement("option"); o.value=""; o.textContent="भूमिका चुनें"; sel.insertBefore(o, sel.firstChild); sel.value=""; }
    function say(t,ok){ msg.textContent=t||""; msg.className="rbMsg"+(t?(ok?" ok":" bad"):""); msg.style.display=t?"block":"none"; }
    sel.onchange=async function(){
      const role=String(sel.value||"");   /* बदलते समय की भूमिका */
      if(!role || role===cur) return;
      sel.disabled=true; say(RB_T.save,true);
      try{
        let sid=""; try{ sid=localStorage.getItem("acs_sid")||""; }catch(_e){}
        const r=await fbCallable(functions,"googleSetRole")({ role: role, consent: true, ui: "panel", sid: sid });
        const d=(r&&r.data)||{};
        if(d.apply){ say(RB_T.apply,true); location.href="/join.html?role="+encodeURIComponent(role); return; }
        rbGo(d.role||role);
      }catch(e){
        say(rbErr(e),false);
        if(cur) sel.value=cur;
        sel.disabled=false;
      }
    };
    const cons=document.createElement("div"); cons.className="rbCons";
    const ct=document.createElement("span"); ct.textContent=RB_T.cons;
    const ca=document.createElement("a"); ca.href="/rules-consent-learner.html"; ca.setAttribute("data-href-en","/en/rules-consent-learner.html");
    ca.target="_blank"; ca.rel="noopener"; ca.textContent=RB_T.rules;
    cons.appendChild(ct); cons.appendChild(document.createTextNode(" ")); cons.appendChild(ca);
    bar.appendChild(lb); bar.appendChild(sel); bar.appendChild(cons); bar.appendChild(msg);
    tb.parentNode.insertBefore(bar, tb.nextSibling);
  }catch(e){}
}

/* ═══ साझा helpers (v4.0: team-block से बाहर — external का docChips-होल बंद) ═══ */
const DOC_HI = { doc_photo:"आपका फ़ोटो", doc_guardian_id:"अभिभावक का पहचान-पत्र", doc_id:"पहचान-पत्र",
  doc_qual:"योग्यता-प्रमाण", doc_skill:"हुनर-प्रमाण फ़ोटो", doc_reg:"पंजीकरण/लाइसेंस",
  doc_inst_out:"संस्था — बाहर का फ़ोटो", doc_inst_in:"संस्था — अंदर का फ़ोटो" };
function docHi(k){ return DOC_HI[k] || String(k).replace(/^doc_/,"").replace(/_/g," "); }
function docChips(docs){
  const keys = Object.keys(docs||{});
  if(keys.length===0) return "";
  return keys.map(k=>{
    const d = docs[k];
    const u = (typeof d==="string") ? d : (d && d.url);
    if(!u) return '<span class="doc" style="margin:4px 6px 0 0;color:#B71C1C">📄 '+esc(docHi(k))+' (नहीं चढ़ा)</span>';
    return '<a class="doc" style="margin:4px 6px 0 0" target="_blank" rel="noopener" href="'+esc(u)+'">📄 '+esc(docHi(k))+'</a>';
  }).join("");
}
function fmtDate(ts){
  try{ const d=(ts&&ts.toDate)?ts.toDate():null; if(!d) return "—";
    return d.getDate().toString().padStart(2,"0")+"-"+(d.getMonth()+1).toString().padStart(2,"0")+"-"+d.getFullYear();
  }catch(e){ return "—"; }
}

/* v4.0 runtime-gate: external-mode में guardTeam = सीधा deny (build-time कटाई ख़त्म) */
let guardTeam = async ()=>{ show("denyView"); };

if (MODE==="team") { /* ═ team-guard (runtime-gate v4.0) ═ */
guardTeam = async function(user){
  let team = null;
  try{
    const snap = await getDoc(doc(db,"teams",user.uid));
    if(snap.exists()) team = snap.data();
  }catch(e){ /* पढ़ न पाए तो नीचे deny */ }
  const desig = ((team && team.designation)||"").toLowerCase();
  if(!team || ALLOWED.indexOf(desig)===-1){
    if(EXT_ROLES.length){ await guardExternal(user); return; } /* dual: provisional-external रास्ता */
    modeKnown(); show("denyView"); return;
  }
  /* (v6.23.0) dual-घर (स्वयंसेवक): Founder ?nazar= के साथ आए तो बाहरी-रूप देखे */
  if(desig==="founder" && EXT_ROLES.length && NZ!==null){ await guardExternal(user); return; }
  modeKnown();

  try{ await guardTeamRender(user, team, desig); }
  catch(e){ showLoadError("dashboard नहीं दिखा (team)", e); }
};
} /* team-guard end */

/* (19-Jul-2026, v3.5-घ) profile-भरने का पूरा हिस्सा अलग function में — पूरी तरह
   guardTeam की try-catch के भीतर चलता है; कोई भी अनपेक्षित data अब चुप्पी में
   नहीं दबेगा, दिखता संदेश देगी (गूँगा-fallback निषेध नियम)। */
async function guardTeamRender(user, team, desig){
  /* ── [T2] hold-पट्टी (v1.4 fields: hold:{type,reason}) ── */
  if(team.hold && team.hold.type){
    const hb=$("holdBar");
    hb.textContent = "⛔ आप पर hold लगा है — कारण: " + (team.hold.reason||"—");
    hb.classList.add("on");
  }

  /* ── [T3] provisional-पर्दा ── */
  const isActive = (team.active===true);
  if(!isActive) $("provBar").classList.add("on");

  /* ── अंतिम-मुहर अधिकार (display-gate; असली जाँच server पर) ── */
  CAN_FINAL = (desig==="founder" || desig==="hq_admin");

  /* ── topbar व pill + login-पहचान (v1.6-ङ2 होल बंद) ── */
  setTxt("desigPill", mxLabel(desig) + (isActive ? "" : " (अस्थायी — जाँच में)"));
  const whoName = team.name_local || team.name_roman || team.name || team.fullName || (user.email||"");
  $("tbWho").innerHTML = "👤 " + US(whoName) + " · " + esc(mxLabel(desig));
  $("tbWho").title = "UID: " + user.uid;
  const homeDist = (team.region && team.region.length ? team.region[0] : (team.district||""));
  const pubArea = [team.country, team.state, (team.region&&team.region.join)?team.region.join(", "):team.region].filter(Boolean).join(" · ");
  fillPubCard(whoName, team.photo_public || team.photoURL || "", mxLabel(desig), pubArea, homeDist, team.state||"");
  geoPretty($("pubArea"), team.country, team.state); geoPretty($("pubState"), team.country, team.state);

  /* ── [T4] प्रोफ़ाइल — teams से ── */
  setTxt("pName", team.name_local || team.name_roman || team.name || team.fullName || "—");
  setTxt("pLevel", (team.level||"—").toUpperCase());
  const area = [team.country, team.state, (team.region&&team.region.join)?team.region.join(", "):team.region].filter(Boolean).join(" · ");
  setTxt("pArea", area || "—");
  geoPretty($("pArea"), team.country, team.state);
  setTxt("pEmail", team.email || (user.email||"—"));
  setTxt("pPhone", team.phone || team.mobile || "—");

  show("appView");

  /* ── registration-ब्योरा (regNo · दस्तावेज़ · सफ़र) — विफल हो तो dashboard न रुके ── */
  if(desig==="founder"){
    setHTML("tlWrap", '<div class="note" style="font-size:18px;font-weight:700;color:var(--navy)">👑 Founder — सर्वोच्च; कोई approval-सफ़र लागू नहीं (नियम-4)।</div>');
    setTxt("tlNote", "");
    setTxt("docNote", "Founder-खाते पर आवेदन-record लागू नहीं।");
  } else {
    loadRegistration(user).catch(()=>{
      setTxt("pReg", "—");
      setTxt("docNote", "आवेदन-ब्योरा नहीं खुला — network/नियम जाँचें।");
      drawTimeline(desig, null);
    });
  }

  /* ── v3.1: data आलसी-load — पैनल खुलने पर ही (500+ के लिए हल्का) ── */
  MYDESIG = desig;
  /* ── वाणी-context (साझा /assets/vani.js के लिए) ── */
  try{ window.__ACS_VANI = { app, auth, functions, httpsCallable,
    firestore:{ getFirestore, collection, query, orderBy, onSnapshot },
    uid:user.uid, lang:"hi" }; }catch(e){}
  initNav("team");

  /* ── single-session (v1.2 नियम): sessions/{uid} पहले ही पक्का (v6.53.0: बूट की शुरुआत में) ── */
  /* ── 10-मिनट auto-logout ── */
  startIdleTimer();
}

/* ═══ registration पढ़ना — स्रोत: registrations (एकमात्र सही collection) ═══ */
/* ═══ मेरे-विषय picker (31-Jul) — साझा, 8 पैनल इसी से भरते हैं ═══
   window.ACADEMIC_SUBJECTS (jr+sr) का flat-अद्वितीय जोड़ — checkbox +
   "सभी चुनें"; सेव registrations/{regNo}.subjects (server saveMySubjects)। */
function mySubjFlatList(){
  const AS = window.ACADEMIC_SUBJECTS || {jr:[],sr:[]};
  const seen = {}, out = [];
  (AS.jr||[]).concat(AS.sr||[]).forEach(function(s){ if(!seen[s]){ seen[s]=1; out.push(s); } });
  return out;
}
function fillMySubjects(saved){
  const box = $("mySubjBox"); if(!box) return;
  const list = mySubjFlatList();
  const savedSet = {}; (saved||[]).forEach(function(s){ savedSet[s]=1; });
  let h = '<label style="display:block;margin-bottom:8px"><input type="checkbox" id="mySubjAll"> ✅ सभी चुनें</label><div class="k9subs">';
  list.forEach(function(s){
    h += '<label><input type="checkbox" class="mySubjChk" value="'+esc(s)+'"'+(savedSet[s]?' checked':'')+'> '+esc(s)+'</label>';
  });
  h += '</div>';
  box.innerHTML = h;
  const all = $("mySubjAll");
  const allChecked = list.length>0 && list.every(function(s){ return savedSet[s]; });
  if(all) all.checked = allChecked;
  function paint(){ box.querySelectorAll(".k9subs label").forEach(function(l){
    const c=l.querySelector("input"); l.className=c&&c.checked?"on":""; }); }
  if(all) all.onchange=function(){ box.querySelectorAll(".mySubjChk").forEach(function(c){ c.checked=all.checked; }); paint(); };
  box.querySelectorAll(".mySubjChk").forEach(function(c){ c.onchange=function(){
    if(all) all.checked = box.querySelectorAll(".mySubjChk:checked").length===list.length; paint(); }; });
  paint();
}

/* ═══ मेरे-सेक्टर (v6.45.0 · 26-Nov-2026, सेक्टर-नियम v1.3) ═══
   किन घरों में: generator का MYSEC_ROLES (शिक्षक, उस्ताद, सलाहकार, केंद्र, वर्कशॉप, नियोक्ता, विक्रेता)।
   नाम का घर assets/mg_names.js (MG_NAMES 1 से 24, MG_NONE 25); यहाँ कोई नाम लिखा नहीं है।
   अभी दर्ज सेक्टर: registrations/{regNo}.sectors (सहेजी सूची); वह न हो तो रजिस्ट्रेशन का खाना formFields.sector।
   server: saveMySectors({role, sectors}); पहला कूट = मुख्य सेक्टर। रजिस्ट्रेशन वाला खाना कभी नहीं बदलता।
   नियम (server भी यही जाँचता है): कम से कम एक · कूट 1 से 25 · «उपरोक्त में कोई नहीं» (25) अकेला ही।
   server "हाँ" न कहे (या देखने का मोड हो), तब तक खाने और "सहेजें" दोनों बंद रहते हैं: सूची सिर्फ़ पढ़ने के लिए दिखती है। */
const MYSEC = { ok:false, asked:false, drawn:false, main:0 };
function mySecNone(){ const N = window.MG_NONE; return Number((N && N.id) || 25); }
function mySecNamesLoad(){
  return new Promise(function(res){
    if(window.MG_NAMES && window.MG_NONE){ res(true); return; }
    const sc = document.createElement("script"); sc.src = "/assets/mg_names.js";
    sc.onload = function(){ res(!!(window.MG_NAMES && window.MG_NONE)); };
    sc.onerror = function(){ res(false); };
    document.body.appendChild(sc);
  });
}
function mySecAll(){
  const M = window.MG_NAMES || {}, N = window.MG_NONE, out = [];
  Object.keys(M).map(Number).sort(function(a,b){ return a-b; }).forEach(function(k){ out.push({ v:k, e:M[k].e||"", n:M[k].n||"" }); });
  if(N) out.push({ v:Number(N.id), e:N.e||"", n:N.n||"" });
  return out;
}
function mySecSaved(){
  const r = EXT_REG || {}, NONE = mySecNone(); let a = [];
  if(Array.isArray(r.sectors) && r.sectors.length) a = r.sectors.slice();
  else { const s = r.formFields && r.formFields.sector; if(s!==undefined && s!==null && String(s).trim()!=="") a = [s]; }
  const out = [];
  a.forEach(function(x){ const n = Number(x); if(Number.isInteger(n) && n>=1 && n<=NONE && out.indexOf(n)===-1) out.push(n); });
  return out;
}
function mySecSay(t, bad){ const m = $("mySecMsg"); if(m){ m.textContent = t || ""; m.style.color = bad ? "#B71C1C" : ""; } }
function mySecPicked(){
  const box = $("mySecBox"), out = []; if(!box) return out;
  box.querySelectorAll(".mySecChk:checked").forEach(function(c){ out.push(Number(c.value)); });
  return out;
}
function mySecMainDraw(){
  const row = $("mySecMainRow"), mb = $("mySecMainBox"); if(!row || !mb) return;
  const pick = mySecPicked(), all = mySecAll();
  if(pick.indexOf(MYSEC.main) === -1) MYSEC.main = pick.length ? pick[0] : 0;
  if(pick.length < 2){ row.style.display = "none"; mb.innerHTML = ""; return; }
  let h = "";
  all.forEach(function(s){ if(pick.indexOf(s.v) === -1) return;
    h += '<label'+(s.v===MYSEC.main?' class="on"':'')+'><input type="radio" name="mySecMainR" class="mySecMainR" value="'+s.v+'"'+(s.v===MYSEC.main?' checked':'')+'> <span aria-hidden="true">'+s.e+'</span> <span>'+esc(s.n)+'</span></label>'; });
  mb.innerHTML = h; row.style.display = "";
  mb.querySelectorAll(".mySecMainR").forEach(function(r){ r.onchange = function(){ if(r.checked){ MYSEC.main = Number(r.value); mySecMainDraw(); } }; });
}
function mySecDraw(){
  const box = $("mySecBox"); if(!box) return;
  const all = mySecAll(), saved = mySecSaved(), NONE = mySecNone();
  let h = '<div class="k9subs">';
  all.forEach(function(s){
    h += '<label'+(saved.indexOf(s.v)>-1?' class="on"':'')+'><input type="checkbox" class="mySecChk" value="'+s.v+'"'+(saved.indexOf(s.v)>-1?' checked':'')+(MYSEC.ok?'':' disabled')+'> <span aria-hidden="true">'+s.e+'</span> <span>'+esc(s.n)+'</span></label>';
  });
  h += '</div>';
  box.innerHTML = h;
  MYSEC.main = saved.length ? saved[0] : 0; MYSEC.drawn = true;
  /* रजिस्ट्रेशन के समय चुना सेक्टर (वह खाना नहीं बदलता; सिर्फ़ याद के लिए दिखता है) */
  const now = $("mySecNow");
  if(now){
    const r = EXT_REG || {}, s0 = Number(r.formFields && r.formFields.sector), one = all.filter(function(x){ return x.v === s0; })[0];
    if(one) now.innerHTML = '<span>रजिस्ट्रेशन के समय आपने यह सेक्टर चुना था:</span> <b>'+esc(one.n)+'</b>';
    else if(!saved.length) now.innerHTML = '<span>आपने अभी तक कोई सेक्टर नहीं बताया है। नीचे से चुनें और सहेजें।</span>';
    else now.innerHTML = "";
  }
  box.querySelectorAll(".mySecChk").forEach(function(c){ c.onchange = function(){
    const v = Number(c.value);
    if(c.checked){
      if(v === NONE) box.querySelectorAll(".mySecChk").forEach(function(x){ if(Number(x.value) !== NONE) x.checked = false; });
      else { const n = box.querySelector('.mySecChk[value="'+NONE+'"]'); if(n) n.checked = false; }
    }
    box.querySelectorAll(".k9subs label").forEach(function(l){ const i = l.querySelector("input"); l.className = i && i.checked ? "on" : ""; });
    mySecMainDraw(); if(MYSEC.ok) mySecSay("");
  }; });
  mySecMainDraw();
}
LAZY["pnl-mysec"] = async function(){
  const box = $("mySecBox"), btn = $("mySecSave"); if(!box) return;
  if(!MYSEC.drawn){
    const okN = await mySecNamesLoad();
    if(!okN){ box.innerHTML = '<span class="note" style="color:#B71C1C">सेक्टर की सूची नहीं खुली। इंटरनेट जाँचकर यह पैनल दोबारा खोलें।</span>'; return; }
    mySecDraw();
  }
  if(MYSEC.ok || MYSEC.asked) return;
  MYSEC.asked = true;
  if(VIEW){ MYSEC.asked = false; mySecSay("देखने के मोड में सेक्टर नहीं बदले जाते।"); return; }
  try{
    const out = await httpsCallable(functions, "saveMySectors")({ probe:"version" });
    MYSEC.ok = !!(out && out.data && out.data.ok === true && out.data.sectorServer);
  }catch(e){ MYSEC.ok = false; }
  MYSEC.asked = false;
  if(MYSEC.ok){ if(btn) btn.disabled = false; box.querySelectorAll(".mySecChk").forEach(function(c){ c.disabled = false; }); mySecSay(""); }
  else mySecSay("सेक्टर बदलने की सुविधा अभी चालू नहीं मिली। आपके दर्ज सेक्टर वैसे ही हैं। थोड़ी देर बाद यह पैनल दोबारा खोलें।", true);
};
document.addEventListener("click", async function(ev){
  const b = ev.target && ev.target.closest ? ev.target.closest("#mySecSave") : null; if(!b) return;
  if(!MYSEC.ok || !MYSEC.drawn || b.disabled) return;
  const pick = mySecPicked();
  if(!pick.length){ mySecSay("कम से कम एक सेक्टर चुनें।", true); return; }
  if(pick.indexOf(MYSEC.main) === -1) MYSEC.main = pick[0];
  const list = [MYSEC.main].concat(pick.filter(function(v){ return v !== MYSEC.main; }));
  const role = String((EXT_REG && EXT_REG.role) || ALLOWED[0] || "").toLowerCase();
  b.disabled = true; mySecSay("⏳ सहेजा जा रहा है…");
  try{
    const out = await httpsCallable(functions, "saveMySectors")({ role: role, sectors: list });
    const d = (out && out.data) || {};
    if(d.ok !== true || !Array.isArray(d.sectors)) throw new Error("server का जवाब अधूरा है");
    if(EXT_REG) EXT_REG.sectors = d.sectors.slice();
    MYSEC.main = Number(d.sectors[0]) || MYSEC.main;
    mySecSay("✅ आपके सेक्टर सहेज लिए गए।");
  }catch(e){ mySecSay("त्रुटि: " + ((e && e.message) || e), true); }
  b.disabled = false;
});
async function loadRegistration(user){
  const qs = await getDocs(query(collection(db,"registrations"), where("authUid","==",user.uid)));
  let latest=null, t0=0;
  qs.forEach(d=>{
    const r=d.data();
    if(r.status==="cancelled") return;
    const t = (r.createdAt&&r.createdAt.toMillis)?r.createdAt.toMillis():0;
    if(!latest || t>t0){ latest=r; t0=t; }
  });
  if(!latest){ setTxt("pReg", "—"); setTxt("docNote", "कोई आवेदन-record नहीं मिला (सीधे बनाए गए account में सामान्य है)।"); drawTimeline(null,null); return; }

  setTxt("pReg", latest.regNo || "—");

  /* दस्तावेज़-chips */
  const docs = latest.documents || latest.docs || {};
  const keys = Object.keys(docs);
  const wrap = $("docWrap"); wrap.innerHTML="";
  if(keys.length===0){ setTxt("docNote", "आवेदन में कोई दस्तावेज़-link दर्ज नहीं।"); }
  else{ wrap.innerHTML = docChips(docs); setTxt("docNote", ""); }
  fillMySubjects(latest.subjects || []);
  /* (19-Jul Founder-आदेश) team-प्रोफ़ाइल की DP भी registration के doc_photo से */
  try{
    const dp=regDocPhoto(latest);
    const im=$("pPhoto");
    if(dp && im && im.style.display==="none"){
      im.onload=()=>{ im.style.display="block"; const fb=$("pPhotoFb"); if(fb) fb.style.display="none"; ensurePhotoDecor(!!document.getElementById("pubBadgeTick")); };
      im.src=dp;
    }
  }catch(e){}
  drawTimeline(null, latest);
}

/* ═══ approval-सफ़र timeline — चौकियाँ matrix से, स्थिति status से ═══ */
function drawTimeline(desigKey, reg){
  if(desigKey==="founder") return;
  const approvedX = !!(reg && (reg.status==="approved"));
  /* ── v3.4 (14-Jul-2026) मिलान-सुधार: बाहरी roles पर टीम-चौकियाँ कभी नहीं ──
     पहचान: external-प्रवाह drawTimeline को desigKey=null भेजता है (guardExternal-रास्ता) */
  if(!desigKey){
    const roleKey = String((reg && reg.role) || EXT_ROLES[0] || ALLOWED[0] || "").toLowerCase();
    const wrapX=$("tlWrap"); wrapX.innerHTML="";
    if(NO_GATEWAY_EXT.indexOf(roleKey)>-1){
      /* प्रशिक्षु: कोई approval-द्वार नहीं — एक ही पूर्ण-कदम */
      const st=document.createElement("div"); st.className="step done";
      st.innerHTML='<div class="dot"><i></i><em></em></div><div class="lbl">रजिस्ट्रेशन<small>पूर्ण ✅ — खाता सीधा चालू</small></div>';
      wrapX.appendChild(st);
      $("tlNote").textContent="आपके role के लिए approval ज़रूरी नहीं — खाता सीधा चालू है ✅";
      return;
    }
    /* सेवा-roles (g2): सरल 2-कदम प्रदर्शन-नक़्शा */
    const steps=[{w:"RM भौतिक-सत्यापन",t:" — चौकी"},{w:"स्वीकृति",t:" — अंतिम मुहर"}];
    steps.forEach(function(sp,i){
      const st=document.createElement("div");
      st.className="step "+(approvedX?"done":(i===0?"now":""));
      st.innerHTML='<div class="dot"><i></i><em></em></div><div class="lbl">'+sp.w+'<small>'+(approvedX?"पूर्ण ✅":"जाँच में")+sp.t+'</small></div>';
      wrapX.appendChild(st);
    });
    $("tlNote").textContent = approvedX ? "आपका approval पूर्ण है — पूरा functioning चालू।" : "बाहरी roles की चौकी-दर-चौकी live स्थिति (g2) अगले दौर में जुड़ेगी — यह सरल नक़्शा है।";
    return;
  }
  const me = desigKey || (ALLOWED[0]||"");
  const row = mxRow(me) || {};
  const chain = ["hq_legal","hq_finance","hq_establishment"];
  if(row.superior && chain.indexOf(row.superior)===-1) chain.push(row.superior);
  const finalKey = (row.final_approval==="hq_admin") ? "hq_admin" : "founder";
  if(chain.indexOf(finalKey)===-1) chain.push(finalKey);

  const approved = !!(reg && (reg.status==="approved"));
  const wrap=$("tlWrap"); wrap.innerHTML="";
  chain.forEach((k,i)=>{
    const st=document.createElement("div");
    st.className = "step " + (approved ? "done" : (i===0 ? "now" : ""));
    const who = (k==="founder") ? "Founder" : (mxPub(k)||mxLabel(k));   /* v3.4: कूट-नाम नहीं */
    const tag = (i===chain.length-1) ? " — अंतिम मुहर" : (i>=3 ? " — विभागीय चौकी" : " — चौकी");
    st.innerHTML = '<div class="dot"><i></i><em></em></div><div class="lbl">'+who+'<small>'+ (approved?"पूर्ण ✅":"स्थिति चरण-3 से live होगी") + tag +'</small></div>';
    wrap.appendChild(st);
  });
  $("tlNote").textContent = approved ? "आपका approval पूर्ण है — पूरा functioning चालू।" : "चौकी-दर-चौकी की live स्थिति चरण-3 (server-approval) से जुड़ेगी।";
}

if (MODE==="team") { /* ═ team-engines (runtime-gate v4.0) ═ */
/* ═══ v3.1 आलसी-load entries (सिर्फ़ team-mode) ═══ */
let TEAM_LOADED=false, APPS_LOADED=false, REPORTS_LOADED=false, TASKS_LOADED=false;
async function ensureTeam(){ if(!TEAM_LOADED){ TEAM_LOADED=true; await loadTeamPanel(MYDESIG); } }
LAZY["pnl-apps"]    = async ()=>{ if(!APPS_LOADED){ APPS_LOADED=true; await loadApplications(); } };
LAZY["pnl-exo"]     = async ()=>{ await ensureTeam(); };
LAZY["pnl-team"]    = async ()=>{ await ensureTeam(); };
LAZY["pnl-tasks"]   = async ()=>{ await ensureTeam(); if(!TASKS_LOADED){ TASKS_LOADED=true; await loadTasks(); } };
LAZY["pnl-reports"] = async ()=>{ if(!REPORTS_LOADED){ REPORTS_LOADED=true; await loadReports(); } };

/* ═══ [P1] आवेदन-सूची — registrations (एकमात्र सही स्रोत), सिर्फ़ पढ़ना ═══ */
let APPS = [], FILTER = "all";
let APP_CURSOR = null, APP_DONE = false, APP_PAGE = 50;
async function loadApplications(more){
  const box = $("appList");
  try{
    let q1 = query(collection(db,"registrations"), orderBy("createdAt","desc"), limit(APP_PAGE));
    if(more && APP_CURSOR) q1 = query(collection(db,"registrations"), orderBy("createdAt","desc"), startAfter(APP_CURSOR), limit(APP_PAGE));
    if(!more){ APPS = []; APP_CURSOR = null; APP_DONE = false; }
    const qs = await getDocs(q1);
    let got = 0;
    qs.forEach(d=>{ const r=d.data(); r._id=d.id; APPS.push(r); APP_CURSOR=d; got++; });
    if(got < APP_PAGE) APP_DONE = true;
    drawApps();
  }catch(e){
    box.innerHTML = '<div class="note">सूची नहीं खुली — या तो आवेदन-सूची का rules-दायरा अभी आपके पद तक विस्तारित नहीं (अगला दौर), या network जाँचें। (' + (e.code||"") + ')</div>';
  }
}
function drawApps(){
  const box = $("appList"); box.innerHTML = "";
  const list = APPS.filter(a=> FILTER==="all" ? true : (a.status||"")===FILTER);
  if(list.length===0){ box.innerHTML = '<div class="note">इस श्रेणी में कोई आवेदन नहीं।</div>'; return; }
  if(list.length && !APP_DONE){
    /* नीचे "और देखें" जुड़ेगा */
  }
  list.forEach(a=>{
    const st = a.status||"provisional";
    const stChip = st==="approved" ? '<span class="chip appr">✅ स्वीकृत</span>'
                 : st==="cancelled" ? '<span class="chip canc">🗑️ निरस्त</span>'
                 : st==="rejected" ? '<span class="chip rej">⚠️ अस्वीकृत</span>'
                 : '<span class="chip prov">⏳ जाँच में</span>';
    const lvl = pubName(a);   /* v3.4: कूट-नाम-chip होल बंद (v1.9-ङ4) */
    const area = [a.country,a.state,(a.rm_districts&&a.rm_districts.join)?a.rm_districts.join(", "):a.rm_districts].filter(Boolean).join(" · ");
    const docs = a.documents||a.docs||{};
    const docLinks = docChips(docs) || '<span class="note">कोई दस्तावेज़-link नहीं</span>';
    let rejInfo = "";
    if(a.rejection && a.rejection.reason){
      rejInfo = '<div class="mrow"><b>अस्वीकृति-कारण:</b> '+US(a.rejection.reason)+'</div>'
              + '<div class="mrow"><b>सुधार-समय:</b> '+fmtDate(a.rejection.correction_deadline)+' तक (1 सप्ताह — v1.4 नियम)</div>';
    }
    const canAct = CAN_FINAL && (st==="provisional" || st==="rejected");
    const rn = a.regNo || a._id;
    const actHtml = canAct
      ? '<div class="acts">'
        + '<button class="abtn ok" data-act="approve" data-reg="'+rn+'">✅ Approve (अंतिम मुहर)</button>'
        + '<button class="abtn no" data-act="rejopen" data-reg="'+rn+'">❌ Reject</button>'
        + '</div>'
        + '<div class="rejbox" id="rej-'+rn+'"><textarea id="rtx-'+rn+'" placeholder="अस्वीकृति का कारण लिखें (अनिवार्य)"></textarea>'
        + '<button class="abtn no" style="margin-top:6px" data-act="reject" data-reg="'+rn+'">कारण के साथ Reject भेजें</button></div>'
        + '<div class="msg" id="msg-'+rn+'"></div>'
      : '<div class="msg" id="msg-'+rn+'"></div>';
    const el = document.createElement("div");
    el.className = "app";
    el.innerHTML =
      '<div class="r1"><span class="nm" data-i18n-skip>'+esc(a.name_local||a.name_roman||a.name||a.fullName||"—")+'</span>'+
      '<span class="rg">('+esc(a.regNo||a._id)+')</span>'+stChip+
      '<span class="chip lvl">'+esc(lvl)+'</span></div>'+
      '<div class="r2">📅 '+fmtDate(a.createdAt)+(area?(' · 📍 <span data-geo="'+esc((a.country||"")+"|"+(a.state||""))+'">'+esc(area)+'</span>'):'')+(a.email?(' · ✉️ '+esc(a.email)):'')+'</div>'+
      '<div class="more"><div class="mrow"><b>Mobile:</b> '+esc(a.phone||a.mobile||"—")+'</div>'+
      '<div class="mrow"><b>दस्तावेज़:</b><br/>'+docLinks+'</div>'+
      rejInfo +
      actHtml + '</div>'+
      '<button class="vbtn">👁️ ब्योरा देखें</button>';
    el.querySelector(".vbtn").addEventListener("click",()=>{ el.classList.toggle("open"); });
    el.querySelectorAll("[data-geo]").forEach(function(g){ const cs=String(g.getAttribute("data-geo")||"").split("|"); geoPretty(g, cs[0], cs[1]); });   /* (v6.20.0) कूट की जगह देश और राज्य के नाम */
    box.appendChild(el);
  });
  if(!APP_DONE){
    const mb=document.createElement("button");
    mb.className="abtn ok"; mb.style.background="var(--blue)"; mb.style.marginTop="10px";
    mb.textContent="⬇️ और "+APP_PAGE+" आवेदन देखें";
    mb.addEventListener("click", async ()=>{ mb.disabled=true; await loadApplications(true); });
    box.appendChild(mb);
    const nt=document.createElement("div"); nt.className="note";
    nt.textContent="अभी "+APPS.length+" आवेदन दिखे — बाक़ी खेप-दर-खेप (500+ के लिए हल्का रास्ता)।";
    box.appendChild(nt);
  }
}
document.addEventListener("click",(ev)=>{
  const t = ev.target.closest(".ftab"); if(!t) return;
  FILTER = t.getAttribute("data-f");
  document.querySelectorAll(".ftab").forEach(b=>b.classList.toggle("on", b===t));
  drawApps();
});

/* ═══ [P1] approve/reject — server-मुहर (चरण-3) ═══ */
document.addEventListener("click", async (ev)=>{
  const b = ev.target.closest(".abtn"); if(!b) return;
  const act = b.getAttribute("data-act"), rn = b.getAttribute("data-reg");
  if(!act || !rn) return;
  if(act==="rejopen"){ const box=$("rej-"+rn); if(box) box.classList.toggle("on"); return; }
  const msg = $("msg-"+rn);
  if(act==="approve" && !confirm(rn+" — अंतिम मुहर लगाएँ? (आवेदन स्वीकृत + टीम-सदस्यता active)")) return;
  let reason = "";
  if(act==="reject"){
    const tx=$("rtx-"+rn); reason=(tx&&tx.value||"").trim();
    if(!reason){ if(msg){msg.className="msg err";msg.textContent="कारण लिखना अनिवार्य है।";} return; }
  }
  b.disabled = true; if(msg){msg.className="msg";msg.textContent="server-मुहर लग रही है…";}
  try{
    const fn = httpsCallable(functions, act==="approve" ? "approveApplication" : "rejectApplication");
    await fn(act==="approve" ? {regNo:rn} : {regNo:rn, reason:reason});
    if(msg){msg.className="msg ok";msg.textContent = act==="approve" ? "✅ स्वीकृत — टीम-सदस्यता active हो गई।" : "⚠️ अस्वीकृत — कारण व 1-सप्ताह सुधार-समय दर्ज।";}
    await loadApplications();
  }catch(e){
    b.disabled = false;
    if(msg){msg.className="msg err";msg.textContent="नहीं हुआ: "+(e && e.message ? e.message : e);}
  }
});

/* ═══ [P2] टीम-पैनल — teams से; hold-बटन server (setHold/liftHold) ═══ */
async function loadTeamPanel(myDesig){
  MYDESIG = myDesig;
  const listEl = $("teamList"), exoEl = $("exoList");
  let members = [];
  try{
    const qs = await getDocs(collection(db,"teams"));
    qs.forEach(d=>{ const t=d.data(); t._uid=d.id; members.push(t); });
  }catch(e){
    listEl.textContent = "टीम-सूची नहीं खुली — rules v3 deploy जाँचें। ("+(e.code||"")+")";
    exoEl.textContent = "—"; return;
  }
  const activeDesigs = {};
  members.forEach(m=>{ if(m.active===true) activeDesigs[String(m.designation||"").toLowerCase()] = true; });
  const mine = MX.filter(t => t.superior===myDesig && t.key!=="founder" && !activeDesigs[t.key]);
  exoEl.innerHTML = mine.length
    ? mine.map(t=>'<span class="exo">🧭 '+t.label+'</span>').join("") +
      '<div class="note">इन पदों की चौकी/काम अभी आपके पदेन प्रभार में — धारक आते ही अपने-आप वापस।</div>'
    : '<span class="note">अभी कोई पदेन प्रभार नहीं — आपके नीचे के सब पद भरे हैं।</span>';

  TEAM_MEMBERS = members;
  fillMemberSelect();
  members.sort((a,b)=> String(a.designation||"").localeCompare(String(b.designation||"")));
  listEl.innerHTML = "";
  if(members.length===0){ listEl.textContent="कोई टीम-सदस्य record नहीं।"; return; }
  members.forEach(m=>{
    const d = String(m.designation||"").toLowerCase();
    const isSelf = (auth.currentUser && m._uid===auth.currentUser.uid);
    const holdRec = m.hold && m.hold.type ? m.hold : null;
    const stChip = holdRec ? '<span class="chip hold">⛔ '+(holdRec.type==="id"?"घोर ID-Hold":"हल्का Work-Hold")+'</span>'
                 : (m.active===true ? '<span class="chip on">active</span>' : '<span class="chip off">provisional</span>');
    const el = document.createElement("div");
    el.className = "mem";
    let acts = "";
    if(d!=="founder" && !isSelf){
      acts = holdRec
        ? '<div class="acts"><button class="abtn ok" data-hact="lift" data-uid="'+m._uid+'">🔓 Un-hold</button></div>'
        : '<div class="acts">'
          + '<button class="abtn no" data-hact="work" data-uid="'+m._uid+'">🟠 Work-Hold</button>'
          + '<button class="abtn no" data-hact="id" data-uid="'+m._uid+'">⛔ ID-Hold</button>'
          + '<button class="abtn ok" data-hact="tropen" data-uid="'+m._uid+'" style="background:var(--blue)">🔁 Transfer</button></div>'
          + '<div class="rejbox" id="hbx-'+m._uid+'"><textarea id="htx-'+m._uid+'" placeholder="hold का कारण (अनिवार्य)"></textarea>'
          + '<button class="abtn no" style="margin-top:6px" data-hact="send" data-uid="'+m._uid+'">कारण के साथ hold लगाएँ</button></div>'
          + '<div class="rejbox" id="tbx-'+m._uid+'"><div class="note" style="margin-bottom:6px">🔁 Transfer (v1.4-ख): इस सदस्य का काम/permission किसे मिले?</div>'
          + '<select id="tsl-'+m._uid+'" style="font-size:17px;padding:10px;border:1px solid var(--border);border-radius:9px;max-width:100%"></select>'
          + '<textarea id="ttx-'+m._uid+'" style="margin-top:6px" placeholder="Transfer का कारण (अनिवार्य)"></textarea>'
          + '<button class="abtn ok" style="margin-top:6px;background:var(--blue)" data-hact="trsend" data-uid="'+m._uid+'">🔁 Transfer करें</button></div>';
      acts += '<div class="msg" id="hmsg-'+m._uid+'"></div>';
    }
    el.innerHTML =
      '<div class="r1"><span class="nm" data-i18n-skip>'+esc(m.name_local||m.name_roman||m.name||m.email||"—")+'</span>'
      + '<span class="pill">'+mxLabel(d)+'</span>'+stChip
      + (m.level && String(m.level).toUpperCase()!==mxLabel(d).toUpperCase() ? '<span class="chip lvl">'+esc(String(m.level).toUpperCase())+'</span>':'')+'</div>'
      + (holdRec?'<div class="hres">कारण: '+US(holdRec.reason||"—")+'</div>':'')
      + acts;
    listEl.appendChild(el);
  });
}
let PENDING_HOLD = {};
document.addEventListener("click", async (ev)=>{
  const b = ev.target.closest("[data-hact]"); if(!b) return;
  const act = b.getAttribute("data-hact"), uid = b.getAttribute("data-uid");
  const msg = $("hmsg-"+uid);
  if(act==="work" || act==="id"){
    PENDING_HOLD[uid]=act;
    const bx=$("hbx-"+uid); if(bx) bx.classList.add("on");
    if(msg){msg.className="msg";msg.textContent=(act==="id"?"घोर ID-Hold":"हल्का Work-Hold")+" चुना — कारण लिखकर भेजें।";}
    return;
  }
  if(act==="tropen"){
    const bx=$("tbx-"+uid); if(!bx) return;
    const sel=$("tsl-"+uid);
    if(sel && !sel.options.length){
      sel.innerHTML = TEAM_MEMBERS
        .filter(m=>m._uid!==uid && String(m.designation||"").toLowerCase()!=="founder")
        .map(m=>'<option value="'+esc(m._uid)+'" data-i18n-user="'+esc(m.name_local||m.name_roman||m.name||m.email||m._uid)+'">'+esc(m.name_local||m.name_roman||m.name||m.email||m._uid)+' — '+mxLabel(String(m.designation||"").toLowerCase())+'</option>').join("");
    }
    bx.classList.toggle("on"); return;
  }
  if(act==="trsend"){
    b.disabled=true;
    try{
      const toUid=($("tsl-"+uid)||{}).value, reason=(($("ttx-"+uid)||{}).value||"").trim();
      if(!toUid || !reason){ if(msg){msg.className="msg err";msg.textContent="नया सदस्य व कारण — दोनों अनिवार्य।";} b.disabled=false; return; }
      await httpsCallable(functions,"transferRole")({fromUid:uid, toUid:toUid, reason:reason});
      if(msg){msg.className="msg ok";msg.textContent="🔁 transfer दर्ज — history में।";}
      await loadTeamPanel(MYDESIG);
    }catch(e){ b.disabled=false; if(msg){msg.className="msg err";msg.textContent="नहीं हुआ: "+(e&&e.message?e.message:e);} }
    return;
  }
  b.disabled = true;
  try{
    if(act==="send"){
      const tx=$("htx-"+uid); const reason=(tx&&tx.value||"").trim();
      if(!reason){ if(msg){msg.className="msg err";msg.textContent="कारण अनिवार्य है।";} b.disabled=false; return; }
      await httpsCallable(functions,"setHold")({targetUid:uid, type:(PENDING_HOLD[uid]||"work"), reason:reason});
      if(msg){msg.className="msg ok";msg.textContent="⛔ hold लग गया — history में दर्ज।";}
    }else if(act==="lift"){
      if(!confirm("Un-hold करें?")) { b.disabled=false; return; }
      await httpsCallable(functions,"liftHold")({targetUid:uid});
      if(msg){msg.className="msg ok";msg.textContent="🔓 un-hold हो गया।";}
    }
    await loadTeamPanel(MYDESIG);
  }catch(e){
    b.disabled=false;
    if(msg){msg.className="msg err";msg.textContent="नहीं हुआ: "+(e&&e.message?e.message:e);}
  }
});

/* ═══ [P3] काम-पैनल + रिपोर्ट-चक्र ═══ */
const CYCLE_HI = {daily:"दैनिक",weekly:"साप्ताहिक",fortnightly:"पाक्षिक",monthly:"मासिक",quarterly:"त्रैमासिक",halfyearly:"अर्धवार्षिक",yearly:"वार्षिक"};
let TEAM_MEMBERS = [];
function fillMemberSelect(){
  const opts = TEAM_MEMBERS
    .filter(m=>String(m.designation||"").toLowerCase()!=="founder" && !(auth.currentUser && m._uid===auth.currentUser.uid))
    .map(m=>'<option value="'+esc(m._uid)+'" data-i18n-user="'+esc(m.name_local||m.name_roman||m.name||m.email||m._uid)+'">'+esc(m.name_local||m.name_roman||m.name||m.email||m._uid)+' — '+mxLabel(String(m.designation||"").toLowerCase())+'</option>').join("");
  const sel = $("tMem"); if(sel) sel.innerHTML = opts;
  const lv = $("lvMem"); if(lv) lv.innerHTML = opts; /* v1.4 छँटाई (समकक्ष/एक-ऊपर) server पर — यह सिर्फ़ सूची */
}
async function loadTasks(){
  const el = $("taskList"); if(!el) return;
  try{
    const qs = await getDocs(collection(db,"tasks"));
    const uid = auth.currentUser ? auth.currentUser.uid : "";
    let rows = []; qs.forEach(d=>{ const t=d.data(); t._id=d.id; rows.push(t); });
    rows.sort((a,b)=>((b.at&&b.at.toMillis)?b.at.toMillis():0)-((a.at&&a.at.toMillis)?a.at.toMillis():0));
    if(rows.length===0){ el.innerHTML='<span class="note">अभी कोई काम दर्ज नहीं।</span>'; return; }
    el.innerHTML = rows.map(t=>{
      const mine = (t.to===uid);
      const st = t.status||"pending";
      const stChip = st==="done" ? '<span class="chip appr">✅ पूरा</span>' : st==="ongoing" ? '<span class="chip prov">🔵 चालू</span>' : '<span class="chip off">⏳ pending</span>';
      const who = mine ? '(मुझे मिला)' : '(मैंने सौंपा → '+mxLabel(String(t.to_designation||"").toLowerCase())+')';
      const btns = (st!=="done")
        ? '<div class="acts">'
          + (st==="pending"?'<button class="abtn ok" data-tact="ongoing" data-tid="'+t._id+'">▶️ चालू करें</button>':'')
          + '<button class="abtn ok" data-tact="done" data-tid="'+t._id+'">✅ पूरा</button></div>'
        : '';
      return '<div class="mem"><div class="r1"><span class="nm">'+US(t.title||"—")+'</span>'+stChip+'<span class="rg">'+who+'</span></div>'
        + (t.detail?'<div class="r2">'+US(t.detail)+'</div>':'')
        + btns + '<div class="msg" id="tmsg-'+t._id+'"></div></div>';
    }).join("");
  }catch(e){ el.textContent="काम-सूची नहीं खुली — rules v4 deploy जाँचें। ("+(e.code||"")+")"; }
}
async function loadReports(){
  const el = $("repList"); if(!el) return;
  try{
    const qs = await getDocs(collection(db,"reports"));
    let rows=[]; qs.forEach(d=>{ const t=d.data(); rows.push(t); });
    rows.sort((a,b)=>((b.at&&b.at.toMillis)?b.at.toMillis():0)-((a.at&&a.at.toMillis)?a.at.toMillis():0));
    if(rows.length===0){ el.innerHTML='<span class="note">अभी कोई रिपोर्ट नहीं।</span>'; return; }
    el.innerHTML = rows.slice(0,20).map(t=>
      '<div class="mem"><div class="r1"><span class="pill">'+(CYCLE_HI[t.cycle]||t.cycle)+'</span>'
      +'<span class="rg">'+fmtDate(t.at)+' · '+mxLabel(String(t.by_designation||"").toLowerCase())+'</span></div>'
      +'<div class="r2">'+US(t.text||"")+'</div></div>').join("");
  }catch(e){ el.textContent="रिपोर्टें नहीं खुलीं — rules v4 deploy जाँचें। ("+(e.code||"")+")"; }
}
document.addEventListener("click", async (ev)=>{
  const tb = ev.target.closest("[data-tact]");
  if(tb){
    const msg=$("tmsg-"+tb.getAttribute("data-tid"));
    tb.disabled=true;
    try{
      await httpsCallable(functions,"updateTaskStatus")({taskId:tb.getAttribute("data-tid"), status:tb.getAttribute("data-tact")});
      await loadTasks();
    }catch(e){ tb.disabled=false; if(msg){msg.className="msg err";msg.textContent="नहीं हुआ: "+(e&&e.message?e.message:e);} }
    return;
  }
  if(ev.target && ev.target.id==="tAssign"){
    const b=ev.target, msg=$("tMsg");
    const uid=$("tMem").value, title=($("tTitle").value||"").trim();
    if(!uid || !title){ msg.className="msg err"; msg.textContent="सदस्य व शीर्षक दोनों ज़रूरी।"; return; }
    b.disabled=true; msg.className="msg"; msg.textContent="सौंपा जा रहा है…";
    try{
      await httpsCallable(functions,"assignTask")({targetUid:uid, title:title});
      msg.className="msg ok"; msg.textContent="✅ काम सौंपा गया।"; $("tTitle").value="";
      await loadTasks();
    }catch(e){ msg.className="msg err"; msg.textContent="नहीं हुआ: "+(e&&e.message?e.message:e); }
    b.disabled=false; return;
  }
  if(ev.target && ev.target.id==="lvSet"){
    const b=ev.target, msg=$("lvMsg");
    const toUid=$("lvMem").value, until=$("lvUntil").value;
    if(!toUid || !until){ msg.className="msg err"; msg.textContent="प्रतिनिधि व अंतिम-तारीख़ दोनों ज़रूरी।"; return; }
    b.disabled=true; msg.className="msg"; msg.textContent="नियुक्त हो रहा है…";
    try{
      await httpsCallable(functions,"delegateLeave")({action:"set", toUid:toUid, until:until});
      msg.className="msg ok"; msg.textContent="🏖️ प्रतिनिधि नियुक्त — मियाद ख़त्म होते ही अधिकार अपने-आप वापस।";
      $("lvStatus").textContent="प्रतिनिधि नियुक्त ("+until+" तक)";
    }catch(e){ msg.className="msg err"; msg.textContent="नहीं हुआ: "+(e&&e.message?e.message:e); }
    b.disabled=false; return;
  }
  if(ev.target && ev.target.id==="lvCancel"){
    const b=ev.target, msg=$("lvMsg");
    if(!confirm("प्रतिनिधि हटाएँ? (जल्दी वापसी — अधिकार तुरंत आपके पास)")) return;
    b.disabled=true;
    try{
      await httpsCallable(functions,"delegateLeave")({action:"cancel"});
      msg.className="msg ok"; msg.textContent="↩️ प्रतिनिधि हटा — अधिकार वापस आपके पास।";
      $("lvStatus").textContent="कोई प्रतिनिधि नहीं";
    }catch(e){ msg.className="msg err"; msg.textContent="नहीं हुआ: "+(e&&e.message?e.message:e); }
    b.disabled=false; return;
  }
  if(ev.target && ev.target.id==="rSend"){
    const b=ev.target, msg=$("rMsg");
    const cycle=$("rCycle").value, text=($("rText").value||"").trim();
    if(!text){ msg.className="msg err"; msg.textContent="रिपोर्ट-सामग्री लिखें।"; return; }
    b.disabled=true; msg.className="msg"; msg.textContent="भेजी जा रही है…";
    try{
      await httpsCallable(functions,"submitReport")({cycle:cycle, text:text});
      msg.className="msg ok"; msg.textContent="📤 रिपोर्ट दर्ज — Founder तक (batch-दौर में उनके पैनल पर भी दिखेगी)।"; $("rText").value="";
      await loadReports();
    }catch(e){ msg.className="msg err"; msg.textContent="नहीं हुआ: "+(e&&e.message?e.message:e); }
    b.disabled=false; return;
  }
});

} /* team-engines end */

/* ═══ external-mode पहरा — registrations से (आवेदक-स्वयं rules-दायरा) ═══ */
async function isFounderUser(user){
  try{ const s=await getDoc(doc(db,"teams",user.uid)); return s.exists() && String((s.data()||{}).designation||"").toLowerCase()==="founder"; }
  catch(e){ return false; }
}
/* (v6.23.0) Founder का देखने वाला मोड: नमूना-रूप, या ?nazar=<ACS नंबर> वाले खाते की नज़र से */
async function founderView(user){
  const roles = EXT_ROLES.length ? EXT_ROLES : ALLOWED;
  const want = String(NZ||"").trim();
  let reg=null, note="", other=null;
  if(want && want!=="1"){
    if(!/^[A-Za-z0-9_.-]{3,60}$/.test(want)) note="nf";
    else try{
      const s=await getDoc(doc(db,"registrations",want));
      let r=s.exists()?s.data():null;
      if(!r){ const qs=await getDocs(query(collection(db,"registrations"), where("regNo","==",want), limit(1))); qs.forEach(d=>{ r=d.data(); }); }
      if(!r) note="nf";
      else if(roles.indexOf(String(r.role||"").toLowerCase())===-1){ note="role"; other=r; }
      else if(!r.authUid) note="nouid";
      else reg=r;
    }catch(e){ note="err"; }
  }
  if(reg) VIEW={ uid:String(reg.authUid), regNo:String(reg.regNo||want), sample:false };
  else { VIEW={ uid:"nazar-namuna", regNo:"", sample:true };
    reg={ role:roles[0], regNo:"", status:"approved", name_local:"Founder", formFields:{}, documents:{} }; }
  modeKnown();
  await guardExternalRender(user, reg);
  nazarBar(reg, roles, note, other, want);
}
function nazarBar(reg, roles, note, other, want){
  const old=$("nazarBar"); if(old) old.remove();
  const bar=document.createElement("div"); bar.id="nazarBar"; bar.className="nazar";
  const P=(t)=>'<div class="nzp">'+t+'</div>';
  let h='<div class="nzh">👁 <span>Founder का देखने वाला मोड</span></div>';
  if(VIEW.sample) h+=P('<span>अभी नमूना-रूप खुला है: किसी खाते का data नहीं दिख रहा।</span>');
  else h+=P('<span>अभी इस खाते की नज़र से:</span> <b>'+US(reg.name_local||reg.name_roman||reg.name||"")+'</b> · '+esc(VIEW.regNo));
  if(note==="nf") h+=P('<span class="nze">यह ACS नंबर नहीं मिला:</span> '+esc(want));
  if(note==="err") h+=P('<span class="nze">यह खाता पढ़ा नहीं जा सका:</span> '+esc(want));
  if(note==="nouid") h+=P('<span class="nze">इस खाते का login अभी बना नहीं है:</span> '+esc(want));
  if(note==="role"){ const c=MXC.find(x=>x.key===String(other.role||"").toLowerCase());
    h+=P('<span class="nze">यह खाता दूसरी भूमिका का है:</span> <b>'+esc(pubName(other))+'</b>'+
      (c&&c.dashboard?' <a class="nzl" href="'+esc(c.dashboard)+'?nazar='+encodeURIComponent(want)+'">उसका घर खोलें</a>':'')); }
  h+=P('<span>देखने के मोड में कोई बटन कुछ नहीं बदलता: लिखने वाला हर काम बंद है।</span>');
  if(NO_GATEWAY_EXT.indexOf(roles[0])>-1) h+=P('<span>पढ़ाई की प्रगति और करियर टेस्ट का नतीजा फ़ोन में रहता है: यहाँ वह इसी फ़ोन का दिखेगा।</span>');
  h+='<div class="nzf"><label for="nzReg">किसी खाते की नज़र से देखें (ACS नंबर):</label>'+
     '<input id="nzReg" type="text" inputmode="latin" autocomplete="off" placeholder="ACS-2026-123456" value="'+esc(VIEW.sample?"":VIEW.regNo)+'">'+
     '<button type="button" class="abtn nzb" data-nz="go">👁 देखें</button></div>'+
     '<div class="nzf"><button type="button" class="abtn nzb" data-nz="list">📋 इस भूमिका के खाते दिखाएँ</button>'+
     (VIEW.sample?'':'<button type="button" class="abtn nzb" data-nz="sample">↩ नमूना-रूप</button>')+
     '<a class="abtn nzb" href="/dashboard/founder/">← Founder Dashboard</a></div><div id="nzList"></div>';
  bar.innerHTML=h;
  const av=$("appView"); if(av && av.parentNode) av.parentNode.insertBefore(bar, av);
  const tw=$("tbWho"); if(tw) tw.innerHTML="👁 "+tw.innerHTML.replace("👤 ","");
  bar.addEventListener("click", async function(ev){
    const b=ev.target&&ev.target.closest?ev.target.closest("[data-nz]"):null; if(!b) return;
    const act=b.getAttribute("data-nz");
    if(act==="sample"){ location.href=HOME+"?nazar=1"; return; }
    if(act==="pick"){ location.href=HOME+"?nazar="+encodeURIComponent(b.getAttribute("data-reg")); return; }
    if(act==="go"){ const v=String(($("nzReg")||{}).value||"").trim(); if(v) location.href=HOME+"?nazar="+encodeURIComponent(v); return; }
    if(act==="list"){
      const box=$("nzList"); box.innerHTML='<span class="note">खाते आ रहे हैं…</span>';
      try{
        const qs=await getDocs(query(collection(db,"registrations"), where("role","==",roles[0]), limit(25)));
        const L=[]; qs.forEach(d=>{ const r=d.data()||{}; if(r.status!=="cancelled" && r.authUid && r.regNo) L.push(r); });
        if(!L.length){ box.innerHTML='<span class="note">इस भूमिका का कोई खाता नहीं मिला।</span>'; return; }
        box.innerHTML='<div class="nzp"><span>किसी खाते पर दबाएँ (पहले 25):</span></div>'+L.map(r=>
          '<button type="button" class="nzr" data-nz="pick" data-reg="'+esc(r.regNo)+'">'+US(r.name_local||r.name_roman||r.name||"")+' · '+esc(r.regNo)+'</button>').join("");
      }catch(e){ box.innerHTML='<span class="note" style="color:#B71C1C">सूची नहीं आई: </span>'+esc((e&&e.message)||e); }
    }
  });
}
async function guardExternal(user){
  if(NZ!==null && await isFounderUser(user)){
    try{ await founderView(user); }catch(e){ showLoadError("dashboard नहीं दिखा (देखने का मोड)", e); }
    return; }
  let reg=null, t0=0;
  try{
    const qs = await getDocs(query(collection(db,"registrations"), where("authUid","==",user.uid)));
    qs.forEach(d=>{
      const r=d.data();
      if(!REG_OK(r.status)) return;   /* (v6.52.0) निरस्त, निलंबित, अनजान स्थिति: नहीं */
      const okRoles = EXT_ROLES.length ? EXT_ROLES : ALLOWED;
      if(okRoles.indexOf(String(r.role||"").toLowerCase())===-1) return;
      const t=(r.createdAt&&r.createdAt.toMillis)?r.createdAt.toMillis():0;
      if(!reg || t>t0){ reg=r; t0=t; }
    });
  }catch(e){ /* नीचे deny */ }
  if(!reg){
    /* (v6.23.0) अपना registration नहीं, पर Founder है: देखने का मोड (नमूना-रूप) */
    if(await isFounderUser(user)){
      try{ await founderView(user); }catch(e){ showLoadError("dashboard नहीं दिखा (देखने का मोड)", e); }
      return; }
    modeKnown(); show("denyView"); return; }

  modeKnown();
  try{ await guardExternalRender(user, reg); }
  catch(e){ showLoadError("dashboard नहीं दिखा (बाहरी-role)", e); }
}

/* (19-Jul-2026, v3.5-घ) profile-भरने का पूरा हिस्सा अलग function में — पूरी तरह
   guardExternal की try-catch के भीतर चलता है; कोई भी अनपेक्षित data अब चुप्पी में
   नहीं दबेगा, दिखता संदेश देगी (गूँगा-fallback निषेध नियम, Laxmi-केस से सीखा)। */
/* (v6.12.0, खेप 4 भाग 2 v1.1; Founder का फ़ैसला 2-ब, 14-Nov-2026) विद्यार्थी का नियम-पत्र बदला हो, तो आगे बढ़ने से पहले दोबारा सहमति।
   परदा साझा फ़ाइल /assets/rules-gate.js में है (login और करियर टेस्ट का पन्ना भी उसी को बुलाते हैं)।
   वह फ़ाइल न लद पाए, तब भी परदा लगता है (पन्ना दोबारा खोलने को कहता है)। सेवाएँ server पर भी इसी जाँच से रुकी हैं। */
function rulesGate(){
  import("/assets/rules-gate.js").then(function(m){
    return m.rulesGate({ functions: functions, httpsCallable: httpsCallable, logout: function(){ if(window.doLogout) window.doLogout(); } });
  }).catch(function(){
    if(document.getElementById("rulesGate")) return;
    const ov=document.createElement("div"); ov.id="rulesGate";
    ov.style.cssText="position:fixed;inset:0;z-index:2147483000;background:rgba(11,31,58,.96);display:flex;align-items:flex-start;justify-content:center;padding:16px;overflow:auto";
    ov.innerHTML='<div style="background:#fff;color:#0B1F3A;border-radius:14px;max-width:560px;width:100%;padding:20px;margin:24px 0;font-size:18px;line-height:1.7"><h2 style="font-size:22px;margin:0 0 8px">📜 पन्ना पूरा नहीं खुल पाया</h2><p>इंटरनेट देखकर पन्ना दोबारा खोलें।</p><button id="rulesGateReload" class="abtn ok" style="font-size:20px;padding:12px 18px">दोबारा खोलें</button></div>';
    document.body.appendChild(ov);
    document.getElementById("rulesGateReload").onclick=function(){ location.reload(); };
  });
}

async function guardExternalRender(user, reg){
  EXT_REG = reg;
  /* v4.1 (16-Jul-2026, काम-6): v1.3-(क) — प्रशिक्षु-roles का खाता सीधा चालू;
     उन पर न provisional-पर्दा, न "अस्थायी" pill (भ्रामक-संदेश होल बंद)। */
  const roleKey0 = String((reg.role)||ALLOWED[0]||"").toLowerCase();
  const noGate = (NO_GATEWAY_EXT.indexOf(roleKey0)>-1);
  if(noGate && !VIEW) rulesGate();   /* देखने के मोड में नियम-पत्र की सहमति नहीं माँगी जाती */
  /* v6.7.1: English-परत का import अब early-boot पर (NO_GATEWAY_EXT के पास) —
     registration-lookup/deny/error हर अवस्था में toggle मिले। */
  const isActive = noGate ? true : (reg.status==="approved");
  if(!isActive) $("provBar").classList.add("on");
  setTxt("desigPill", ROLE_LABEL + (isActive ? "" : " (अस्थायी — जाँच में)"));

  const whoName = reg.name_local || reg.name_roman || reg.name || reg.fullName || (user.email||"");
  setTxt("pName", whoName);
  setTxt("pReg", reg.regNo || "—");
  setTxt("pLevel", ROLE_LABEL);
  const area = [reg.country, reg.state, (reg.rm_districts&&reg.rm_districts.join)?reg.rm_districts.join(", "):reg.rm_districts].filter(Boolean).join(" · ");
  setTxt("pArea", area || "—");
  geoPretty($("pArea"), reg.country, reg.state);
  setTxt("pEmail", reg.email || (user.email||"—"));
  setTxt("pPhone", reg.phone || reg.mobile || "—");
  $("tbWho").innerHTML = "👤 " + US(whoName) + " · " + esc(reg.regNo||ROLE_LABEL);
  $("tbWho").title = "UID: " + user.uid;
  window.ACS_REGNO = reg.regNo || "";   /* (29-Jul K2) badge-मॉड्यूल हेतु regNo साझा-याद */
  const ffD = reg.formFields || {};
  /* (29-Jul K3, Founder) गृह-जिला ख़ाली न रहे — क्रम: वांछित जिला → form-जिला → पिन-पता */
  const homeDistE = (reg.rm_districts && reg.rm_districts.length ? reg.rm_districts[0]
    : (ffD.desired_district || reg.desired_district || reg.district || ffD.district || ffD.pincode_address || ""));
  const pubAreaE = [reg.country, reg.state, (reg.rm_districts&&reg.rm_districts.join)?reg.rm_districts.join(", "):""].filter(Boolean).join(" · ");
  fillPubCard(whoName, reg.photo_public || regDocPhoto(reg), ROLE_LABEL, pubAreaE, homeDistE, reg.state||"");
  showBannerName(ffD.org_name || ffD.class_name || "");
  bannerBox(reg);   /* (v6.37, N-2b) बैनर-नाम जोड़ना या बदलना, ACS की जाँच के साथ */
  geoPretty($("pubArea"), reg.country, reg.state); geoPretty($("pubState"), reg.country, reg.state);

  /* दस्तावेज़-chips */
  const docs = reg.documents || reg.docs || {};
  const wrap = $("docWrap"); wrap.innerHTML = docChips(docs);
  setTxt("docNote", Object.keys(docs).length ? "" : "आवेदन में कोई दस्तावेज़-link दर्ज नहीं।");

  /* (27-Jul, E1) असली 2-कदम स्थिति — status-कार्ड व approval-पैनल दोनों में।
     पुराना "अगले दौर में" वाक्य व UI पर कूट-नाम — दोनों होल बंद। */
  function twoStepHTML(r){
    const rv=(r&&r.rmVerify)||{};
    const s1 = rv.status==="verified"
        ? '<span style="color:#1b4d20;font-weight:700">✅ कदम-1: RM भौतिक-सत्यापन पूरा</span>'
      : rv.status==="failed"
        ? '<span style="color:#B71C1C;font-weight:700">❌ कदम-1: सत्यापन असफल</span>'+(rv.note?' — '+US(rv.note)+' (सुधार कर दोबारा तैयार रहें)':'')
        : '<span style="color:#8a5a00;font-weight:700">⏳ कदम-1: RM भौतिक-सत्यापन बाक़ी</span>';
    let s2='<span class="note">कदम-2: अंतिम मुहर (आपके राज्य के ZM या Founder) — कदम-1 के बाद</span>';
    if(r && r.status==="approved") s2='<span style="color:#1b4d20;font-weight:800">🎉 कदम-2: स्वीकृत — सब काम-अधिकार खुले</span>';
    else if(r && r.status==="rejected"){
      const rj=(r.rejection&&r.rejection.reason)?(' — '+US(r.rejection.reason)):'';
      s2='<span style="color:#B71C1C;font-weight:700">⚠️ कदम-2: अस्वीकृत'+rj+'</span>';
    }
    return '<div class="pd">'+s1+'</div><div class="pd">'+s2+'</div>';
  }
  if(NO_GATEWAY_EXT.includes(String(reg.role||"").toLowerCase())){
    /* (29-Jul होल-बंदी) प्रशिक्षु E1-मुक्त है — "RM-सत्यापन बाक़ी" दिखाना झूठा इंतज़ार था */
    const okLine='<div class="pd" style="font-weight:800;color:var(--green)">✅ आपका खाता चालू है — कोई जाँच बाक़ी नहीं। पढ़ाई शुरू कीजिए!</div>';
    setHTML("tlWrap", okLine); setHTML("stTwoStep", okLine);
    const w=$("tlWrap"); if(w && w.previousElementSibling && w.previousElementSibling.tagName==="H2") w.previousElementSibling.style.display="none";
  } else {
    const twoStep = twoStepHTML(reg);
    setHTML("tlWrap", twoStep);
    setHTML("stTwoStep", twoStep);
  }
  setTxt("tlNote", "");

  show("appView");
  /* ── वाणी-context (v4.8 · 04-Oct): बाहरी-परिवार में भी — team-रास्ते (604) जैसा ही;
       बिना इसके vani.js 6-सेकंड बाद "लोड नहीं हो पाई" देता था (केंद्र-जाँच में पकड़ा होल) ── */
  try{ window.__ACS_VANI = { app, auth, functions, httpsCallable,
    firestore:{ getFirestore, collection, query, orderBy, onSnapshot },
    uid:user.uid, lang:"hi" }; }catch(e){}
  initNav("ext");
  /* (19-Jul) बैज-निशान: engine का hook हो तो चलाओ — न हो तो चुप (गूँगा-fallback नहीं, वैकल्पिक-सजावट) */
  if(typeof window.__acsBadgeMark==="function"){ try{ window.__acsBadgeMark(); }catch(e){} }
  /* v4.1: role-इंजन (जैसे विद्यार्थी-इंजन) को reg सौंपो — hook न हो तो चुप */
  if(typeof window.__acsExtReady==="function"){ try{ window.__acsExtReady(reg); }catch(e){} }
  startIdleTimer();   /* session बूट की शुरुआत में पक्का हो चुका (v6.53.0) */
}

/* ═══ single-session: sessions/{uid}.activeSession बदले तो logout ═══ */
/* (v6.51.0 → v6.52.0 → v6.53.0) session का पहरा "पक्का होने तक बंद"।
   v6.53.0 (चौथा ऑडिट): बूट की शुरुआत में चलता है; पुष्टि (SS_READY) से पहले पैनल कुछ नहीं पढ़ता, कुछ नहीं दिखाता।
   पुष्टि = server की बात (fromCache नहीं, अधूरी लिखाई नहीं) कि sessions/{uid}.activeSession इसी पन्ने का session-नंबर है;
   staff-पैनल पर साथ में server का otp:true, otpExp आगे, और otpRoles में इस पैनल की भूमिका (या "team")।
   पर्दे: "session" (जाँच न हो सकी: दोबारा कोशिश = इसी session को फिर जाँचो), "lost" (session ग़ायब: दोबारा कोशिश = सीखने
   वाले पैनल पर नया session, gjLogin), "otp" (OTP वाला session नहीं या समय गया: सिर्फ़ "बाहर निकलें")।
   पुष्टि के बाद इंटरनेट कटे (सिर्फ़ cache की बात): पैनल जैसा था वैसा; लौटते ही server की बात फिर जाँची जाती है।
   दूसरी जगह login = logout (पहले जैसा)। */
const SS_T = { msg: "आपका session शुरू नहीं हो सका। Internet जाँचकर दोबारा कोशिश करें।", retry: "दोबारा कोशिश करें", out: "बाहर निकलें (Logout)",
  otp: "इस पैनल के लिए इसी login का OTP ज़रूरी है। बाहर निकलकर दोबारा login करें।" };
let SS_UNSUB = null, SS_TIMER = null, SS_EXP = null, SS_OK = false, SS_RES = null;
const SS_READY = new Promise(function(r){ SS_RES = r; });
try{ localStorage.removeItem("acs_otp_sid"); }catch(e){}   /* v1.1.2 का browser वाला OTP-निशान: अब किसी काम का नहीं */
function ssStop(){ if(SS_UNSUB){ try{ SS_UNSUB(); }catch(e){} SS_UNSUB=null; } clearTimeout(SS_TIMER); SS_TIMER=null; clearTimeout(SS_EXP); SS_EXP=null; }
function ssBlock(on){
  let b=document.getElementById("ssBlock");
  if(on){ if(!b){ b=document.createElement("div"); b.id="ssBlock"; b.setAttribute("aria-hidden","true");
      b.style.cssText="position:fixed;inset:0;z-index:99998;background:rgba(255,255,255,0)"; document.body.appendChild(b); } }
  else if(b) b.remove();
}
/* server के लिखे otpRoles में इस पैनल की भूमिका? टीम-पैनल: "team" (या dual-घर की बाहरी भूमिका); बाहरी पैनल: अपनी भूमिका या "team" (Founder) */
function otpRoleOk(list){
  list = Array.isArray(list) ? list.map(String) : [];
  if(list.indexOf("team")>-1) return true;
  if(MODE==="team") return EXT_ROLES.some(function(r){ return list.indexOf(r)>-1; });
  return NZ===null && ALLOWED.some(function(r){ return list.indexOf(r)>-1; });
}
function sessionCurtain(user, kind){
  ssStop();
  const old=document.getElementById("ssCurtain"); if(old) old.remove();
  const c=document.createElement("div"); c.id="ssCurtain"; c.setAttribute("role","alertdialog");
  c.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(11,31,58,.96);display:flex;align-items:center;justify-content:center;padding:20px";
  const b=document.createElement("div"); b.style.cssText="background:#fff;border-radius:14px;padding:22px 18px;max-width:420px;width:100%;text-align:center;font-size:17px;line-height:1.7";
  const m=document.createElement("div"); m.textContent=(kind==="otp")?SS_T.otp:SS_T.msg; m.style.cssText="font-weight:700;color:#0B1F3A;margin-bottom:14px";
  b.appendChild(m);
  if(kind!=="otp"){
    const r=document.createElement("button"); r.type="button"; r.textContent=SS_T.retry; r.style.cssText="display:block;width:100%;margin:8px 0;padding:12px;font:inherit;font-weight:800;border:0;border-radius:10px;background:#1565C0;color:#fff;cursor:pointer";
    r.onclick=function(){ c.remove(); if(kind==="lost"){ try{ localStorage.removeItem("acs_sid"); }catch(e){} } startSessionWatch(user); };
    b.appendChild(r);
  }
  const o=document.createElement("button"); o.type="button"; o.textContent=SS_T.out; o.style.cssText="display:block;width:100%;margin:8px 0;padding:12px;font:inherit;font-weight:800;border:2px solid #1565C0;border-radius:10px;background:#fff;color:#1565C0;cursor:pointer";
  o.onclick=function(){ if(window.doLogout) window.doLogout(); };
  b.appendChild(o); c.appendChild(b); document.body.appendChild(c);
}
async function startSessionWatch(user){
  ssStop(); ssBlock(true);
  let mySid = ""; try{ mySid = localStorage.getItem("acs_sid")||""; }catch(e){}
  if(!mySid){
    /* staff-पैनल: OTP के बिना नया session नहीं (दूसरे फ़ोन का session बेवजह बंद न हो); सीखने वाला पैनल: नया session server से */
    if(NEED_OTP){ sessionCurtain(user, "otp"); return; }
    try{
      const res = await httpsCallable(functions,"gjLogin")({});
      mySid = (res && res.data && res.data.sessionId) || "";
      if(mySid){ try{ localStorage.setItem("acs_sid", mySid); }catch(e){} }   /* लिखा न जा सके, तब भी इस पन्ने का पहरा इसी नंबर से */
    }catch(e){}
  }
  if(!mySid){ sessionCurtain(user, "session"); return; }
  SS_TIMER=setTimeout(function(){ if(!SS_OK) sessionCurtain(user, "session"); }, 15000);
  SS_UNSUB = onSnapshot(doc(db,"sessions",user.uid), { includeMetadataChanges: true }, (snap)=>{
    const md = snap && snap.metadata;
    if(md && (md.fromCache || md.hasPendingWrites)) return;   /* सिर्फ़ server की पक्की बात */
    const d = (snap && snap.exists()) ? snap.data() : null;
    const act = d && d.activeSession;
    if(!act){ sessionCurtain(user, NEED_OTP ? "otp" : "lost"); return; }
    if(act!==mySid){
      ssStop();
      alert("आपने दूसरी जगह login किया — यह session बंद हो रहा है।");
      doLogout(); return;
    }
    if(NEED_OTP){
      const exp = Number(d.otpExp || 0);
      if(!(d.otp===true && exp>Date.now() && otpRoleOk(d.otpRoles))){ sessionCurtain(user, "otp"); return; }
      clearTimeout(SS_EXP); SS_EXP=setTimeout(function(){ sessionCurtain(user, "otp"); }, Math.min(exp-Date.now(), 2147000000));
    }
    clearTimeout(SS_TIMER); SS_TIMER=null;
    ssBlock(false);
    if(!SS_OK){ SS_OK=true; if(SS_RES) SS_RES(true); }
  },()=>{ sessionCurtain(user, "session"); });
}

/* ═══ 10-मिनट auto-logout (screen-silent) ═══ */
let idleT=null;
function resetIdle(){ clearTimeout(idleT); idleT=setTimeout(()=>{ if(window.__acsVaniActive || window.__acsExamActive){ resetIdle(); return; }   /* (v6.40.0) परीक्षा चलते समय भी नहीं */ alert("10 मिनट से कोई हलचल नहीं — सुरक्षा के लिए logout।"); doLogout(); }, 10*60*1000); }
function startIdleTimer(){
  ["click","keydown","scroll","touchstart","mousemove"].forEach(ev=>document.addEventListener(ev,resetIdle,{passive:true}));
  resetIdle();
}

window.doLogout = async ()=>{ try{ await signOut(auth); }catch(e){} try{ localStorage.removeItem("acs_sid"); localStorage.removeItem("acs_otp_sid"); }catch(e){} location.href="/dashboard/index.html"; };

/* ═══════════════════════════════════════════════════════════════
   v4.2 (काम-6 चरण-1+2) — प्रशिक्षु-इंजन: तीनों प्रशिक्षु-घरों पर जागे
   (student · jobseeker · entrepreneur — NO_GATEWAY_EXT)।
   (1) Guardian-नोट (10-18 नियम) — reg.dob से उम्र गिनकर।
   (2) 📚 मुफ़्त कोर्स-सूची — /assets/courses_data.js आलसी-load (पैनल खुलने पर ही);
       url-नियम (v2.4-क8): url वाले कोर्स पर ही "पढ़ें" बटन — मरा पता कभी नहीं;
       scale-नियम (v1.8-ख2): 50-50 की खेप, "और देखें" से आगे;
       data की पुरानी चौकोर bracket-जोड़ी दिखाते समय गोल ( ) में बदले (लिपि-नियम)।
   ═══════════════════════════════════════════════════════════════ */
if (MODE==="external" && ALLOWED.length===1 && NO_GATEWAY_EXT.indexOf(ALLOWED[0])>-1) {
  const TRAINEE_ROLE = ALLOWED[0];

  /* होल-बंदी (31-Jul, Founder-screenshot "loadRazorpay is not defined"): असली फ़ंक्शन
     बैज-इंजन के अपने block-scope (नीचे ~1705) में है — यह प्रशिक्षु-इंजन block उसे नहीं देखता
     (ES-module block-scope; rb-bug v5.6.2 जैसा ही पैटर्न)। यहीं अपनी local-copy — cert-order
     बटन (₹125 प्रमाण पत्र) इसी scope में है, इसी की ज़रूरत है। */
  function loadRazorpay(){
    return new Promise((res,rej)=>{
      if(window.Razorpay){ res(); return; }
      const s=document.createElement("script");
      s.src="https://checkout.razorpay.com/v1/checkout.js";
      s.onload=()=>res(); s.onerror=()=>rej(new Error("भुगतान-पृष्ठ नहीं खुला — network जाँचें"));
      document.body.appendChild(s);
    });
  }

  window.__acsExtReady = function(reg){
    /* (v6.40.0, खेप E-2) ACS EXAM ऐप में परीक्षा अधूरी हो (ऐप बंद होकर खुला, या पन्ना दोबारा खुला): परीक्षा का परदा अपने-आप खुले */
    try{
      if(window.ACSApp && typeof window.ACSApp.examState==="function"){
        const xs = JSON.parse(window.ACSApp.examState()||"null");
        if(xs && xs.cid && (xs.active || xs.pending)) setTimeout(function(){ examOpenNew(xs.cid); }, 400);
      }
    }catch(e){}
    try{
      const d = new Date(String(reg.dob||""));
      if(isNaN(d.getTime())) return;
      const now = new Date();
      let age = now.getFullYear()-d.getFullYear();
      const m = now.getMonth()-d.getMonth();
      if(m<0 || (m===0 && now.getDate()<d.getDate())) age--;
      if(!(age>0 && age<18)) return;
      const el = $("stGuard");
      if(!el) return;
      el.style.display="block";
      if(TRAINEE_ROLE==="jobseeker"){
        el.textContent = "ℹ️ आपकी उम्र "+age+" साल है — job-तैयारी 16 साल से चलती है, पर असली job व joining 18 साल से। 16 से 18 पर प्रशिक्षण-कैंप व भ्रमण Guardian (अभिभावक) की सहमति से।";
      } else if(TRAINEE_ROLE==="entrepreneur"){
        el.textContent = "ℹ️ आपकी उम्र "+age+" साल है — 18 से पहले paid-सेवा, Industrial Tour व क़ानूनी काग़ज़ों पर Guardian (अभिभावक) की सहमति ज़रूरी है।";
      } else {
        el.textContent = "ℹ️ आपकी उम्र "+age+" साल है — paid-सेवा, workshop-कैंप व भ्रमण पर Guardian (अभिभावक) की सहमति ज़रूरी है (10-18 नियम)।";
      }
    }catch(e){}
  };

  let CRS_LOADED=false, CRS_ALL=[], CRS_SHOWN=0;
  const CRS_PAGE=50; /* scale-नियम: 50-50 खेप */
  const noSq = (t)=>String(t||"").split("[").join("(").split("]").join(")");

  function crsCollect(){
    /* courses_data.js की चार सूचियाँ — जो मौजूद हों वही (data बदले तो अपने-आप) */
    const G=[["🌱 स्वरोजगार कोर्स", (typeof SELF_EMP_COURSES!=="undefined")?SELF_EMP_COURSES:[]],
             ["🏢 प्राइवेट नौकरी कोर्स", (typeof PRIVATE_JOB_COURSES!=="undefined")?PRIVATE_JOB_COURSES:[]],
             ["🏘️ स्थानीय नौकरी कोर्स", (typeof LOCAL_JOB_COURSES!=="undefined")?LOCAL_JOB_COURSES:[]],
             ["🏛️ सरकारी तैयारी कोर्स", (typeof GOVT_JOB_COURSES!=="undefined")?GOVT_JOB_COURSES:[]]];
    CRS_ALL=[]; G.forEach(g=>{ (g[1]||[]).forEach(c=>CRS_ALL.push({g:g[0], c:c})); });
  }

  /* ══ (01-Sep, Founder-आदेश "प्रजेंटेशन सुधारो") कोर्स-सूची v2 — विश्व-EdTech पैटर्न:
     ① "पूरे बने कोर्स" पहले, अलग-अलग रंग-पट्टी + चिह्न + प्रगति (Coursera/Udemy-शैली कार्ड-रेल)
     ② 90-दिन भाषा-कोर्स अलग रेल (झंडा-चिह्न, CEFR/परीक्षा-चिप)
     ③ 120 शुरुआती भाषाएँ = Duolingo-शैली चिप-ग्रिड + खोज + गलियारा-समूह (एक घर: window.KKB_GROUPS)
     ④ बिना-पाठ कोर्स = सिर्फ़ गिनती-पंक्ति (ईमानदार-पैनल; मरा बटन नहीं)
     पुराना 50-50 खेप-मॉडल हटा — कार्ड ≤20, चिप 120 (हल्के) — scale-नियम बचा। */
  const CRS_ICON = { SE009:"🛒", SE017:"🖨️", SE021:"🔥", SE022:"🛵", SE023:"🍄", SE025:"🧩", SE026:"💻", SE010:"🧵", SE027:"👗", PJ016:"💻", PJ017:"🤖", LJ011:"🔧",
    PJ058:"🗣️", PJ112:"🗣️", PJ113:"🗣️", PJ119:"🗣️", PJ111:"🗣️", PJ116:"🗣️", PJ117:"🗣️", PJ118:"🗣️", PJ115:"🗣️", PJ100:"🗣️", PJ093:"🗣️", PJ063:"🗣️", PJ134:"🗣️", PJ136:"🗣️", PJ133:"🗣️", PJ131:"🗣️", PJ098:"🗣️", PJ097:"🗣️", PJ132:"🗣️", PJ145:"🗣️", PJ092:"🗣️", PJ090:"🗣️", PJ095:"🗣️", PJ122:"🗣️", PJ140:"🗣️", PJ101:"🗣️", PJ130:"🗣️", PJ120:"🗣️", PJ064:"🗣️", PJ062:"🗣️", PJ099:"🗣️", PJ129:"🗣️", PJ061:"🗣️", PJ135:"🗣️", PJ094:"🗣️", PJ110:"🗣️", PJ096:"🗣️", PJ091:"🗣️", PJ423:"🗣️", PJ424:"🗣️", PJ018:"🇬🇧", PJ022:"🇸🇦", PJ086:"🇫🇷", PJ021:"🇪🇸", PJ026:"🇯🇵", PJ031:"🇰🇷", PJ125:"🇩🇪", PJ052:"🇷🇺", PJ137:"🇮🇱", PJ024:"🇧🇷", PJ019:"🇮🇳", PJ029:"🇮🇳", PJ028:"🇮🇳", PJ023:"🇮🇳", PJ057:"🇮🇳", PJ041:"🇮🇳", PJ039:"🇮🇳", PJ033:"🇮🇳", PJ056:"🇮🇳", PJ055:"🇮🇳", PJ035:"🇮🇷", PJ049:"🇮🇳", PJ046:"🇮🇳", PJ027:"🇮🇳", PJ047:"🇳🇵", PJ032:"🇰🇪", PJ038:"🇮🇳", PJ020:"🇨🇳", PJ025:"🇮🇩", PJ030:"🇹🇷", PJ042:"🇮🇳", PJ126:"🇮🇹", PJ070:"🇲🇾", PJ065:"🇻🇳", PJ066:"🇹🇭", PJ147:"🇮🇳", PJ127:"🇵🇱", PJ128:"🇺🇦", PJ138:"🇭🇷", PJ139:"🇷🇸", PJ141:"🇱🇹", PJ143:"🇸🇰", PJ142:"🇫🇮", PJ144:"🇬🇪", PJ059:"🇮🇳", PJ043:"🇮🇳", PJ104:"🇮🇳", PJ103:"🇮🇳", PJ050:"🇮🇳", PJ053:"🇮🇳", PJ054:"🇮🇳", PJ040:"🇮🇳", PJ060:"🇮🇳", PJ048:"🇮🇳", PJ044:"🇮🇳", PJ051:"🇮🇳", PJ108:"🇮🇳", PJ107:"🇮🇳", PJ109:"🇮🇳", PJ105:"🇮🇳", PJ106:"🇮🇳", PJ045:"🇮🇳", PJ102:"🇮🇳", PJ148:"🇮🇳", PJ149:"🇮🇳", PJ150:"🇮🇳", PJ151:"🇮🇳", PJ152:"🇮🇳", PJ153:"🇮🇳", PJ154:"🇮🇳", PJ155:"🇮🇳", PJ156:"🇮🇳", PJ157:"🇮🇳", PJ158:"🇮🇳", PJ159:"🇮🇳", PJ160:"🇮🇳", PJ161:"🇮🇳", PJ162:"🇮🇳", PJ163:"🇮🇳", PJ164:"🇮🇳", PJ165:"🇮🇳", PJ166:"🇮🇳", PJ167:"🇮🇳", PJ168:"🇮🇳", PJ169:"🇮🇳", PJ170:"🇮🇳", PJ171:"🇮🇳", PJ172:"🇮🇳", PJ173:"🇮🇳", PJ174:"🇮🇳", PJ175:"🇮🇳", PJ176:"🇮🇳", PJ177:"🇮🇳", PJ178:"🇮🇳", PJ179:"🇮🇳", PJ180:"🇮🇳", PJ181:"🇮🇳", PJ182:"🇮🇳", PJ183:"🇮🇳", PJ184:"🇮🇳", PJ185:"🇮🇳", PJ186:"🇮🇳", PJ187:"🇮🇳", PJ188:"🇮🇳", PJ189:"🇮🇳", PJ190:"🇮🇳", PJ191:"🇮🇳", PJ192:"🇮🇳", PJ193:"🇮🇳", PJ194:"🇮🇳", PJ195:"🇮🇳", PJ196:"🇮🇳", PJ197:"🇮🇳", PJ198:"🇮🇳", PJ199:"🇮🇳", PJ200:"🇮🇳", PJ201:"🇮🇳", PJ202:"🇮🇳", PJ203:"🇧🇹", PJ204:"🇵🇰", PJ205:"🇲🇻", PJ206:"🇳🇵", PJ207:"🇧🇩", PJ208:"🇴🇲", PJ209:"🇦🇪", PJ210:"🇨🇳", PJ211:"🇨🇳", PJ212:"🇨🇳", PJ213:"🇨🇳", PJ214:"🇷🇺", PJ215:"🇷🇺", PJ216:"🇷🇺", PJ217:"🇷🇺", PJ218:"🇷🇺", PJ219:"🇷🇺", PJ220:"🇷🇺", PJ221:"🇷🇺", PJ429:"🇷🇺", PJ430:"🇷🇺", PJ431:"🇬🇳", PJ432:"🇲🇲", PJ222:"🇷🇺", PJ223:"🇷🇺", PJ224:"🇷🇺", PJ225:"🇷🇺", PJ226:"🇷🇺", PJ227:"🇷🇺", PJ228:"🇷🇺", PJ229:"🇰🇷", PJ230:"🇯🇵", PJ231:"🇯🇵", PJ232:"🇯🇵", PJ233:"🇯🇵", PJ234:"🇯🇵", PJ235:"🇯🇵", PJ236:"🌏", PJ237:"🌏", PJ238:"🌏", PJ239:"🌏", PJ240:"🌏", PJ241:"🌏", PJ242:"🌏", PJ243:"🌏", PJ244:"🌏", PJ245:"🌏", PJ246:"🌏", PJ247:"🌏", PJ248:"🌏", PJ249:"🌏", PJ250:"🌏", PJ251:"🌏", PJ252:"🌏", PJ253:"🌏", PJ254:"🌏", PJ255:"🌏", PJ256:"🌏", PJ257:"🌏", PJ258:"🌏", PJ259:"🌏", PJ260:"🌏", PJ261:"🌏", PJ262:"🌏", PJ263:"🌏", PJ264:"🌏", PJ265:"🌏", PJ266:"🌏", PJ267:"🌏", PJ268:"🌏", PJ269:"🌏", PJ270:"🌏", PJ271:"🌏", PJ272:"🌏", PJ273:"🌏", PJ274:"🌏", PJ275:"🌏", PJ276:"🌏", PJ277:"🌏", PJ278:"🌏", PJ279:"🌏", PJ280:"🌏", PJ281:"🌏", PJ282:"🌏", PJ283:"🌏", PJ284:"🌏", PJ285:"🌏", PJ286:"🌏", PJ287:"🌏", PJ288:"🌏", PJ289:"🌏", PJ290:"🌏", PJ291:"🌏", PJ292:"🌏", PJ293:"🌏", PJ294:"🌏", PJ295:"🌏", PJ296:"🌏", PJ297:"🌏", PJ298:"🌏", PJ299:"🌏", PJ300:"🌏", PJ301:"🌏", PJ302:"🌏", PJ303:"🌏", PJ304:"🌏", PJ305:"🌏", PJ306:"🌏", PJ307:"🌏", PJ308:"🌏", PJ309:"🌏", PJ310:"🌏", PJ311:"🌏", PJ312:"🌏", PJ313:"🌏", PJ314:"🌏", PJ315:"🌏", PJ316:"🌏", PJ317:"🌏", PJ318:"🌏", PJ319:"🌏", PJ320:"🌏", PJ321:"🌏", PJ322:"🌏", PJ323:"🌏", PJ324:"🌏", PJ325:"🌏", PJ326:"🌏", PJ327:"🌏", PJ328:"🌏", PJ329:"🌏", PJ330:"🌏", PJ331:"🌏", PJ332:"🌏", PJ333:"🌏", PJ334:"🌏", PJ335:"🌏", PJ336:"🌏", PJ337:"🌏", PJ338:"🌏", PJ339:"🌏", PJ340:"🌏", PJ341:"🌏", PJ342:"🌏", PJ343:"🌏", PJ344:"🌏", PJ345:"🌏", PJ346:"🌏", PJ347:"🌏", PJ348:"🌏", PJ349:"🌏", PJ350:"🌏", PJ351:"🌏", PJ380:"🌏", PJ381:"🌏", PJ382:"🌏", PJ383:"🌏", PJ384:"🌏", PJ433:"🏛️" /* कैथी-लिपि */, PJ434:"🏛️" /* तिरहुता-लिपि */, PJ425:"🌏", PJ426:"🌏", PJ427:"🌏", PJ428:"🌏", PJ385:"🌏", PJ386:"🌏", PJ387:"🌏", PJ388:"🌏", PJ389:"🌏", PJ390:"🌏",PJ391:"🌏",PJ392:"🌏",PJ393:"🌏",PJ394:"🌏", PJ395:"🌏", PJ396:"🌏", PJ397:"🌏", PJ398:"🌏", PJ399:"🌏", PJ400:"🌏", PJ401:"🌏", PJ402:"🌏", PJ403:"🌏", PJ404:"🌏", PJ405:"🌏", PJ406:"🌏", PJ407:"🌏", PJ408:"🌏", PJ409:"🌏", PJ410:"🌏", PJ411:"🌏", PJ412:"🌏", PJ413:"🌏", PJ414:"🌏", PJ415:"🌏", PJ416:"🌏", PJ417:"🌏", PJ418:"🌏", PJ419:"🌏", PJ420:"🌏", PJ421:"🌏", PJ422:"🌏", PJ352:"🌏", PJ353:"🌏", PJ354:"🌏", PJ355:"🌏", PJ356:"🌏", PJ357:"🌏", PJ358:"🌏", PJ359:"🌏", PJ360:"🌏", PJ362:"🌏", PJ363:"🌏", PJ364:"🌏", PJ365:"🌏", PJ366:"🌏", PJ367:"🌏", PJ368:"🌏", PJ369:"🌏", PJ370:"🌏", PJ371:"🌏", PJ372:"🌏", PJ373:"🌏", PJ374:"🌏", PJ375:"🌏", PJ376:"🌏", PJ377:"🌏", PJ378:"🌏", PJ379:"🌏", PJ087:"🇿🇦", PJ036:"🇳🇬", PJ082:"🇸🇴", PJ124:"🇸🇳", PJ088:"🇺🇬", PJ084:"🇷🇼", PJ089:"🇲🇼", PJ121:"🇿🇼", PJ085:"🇬🇭", PJ081:"🇪🇹", PJ123:"🇲🇱", PJ083:"🇲🇬", PJ080:"🇪🇹", PJ146:"🇪🇷", PJ076:"🇳🇬", PJ077:"🇳🇬", PJ078:"🇿🇦", PJ079:"🇿🇦", PJ075:"🏔️", PJ073:"🇵🇭", PJ034:"🇮🇩", PJ068:"🇰🇭", PJ069:"🇱🇦", PJ074:"🇲🇳", PJ067:"🇲🇲", PJ037:"🇹🇼", PJ072:"🇮🇩", PJ071:"🇵🇭", PJ114:"🇭🇰" }; /* 10-Sep merge-दौर: + SE-एशिया 11 */
  const CRS_BAND = ["linear-gradient(135deg,var(--navy),var(--blue))","linear-gradient(135deg,var(--green),#1B5E20)",
    "linear-gradient(135deg,var(--blue),var(--navy))","linear-gradient(135deg,#1B5E20,var(--blue))"];
  function isLangCourse(c){ return /काम की भाषा|Certificate in Spoken/.test(String(c.name_hi||"")); }
  function isLang90(c){ return /Certificate in Spoken/.test(String(c.name_hi||"")); }
  function langShort(c){ /* 10-Sep (Founder-टोक): नए v6.1 नाम-रूप "X बोलने का प्रमाणपत्र कोर्स (…) — स्तर 1+2" पर पुराना तर्क "स्तर 1+2" पकड़ता था — अब पहला हिंदी-हिस्सा, फिर "बोलने" से पहले का नाम (courses/hi के kkbName से एकरूप) */ let n=String(c.name_hi||"").split("·")[0]; if(n.indexOf("प्रमाणपत्र कोर्स")>-1){ n=n.split("बोलने")[0]; if(n.indexOf("—")>-1) n=n.split("—").pop(); } else if(n.indexOf("—")>-1) n=n.split("—")[1]; return n.split("(")[0].replace("बोलने का पूरा कोर्स","").replace("बोलना","").trim(); }
  function langRoman1(c){ const r=langRoman(c); if(r) return r; const e=String(c.name_en||""); const m=e.match(/Introductory\s+([^(—]+?)\s*(\(|—|$)/)||e.match(/(?:Work|Basic|Spoken)\s+([A-Z][^(:—]+?)\s*(\(|:|—|$)/)||e.match(/Certificate in\s+([^(—]+?)\s*(\(|—|$)/); return m?m[1].trim():""; }
  function langRoman(c){ /* name_en "ACS Certificate in Spoken X (Level…)" → "X" — सादगी-नियम v1.9-क5: देवनागरी (Roman) */ const m=String(c.name_en||"").match(/Spoken\s+([^(]+?)\s*(\(|$)/); return m?m[1].trim():""; }
  function crsCard(c, i){
    const ENR=enrGet(); const joined=!!ENR[c.id];
    let read=0; try{ read=cntRead(((JSON.parse(localStorage.getItem("acs_learn_progress")||"{}"))||{}).read||{}, c.url); }catch(e){}
    const tot=Number(c.lessons)||0, pc=tot?Math.min(100,Math.round(read*100/tot)):0;
    const exam=!!((window.COURSE_EXAMS||{})[c.id]);
    const lang=isLang90(c);
    const lname = lang ? langShort(c) : ""; const lrom = lang ? langRoman(c) : "";
    const title = lang ? (TT(lname+(lrom?" ("+lrom+")":""), lrom)+" — पूरा कोर्स") : TT(noSq(c.name_hi||c.name_en||"—"), c.name_en);
    const chips = (exam?'<span class="crschip gold">🎓 प्रमाणपत्र-परीक्षा</span>':'')+
      (lang?'<span class="crschip">CEFR A2 पर आधारित</span>':'<span class="crschip">📴 offline भी</span>');
    const meta = [c.lessons?("📄 "+c.lessons+" पाठ"):"", c.duration?("⏱️ "+noSq(c.duration)):""].filter(Boolean).join(" · ")+
      (((window.__crsAlso||{})[c.id]||[]).length?'<br>🔗 '+window.__crsAlso[c.id].map(function(x){ return TT(x.hi, x.en); }).join(", ")+' — इसी कोर्स के भीतर':"");
    const prog = joined||read ? '<div class="crsprog"><div class="crsbar"><i style="width:'+pc+'%"></i></div><span>'+pc+'% पूरा'+(read?" · "+read+"/"+tot:"")+'</span></div>' : "";
    return '<div class="crscard v2"><div class="crsban'+(lang?" lang":"")+'" style="background:'+CRS_BAND[i%CRS_BAND.length]+'">'+(lang?('<span class="crsln">'+LN(lname)+'</span>'+(lrom?'<span class="crslr">'+LN(lrom)+'</span>':"")):(CRS_ICON[c.id]||"📚"))+'</div>'+ /* 10-Sep: भाषा-कार्ड की पट्टी = नाम (झंडा-emoji नहीं — Windows पर अक्षर, 🇮🇳 20 भाषाओं पर एक-सा; learner नाम से पहचाने) */
      '<div class="crsbody"><div class="crschips">'+chips+'</div><div class="crsname">'+title+'</div><div class="crsmeta">'+meta+'</div>'+prog+
      '<div class="crsact"><a class="crsgo" href="'+c.url+'">'+(read?"▶ जारी रखें":"▶ पढ़ें — मुफ़्त")+'</a>'+
      (joined?'<span class="crsstep on crsjoined">✅ जुड़ गया</span>':'<button class="abtn crsjoinbtn" type="button" data-enroll="'+c.id+'">➕ जोड़ें</button>')+
      '</div></div></div>';
  }
  /* ── भाषा-कार्ड v2 (10-Sep-2026, Founder: "सुंदर design") ──
     यादगार चीज़ = उस भाषा का अपना अक्षर (glyph) — झंडा/देश-कोड नहीं (Windows पर अक्षर, 🇮🇳 बीस भाषाओं पर एक-सा)।
     नाम देवनागरी (Roman) · गलियारा-टैग = जानकारी · काग़ज़-रंग गलियारे से (ACS 5-रंग के हल्के tint)।
     सोना = सिर्फ़ प्रमाणपत्र-रेखा, हरा = सिर्फ़ बटन। grid + 🔍 खोज + गलियारा-filter (scale-नियम v1.8-ख2)। */
  const LG_GLYPH = { english:"Aa", afrikaans:"Ee", tagalog:"Ng", cebuano:"Ng", javanese:"Dh", sundanese:"Eu", malay:"Ny", indonesian:"Ny", vietnamese:"Ơ", turkish:"Ğ",
    italian:"Gl", french:"É", spanish:"Ñ", german:"ß", portuguese:"Ã", polish:"Ł", croatian:"Č", lithuanian:"Ė", slovak:"Ľ", finnish:"Ä",
    swahili:"Ng", hausa:"Ƙ", somali:"Dh", wolof:"Ñ", luganda:"Ny", kinyarwanda:"Ny", chichewa:"Ch", shona:"Sv", twi:"Ɛ", oromo:"Dh", bambara:"Ɲ", malagasy:"Ny",
    yoruba:"Ẹ", igbo:"Ị", zulu:"Hl", xhosa:"Xh", arabic:"ع", persian:"پ", urdu:"ٹ", sindhi:"ڏ", kashmiri:"ۄ", hebrew:"א", russian:"Я", ukrainian:"Ї", serbian:"Ђ", mongolian:"Ө",
    tibetan:"ཀ", khmer:"ក", lao:"ກ", burmese:"က", thai:"ก", japanese:"あ", korean:"한", mandarin:"文", cantonese:"粵", minnan:"閩", georgian:"ა", amharic:"አ", tigrinya:"ት",
    kannada:"ಕ", tamil:"த", telugu:"త", bengali:"ব", odia:"ଓ", assamese:"অ", punjabi:"ਗ", gujarati:"ગ", malayalam:"മ" }; /* बाक़ी (देवनागरी-लिपि भाषाएँ) = नाम का पहला अक्षर */
  function devAkshara(n){ n=String(n||""); if(!n) return "अ"; let i=1; const isMark=ch=>/[\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962\u0963]/.test(ch);
    while(i<n.length){ if(isMark(n[i])){ i++; if(n[i-1]==="\u094D" && i<n.length && /[\u0915-\u0939\u0958-\u095F]/.test(n[i])) i++; } else break; } return n.slice(0,i); }
  function langGlyph(c){ const m=String(c.url||"").match(/\/bhasha\/([a-z-]+)\//); const slug=m?m[1]:""; if(LG_GLYPH[slug]) return LG_GLYPH[slug]; const n=langShort(c); const a=devAkshara(n); const b=devAkshara(n.slice(a.length)); return (a+(/^[\u0900-\u097F]/.test(b)?b:"")).trim(); /* देवनागरी-भाषाएँ: दो अक्षर — "मग"/"मणि"/"मरा" अलग-अलग दिखें */ }
  const LG_TINT=["#FFF3D1","#FFF8E6","#E4F2E5","#E3ECF9","#EEF6EF","#EAF0F8","#E9ECF2"]; /* 7 गलियारे — gold/green/blue/navy के हल्के रूप */
  function lgGroups(){ const G=(window.KKB_GROUPS||[]); const byId={}; G.forEach(function(g,i){ (g.ids||[]).forEach(function(id){ byId[id]=i; }); });
    const label=function(g){ return TT(String(g.t||"").split("(")[0].replace("भारतीय भाषाएँ — ","भारतीय: ").trim(), String(g.en||"").split("(")[0].replace("Indian languages: ","Indian: ").trim()); }; return {G:G, byId:byId, label:label}; }
  function langCard(c, gi, glabel){
    const ENR=enrGet(); const joined=!!ENR[c.id];
    let read=0; try{ read=cntRead(((JSON.parse(localStorage.getItem("acs_learn_progress")||"{}"))||{}).read||{}, c.url); }catch(e){}
    const tot=Number(c.lessons)||90, pc=tot?Math.min(100,Math.round(read*100/tot)):0;
    const exam=!!((window.COURSE_EXAMS||{})[c.id]);
    const nm=langShort(c), rom=langRoman(c);
    const gl=langGlyph(c);
    /* 10-Sep (Founder-आदेश): नाम केंद्र में, सुनहरे 3D switch पर, बड़ा — एक नज़र में पहचान; नीचे "कौन-सा प्रमाणपत्र मिलेगा" अनिवार्य (v6.1-क नाम-नियम: X बोलने का प्रमाणपत्र = Certificate in Spoken X; CEFR A2 पर आधारित) */
    return '<article class="lgcard v3" data-g="'+(gi>=0?gi:"x")+'" data-nm="'+(nm+" "+rom).toLowerCase()+'" style="--tint:'+(LG_TINT[gi]||"#F5F7FA")+'">'+
      '<div class="lgtop"><span class="lgglyph'+(gl.length>3?" long":"")+'" aria-hidden="true">'+LN(gl)+'</span>'+(glabel?'<span class="lgcor">'+glabel+'</span>':"")+'</div>'+
      '<div class="lgswitch"><span class="lgsw-hi">'+LN(nm)+'</span>'+(rom?'<span class="lgsw-en">'+LN(rom)+'</span>':"")+'</div>'+
      '<div class="lgbody">'+
      '<div class="lgcert"><span class="lgcert-k">पूरा करने पर मिलेगा:</span><span class="lgcert-hi">'+TT(nm+' बोलने का प्रमाणपत्र', rom?('Certificate in Spoken '+rom):"")+'</span>'+(rom?'<span class="lgcert-en">'+HIDE('Certificate in Spoken '+rom+' (CEFR A2 पर आधारित)')+'</span>':"")+'</div>'+
      '<div class="lgmeta">90 दिन में 2,150 वाक्य — असली लिपि, देवनागरी उच्चारण, आवाज़ के साथ</div>'+
      (read?'<div class="lgprog"><div class="bar"><i style="width:'+pc+'%"></i></div>'+pc+'% पढ़ा — '+read+'/'+tot+' पाठ</div>':"")+
      '<a class="lggo" href="'+c.url+'">'+(read?"▶ जारी रखें":"▶ पढ़ें — मुफ़्त")+'</a>'+
      '<div class="lgfoot">'+(joined?'<span class="lgjoined">✔ जुड़ गया</span>':'<button class="lgjoin" type="button" data-enroll="'+c.id+'">➕ मेरी सूची में जोड़ें</button>')+
      (exam?'<span>🎓 अंत में परीक्षा</span>':"")+'</div></div></article>';
  }
  function langRail(list){
    if(!list.length) return "";
    const ENR=enrGet(); list=list.slice().sort(function(a,b){ return (ENR[b.id]?1:0)-(ENR[a.id]?1:0); });
    const g=lgGroups();
    const filters='<div class="lgfilters"><button class="lgf on" type="button" data-g="all">सब '+list.length+'</button>'+
      g.G.map(function(gr,i){ const n=list.filter(function(c){ return g.byId[c.id]===i; }).length; return n?'<button class="lgf" type="button" data-g="'+i+'">'+g.label(gr)+' '+n+'</button>':""; }).join("")+'</div>';
    return '<div class="crssec lgsec"><div class="ph">🗣️ भाषा — 90-दिन पूरा कोर्स <span class="crscount">'+list.length+'</span></div>'+
      '<div class="crssub">हर कोर्स: 2,150 वाक्य — असली लिपि, देवनागरी उच्चारण और आवाज़ के साथ। पढ़ना मुफ़्त; अंत में प्रमाणपत्र-परीक्षा (CEFR A2 पर आधारित)।</div>'+
      '<input class="bhsearch" id="lgSearch" type="search" placeholder="🔍 भाषा खोजें — जैसे अरबी, Japanese, तमिल" autocomplete="off">'+filters+
      '<div class="lggrid" id="lgGrid">'+list.map(function(c){ const gi=(c.id in g.byId)?g.byId[c.id]:-1; return langCard(c, gi, gi>=0?g.label(g.G[gi]):""); }).join("")+
      '<div class="lgempty" id="lgEmpty" style="display:none">इस नाम की भाषा नहीं मिली — दूसरा नाम लिखो, या ऊपर "सब" दबाओ।</div></div></div>';
  }
  function crsRail(title, sub, list){
    if(!list.length) return "";
    const ENR=enrGet(); list=list.slice().sort(function(a,b){ return (ENR[b.id]?1:0)-(ENR[a.id]?1:0); });
    return '<div class="crssec"><div class="ph">'+title+' <span class="crscount">'+list.length+'</span></div>'+(sub?'<div class="crssub">'+sub+'</div>':"")+
      '<div class="crsrail">'+list.map(crsCard).join("")+'</div></div>';
  }
  function crsChip(c){ const j=!!enrGet()[c.id]; return '<a class="bhchip'+(j?" on":"")+'" href="'+c.url+'" data-nm="'+(langShort(c)+" "+langRoman1(c)).toLowerCase()+'">'+(j?"✅ ":"")+TT(langShort(c), langRoman1(c))+'</a>'; }
  function crsDrawMore(){
    const box=$("crsList"); if(!box) return;
    const all=CRS_ALL.map(function(x){return x.c;});
    const byId={}; all.forEach(function(c){ byId[c.id]=c; });
    /* pointer-कोर्स (एक ही url, जैसे LJ011 वेल्डर-सहायक → वेल्डिंग): अलग कार्ड नहीं — मुख्य कार्ड पर "🔗 …भी यहीं" (गिनती-ईमानदारी, 01-Sep Founder-पकड़) */
    const byUrl={}, ALSO={};
    all.forEach(function(c){ if(!c.url) return; const k=c.url.replace(/index\.html$/,""); if(byUrl[k]){ (ALSO[byUrl[k].id]=ALSO[byUrl[k].id]||[]).push({ hi: noSq(c.name_hi||"").split("(")[0].trim(), en: String(c.name_en||"").split("(")[0].trim() }); } else byUrl[k]=c; });
    window.__crsAlso=ALSO;
    const skill=all.filter(function(c){ return c.url && !isLangCourse(c) && byUrl[c.url.replace(/index\.html$/,"")]===c; });
    const lang90=all.filter(function(c){ return c.url && isLang90(c); });
    const G=(window.KKB_GROUPS||[]); const seen={};
    let langHtml=""; let nL1=0;
    G.forEach(function(g,gi){
      const L=g.ids.map(function(id){return byId[id];}).filter(function(c){ return c && c.url && !isLang90(c) && !seen[c.id] && (seen[c.id]=1); });
      if(!L.length) return; nL1+=L.length;
      langHtml+='<details class="bhgrp"'+(gi===0?" open":"")+'><summary>'+g.e+' '+TT(g.t, g.en)+' <span class="crscount">'+L.length+'</span></summary><div class="bhchips">'+L.map(crsChip).join("")+'</div></details>';
    });
    /* समूह-बाहर छूटी भाषा (नया कोर्स जिसकी id KKB_GROUPS में अभी नहीं) — छिपे नहीं */
    const orphan=all.filter(function(c){ return c.url && isLangCourse(c) && !isLang90(c) && !seen[c.id]; });
    if(orphan.length){ nL1+=orphan.length; langHtml+='<details class="bhgrp"><summary>🌐 अन्य भाषाएँ <span class="crscount">'+orphan.length+'</span></summary><div class="bhchips">'+orphan.map(crsChip).join("")+'</div></details>'; }
    /* बिना-पाठ कोर्स की गिनती सीधी सूचियों से (CRS_ALL पहले ही url-छना हुआ है) */
    let soon=0; [typeof SELF_EMP_COURSES!=="undefined"?SELF_EMP_COURSES:[], typeof PRIVATE_JOB_COURSES!=="undefined"?PRIVATE_JOB_COURSES:[],
      typeof GOVT_JOB_COURSES!=="undefined"?GOVT_JOB_COURSES:[]].forEach(function(L){ (L||[]).forEach(function(c){ if(c&&!c.url) soon++; }); });
    box.innerHTML =
      crsRail("🏆 पूरे बने हुनर-कोर्स", "पाठ + चित्र + प्रश्न-अभ्यास + प्रमाणपत्र-परीक्षा — पढ़ना हमेशा मुफ़्त।", skill) +
      langRail(lang90) +
      (nL1?'<div class="crssec"><div class="ph">🌍 काम की भाषा — 5-सप्ताह शुरुआती <span class="crscount">'+nL1+'</span></div>'+
        '<div class="crssub">500 वाक्य, 35 दिन — विदेश/दूसरे राज्य में पहले दिन से काम-चलाऊ बोली। नाम दबाओ, कोर्स खुले।</div>'+
        '<input class="bhsearch" id="bhSearch" type="search" placeholder="🔍 भाषा खोजें — जैसे जापानी, तमिल, स्वाहिली" autocomplete="off">'+langHtml+'</div>':"") +
      (soon?'<div class="crssec"><div class="ph">🔜 जल्द आने वाले</div><div class="crssub">'+soon+' और कोर्स सूची में हैं — पाठ बनते ही यहीं खुलेंगे। पूरी सूची: <a href="/courses/hi/" style="color:var(--blue);font-weight:800">🌐 कोर्स-पेज</a></div></div>':"");
    const si=$("bhSearch");
    if(si) si.addEventListener("input", function(){
      const q=si.value.trim().toLowerCase(); const chips=box.querySelectorAll(".bhchip"); const grps=box.querySelectorAll(".bhgrp");
      chips.forEach(function(ch){ ch.style.display=(!q||ch.getAttribute("data-nm").indexOf(q)>-1)?"":"none"; });
      grps.forEach(function(g){ const vis=Array.prototype.some.call(g.querySelectorAll(".bhchip"),function(ch){return ch.style.display!=="none";}); g.style.display=vis?"":"none"; if(q) g.open=true; });
    });
    /* भाषा-कार्ड v2: खोज + गलियारा-filter (एक साथ) */
    const lgS=$("lgSearch"), lgG=$("lgGrid");
    if(lgS && lgG){
      let lgSel="all";
      const lgApply=function(){ const q=lgS.value.trim().toLowerCase(); let vis=0;
        lgG.querySelectorAll(".lgcard").forEach(function(cd){ const okG=(lgSel==="all"||cd.getAttribute("data-g")===lgSel); const okQ=(!q||cd.getAttribute("data-nm").indexOf(q)>-1); const on=okG&&okQ; cd.style.display=on?"":"none"; if(on) vis++; });
        const em=$("lgEmpty"); if(em) em.style.display=vis?"none":""; };
      lgS.addEventListener("input", lgApply);
      box.querySelectorAll(".lgf").forEach(function(b){ b.addEventListener("click", function(){ lgSel=b.getAttribute("data-g"); box.querySelectorAll(".lgf").forEach(function(x){ x.classList.toggle("on", x===b); }); lgApply(); }); });
    }
    CRS_SHOWN=CRS_ALL.length;
  }

  /* ── (29-Jul, Founder) 📖 मेरी पढ़ाई: प्रगति-मीटर + परीक्षा-सीढ़ी ──
     प्रगति device-local (acs_learn_progress); परीक्षा/result/प्रमाणपत्र-इंजन (काम-10)
     बनने तक: परीक्षा-निवेदन = असली WhatsApp-रास्ता; प्रमाणपत्र-कड़ी result तक ताले में
     (ईमानदार-पैनल नियम — मरा बटन नहीं)। */
  /* (30-Jul तुरंत-1) स्थायी-इनरोल: ➕ से जुड़ा कोर्स हमेशा दिखे + जुड़ने-तारीख़ */
  function enrGet(){ try{ return JSON.parse(localStorage.getItem("acs_my_courses")||"{}"); }catch(e){ return {}; } }
  function enrAdd(id){ const E=enrGet(); if(!E[id]) E[id]={at:Date.now()};
    localStorage.setItem("acs_my_courses", JSON.stringify(E)); }
  /* (30-Jul तुरंत-2) कोर्स खोलते ही वापसी-पता याद — पाठ-पन्ने का "↩ मेरा पैनल" यही पढ़ेगा */
  document.addEventListener("click", function(ev){
    const a=ev.target.closest('a[href^="/courses/"]'); if(!a) return;
    try{ localStorage.setItem("acs_back_home", location.pathname); }catch(e){}
  });
  document.addEventListener("click", function(ev){
    const b=ev.target.closest("[data-enroll]"); if(!b) return;
    enrAdd(b.getAttribute("data-enroll"));
    b.outerHTML='<span class="crsstep on crsjoined">✅ जुड़ गया</span>';
    crsMineFill();
  });
  async function crsMineFill(){
    const bx=$("crsMine"); if(!bx) return;
    /* (30-Jul सुधार-5) दो-चरण चित्रण: चरण-1 = इसी फ़ोन के आँकड़ों से तालिका
       तुरंत (जुड़े कोर्स फ़ौरन दिखें); चरण-2 = खाते (server) से मिलाकर अंतिम।
       कोई रुकावट तालिका कभी न रोके — त्रुटि पर readable संदेश (v2.3)। */
    function localD(){ try{ return JSON.parse(localStorage.getItem("acs_learn_progress")||"{}"); }catch(e){ return {}; } }
    function draw(dd, phase){
     try{
      const read=(dd&&dd.read)||{};
      const ENR=enrGet(); const mine=[];
      CRS_ALL.forEach(function(x){ const c=x&&x.c; if(!c) return;
        const started = cntRead(read,c.url);   /* (v5.7.1) exact-मिलान */
        if(started && !ENR[c.id]) enrAdd(c.id);
        if(enrGet()[c.id] || started) mine.push({c:c, n:started, at:(enrGet()[c.id]||{}).at||Date.now()}); });
      const doneN=mine.filter(function(m){var t=Number(m.c.lessons)||0;return t&&m.n>=t;}).length;
      const certN=Object.keys(CERT_BY).length;
      const sumBar='<div class="lvsum">'+
        '<div class="lvstat"><div class="lvnum" style="color:var(--blue)">'+mine.length+'</div><div class="lvlbl">शुरू किए</div></div>'+
        '<div class="lvstat"><div class="lvnum" style="color:var(--green)">'+doneN+'</div><div class="lvlbl">पूरे</div></div>'+
        '<div class="lvstat"><div class="lvnum" style="color:var(--gold)">'+certN+'</div><div class="lvlbl">📜 प्रमाणपत्र</div></div></div>';
      if(!mine.length){ bx.innerHTML=sumBar+'<div class="pd" style="text-align:center">अभी कोई कोर्स शुरू नहीं — नीचे 🟢 सूची से "➕ जोड़ें" या पहला पाठ खोलिए।</div>'; return; }
      let h=sumBar+'<div class="lvtbl">'+
        '<div class="lvthead"><span>कोर्स</span><span>प्रगति</span><span>परीक्षा</span><span>प्रमाणपत्र</span><span></span></div>';
      mine.forEach(function(m){
        const tot=Number(m.c.lessons)||0, pc=tot?Math.min(100,Math.round(m.n*100/tot)):0, done=(tot&&m.n>=tot);
        const bank=(window.COURSE_EXAMS||{})[m.c.id];
        const canExam=bank && m.n>=bank.minLessons;
        const res=EXAM_RES[m.c.id]||null, cert=(res&&CERT_BY[res.id])||CERT_CRS[m.c.id]||null;
        let ex;
        /* (v6.8.0) सबसे अच्छा अंक दिखता है, और परीक्षा दोबारा दी जा सकती है (नया अंक ज़्यादा हो तभी दर्ज होता है) */
        if(res) ex='<span class="lvok">📄 '+res.pct+'%'+(res.pass?' ✅':' ❌')+'</span>'+(canExam?' <button class="lvbtn blue" type="button" data-exam="'+esc(m.c.id)+'">🎓 ब्योरा / दोबारा दें</button>':'');
        else if(canExam) ex=(FACE_BAD[m.c.id]?'<span class="lvmut">❌ चेहरे की जाँच में नतीजा रद्द</span> ':'')+'<button class="lvbtn blue" type="button" data-exam="'+esc(m.c.id)+'">🎓 परीक्षा दें</button>';
        else if(bank) ex='<span class="lvmut">🔒 '+bank.minLessons+' पाठ बाद</span>';
        else ex='<span class="lvmut">—</span>';
        let ct;
        if(cert){
          /* (v6.9.0) मान्य अवधि में प्रमाणपत्र मुफ़्त निकलता है; मान्य तिथि निकलने पर पहले 5 साल का विस्तार */
          const ci=CERT_INFO[cert.certNo]||null;
          const dl='<button class="lvbtn gold" type="button" data-certdl=\''+esc(JSON.stringify({certNo:cert.certNo,name:cert.name,courseName:cert.courseName,courseId:cert.courseId,pct:cert.pct}))+'\'>🖨️ Download</button>';
          if(!ci) ct=dl;
          else { const due=Math.round(ci.extend.due/100), cr=Math.round((ci.extend.credit||0)/100);
            const lbl = cr>0 ? 'बाक़ी ₹'+due+' देकर 5 साल बढ़ाएँ (₹'+cr+' जमा है)' : (ci.status==="expired" ? '₹'+due+' देकर 5 साल बढ़ाएँ' : '5 साल बढ़ाएँ ₹'+due);
            if(ci.status==="expired") ct='<span class="lvmut">'+TT('⌛ online जाँच की अवधि '+certDayNum(ci.validUntil)+' को पूरी हुई', '⌛ Online verification period ended on '+certDayNum(ci.validUntil))+'</span> <button class="lvbtn green" type="button" data-certext="'+esc(ci.certNo)+'">'+lbl+'</button>';
            else ct=dl+' <span class="lvmut">'+TT('मान्य: '+certDayNum(ci.validUntil)+' तक', 'Valid until '+certDayNum(ci.validUntil))+'</span> <button class="lvbtn blue" type="button" data-certext="'+esc(ci.certNo)+'">'+lbl+'</button>'; }
        }
        else if(res && res.pass && res.face==="open") ct='<span class="lvmut">⏳ चेहरे की जाँच बाक़ी</span>';   /* (v6.42.0) जाँच के बाद प्रमाणपत्र */
        else if(res && res.pass) ct='<button class="lvbtn green" type="button" data-cert="'+esc(res.id)+'">📜 लें ₹125</button>';
        else ct='<span class="lvmut">—</span>';
        const go = done ? '<span class="lvok">🏆 पूरा</span>'
          : '<a class="lvbtn blue" style="text-decoration:none" href="'+esc(m.c.url)+'">▶ जारी रखें</a>';
        h+='<div class="lvtrow">'+
          '<span class="lvc lvc-name"><span class="lvic2">'+(done?'🏆':'📚')+'</span><span class="lvnw">'+
            '<span class="lvname">'+TT(esc(noSq(m.c.name_hi||m.c.id)), m.c.name_en)+'</span>'+   /* (v5.6.2) rb→noSq: rb k9-IIFE में क़ैद था — scope-होल */
            '<span class="lvsub">📅 '+new Date(m.at).toLocaleDateString("hi-IN")+' · '+m.n+(tot?(' / '+tot):'')+' पाठ · ⏱ '+fmtMinHi(courseTimeSec(m.c.url))+'</span></span></span>'+
          '<span class="lvc lvc-prog" data-h="प्रगति"><span class="lvpc"><b>'+pc+'%</b> पूरा'+(done?' 🏆':'')+'</span>'+
            '<span class="lvbar2'+(done?' done':'')+'"><i style="width:'+Math.max(pc,3)+'%"></i></span></span>'+
          '<span class="lvc" data-h="परीक्षा">'+ex+'</span>'+
          '<span class="lvc" data-h="प्रमाणपत्र">'+ct+'</span>'+
          '<span class="lvc">'+go+'</span>'+
        '</div><div id="exWrap_'+esc(m.c.id)+'" style="display:none"></div>';
      });
      h+='</div>';
      h+= phase==="wait"  ? '<div class="note" style="text-align:center">⏳ खाते से मिलान हो रहा है…</div>'
        : phase==="cloud" ? '<div class="note" style="text-align:center">☁️ प्रगति आपके खाते से — किसी भी फ़ोन पर वही रहेगी।</div>'
        :                   '<div class="note" style="text-align:center">📴 अभी इसी फ़ोन की प्रगति — network/खाता जुड़ते ही सब फ़ोन एक हो जाएँगे।</div>';
      bx.innerHTML=h;
     }catch(e){
      bx.innerHTML='<div class="pd" style="color:#B71C1C;text-align:center">तालिका नहीं बनी: '+esc((e&&e.message)||String(e))+' — पन्ना दोबारा खोलें।</div>';
     }
    }
    draw(localD(),"wait");                              /* चरण-1: तुरंत */
    try{ await loadExamState(); }catch(e){}
    const sp=await syncLearnProgress();
    draw(sp.d, sp.srv?"cloud":"local");                 /* चरण-2: अंतिम */
  }
  /* 🧭 रिपोर्ट के कोर्स — आख़िरी अभिरुचि-रिपोर्ट से */
  function crsReportFill(){
    const bx=$("crsReport"); if(!bx) return;
    let ap={}; try{ ap=JSON.parse(localStorage.getItem("acs_apt_sess_v1")||"{}"); }catch(e){}
    const P=ap.prev;
    if(!P||!P.udy||!P.udy.length){ bx.innerHTML='<div class="pd">रिपोर्ट अभी नहीं बनी — 🧭 अभिरुचि-परीक्षण दीजिए, आपके मन के कोर्स यहीं दिखेंगे।</div>'; return; }
    let h='<div class="pd">⭐ '+P.mg.map(function(m2){return '<span class="chip appr">'+TT(esc(m2), mgEn(m2))+'</span>';}).join(' ')+'</div>';
    P.udy.slice(0,5).forEach(function(u,i){
      h+='<div class="lrow"><span class="nm">'+(i+1)+'. '+TT(esc(u.nm), parenEn(u.nm))+'</span> '+
        (u.c?'<a class="abtn ok" style="text-decoration:none" href="'+esc(u.c)+'">📚 पढ़ें</a>'
            :'<a class="abtn2" style="text-decoration:none" target="_blank" rel="noopener" '+HREF2('https://wa.me/919431210092?text='+
             encodeURIComponent('मुझे यह कोर्स चाहिए: '+u.nm), 'https://wa.me/919431210092?text='+encodeURIComponent(DE('मुझे यह कोर्स चाहिए: ')+(parenEn(u.nm)||u.nm)))+'>📲 कोर्स माँगें</a>')+'</div>';
    });
    bx.innerHTML=h;
  }
  /* 🏫 मेरे केंद्र के कोर्स — नामांकन-खाते से झलक; पूरा ब्योरा "मेरा केंद्र" में */
  async function crsCenterFill(){
    const bx=$("crsCenter"); if(!bx) return;
    try{
      const u=auth.currentUser; if(!u){ bx.innerHTML=''; return; }
      const qs=await getDocs(query(collection(db,"enrollments"), where("studentUid","==",vu(u))));
      let h=''; const ST={requested:"⏳ निवेदन भेजा",offered:"✉️ केंद्र का प्रस्ताव — जवाब दें",active:"✅ पढ़ाई चालू"};
      qs.forEach(function(dd){ const x=dd.data()||{};
        if(!ST[x.status]) return;
        h+='<div class="lrow"><span class="nm">'+CN(x.courseId, x.courseName||x.courseId||"", noSq)+'</span> '+   /* (v5.6.2) पुराना छिपा rb-होल */
          '<span class="note">🏫 '+US(x.centerName||"")+' · '+ST[x.status]+'</span></div>';
      });
      bx.innerHTML = h ? (h+'<div class="note">फीस-रसीदें व पूरा ब्योरा — "🏫 मेरा केंद्र" पैनल में।</div>')
        : '<div class="pd">अभी किसी केंद्र में नामांकन नहीं — "🏫 मेरा केंद्र" पैनल से नज़दीकी केंद्र खोजिए।</div>';
    }catch(e){ bx.innerHTML='<span class="note" style="color:#B71C1C">केंद्र-सूची नहीं खुली: '+esc((e&&e.message)||e)+'</span>'; }
  }
  /* ── (30-Jul, रास्ता-1) 🎓 परीक्षा → 📄 result → 📜 ₹125 प्रमाणपत्र ── */
  let EXAM_RES={}, CERT_BY={}, CERT_CRS={}, CERT_INFO={}, CERT_GUARD=null, FACE_BAD={};   /* FACE_BAD (v6.42.0, खेप E-4): चेहरे की जाँच में "गड़बड़" वाला नतीजा (सबसे अच्छे में नहीं गिना जाता) */   /* CERT_GUARD (v6.17.0): प्रमाणपत्र पर छपने वाला नाम {rel,name}; server में एक बार सहेजा हुआ */
  /* (v6.9.0, खेप 3-क) प्रमाणपत्र की तिथियाँ: server "2031-11-12" जैसा रूप देता है */
  const CERT_MHI=["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"];
  const CERT_MEN=["January","February","March","April","May","June","July","August","September","October","November","December"];
  function certDayNum(s){ const p=String(s||"").split("-"); return p.length===3 ? p[2]+"."+p[1]+"."+p[0] : "—"; }
  function certDayHi(s){ const p=String(s||"").split("-"); return p.length===3 ? Number(p[2])+" "+CERT_MHI[Number(p[1])-1]+" "+p[0] : "—"; }
  function certDayEn(s){ const p=String(s||"").split("-"); return p.length===3 ? Number(p[2])+" "+CERT_MEN[Number(p[1])-1]+" "+p[0] : "—"; }
  async function certInfoLoad(){
    CERT_INFO={};
    try{ const cl=await httpsCallable(functions,"certList")({}); ((cl.data||{}).certs||[]).forEach(function(c){ CERT_INFO[c.certNo]=c; });
      const g=(cl.data||{}).guardian; CERT_GUARD=(g && CERT_REL_HI[g.rel] && g.name) ? {rel:g.rel, name:String(g.name)} : null; }catch(e){}
  }
  async function loadExamState(){
    EXAM_RES={}; CERT_BY={}; CERT_CRS={}; FACE_BAD={};
    try{ const u=auth.currentUser; if(!u) return;
      const rs=await getDocs(query(collection(db,"examResults"), where("uid","==",vu(u))));
      rs.forEach(d=>{ const x=d.data()||{}; const k=x.courseId;
        const t=x.at&&x.at.toMillis?x.at.toMillis():0;
        /* (v6.8.0) हर कोर्स का सबसे अच्छा अंक (पास हो या फेल); बराबर हो तो नया */
        const p=Number(x.pct)||0, o=EXAM_RES[k];
        if(x.face==="bad"){ FACE_BAD[k]=true; return; }   /* (v6.42.0) "गड़बड़" वाला नतीजा सबसे अच्छा नहीं गिना जाता (server भी यही करता है) */
        if(!o || p>o.pct || (p===o.pct && t>o._t)) EXAM_RES[k]=Object.assign({},x,{_t:t,id:d.id,pct:p}); });
      const cs=await getDocs(query(collection(db,"certificates"), where("uid","==",vu(u))));
      cs.forEach(d=>{ const x=d.data()||{}; CERT_BY[x.resultId]=x; if(x.courseId && !CERT_CRS[x.courseId]) CERT_CRS[x.courseId]=x; });
      /* (v6.9.0) विस्तार का जो भुगतान हो चुका पर पक्का नहीं हुआ (जैसे पन्ना बंद हो गया), उसे server से पक्का कराना */
      if(cs.size){
        try{ const ps=await getDocs(query(collection(db,"payments"), where("uid","==",vu(u)), where("purpose","==","cert_extension"), where("status","==","created")));
          const pend=[]; ps.forEach(d=>pend.push(d.id));
          for(const id of pend.slice(0,3)){ try{ await httpsCallable(functions,"certExtendVerify")({orderId:id}); }catch(e3){} }
        }catch(e4){}
        await certInfoLoad();
      }
    }catch(e){}
  }
/* ═══ server-attempt मोड परीक्षा (30-Jul, इंजन-दौर v2 — पूर्ण-स्क्रीन डिज़ाइन) ═══
     पूर्ण-स्क्रीन ओवरले (table-row के भीतर नहीं) — बड़े छूने-लायक़ विकल्प,
     अ/ब/स/द देवनागरी-बैज, ACS के मौजूदा 5 रंगों में ही (कोई नया रंग नहीं)। */
  const SERVER_EXAM_COURSES = { PJ424: true, PJ423: true, PJ096: true, PJ063: true, PJ099: true, PJ100: true, PJ101: true, PJ134: true, PJ095: true, PJ110: true, PJ092: true, PJ094: true, PJ131: true, PJ145: true, PJ061: true, PJ140: true, PJ122: true, PJ098: true, PJ136: true, PJ133: true, PJ132: true, PJ093: true, PJ091: true, PJ115: true, PJ119: true, PJ116: true, PJ097: true, PJ120: true, PJ135: true, PJ130: true, PJ129: true, PJ111: true, PJ113: true, PJ112: true, PJ064: true, PJ062: true, PJ117: true, PJ118: true, PJ090: true, PJ058: true, PJ016: true, SE022: true, SE023: true, SE009: true, SE021: true, SE025: true, SE026: true, SE010: true, SE027: true, PJ017: true, PJ018: true,
    PJ022: true, PJ086: true, PJ021: true, PJ026: true, PJ031: true, PJ125: true, PJ052: true, PJ137: true,
    PJ024: true, PJ019: true, PJ029: true, PJ028: true, PJ023: true, PJ057: true, PJ041: true, PJ039: true, PJ033: true, PJ056: true, PJ055: true, PJ035: true, PJ049: true, PJ046: true, PJ027: true, PJ047: true, PJ032: true, PJ038: true, PJ020: true, PJ025: true, PJ030: true, PJ042: true, PJ126: true, PJ070: true, PJ065: true, PJ066: true, PJ147: true, PJ127: true, PJ128: true, PJ138: true, PJ139: true, PJ141: true, PJ143: true, PJ142: true, PJ144: true, PJ059: true, PJ043: true, PJ104: true, PJ103: true, PJ050: true, PJ053: true, PJ054: true, PJ040: true, PJ060: true, PJ048: true, PJ044: true, PJ051: true, PJ108: true, PJ107: true, PJ109: true, PJ105: true, PJ106: true, PJ045: true, PJ102: true, PJ148: true, PJ149: true, PJ150: true, PJ151: true, PJ152: true, PJ153: true, PJ154: true, PJ155: true, PJ156: true, PJ157: true, PJ158: true, PJ159: true, PJ160: true, PJ161: true, PJ162: true, PJ163: true, PJ164: true, PJ165: true, PJ166: true, PJ167: true, PJ168: true, PJ169: true, PJ170: true, PJ171: true, PJ172: true, PJ173: true, PJ174: true, PJ175: true, PJ176: true, PJ177: true, PJ178: true, PJ179: true, PJ180: true, PJ181: true, PJ182: true, PJ183: true, PJ184: true, PJ185: true, PJ186: true, PJ187: true, PJ188: true, PJ189: true, PJ190: true, PJ191: true, PJ192: true, PJ193: true, PJ194: true, PJ195: true, PJ196: true, PJ197: true, PJ198: true, PJ199: true, PJ200: true, PJ201: true, PJ202: true, PJ203: true, PJ204: true, PJ205: true, PJ206: true, PJ207: true, PJ208: true, PJ209: true, PJ210: true, PJ211: true, PJ212: true, PJ213: true, PJ214: true, PJ215: true, PJ216: true, PJ217: true, PJ218: true, PJ219: true, PJ220: true, PJ221: true, PJ429: true, PJ430: true, PJ431: true, PJ432: true, PJ222: true, PJ223: true, PJ224: true, PJ225: true, PJ226: true, PJ227: true, PJ228: true, PJ229: true, PJ230: true, PJ231: true, PJ232: true, PJ233: true, PJ234: true, PJ235: true, PJ236: true, PJ237: true, PJ238: true, PJ239: true, PJ240: true, PJ241: true, PJ242: true, PJ243: true, PJ244: true, PJ245: true, PJ246: true, PJ247: true, PJ248: true, PJ249: true, PJ250: true, PJ251: true, PJ252: true, PJ253: true, PJ254: true, PJ255: true, PJ256: true, PJ257: true, PJ258: true, PJ259: true, PJ260: true, PJ261: true, PJ262: true, PJ263: true, PJ264: true, PJ265: true, PJ266: true, PJ267: true, PJ268: true, PJ269: true, PJ270: true, PJ271: true, PJ272: true, PJ273: true, PJ274: true, PJ275: true, PJ276: true, PJ277: true, PJ278: true, PJ279: true, PJ280: true, PJ281: true, PJ282: true, PJ283: true, PJ284: true, PJ285: true, PJ286: true, PJ287: true, PJ288: true, PJ289: true, PJ290: true, PJ291: true, PJ292: true, PJ293: true, PJ294: true, PJ295: true, PJ296: true, PJ297: true, PJ298: true, PJ299: true, PJ300: true, PJ301: true, PJ302: true, PJ303: true, PJ304: true, PJ305: true, PJ306: true, PJ307: true, PJ308: true, PJ309: true, PJ310: true, PJ311: true, PJ312: true, PJ313: true, PJ314: true, PJ315: true, PJ316: true, PJ317: true, PJ318: true, PJ319: true, PJ320: true, PJ321: true, PJ322: true, PJ323: true, PJ324: true, PJ325: true, PJ326: true, PJ327: true, PJ328: true, PJ329: true, PJ330: true, PJ331: true, PJ332: true, PJ333: true, PJ334: true, PJ335: true, PJ336: true, PJ337: true, PJ338: true, PJ339: true, PJ340: true, PJ341: true, PJ342: true, PJ343: true, PJ344: true, PJ345: true, PJ346: true, PJ347: true, PJ348: true, PJ349: true, PJ350: true, PJ351: true, PJ380: true, PJ381: true, PJ382: true, PJ383: true, PJ384: true, PJ433: true /* 27-Oct कैथी-लिपि kth_bank */, PJ434: true /* 27-Oct तिरहुता-लिपि tir_bank */, PJ425: true, PJ426: true, PJ427: true, PJ428: true, PJ385: true, PJ386: true, PJ387: true, PJ388: true, PJ389: true, PJ390: true, PJ391: true, PJ392: true, PJ393: true, PJ394: true, PJ395: true, PJ396: true, PJ397: true, PJ398: true, PJ399: true, PJ400: true, PJ401: true, PJ402: true, PJ403: true, PJ404: true, PJ405: true, PJ406: true, PJ407: true, PJ408: true, PJ409: true, PJ410: true, PJ411: true, PJ412: true, PJ413: true, PJ414: true, PJ415: true, PJ416: true, PJ417: true, PJ418: true, PJ419: true, PJ420: true, PJ421: true, PJ422: true, PJ352: true, PJ353: true, PJ354: true, PJ355: true, PJ356: true, PJ357: true, PJ358: true, PJ359: true, PJ360: true, PJ362: true, PJ363: true, PJ364: true, PJ365: true, PJ366: true, PJ367: true, PJ368: true, PJ369: true, PJ370: true, PJ371: true, PJ372: true, PJ373: true, PJ374: true, PJ375: true, PJ376: true, PJ377: true, PJ378: true, PJ379: true, PJ087: true, PJ036: true, PJ082: true, PJ124: true, PJ088: true, PJ084: true, PJ089: true, PJ121: true, PJ085: true, PJ081: true, PJ123: true, PJ083: true, PJ080: true, PJ146: true, PJ076: true, PJ077: true, PJ078: true, PJ079: true, PJ075: true, PJ073: true, PJ034: true, PJ068: true, PJ069: true, PJ074: true, PJ067: true, PJ037: true, PJ072: true, PJ071: true, PJ114: true /* 10-Sep merge-दौर: + SE-एशिया 11 bank */ /* (07-Sep) + सर्बियाई sr_bank — पूर्वी-यूरोप-खेप-4 */ /* (05-Sep) + संस्कृत sa_bank — देव-भाषा */ /* (05-Sep) + थाई th_bank — अगली-8 खेप का आठवाँ व अंतिम */ /* (04-Sep) + वियतनामी vi_bank */ /* (04-Sep) + मलय ms_bank */ /* (04-Sep) + इतालवी it_bank */ /* (04-Sep) + मैथिली mai_bank */ /* (04-Sep) + तुर्की tr_bank — अगली-8 खेप का तीसरा */ /* पूर्व: + सिंधी sd_bank + कश्मीरी ks_bank */ /* (02-Sep) + 10 KKB भाषाएँ + उर्दू/फ़ारसी (ur_bank/fa_bank, RTL-परिवार) */ }; /* (01-Sep) + हिब्रू PJ137 (he_bank) */ /* (31-Aug) KKB मास्टर-प्रतिकृति: 7 भाषा-परीक्षाएँ (ar/fr/es/ja/ko/de/ru बैंक) */
  /* (31-Aug) सुनो-प्रश्न की आवाज़ कोर्स-वार — रूसी v2.0: असली सिरिलिक ⇒ ru-RU (Founder-आदेश) */
  const EXAM_TTS = { PJ424: "es-GT", PJ423: "es-GT", PJ096: "ug-CN", PJ063: "bal", PJ099: "qu-PE", PJ100: "ay", PJ101: "yua", PJ134: "be-BY", PJ095: "ky-KG", PJ110: "tt-RU", PJ092: "kk-KZ", PJ094: "tg-TJ", PJ131: "el-GR", PJ145: "hy-AM", PJ061: "si-LK", PJ140: "mt-MT", PJ122: "fr-MU", PJ098: "gn-PY", PJ136: "bg-BG", PJ133: "cs-CZ", PJ132: "hu-HU", PJ093: "az-AZ", PJ091: "uz-UZ", PJ115: "ar-EG", PJ119: "ar-EG", PJ116: "ar-SD", PJ097: "fr-HT", PJ120: "en-NG", PJ135: "sv-SE", PJ130: "nl-NL", PJ129: "ro-RO", PJ111: "ar-JO", PJ113: "ar-SA", PJ112: "ar-IQ", PJ064: "prs-AF", PJ062: "ps-AF", PJ117: "ar-DZ", PJ118: "ar-MA", PJ090: "ku", PJ058: "hi-IN", PJ018: "en-IN", PJ022: "ar-SA", PJ086: "fr-FR", PJ021: "es-ES", PJ026: "ja-JP", PJ031: "ko-KR", PJ125: "de-DE", PJ052: "ru-RU", PJ137: "he-IL",
    PJ024: "pt-BR", PJ019: "kn-IN", PJ029: "ta-IN", PJ028: "te-IN", PJ023: "bn-IN", PJ057: "or-IN", PJ041: "as-IN", PJ039: "pa-IN", PJ033: "gu-IN", PJ056: "ml-IN", PJ055: "ur-IN", PJ035: "fa-IR", PJ049: "sd-IN", PJ046: "ks-IN", PJ027: "mr-IN", PJ047: "ne-NP", PJ032: "sw-KE", PJ038: "hi-IN", PJ020: "zh-CN", PJ025: "id-ID", PJ030: "tr-TR", PJ042: "hi-IN", PJ126: "it-IT", PJ070: "ms-MY", PJ065: "vi-VN", PJ066: "th-TH", PJ147: "hi-IN", PJ127: "pl-PL", PJ128: "uk-UA", PJ138: "hr-HR", PJ139: "sr-RS", PJ141: "lt-LT", PJ143: "sk-SK", PJ142: "fi-FI", PJ144: "ka-GE", PJ059: "hi-IN", PJ043: "hi-IN", PJ104: "hi-IN", PJ103: "hi-IN", PJ050: "hi-IN", PJ053: "hi-IN", PJ054: "hi-IN", PJ040: "hi-IN", PJ060: "hi-IN", PJ048: "hi-IN", PJ044: "hi-IN", PJ051: "hi-IN", PJ108: "hi-IN", PJ107: "hi-IN", PJ109: "hi-IN", PJ105: "kn-IN", PJ106: "hi-IN", PJ045: "hi-IN", PJ102: "hi-IN", PJ148: "hi-IN", PJ149: "hi-IN", PJ150: "hi-IN", PJ151: "hi-IN", PJ152: "hi-IN", PJ153: "hi-IN", PJ154: "hi-IN", PJ155: "hi-IN", PJ156: "hi-IN", PJ157: "hi-IN", PJ158: "hi-IN", PJ159: "hi-IN", PJ160: "hi-IN", PJ161: "hi-IN", PJ162: "hi-IN", PJ163: "hi-IN", PJ164: "hi-IN", PJ165: "hi-IN", PJ166: "hi-IN", PJ167: "hi-IN", PJ168: "hi-IN", PJ169: "hi-IN", PJ170: "hi-IN", PJ171: "hi-IN", PJ172: "hi-IN", PJ173: "hi-IN", PJ174: "hi-IN", PJ175: "hi-IN", PJ176: "hi-IN", PJ177: "hi-IN", PJ178: "hi-IN", PJ179: "or-IN", PJ180: "te-IN", PJ181: "or-IN", PJ182: "kn-IN", PJ183: "te-IN", PJ184: "hi-IN", PJ185: "hi-IN", PJ186: "hi-IN", PJ187: "hi-IN", PJ188: "hi-IN", PJ189: "or-IN", PJ190: "or-IN", PJ191: "en-IN", PJ192:"en-IN", PJ193: "hi-IN", PJ194: "hi-IN", PJ195: "hi-IN", PJ196: "hi-IN", PJ197: "hi-IN", PJ198:"en-IN", PJ199: "en-IN", PJ200: "hi-IN", PJ201: "en-IN", PJ202: "en-IN", PJ203: "hi-IN", PJ204: "ur-IN", PJ205: "dv-MV", PJ206: "hi-IN", PJ207: "bn-IN", PJ208: "fa-IR", PJ209: "hi-IN", PJ210: "zh-CN", PJ211:"en-IN", PJ212: "zh-CN", PJ213: "zh-CN", PJ214: "hi-IN", PJ215: "hi-IN", PJ216: "hi-IN", PJ217: "hi-IN", PJ218: "hi-IN", PJ219: "hi-IN", PJ220: "hi-IN", PJ221: "ru-RU", PJ429: "ru-RU", PJ430: "ru-RU", PJ431: "fr-FR", PJ432: "my-MM", PJ222: "ru-RU", PJ223: "hi-IN", PJ224: "hi-IN", PJ225: "hi-IN", PJ226: "hi-IN", PJ227: "hi-IN", PJ228: "ru-RU", PJ229: "ko-KR", PJ230: "ja-JP", PJ231: "ja-JP", PJ232: "ja-JP", PJ233: "ja-JP", PJ234: "ja-JP", PJ235: "ja-JP", PJ236: "hi-IN", PJ237: "hi-IN", PJ238: "hi-IN", PJ239: "hi-IN", PJ240: "hi-IN", PJ241: "hi-IN", PJ242: "fil-PH", PJ243: "fil-PH", PJ244: "hi-IN", PJ245: "hi-IN", PJ246: "hi-IN", PJ247: "hi-IN", PJ248: "hi-IN", PJ249: "hi-IN", PJ250: "hi-IN", PJ251: "hi-IN", PJ252: "hi-IN", PJ253: "hi-IN", PJ254: "id-ID", PJ255: "hi-IN", PJ256: "hi-IN", PJ257: "th-TH", PJ258: "en-IN", PJ259:"en-IN", PJ260: "en-IN", PJ261: "en-IN", PJ262:"en-IN", PJ263: "my-MM", PJ264: "hi-IN", PJ265: "ru-RU", PJ266: "hi-IN", PJ267: "hi-IN", PJ268: "hi-IN", PJ269: "hi-IN", PJ270:"en-IN", PJ271: "hi-IN", PJ272:"en-IN", PJ273: "en-IN", PJ274:"en-IN", PJ275: "hi-IN", PJ276: "hi-IN", PJ277: "hi-IN", PJ278: "hi-IN", PJ279: "hi-IN", PJ280: "hi-IN", PJ281: "hi-IN", PJ282: "hi-IN", PJ283: "hi-IN", PJ284: "hi-IN", PJ285: "hi-IN", PJ286: "hi-IN", PJ287: "en-AU", PJ288: "hi-IN", PJ289: "hi-IN", PJ290: "hi-IN", PJ291: "hi-IN", PJ292: "hi-IN", PJ293: "hi-IN", PJ294: "hi-IN", PJ295: "mk-MK", PJ296: "hi-IN", PJ297: "hi-IN", PJ298: "hi-IN", PJ299: "hi-IN", PJ300: "hi-IN", PJ301: "hi-IN", PJ302: "hi-IN", PJ303: "hi-IN", PJ304: "kl-GL", PJ305: "hi-IN", PJ306: "ru-RU", PJ307: "hi-IN", PJ308: "en-US", PJ309: "en-US", PJ310: "en-US", PJ311: "es-MX", PJ312: "hi-IN", PJ313: "en-US", PJ314: "en-US", PJ315: "es-CO", PJ316: "hi-IN", PJ317: "hi-IN", PJ318: "acu-PE", PJ319: "hi-IN", PJ320: "hi-IN", PJ321: "hi-IN", PJ322: "jiv-EC", PJ323: "hi-IN", PJ324: "hi-IN", PJ325: "hi-IN", PJ326: "hi-IN", PJ327: "hi-IN", PJ328: "hi-IN", PJ329: "hi-IN", PJ330: "hi-IN", PJ331: "hi-IN", PJ332: "hi-IN", PJ333: "hi-IN", PJ334: "hi-IN", PJ335: "hi-IN", PJ336: "hi-IN", PJ337: "hi-IN", PJ338: "hi-IN", PJ339: "hi-IN", PJ340: "hi-IN", PJ341: "fr-FR", PJ342: "hi-IN", PJ343: "hi-IN", PJ344: "hi-IN", PJ345: "hi-IN", PJ346: "hi-IN", PJ347: "hi-IN", PJ348: "hi-IN", PJ349: "hi-IN", PJ350: "en-IN", PJ351: "hi-IN", PJ380: "hi-IN", PJ381: "hi-IN", PJ382: "hi-IN", PJ383: "hi-IN", PJ384: "hi-IN", PJ433: "hi-IN" /* कैथी — प्रश्न-पाठ हिंदी */, PJ434: "hi-IN" /* तिरहुता — प्रश्न-पाठ हिंदी */, PJ425: "en-NG", PJ426: "fr-FR", PJ427: "en-NG", PJ428: "es-MX", PJ385: "hi-IN", PJ386: "hi-IN", PJ387: "hi-IN", PJ388: "hi-IN", PJ389: "hi-IN", PJ390: "hi-IN", PJ391: "hi-IN", PJ392: "hi-IN", PJ393: "hi-IN", PJ394: "hi-IN", PJ395: "hi-IN", PJ396: "hi-IN", PJ397: "hi-IN", PJ398: "hi-IN", PJ399: "hi-IN", PJ400: "hi-IN", PJ401: "hi-IN", PJ402: "hi-IN", PJ403: "hi-IN", PJ404: "hi-IN", PJ405: "hi-IN", PJ406: "hi-IN", PJ407: "hi-IN", PJ408: "hi-IN", PJ409: "br", PJ410: "pl", PJ411: "yi", PJ412: "hi-IN", PJ413: "hi-IN", PJ414: "hi-IN", PJ415: "hi-IN", PJ416: "hi-IN", PJ417: "hi-IN", PJ418: "hi-IN", PJ419: "hi-IN", PJ420: "hi-IN", PJ421: "hi-IN", PJ422: "hi-IN", PJ352: "hi-IN", PJ353: "hi-IN", PJ354: "hi-IN", PJ355: "hi-IN", PJ356: "hi-IN", PJ357: "hi-IN", PJ358: "ar-SA", PJ359: "ar-SA", PJ360: "ar-IQ", PJ362: "fa-IR", PJ363: "ar-SA", PJ364: "ar-IQ", PJ365: "fa-IR", PJ366: "ur-IN", PJ367: "hi-IN", PJ368: "hi-IN", PJ369: "hi-IN", PJ370: "hi-IN", PJ371: "hi-IN", PJ372: "ar-MA", PJ373: "am-ET", PJ374: "hi-IN", PJ375: "hi-IN", PJ376: "hi-IN", PJ377: "hi-IN", PJ378: "hi-IN", PJ379: "ru-RU", PJ087: "af-ZA", PJ036: "ha-NG", PJ082: "so-SO", PJ124: "wo-SN", PJ088: "lg-UG", PJ084: "rw-RW", PJ089: "ny-MW", PJ121: "sn-ZW", PJ085: "ak-GH", PJ081: "om-ET", PJ123: "bm", PJ083: "mg-MG", PJ080: "am-ET", PJ146: "ti-ER", PJ076: "yo-NG", PJ077: "ig-NG", PJ078: "zu-ZA", PJ079: "xh-ZA", PJ075: "bo-CN", PJ073: "fil-PH", PJ034: "jv-ID", PJ068: "km-KH", PJ069: "lo-LA", PJ074: "mn-MN", PJ067: "my-MM", PJ037: "zh-TW", PJ072: "su-ID", PJ071: "fil-PH", PJ114: "zh-HK" }; /* 10-Sep merge-दौर: + SE-एशिया 11 आवाज़ें */  /* (02-Sep) 10 भारतीय+pt आवाज़ें */
  /* (30-Aug) सुनो-प्रश्न: प्रश्न-पाठ में ((AU:वाक्य)) निशान → 🔊-बटन; पुराने बैंकों में निशान नहीं = शून्य असर */
  window.__examSay = function (b) {
    if (!("speechSynthesis" in window)) { alert("इस फ़ोन में आवाज़ नहीं चल रही। Chrome में खोलें।"); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(b.getAttribute("data-t"));
    var TL = (EX_STATE && EXAM_TTS[EX_STATE.cid]) || "en-IN", TB = TL.split("-")[0].toLowerCase();
    u.lang = TL; u.rate = b.getAttribute("data-slow") ? 0.65 : 0.9;
    var vs = speechSynthesis.getVoices();
    var v = vs.filter(function (x) { return x.lang === TL || x.lang === TL.replace("-", "_"); })[0] ||
      vs.filter(function (x) { return x.lang && x.lang.replace("_", "-").toLowerCase().indexOf(TB) === 0; })[0];
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  };
  /* (01-Sep, Founder-नियम 40/40/40) 🎤 बोलो-प्रश्न: पाठ में ((MIC)) निशान → माइक-बटन; फ़ोन की बोली-पहचान (SpeechRecognition,
     भाषा = EXAM_TTS[cid]) से पहचाना text S.answers में (आवाज़ कहीं नहीं जाती — सिर्फ़ text server को, DPDP)। 2 कोशिश, बेहतर रखो।
     पहचान न हो (पुराना browser/iPhone-Safari) = ईमानदार संदेश; अंक शून्य — दर्ज होल, इलाज: Chrome में दें। */
  window.__examMic = function (b) {
    var S = EX_STATE; if (!S) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var out = document.getElementById("exMicOut");
    if (!SR) { if (out) out.innerHTML = '<span style="color:#B71C1C">इस browser में बोली-पहचान नहीं चलती — Chrome (Android) में परीक्षा दें।</span>'; return; }
    S.micTries = S.micTries || {}; var tries = S.micTries[S.idx] || 0;
    if (tries >= 2) { b.disabled = true; b.textContent = "🎤 कोशिश पूरी"; if (out && out.innerHTML.indexOf("2 कोशिश पूरी") < 0) out.innerHTML += '<br><span style="color:#B71C1C">2 कोशिश पूरी — ▶ अगला दबाएँ।</span>'; return; }
    try { speechSynthesis.cancel(); } catch (e) {}
    var r = new SR(); r.lang = EXAM_TTS[S.cid] || "en-IN"; r.interimResults = false; r.maxAlternatives = 1; r.continuous = false;
    b.disabled = true; b.textContent = "🎙️ सुन रहा हूँ… बोलिए";
    if (out) out.innerHTML = '<span style="color:#1565C0">माइक चालू — साफ़ बोलिए, फिर रुकिए।</span>';
    var got = false, idxAt = S.idx;
    r.onresult = function (ev) {
      var t = ""; try { t = ev.results[0][0].transcript; } catch (e) {}
      got = true; S.micTries[idxAt] = (S.micTries[idxAt] || 0) + 1;
      if (t && String(t).trim()) { S.answers[idxAt] = String(t).trim();
        if (out) out.innerHTML = '✅ फ़ोन ने सुना: <b dir="auto" data-i18n-skip>' + esc(t) + '</b>' + (S.micTries[idxAt] < 2 ? '<br><span class="note" style="margin:0">ठीक नहीं लगा? एक बार और बोल सकते हैं।</span>' : ''); }
      else if (out) out.innerHTML = '<span style="color:#B71C1C">कुछ सुनाई नहीं दिया — दोबारा बोलिए।</span>';
    };
    r.onerror = function (ev) { S.micTries[idxAt] = (S.micTries[idxAt] || 0); if (out) out.innerHTML = '<span style="color:#B71C1C">माइक-त्रुटि: ' + esc(ev.error || "") + ' — माइक की अनुमति दें, फिर दोबारा।</span>'; };
    r.onend = function () { var done = (S.micTries[idxAt] || 0) >= 2; b.disabled = done; b.textContent = done ? "🎤 कोशिश पूरी" : "🎤 बोलिए"; if (!got && out && !/त्रुटि/.test(out.textContent)) out.innerHTML = '<span style="color:#B71C1C">कुछ सुनाई नहीं दिया — दोबारा बोलिए।</span>'; };
    try { r.start(); } catch (e) { b.disabled = false; b.textContent = "🎤 बोलिए"; if (out) out.innerHTML = '<span style="color:#B71C1C">माइक शुरू नहीं हुआ — दोबारा दबाएँ।</span>'; }
  };
  function examMicHtml() {
    var S = EX_STATE, cur = S && typeof S.answers[S.idx] === "string" ? S.answers[S.idx] : "";
    return '<div style="margin-top:10px;padding:12px;border:2px dashed var(--blue);border-radius:14px;background:#F5F7FA">' +
      '<button type="button" class="crsgo" style="font-size:19px;background:var(--navy)" onclick="__examMic(this)"' + ((S && S.micTries && (S.micTries[S.idx] || 0) >= 2) ? ' disabled' : '') + '>' + ((S && S.micTries && (S.micTries[S.idx] || 0) >= 2) ? '🎤 कोशिश पूरी' : '🎤 बोलिए') + '</button>' +
      '<div id="exMicOut" style="margin-top:8px;font-size:17px;line-height:1.6">' + (cur ? '✅ फ़ोन ने सुना: <b dir="auto" data-i18n-skip>' + esc(cur) + '</b>' : 'माइक-बटन दबाकर ज़ोर से, साफ़ बोलिए। 2 कोशिश मिलेंगी।') + '</div></div>';
  }
  function examQHtml(t) {
    var mic = /\(\(MIC\)\)/.test(t || "");
    t = String(t || "").replace(/\s*\(\(MIC\)\)/, "");
    var m = /\(\(AU:([\s\S]*?)\)\)/.exec(t || "");
    if (!m) return US(t) + (mic ? examMicHtml() : "");   /* (v6.15.0) प्रश्न कोर्स की भाषा में: भाषा-इंजन इसे नहीं छूता */
    var rest = t.replace(m[0], "").replace(/\s+$/, "");
    return US(rest) + '<div style="margin-top:8px"><button type="button" class="crsgo" style="font-size:18px" onclick="__examSay(this)" data-t="' + esc(m[1]) + '">🔊 वाक्य सुनिए</button> <button type="button" class="crsgo" style="font-size:18px;background:#fff;color:#0B1F3A;border:2px solid #0B1F3A" onclick="__examSay(this)" data-slow="1" data-t="' + esc(m[1]) + '">🐢 धीरे</button></div>' + (mic ? examMicHtml() : "");
  }   /* (30-Aug, Founder) Spoken English 120-प्रश्न server-परीक्षा जुड़ी (eng_bank, 2150) */   /* (13-Aug, Founder) मशरूम 120-प्रश्न server-परीक्षा जुड़ी (msh_bank, 3135) */
  let EX_STATE = null;   /* {attemptId,cid,name,total,pass,questions,idx,answers} */
  /* (v6.8.0, खेप 2) कोर्स-परीक्षा का नया इंजन: पहली बार "परीक्षा दें" दबाने पर ही लाया जाता है */
  let __examLoad = null;
  function examOpenNew(cid) {
    if (!__examLoad) __examLoad = new Promise(function (res, rej) {
      const s = document.createElement("script"); s.src = "/assets/exam-session.js";
      s.onload = function () { res(); }; s.onerror = function () { __examLoad = null; rej(new Error("load")); };
      document.head.appendChild(s);
    });
    return __examLoad.then(function () {
      const u = auth.currentUser;
      window.ACS_EXAM.open({ cid: cid, uid: u ? vu(u) : "", tts: EXAM_TTS[cid] || "en-IN", courseEn: courseEn,   /* (v6.15.0) परीक्षा के शीर्ष पर कोर्स का English नाम */
        call: function (name, data) { return httpsCallable(functions, name)(data || {}).then(function (o) { return o.data || {}; }); },
        loadRazorpay: loadRazorpay,
        onClose: function (ch) { if (ch) loadExamState().then(function () { crsMineFill(); }); } });
    }).catch(function () { alert("परीक्षा का पन्ना नहीं खुला। internet देखकर दोबारा दबाइए।"); });
  }
  const OPT_LABEL = ["अ","ब","स","द"];
  function ensureExamStyle() {
    if (document.getElementById("examEngineStyle")) return;
    const st = document.createElement("style"); st.id = "examEngineStyle";
    st.textContent =
      '.examOverlay{position:fixed;inset:0;z-index:9999;background:rgba(11,31,58,.78);'+
      'display:flex;align-items:flex-end;justify-content:center}'+
      '@media(min-width:640px){.examOverlay{align-items:center;padding:24px}}'+
      '.examCard{background:var(--offwhite);width:100%;max-width:620px;max-height:96vh;'+
      'display:flex;flex-direction:column;border-radius:22px 22px 0 0;overflow:hidden;'+
      'box-shadow:0 -8px 40px #0004;animation:examSlideUp .28s ease-out}'+
      '@media(min-width:640px){.examCard{border-radius:22px;animation:examPopIn .22s ease-out}}'+
      '@keyframes examSlideUp{from{transform:translateY(28px);opacity:0}to{transform:translateY(0);opacity:1}}'+
      '@keyframes examPopIn{from{transform:scale(.96);opacity:0}to{transform:scale(1);opacity:1}}'+
      '@keyframes examFadeQ{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:translateX(0)}}'+
      '@media(prefers-reduced-motion:reduce){.examCard,.examQArea{animation:none!important}}'+
      '.examTop{background:var(--navy);color:#fff;padding:16px 18px 14px;flex-shrink:0}'+
      '.examTopRow{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}'+
      '.examName{font-weight:900;font-size:16px;line-height:1.35}'+
      '.examPassNote{color:#B9D4FF;font-size:13px;margin-top:2px}'+
      '.examExitBtn{background:#ffffff22;border:none;color:#fff;width:34px;height:34px;border-radius:50%;'+
      'font-size:18px;line-height:1;cursor:pointer;flex-shrink:0}'+
      '.examCountWrap{display:flex;align-items:baseline;gap:8px;margin-top:12px}'+
      '.examQNum{font-size:26px;font-weight:900;color:var(--gold)}'+
      '.examQTot{font-size:15px;color:#B9D4FF}'+
      '.examFilled{margin-inline-start:auto;font-size:13px;color:#B9D4FF}'+
      '.examProgWrap{height:8px;background:#ffffff26;border-radius:8px;overflow:hidden;margin-top:8px}'+
      '.examProgBar{height:100%;background:var(--gold);border-radius:8px;transition:width .35s ease}'+
      '.examBody{overflow-y:auto;padding:20px 18px 12px;flex:1}'+
      '.examQArea{animation:examFadeQ .22s ease-out}'+
      '.examQText{font-size:23px;font-weight:900;color:#000;line-height:1.55;margin-bottom:16px}'+
      '.examOptRow{display:flex;align-items:center;gap:12px;background:#fff;border:2px solid #E3E8EF;'+
      'border-radius:16px;padding:13px 14px;margin-bottom:10px;cursor:pointer;transition:all .15s ease;min-height:56px}'+
      '.examOptRow:active{transform:scale(.98)}'+
      '.examOptRow.sel{border-color:var(--blue);background:#EAF2FE}'+
      '.examOptBadge{flex-shrink:0;width:34px;height:34px;border-radius:50%;background:var(--navy);color:#fff;'+
      'display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;transition:all .15s ease}'+
      '.examOptRow.sel .examOptBadge{background:var(--gold);color:var(--navy)}'+
      '.examOptText{font-size:17px;color:var(--navy);line-height:1.45;flex:1}'+
      '.examOptRow input{position:absolute;opacity:0;width:1px;height:1px}'+
      '.examFoot{flex-shrink:0;display:flex;gap:10px;padding:14px 18px;border-top:1px solid #E3E8EF;background:#fff}'+
      '.examBtn{flex:1;border:none;border-radius:14px;padding:15px 12px;font-weight:900;font-size:16px;cursor:pointer;'+
      'display:flex;align-items:center;justify-content:center;gap:6px;transition:opacity .15s}'+
      '.examBtn:disabled{opacity:.45;cursor:default}'+
      '.examBtn.prev{background:#E9EDF3;color:var(--navy);flex:.8}'+
      '.examBtn.next{background:var(--blue);color:#fff}'+
      '.examBtn.finish{background:var(--green);color:#fff}'+
      '.examMsgBar{padding:0 18px 12px;font-size:14px;color:#B71C1C;font-weight:700;text-align:center}'+
      '.examExitConfirm{padding:16px 18px;background:#fff7ed;border-top:1px solid #E3E8EF}'+
      '.examExitConfirm p{font-size:15px;color:#7c2d12;font-weight:700;margin-bottom:10px}'+
      '.examExitRow{display:flex;gap:10px}'+
      '.examResBadge{width:88px;height:88px;border-radius:50%;display:flex;align-items:center;justify-content:center;'+
      'font-size:42px;margin:0 auto 14px}'+
      '.examResBadge.pass{background:#E8F5E9;border:3px solid var(--green)}'+
      '.examResBadge.fail{background:#FFEBEE;border:3px solid #B71C1C}'+
      '.examResTitle{text-align:center;font-size:22px;font-weight:900;color:var(--navy);margin-bottom:4px}'+
      '.examResSub{text-align:center;font-size:15px;color:#5b6b82;margin-bottom:18px}'+
      '.examResNums{display:flex;justify-content:center;gap:28px;margin-bottom:20px}'+
      '.examResNum{text-align:center}.examResNum b{display:block;font-size:28px;font-weight:900;color:var(--navy)}'+
      '.examResNum span{font-size:13px;color:#5b6b82}';
    document.head.appendChild(st);
  }
  function examOverlayEls() {
    let ov = document.getElementById("examOverlay");
    if (!ov) {
      ensureExamStyle();
      ov = document.createElement("div"); ov.id = "examOverlay"; ov.className = "examOverlay";
      ov.innerHTML = '<div class="examCard" id="examCardBody"></div>';
      document.body.appendChild(ov);
    }
    return { overlay: ov, card: document.getElementById("examCardBody") };
  }
  function examCloseOverlay() {
    const ov = document.getElementById("examOverlay"); if (ov) ov.remove();
    EX_STATE = null;
  }
  async function examStartServer(cid) {
    const { card } = examOverlayEls();
    card.innerHTML = '<div style="padding:60px 20px;text-align:center;color:var(--navy)">⏳ परीक्षा तैयार हो रही है…</div>';
    try {
      const out = await httpsCallable(functions, "startCourseExam")({ courseId: cid });
      const d = out.data || {};
      EX_STATE = { attemptId: d.attemptId, cid: cid, name: d.name, total: d.total, pass: d.pass,
        attemptsUsed: d.attemptsUsed || 0, maxAttempts: d.maxAttempts || 0,
        questions: d.questions || [], idx: 0, answers: new Array(d.total).fill(-1) };
      examRenderServer();
    } catch (e) {
      card.innerHTML = '<div style="padding:40px 20px;text-align:center">'+
        '<div style="font-size:15px;color:#B71C1C;font-weight:700;margin-bottom:16px">परीक्षा शुरू नहीं हुई: '+esc((e && e.message) || e)+'</div>'+
        '<button class="examBtn next" style="max-width:220px;margin:0 auto" onclick="document.getElementById(\'examOverlay\').remove()">बंद करें</button></div>';
    }
  }
  function examRenderServer() {
    const S = EX_STATE; if (!S) return;
    const { card } = examOverlayEls();
    const q = S.questions[S.idx];
    const answered = S.answers.filter(function (a) { return a >= 0 || (typeof a === "string" && a.length > 0); }).length;   /* (02-Sep) बोलो-उत्तर (text) भी भरा */
    const pct = Math.round((S.idx + 1) * 100 / S.total);
    let h = '<div class="examTop"><div class="examTopRow">'+
      '<div><div class="examName">'+CN(S.cid, S.name, String)+'</div><div class="examPassNote">पास होने के लिए '+S.pass+'% चाहिए'+
        (S.maxAttempts ? ' · यह चांस '+(S.attemptsUsed+1)+'/'+S.maxAttempts : '')+'</div></div>'+
      '<button class="examExitBtn" id="examExitBtn" type="button" aria-label="बंद करें">✕</button>'+
      '</div>'+
      '<div class="examCountWrap"><span class="examQNum">'+(S.idx + 1)+'</span><span class="examQTot">/ '+S.total+'</span>'+
      '<span class="examFilled">भरे '+answered+'/'+S.total+'</span></div>'+
      '<div class="examProgWrap"><div class="examProgBar" style="width:'+pct+'%"></div></div>'+
      '</div>';
    h += '<div class="examBody"><div class="examQArea">'+
      '<div class="examQText">'+examQHtml(q.t)+'</div>';
    q.o.forEach(function (op, j) {
      const sel = S.answers[S.idx] === j;
      h += '<label class="examOptRow'+(sel ? ' sel' : '')+'">'+
        '<input type="radio" name="exq" value="'+j+'"'+(sel ? ' checked' : '')+'>'+
        '<span class="examOptBadge">'+TT(OPT_LABEL[j], "ABCD".charAt(j))+'</span>'+
        '<span class="examOptText" data-i18n-skip>'+esc(op)+'</span></label>';
    });
    h += '</div></div>';
    h += '<div class="examMsgBar" id="exMsg"></div>';
    h += '<div class="examFoot">'+
      '<button class="examBtn prev" id="exPrev" type="button"'+(S.idx === 0 ? ' disabled' : '')+'>◀ पिछला</button>'+
      (S.idx < S.total - 1
        ? '<button class="examBtn next" id="exNext" type="button">अगला ▶</button>'
        : '<button class="examBtn finish" id="exFinish" type="button">📨 जमा करें</button>')+
      '</div>';
    card.innerHTML = h;
    /* क्लिक कहीं भी row पर हो तो radio चुने — बड़ा छूने-लायक़ क्षेत्र */
    card.querySelectorAll(".examOptRow").forEach(function (row) {
      row.addEventListener("click", function () {
        const r = row.querySelector('input[type="radio"]'); if (r) r.checked = true;
        card.querySelectorAll(".examOptRow").forEach(function (rr) { rr.classList.remove("sel"); });
        row.classList.add("sel");
      });
    });
  }
  function examSaveCurrent() {
    const S = EX_STATE; if (!S) return;
    const r = document.querySelector('input[name="exq"]:checked');
    if (r) S.answers[S.idx] = Number(r.value);
  }
  function examRenderResult(d) {
    const { card } = examOverlayEls();
    const passCls = d.pass ? "pass" : "fail";
    const emoji = d.pass ? "🎉" : "😔";
    let h = '<div style="padding:32px 20px 26px">'+
      '<div class="examResBadge '+passCls+'">'+emoji+'</div>'+
      '<div class="examResTitle">'+(d.pass ? "पास! 🎓" : "इस बार नहीं")+'</div>'+
      '<div class="examResSub">'+(d.pass ? "बधाई — अब ₹125 में प्रमाणपत्र ले सकते हैं" : "दोबारा दे सकते हैं — कमज़ोर हिस्सा पहचानकर अभ्यास करें")+'</div>'+
      '<div class="examResNums">'+
        '<div class="examResNum"><b>'+d.score+'</b><span>सही</span></div>'+
        '<div class="examResNum"><b>'+d.total+'</b><span>कुल</span></div>'+
        '<div class="examResNum"><b>'+d.pct+'%</b><span>अंक</span></div>'+
      '</div>'+
      '<button class="examBtn '+(d.pass ? "finish" : "next")+'" id="examResClose" type="button" style="width:100%">ठीक है, बंद करें</button>'+
      '</div>';
    card.innerHTML = h;
  }
  function examBox(cid,bank){
    let h='<div class="pd" style="text-align:left"><b>'+CN(cid, bank.name, String)+'</b> · pass = '+bank.pass+'%</div>';
    bank.q.forEach(function(qq,i){
      /* (v5.9) बड़े बैंक (setSize) पर सेट-शीर्षक: 40 का सेट-1/2/3 */
      if(bank.setSize && i%bank.setSize===0){
        var sn=Math.floor(i/bank.setSize)+1, tot=Math.ceil(bank.q.length/bank.setSize);
        h+='<div class="pd" style="background:var(--navy);color:#F5F7FA;font-weight:800;border-radius:12px;text-align:center">📗 सेट-'+sn+' / '+tot+' (प्रश्न '+(i+1)+'–'+Math.min(i+bank.setSize,bank.q.length)+')</div>';
      }
      h+='<div class="pd" style="text-align:left"><b>'+(i+1)+'.</b> '+US(qq.t)+'<br>';
      qq.o.forEach(function(op,j){ h+='<label style="display:block;margin:4px 0"><input type="radio" name="ex_'+i+'" value="'+j+'"> '+US(op)+'</label>'; });
      h+='</div>'; });
    h+='<button class="crsgo" id="exSubmit" data-exid="'+cid+'" type="button">📨 जमा करें</button><div class="note" id="exMsg"></div>';
    return h;
  }
  document.addEventListener("click", async function(ev){
    const eb=ev.target.closest("[data-exam]");
    if(eb){ const cid=eb.getAttribute("data-exam");
      if(SERVER_EXAM_COURSES[cid]){ await examOpenNew(cid); return; }
      const bx=$("exWrap_"+cid);
      if(bx){ bx.style.display=""; bx.innerHTML=examBox(cid, window.COURSE_EXAMS[cid]); } return; }
    const epv=ev.target.closest("#exPrev");
    if(epv){ examSaveCurrent(); if(EX_STATE && EX_STATE.idx>0){ EX_STATE.idx--; examRenderServer(); } return; }
    const enx=ev.target.closest("#exNext");
    if(enx){ const S=EX_STATE; if(!S) return;
      const r=document.querySelector('input[name="exq"]:checked');
      const spoken = typeof S.answers[S.idx]==="string" && S.answers[S.idx].length>0;   /* (02-Sep) बोलो-प्रश्न: पहचाना text = उत्तर, radio नहीं होता */
      const isMic = !!document.getElementById("exMicOut");
      if(!r && !spoken){ const m=$("exMsg"); if(m) m.textContent = isMic ? "पहले 🎤 दबाकर बोलिए, फिर अगला।" : "जवाब चुनें, फिर अगला।"; return; }
      examSaveCurrent(); if(S.idx<S.total-1) S.idx++; examRenderServer(); return; }
    const msb=ev.target.closest("#mySubjSave");
    if(msb){ const box=$("mySubjBox"); if(!box) return;
      /* (v6.45.0) सूची खुली ही न हो (कोई खाना नहीं), तो ख़ाली सूची server को नहीं जाती */
      if(!box.querySelector(".mySubjChk")){ const m0=$("mySubjMsg"); if(m0) m0.textContent="विषय-सूची अभी नहीं खुल रही है। आपके पहले से सहेजे विषय वैसे ही हैं।"; return; }
      const subs=[]; box.querySelectorAll(".mySubjChk:checked").forEach(function(c){ subs.push(c.value); });
      msb.disabled=true; const m=$("mySubjMsg"); if(m) m.textContent="⏳ सहेजा जा रहा है…";
      try{ const out=await httpsCallable(functions,"saveMySubjects")({subjects:subs});
        if(EXT_REG) EXT_REG.subjects=subs.slice();
        const d=out.data||{}; if(m) m.textContent="✅ सहेजा गया — "+d.count+" विषय";
      }catch(e){ if(m) m.textContent="त्रुटि: "+((e&&e.message)||e); }
      msb.disabled=false; return; }
    const eex=ev.target.closest("#examExitBtn");
    if(eex){ const S=EX_STATE; if(!S) return; examSaveCurrent();
      const foot=document.querySelector(".examFoot"); const msg=$("exMsg");
      if(foot) foot.style.display="none"; if(msg) msg.textContent="";
      const card=document.getElementById("examCardBody");
      if(card){ const conf=document.createElement("div"); conf.className="examExitConfirm";
        conf.innerHTML='<p>पक्का बाहर निकलें? अभी तक के जवाब नहीं बचेंगे — दोबारा शुरू करना होगा।</p>'+
          '<div class="examExitRow"><button class="examBtn prev" id="exExitCancel" type="button">नहीं, जारी रखें</button>'+
          '<button class="examBtn next" id="exExitYes" type="button" style="background:#B71C1C">हाँ, निकलें</button></div>';
        card.appendChild(conf); }
      return; }
    const eyx=ev.target.closest("#exExitYes");
    if(eyx){ examCloseOverlay(); return; }
    const enc=ev.target.closest("#exExitCancel");
    if(enc){ examRenderServer(); return; }
    const efn=ev.target.closest("#exFinish");
    if(efn){ const S=EX_STATE; if(!S) return;
      examSaveCurrent();
      const missIdx=S.answers.findIndex(function(a){return a<0;});
      if(missIdx>=0){ S.idx=missIdx; examRenderServer();
        const m=$("exMsg"); if(m) m.textContent="प्रश्न "+(missIdx+1)+" अधूरा है — भरकर आगे बढ़ें।"; return; }
      efn.disabled=true; const m0=$("exMsg"); if(m0) m0.textContent="⏳ जाँच हो रही है…";
      try{ const out=await httpsCallable(functions,"submitCourseExam")({attemptId:S.attemptId, answers:S.answers});
        const d=out.data||{};
        examRenderResult(d);
        EX_STATE=null;
        await loadExamState(); setTimeout(function(){ crsMineFill(); },1200);
      }catch(e){ const m=$("exMsg"); if(m) m.textContent="त्रुटि: "+((e&&e.message)||e); efn.disabled=false; }
      return; }
    const erc=ev.target.closest("#examResClose");
    if(erc){ examCloseOverlay(); return; }
    const sb=ev.target.closest("#exSubmit");
    if(sb){ const cid=sb.getAttribute("data-exid"); const bank=window.COURSE_EXAMS[cid];
      const ans=[]; let miss=false;
      bank.q.forEach(function(_,i){ const r=document.querySelector('input[name="ex_'+i+'"]:checked');
        if(!r) miss=true; ans.push(r?Number(r.value):-1); });
      const m=$("exMsg");
      if(miss){ if(m) m.textContent="हर प्रश्न का जवाब चुनें।"; return; }
      sb.disabled=true; if(m) m.textContent="⏳ जाँच हो रही है…";
      try{ const out=await httpsCallable(functions,"submitCourseExam")({courseId:cid, answers:ans});
        const d=out.data||{};
        if(m) m.innerHTML=(d.pass?'🎉 <b>पास!</b> ':'😔 इस बार नहीं — दोबारा दे सकते हैं। ')+
          'अंक: '+d.score+'/'+d.total+' ('+d.pct+'%)';
        await loadExamState(); setTimeout(function(){ crsMineFill(); },1200);
      }catch(e){ if(m) m.textContent="त्रुटि: "+((e&&e.message)||e); sb.disabled=false; }
      return; }
    const cb=ev.target.closest("[data-cert]");
    if(cb){ const rid=cb.getAttribute("data-cert");
      /* (v6.11.0, खेप 4 भाग 1; Founder का फ़ैसला 1-अ, 14-Nov-2026) भुगतान से पहले: ₹125 की फ़ीस वापस नहीं होती */
      const CERT_NOREF="प्रमाण पत्र की फ़ीस ₹125 है।\n\nयह फ़ीस वापस नहीं होती। तकनीकी ग़लती से पैसा दो बार या ग़लत कट जाए, तो वह अलग से ठीक किया जाता है।\nपूरा नियम: acslearn.com/refund.html\n\nआगे बढ़ें?";
      if(!confirm(CERT_NOREF)) return;
      cb.disabled=true;
      try{ const o=await httpsCallable(functions,"createCourseCertOrder")({resultId:rid});
        await loadRazorpay();
        const rz=new window.Razorpay({ key:o.data.keyId, order_id:o.data.orderId, amount:o.data.amount,
          name:"ACS प्रमाणपत्र", description:"कोर्स-परीक्षा प्रमाणपत्र ₹125 (यह फ़ीस वापस नहीं होती)",
          handler:async function(rsp){
            try{ const v=await httpsCallable(functions,"verifyCourseCertPayment")({
                orderId:rsp.razorpay_order_id, paymentId:rsp.razorpay_payment_id, signature:rsp.razorpay_signature });
              alert("📜 प्रमाणपत्र बना! नंबर: "+v.data.certNo);
              await loadExamState(); crsMineFill();
            }catch(e2){ alert("verify-त्रुटि: "+((e2&&e2.message)||e2)); cb.disabled=false; } } });
        rz.open();
      }catch(e){ const fc=e&&e.details&&e.details.code;   /* (v6.42.0) चेहरे की जाँच बाक़ी या गड़बड़: server का साफ़ संदेश, बिना "त्रुटि" */
        if(fc==="faceHold"||fc==="faceBad"){ alert(String(e.message||"")); await loadExamState(); crsMineFill(); return; }
        alert("cert-order त्रुटि: "+((e&&e.message)||e)); cb.disabled=false; } return; }
    const db2=ev.target.closest("[data-certdl]");
    if(db2){ const c0=JSON.parse(db2.getAttribute("data-certdl"));
      if(!CERT_INFO[c0.certNo]) await certInfoLoad();
      const ci=CERT_INFO[c0.certNo];
      if(!ci){ alert("प्रमाणपत्र की तिथियाँ server से नहीं मिलीं। internet देखकर दोबारा दबाइए।"); return; }
      if(ci.status==="expired"){ alert("इस प्रमाणपत्र की online जाँच की अवधि "+certDayNum(ci.validUntil)+" को पूरी हो चुकी है। 5 साल बढ़ाने के बाद यह दोबारा निकलेगा।"); return; }
      /* (ऑडिट K3A-H03) परीक्षा की तिथि का रिकॉर्ड न मिले, तो जारी होने की तिथि को परीक्षा-तिथि बनाकर नहीं छापते: प्रमाणपत्र रुकता है */
      if(!ci.examOn){ alert("इस प्रमाणपत्र की परीक्षा-तिथि का रिकॉर्ड नहीं मिला, इसलिए यह अभी नहीं निकल सकता। कृपया ACS दफ़्तर को यह नंबर बताइए: "+c0.certNo); return; }
      /* (v6.17.0, Founder का आदेश 15-Nov-2026) प्रमाणपत्र निकालने से पहले: पिता, माता या अभिभावक में से एक का नाम।
         नाम server में एक ही बार सहेजा जाता है; सहेजा हो तो दोबारा नहीं पूछा जाता। नाम के बिना प्रमाणपत्र नहीं निकलता। */
      if(!CERT_GUARD){ const g=await certGuardAsk(); if(!g) return; }
      /* (v6.42.0, खेप E-4) ऐप की कैमरे वाली परीक्षा से बना नतीजा हो, तो विद्यार्थी की एक फ़ोटो प्रमाणपत्र पर (server: examCertPhoto)। फ़ोटो न मिले, तो प्रमाणपत्र बिना फ़ोटो के */
      let photo=null; try{ const ph=await httpsCallable(functions,"examCertPhoto")({certNo:c0.certNo}); const im=(ph.data||{}).img; if(im && /^data:image\/jpeg;base64,/.test(im)) photo=await loadImg(im); }catch(e){}
      certDraw(Object.assign({},c0,{examOn:ci.examOn,issuedOn:ci.issuedOn,validUntil:ci.validUntil,guardian:CERT_GUARD,photo:photo})); return; }
    const xb=ev.target.closest("[data-certext]");
    if(xb){ const no=xb.getAttribute("data-certext"), ci=CERT_INFO[no]; if(!ci) return;
      const amt=Math.round(ci.extend.due/100), cr=Math.round((ci.extend.credit||0)/100);
      /* (ऑडिट K3A-H04, Founder का फ़ैसला) भुगतान से पहले: यह फ़ीस वापस नहीं होती */
      const NOREF="\n\nयह फ़ीस और देर का शुल्क वापस नहीं होते। तकनीकी ग़लती से पैसा दो बार या ग़लत कट जाए, तो वह अलग से ठीक किया जाता है।\nपूरा नियम: acslearn.com/refund.html";
      const msg = (ci.extend.mode==="before"
        ? "online जाँच की अवधि 5 साल बढ़ाने की फ़ीस ₹"+Math.round(ci.extend.amount/100)+" है। नई मान्य तिथि "+certDayNum(ci.extend.newValid)+" होगी (अभी "+certDayNum(ci.validUntil)+" है)।"
        : "मान्य तिथि "+certDayNum(ci.validUntil)+" निकल चुकी है। फ़ीस ₹1000 और देर का शुल्क ₹"+Math.round(ci.extend.penalty/100)+", कुल ₹"+Math.round(ci.extend.amount/100)+"। नई मान्य तिथि "+certDayNum(ci.extend.newValid)+" होगी।")
        + (cr>0 ? "\nआपके ₹"+cr+" पहले से जमा हैं।" : "") + "\nअभी देना है: ₹"+amt+"।" + NOREF + "\n\nआगे बढ़ें?";
      if(!confirm(msg)) return; xb.disabled=true;
      const after=async function(v){
        if(v && v.paid===false){ alert("भुगतान की पुष्टि अभी नहीं हुई। पैसा कट गया हो, तो कुछ देर बाद यह पन्ना दोबारा खोलिए: अवधि अपने-आप बढ़ जाएगी।"); }
        else if(v && v.applied===false){ alert("भुगतान मिल गया, पर इस बीच फ़ीस बढ़ गई है। आपका दिया हुआ पैसा जमा है। अवधि बढ़ाने के लिए ₹"+Math.round((v.due||0)/100)+" और देने होंगे।"); }
        else alert("✅ अवधि बढ़ गई। नई मान्य तिथि: "+certDayNum(v.validUntil));
        await loadExamState(); crsMineFill(); };
      try{ const o=await httpsCallable(functions,"certExtendOrder")({certNo:no});
        if(o.data && o.data.nothingDue){ await after({applied:o.data.applied,validUntil:o.data.validUntil}); return; }
        /* (ऑडिट K3A-H07) server ने जो रक़म या तिथि लौटाई, वह ऊपर दिखाई गई से अलग हो, तो भुगतान से पहले दोबारा पूछना */
        const od=o.data||{};
        if(Number(od.amount)!==Number(ci.extend.due) || String(od.newValid)!==String(ci.extend.newValid)){
          const m2="इस बीच फ़ीस या तिथि बदल गई है।\nअब कुल फ़ीस ₹"+Math.round((od.fullFee||0)/100)+" है"+(od.penalty>0 ? " (₹1000 और देर का शुल्क ₹"+Math.round(od.penalty/100)+")" : "")+"।"
            +(od.credit>0 ? "\nआपके ₹"+Math.round(od.credit/100)+" पहले से जमा हैं।" : "")+"\nअभी देना है: ₹"+Math.round((od.amount||0)/100)+"। नई मान्य तिथि "+certDayNum(od.newValid)+" होगी।"+NOREF+"\n\nआगे बढ़ें?";
          if(!confirm(m2)){ xb.disabled=false; await loadExamState(); crsMineFill(); return; }
        }
        await loadRazorpay();
        const rz=new window.Razorpay({ key:o.data.keyId, order_id:o.data.orderId, amount:o.data.amount,
          name:"ACS प्रमाणपत्र", description:"online जाँच की अवधि 5 साल बढ़ाना (यह फ़ीस वापस नहीं होती)",
          handler:async function(rsp){
            try{ const v=await httpsCallable(functions,"certExtendVerify")({
                razorpay_order_id:rsp.razorpay_order_id, razorpay_payment_id:rsp.razorpay_payment_id, razorpay_signature:rsp.razorpay_signature });
              await after(v.data||{});
            }catch(e2){ alert("भुगतान की पुष्टि अभी नहीं हो पाई। पैसा कट गया हो, तो यह पन्ना दोबारा खोलिए: अवधि अपने-आप बढ़ जाएगी।"); xb.disabled=false; } },
          modal:{ ondismiss:function(){ xb.disabled=false; } } });
        rz.open();
      }catch(e){ alert("काम पूरा नहीं हुआ: "+((e&&e.message)||e)); xb.disabled=false; } return; }
  });
  /* होल-बंदी (31-Jul, Founder-screenshot "बहुत सुधार करना होगा"): पुराने प्रमाणपत्र में तीन असली दोष थे —
     (1) "Online" नंगा-Roman (लिपि-bracket नियम टूटा) (2) courseName में server का आंतरिक तंत्र-विवरण
     "(360 पाठ से 120 बेतरतीब)" दिखता था — औपचारिक दस्तावेज़ पर अनुचित (3) QR सिर्फ़ "(अगले दौर में)"
     placeholder था जबकि Constitution में हर certificate पर असली QR अनिवार्य है। तीनों यहाँ ठीक किए। */
  /* होल-बंदी (31-Jul, Founder-screenshot "बहुत सुधार करना होगा"): पुराने प्रमाणपत्र में तीन असली दोष थे —
     (1) "Online" नंगा-Roman (लिपि-bracket नियम टूटा) (2) courseName में server का आंतरिक तंत्र-विवरण
     "(360 पाठ से 120 बेतरतीब)" दिखता था — औपचारिक दस्तावेज़ पर अनुचित (3) QR सिर्फ़ "(अगले दौर में)"
     placeholder था जबकि Constitution में हर certificate पर असली QR अनिवार्य है। तीनों यहाँ ठीक किए। */
  function cleanCourseName(nm){
    nm = String(nm||"—");
    nm = nm.replace(/\s*\([^()]*\d[^()]*(पाठ|बेतरतीब|random)[^()]*\)\s*$/i, "");
    nm = nm.replace(/\s*[—-]\s*प्रमाणपत्र\s*परीक्षा\s*$/, "");
    return nm.trim() || "—";
  }
  /* पूरा-नाम खोज (31-Jul, Founder: "डीसीए के बदले डिप्लोमा इन कंप्यूटर एप्लीकेशन होना चाहिए" +
     "दो भाषा मे, हिंदी और अंग्रेज़ी") — courseId से courses_data.js में खोजकर असली पूरा name_hi/name_en
     निकालना — एक चीज़=एक जगह; भविष्य के किसी भी संक्षिप्त-नाम वाले कोर्स पर भी अपने-आप सही काम करेगा। */
  function findCourseName(courseId, fallback){
    try{
      var all=[].concat(
        (typeof SELF_EMP_COURSES!=="undefined")?SELF_EMP_COURSES:[],
        (typeof PRIVATE_JOB_COURSES!=="undefined")?PRIVATE_JOB_COURSES:[],
        (typeof LOCAL_JOB_COURSES!=="undefined")?LOCAL_JOB_COURSES:[],
        (typeof GOVT_JOB_COURSES!=="undefined")?GOVT_JOB_COURSES:[],
        (typeof GOVT_SCHOLAR_COURSES!=="undefined")?GOVT_SCHOLAR_COURSES:[],
        (typeof ACADEMIC_COURSES!=="undefined")?ACADEMIC_COURSES:[]
      );
      var hit = all.find(function(x){ return x.id===courseId; });
      /* (v6.48.1, Founder 01-Dec-2026, विकल्प-अ) कोर्स-सूची में cert_hi हो तो प्रमाणपत्र पर वही (DCA: ऑनलाइन परीक्षा = प्रमाणपत्र, डिप्लोमा सिर्फ़ केंद्र-practical के बाद) */
      if(hit && hit.cert_hi) return { hi: hit.cert_hi, en: hit.cert_en||"" };
      if(hit && hit.name_hi) return { hi: cleanCourseName(hit.name_hi), en: hit.name_en||"" };
    }catch(e){}
    return { hi: cleanCourseName(fallback), en: "" };
  }
  function loadQR(){
    return new Promise((res,rej)=>{
      if(window.QRious){ res(); return; }
      const s=document.createElement("script");
      s.src="https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js";
      s.onload=()=>res(); s.onerror=()=>rej(new Error("QR-लाइब्रेरी नहीं खुली"));
      document.body.appendChild(s);
    });
  }
  /* jsPDF-loader (31-Jul, Founder: "a4 साइज़ पेज का pdf तैयार करो") — canvas को A4-PDF में लपेटने के
     लिए। Devanagari कभी jsPDF के native-text से नहीं लिखी जाती (उसके built-in 14 font सिर्फ़ ASCII) —
     पूरा canvas एक raster-image की तरह PDF-पेज में जड़ा जाता है (स्थापित सीख: "Devanagari सिर्फ़
     Chromium/canvas-रास्ते से ठीक बनती है")। exact-pin v4.0.0 — @latest कभी नहीं। */
  function loadPDFLib(){
    return new Promise((res,rej)=>{
      if(window.jspdf && window.jspdf.jsPDF){ res(); return; }
      const s=document.createElement("script");
      s.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/4.0.0/jspdf.umd.min.js";
      s.onload=()=>res(); s.onerror=()=>rej(new Error("PDF-लाइब्रेरी नहीं खुली"));
      document.body.appendChild(s);
    });
  }
  function loadImg(src){
    return new Promise((res)=>{
      const im=new Image(); im.crossOrigin="anonymous";
      im.onload=()=>res(im); im.onerror=()=>res(null);   /* लोगो न मिले तो भी crash नहीं — जगह ख़ाली रहे */
      im.src=src;
    });
  }
  /* बुनियादी Devanagari→Roman लिप्यंतरण (31-Jul, Founder: "नाम हिंदी और अंग्रेज़ी दोनों") — पूर्ण-भाषिक
     शुद्धता की गारंटी नहीं (schwa-deletion जटिल नियम पूरी तरह लागू नहीं), पर आम भारतीय नामों पर ठीक
     काम करता है ("राजूकुमार"→"Rajukumar", "सुनीता देवी"→"Sunita Devi")। कोई नई registration-field नहीं
     चाहिए — मौजूदा हिंदी-नाम से ही अपने-आप बनता है। */
  function devToRoman(s){
    var vowels={"अ":"a","आ":"a","इ":"i","ई":"i","उ":"u","ऊ":"u","ऋ":"ri","ए":"e","ऐ":"ai","ओ":"o","औ":"au","ऑ":"o","ऍ":"e"};
    var matras={"ा":"a","ि":"i","ी":"i","ु":"u","ू":"u","ृ":"ri","े":"e","ै":"ai","ो":"o","ौ":"au","ं":"n","ः":"h","ँ":"n","ॉ":"o","ॅ":"e"};   /* (v6.14.0) ऑ/ॉ: पहले "डॉली" का रोमन रूप बिगड़ता था */
    var cons={"क":"k","ख":"kh","ग":"g","घ":"gh","ङ":"ng","च":"ch","छ":"chh","ज":"j","झ":"jh","ञ":"n","ट":"t","ठ":"th","ड":"d","ढ":"dh","ण":"n","त":"t","थ":"th","द":"d","ध":"dh","न":"n","प":"p","फ":"ph","ब":"b","भ":"bh","म":"m","य":"y","र":"r","ल":"l","व":"v","श":"sh","ष":"sh","स":"s","ह":"h","ड़":"r","ढ़":"rh"};
    /* (14-Nov-2026, खेप 3-क) नुक़्ता (फ़ ज़ क़ ...) और अनुस्वार/चंद्रबिंदु ठीक से: पहले "अंसारी" का English रूप बिगड़ा हुआ छपता था */
    var NUK={"फ":"f","ज":"z","क":"q","ख":"kh","ग":"gh","ड":"r","ढ":"rh"}, NUKTA="\u093C";
    s=String(s||""); if(s.normalize) s=s.normalize("NFC");
    var halant="्", out="", i=0, atWordStart=true;
    while(i<s.length){
      var ch=s[i], i0=atWordStart?0:1;
      var cap=function(w){ return i0<=0?w[0].toUpperCase()+w.slice(1):w; };
      if(vowels[ch]){ out+=cap(vowels[ch]); atWordStart=false; i++; continue; }
      if(cons[ch]){
        var cr=cons[ch], step=1, next=s[i+1];
        if(next===NUKTA){ cr=NUK[ch]||cr; step=2; next=s[i+2]; }
        if(next===halant){ out+=cap(cr); atWordStart=false; i+=step+1; continue; }
        if(next==="ं"||next==="ँ"){ out+=cap(cr)+"an"; atWordStart=false; i+=step+1; continue; }
        if(next && matras[next]){ out+=cap(cr)+matras[next]; atWordStart=false; i+=step+1; continue; }
        var isLast=(i+step>=s.length)||(s[i+step]===" ");
        out+=cap(cr)+(isLast?"":"a"); atWordStart=false; i+=step; continue;
      }
      if(ch==="ं"||ch==="ँ"){ out+="n"; i++; continue; }
      if(ch==="ः"){ out+="h"; i++; continue; }
      if(ch===NUKTA){ i++; continue; }
      if(ch===" "){ out+=" "; atWordStart=true; i++; continue; }
      out+=ch; atWordStart=false; i++;
    }
    return out.replace(/\bSinh\b/g,"Singh");
  }
  /* लंबे-नाम की centered word-wrap */
  function wrapCentered(ctx, text, cx, y, maxW, lh, font){
    ctx.font = font;
    var words = String(text).split(" "), lines=[], cur="";
    words.forEach(function(w){
      var test = cur ? cur+" "+w : w;
      if(ctx.measureText(test).width > maxW && cur){ lines.push(cur); cur=w; } else cur=test;
    });
    if(cur) lines.push(cur);
    lines.forEach(function(ln,i){ ctx.fillText(ln, cx, y + i*lh); });
    return lines.length;
  }
  /* rich-text centered word-wrap (31-Jul, Founder-लिखा पैराग्राफ़-प्रारूप) — कई अलग-अलग रंग/वज़न के
     शब्दों को एक साथ बहते वाक्य में wrap करता है (नाम/कोर्स/तारीख़/% इनलाइन-हाइलाइट के लिए)। */
  /* (v6.54.0, उर्दू उ-0) दाएँ से बाएँ लिखी जाने वाली भाषा (उर्दू): एक पंक्ति के शब्द दाएँ से बाएँ रखे जाते हैं।
     रोमन/अंकों के लगातार शब्द (जैसे रोमन नाम "RAJESH KUMAR") अपने बाएँ से दाएँ क्रम में ही एक टुकड़ा रहते हैं।
     हर शब्द अपनी दिशा से छपता है (उर्दू शब्द rtl, रोमन ltr), ताकि विराम-चिह्न सही तरफ़ रहें। */
  const RTL_CH=/[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
  function richDir(ctx, d){ try{ ctx.direction=d; }catch(e){} }
  function richRtlOrder(line){
    const isN=function(it){ return !RTL_CH.test(it.w) && /[A-Za-z0-9]/.test(it.w); }, isL=function(it){ return !RTL_CH.test(it.w) && /[A-Za-z]/.test(it.w); };
    const groups=[]; let i=0;
    while(i<line.length){
      if(isN(line[i])){ let j=i; while(j<line.length && isN(line[j])) j++; const run=line.slice(i,j);
        if(run.some(isL)){ groups.push(run); i=j; continue; } }
      groups.push([line[i]]); i++; }
    const out=[]; for(let g=groups.length-1; g>=0; g--) groups[g].forEach(function(it){ out.push(it); });
    return out;   /* बाएँ से दाएँ छपने का क्रम */
  }
  function richDrawRtl(ctx, line, cx, y){
    const vis=richRtlOrder(line);
    const ws=vis.map(function(it){ ctx.font=it.font; return {w:ctx.measureText(it.w).width, sp:ctx.measureText(" ").width}; });
    let t=0; ws.forEach(function(m,i){ t+=m.w+(i<ws.length-1?m.sp:0); });
    let sx=cx-t/2; ctx.textAlign="left";
    vis.forEach(function(it,i){ ctx.font=it.font; ctx.fillStyle=it.color; richDir(ctx, RTL_CH.test(it.w)?"rtl":"ltr"); ctx.fillText(it.w, sx, y); sx+=ws[i].w+ws[i].sp; });
    richDir(ctx,"ltr");
  }
  function wrapRichCentered(ctx, segments, cx, y, maxW, lh, rtl){
    var words=[];
    segments.forEach(function(seg){ String(seg.text).split(" ").forEach(function(w){ words.push({w:w,font:seg.font,color:seg.color}); }); });
    var lines=[[]], curWidth=0;
    words.forEach(function(item){
      ctx.font=item.font; var wWidth=ctx.measureText(item.w+" ").width;
      if(curWidth+wWidth>maxW && lines[lines.length-1].length>0){ lines.push([]); curWidth=0; }
      lines[lines.length-1].push(item); curWidth+=wWidth;
    });
    lines.forEach(function(line,li){
      if(rtl){ richDrawRtl(ctx, line, cx, y+li*lh); return; }
      var totalW=0; line.forEach(function(item){ ctx.font=item.font; totalW+=ctx.measureText(item.w+" ").width; });
      var startX=cx-totalW/2; ctx.textAlign="left";
      line.forEach(function(item){ ctx.font=item.font; ctx.fillStyle=item.color; ctx.fillText(item.w,startX,y+li*lh); startX+=ctx.measureText(item.w+" ").width; });
    });
    ctx.textAlign="center";
    return lines.length;
  }
  /* (v6.17.0; ऑडिट की पकड़: बहुत लंबा नाम प्रमाणपत्र के किनारे से बाहर जाता था)
     लेबल + नाम की पंक्ति, जो सुरक्षित चौड़ाई (maxW) से बाहर कभी नहीं जाती। क्रम:
     (1) नाम के अक्षर छोटे होते हैं (px से min तक), ताकि एक पंक्ति में आए;
     (2) फिर भी न आए, तो ज़्यादा-से-ज़्यादा 2 पंक्तियाँ;
     (3) कोई एक शब्द ही सीमा से चौड़ा हो, तो अक्षर और छोटे (floor तक);
     (4) तब भी नहीं, तो वह शब्द टुकड़ों में टूटता है; 2 पंक्तियों से आगे का हिस्सा नहीं छपता (निशान "…")।
     segs: [{text,font,color}] · ni: नाम वाला टुकड़ा · mk(px): नाम का font · लौटाता है {n: पंक्तियाँ, px, w: सबसे चौड़ी पंक्ति} */
  function richMeasure(ctx, lines, maxW){
    let widest=0, over=false;
    lines.forEach(function(line){ let t=0; line.forEach(function(it,i){ ctx.font=it.font; t += ctx.measureText(i===line.length-1 ? it.w : it.w+" ").width; }); if(t>widest) widest=t; if(t>maxW+0.5) over=true; });
    return {lines:lines, w:widest, over:over};
  }
  function richLay(ctx, segs, maxW){
    const words=[]; segs.forEach(function(seg){ String(seg.text).split(" ").forEach(function(w){ if(w!=="") words.push({w:w,font:seg.font,color:seg.color}); }); });
    const lines=[[]]; let cur=0;
    words.forEach(function(it){ ctx.font=it.font; const ww=ctx.measureText(it.w+" ").width;
      if(cur+ww>maxW && lines[lines.length-1].length>0){ lines.push([]); cur=0; }
      lines[lines.length-1].push(it); cur+=ww; });
    return richMeasure(ctx, lines, maxW);
  }
  function richGraphemes(w){ try{ return Array.from(new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(w), function(g){ return g.segment; }); }catch(e){ return Array.from(w); } }
  function richChunk(ctx, font, w, maxW){
    const parts=richGraphemes(w), out=[]; let cur=""; ctx.font=font;
    parts.forEach(function(ch){ if(cur && ctx.measureText(cur+ch+" ").width>maxW){ out.push(cur); cur=ch; } else cur+=ch; });
    if(cur) out.push(cur); return out.join(" ");
  }
  function fitRich(ctx, segs, ni, mk, px, min, floor, cx, y, maxW, lh, rtl){
    const S=segs.map(function(q){ return {text:String(q.text), font:q.font, color:q.color}; });
    const lay=function(p){ S[ni].font=mk(p); return richLay(ctx, S, maxW); };
    let p=px, L=lay(p);
    while(p>min && (L.lines.length>1 || L.over)){ p-=2; if(p<min) p=min; L=lay(p); }
    while(p>floor && (L.lines.length>2 || L.over)){ p-=1; L=lay(p); }
    if(L.over){ const f=mk(p); S[ni].text=S[ni].text.split(" ").map(function(w){ ctx.font=f; return ctx.measureText(w+" ").width>maxW ? richChunk(ctx,f,w,maxW) : w; }).join(" "); L=lay(p); }
    if(L.lines.length>2){ const two=[L.lines[0], L.lines[1].slice()], dots={w:"…", font:mk(p), color:S[ni].color};
      two[1].push(dots);
      while(richMeasure(ctx, two, maxW).over){ const ln=two[1];
        if(ln.length>2){ ln.splice(ln.length-2, 1); continue; }
        const g=richGraphemes(ln[0].w); if(g.length<=1) break; g.pop(); ln[0]={w:g.join(""), font:ln[0].font, color:ln[0].color}; }
      L=richMeasure(ctx, two, maxW); }
    L.lines.forEach(function(line,li){
      if(rtl){ richDrawRtl(ctx, line, cx, y+li*lh); return; }
      let t=0; const adv=line.map(function(it,i){ ctx.font=it.font; const a=ctx.measureText(it.w+" ").width; t += (i===line.length-1) ? ctx.measureText(it.w).width : a; return a; });
      let sx=cx-t/2; ctx.textAlign="left";
      line.forEach(function(it,i){ ctx.font=it.font; ctx.fillStyle=it.color; ctx.fillText(it.w, sx, y+li*lh); sx+=adv[i]; });
    });
    ctx.textAlign="center";
    return {n:L.lines.length, px:p, w:L.w};
  }
  function certGuardEn(nm){ nm=String(nm||"").trim(); return /[ऀ-ॿ]/.test(nm) ? devToRoman(nm).replace(/[ऀ-ॿ]+/g,"").replace(/\s+/g," ").trim() : nm; }
  /* नाम की जाँच (server भी यही जाँचता है): हिंदी या English के अक्षर, ख़ाली जगह, बिंदु, ' और - ; 2 से 60 अक्षर */
  function certGuardNameOk(nm){ return nm.length>=2 && nm.length<=60 && /^[A-Za-zऄ-हक़-ॡॲ-ॿ][A-Za-zऀ-ॣॱ-ॿ .'-]*$/.test(nm) && (nm.match(/[A-Za-zऄ-हक़-ॡॲ-ॿ]/g)||[]).length>=2; }
  /* पूछने वाला डिब्बा: तीन में से एक बिंदु + नाम → पक्का करना → server में सहेजना → सूचना। लौटाता है {rel,name} या null (रद्द)। */
  function certGuardAsk(){
    return new Promise(function(done){
      const old=document.getElementById("certGuardBox"); if(old) old.remove();
      const ov=document.createElement("div"); ov.id="certGuardBox"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-modal","true");
      ov.style.cssText="position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(11,31,58,.62);z-index:99999;display:flex;align-items:center;justify-content:center;padding:12px";
      const row=function(v,t){ return '<label style="display:flex;gap:12px;align-items:center;padding:9px 10px;border:1.5px solid #cfd8e3;border-radius:10px;margin-top:8px;font-weight:700;cursor:pointer"><input type="radio" name="cgRel" value="'+v+'" style="width:24px;height:24px;min-width:24px;accent-color:#2E7D32"><span>'+t+'</span></label>'; };
      ov.innerHTML='<div style="background:#fff;border-radius:14px;max-width:470px;width:100%;padding:16px 16px 14px;font-size:18px;line-height:1.7;color:#1a2433;max-height:94vh;overflow:auto;box-shadow:0 10px 40px rgba(0,0,0,.35)">'
        +'<div id="cgStep1">'
        +'<div style="font-weight:800;font-size:20px;color:#0B1F3A">प्रमाणपत्र पर किसका नाम छपे?</div>'
        +'<div style="font-size:16px;color:#4a5a70">नीचे तीन में से एक चुनिए। फिर उनका नाम लिखिए।</div>'
        +row("father","पिता का नाम :")+row("mother","माता का नाम :")+row("guardian","अभिभावक का नाम :")
        +'<input type="text" id="cgName" maxlength="60" autocomplete="off" placeholder="यहाँ नाम लिखिए" style="width:100%;box-sizing:border-box;font:inherit;font-size:19px;padding:11px;border:2px solid #1565C0;border-radius:10px;margin-top:12px">'
        +'<div style="font-size:16px;color:#4a5a70;margin-top:4px">नाम हिंदी या English के अक्षरों में लिखिए।</div>'
        +'<div id="cgErr" style="color:#B23A3A;font-size:16px;font-weight:700;min-height:28px"></div>'
        +'<div style="background:#FFF8E1;border:1.5px solid #F9A825;border-radius:10px;padding:9px 11px;font-size:16px">⚠️ यह नाम server में हमेशा के लिए सहेजा जाएगा और आपके प्रमाणपत्र पर छपेगा। बाद में आप इसे नहीं बदल सकेंगे।</div>'
        +'<div style="display:flex;gap:10px;margin-top:12px"><button type="button" id="cgCancel" class="lvbtn" style="flex:1;font-size:18px;padding:12px;background:#e6ebf2;color:#0B1F3A">रद्द करें</button><button type="button" id="cgNext" class="lvbtn gold" style="flex:2;font-size:18px;padding:12px">आगे बढ़ें</button></div>'
        +'</div>'
        +'<div id="cgStep2" style="display:none">'
        +'<div style="font-weight:800;font-size:20px;color:#0B1F3A">एक बार फिर देख लीजिए</div>'
        +'<div style="background:#EAF3EC;border:1.5px solid #2E7D32;border-radius:10px;padding:11px;margin-top:8px;font-size:20px;font-weight:800;overflow-wrap:anywhere"><span id="cgShowRel"></span> <span id="cgShowName" data-i18n-skip></span></div>'
        +'<div style="font-size:16px;margin-top:8px">वर्तनी ठीक है? सहेजने के बाद यह नाम नहीं बदलेगा। ग़लती रह जाए, तो उसे सिर्फ़ ACS दफ़्तर ठीक कर सकता है।</div>'
        +'<div id="cgErr2" style="color:#B23A3A;font-size:16px;font-weight:700;min-height:28px"></div>'
        +'<div style="display:flex;gap:10px;margin-top:6px"><button type="button" id="cgBack" class="lvbtn" style="flex:1;font-size:18px;padding:12px;background:#e6ebf2;color:#0B1F3A">← बदलें</button><button type="button" id="cgSave" class="lvbtn gold" style="flex:2;font-size:18px;padding:12px">हाँ, हमेशा के लिए सहेजें</button></div>'
        +'</div>'
        +'<div id="cgStep3" style="display:none">'
        +'<div style="font-weight:800;font-size:20px;color:#2E7D32" id="cgDoneHead">✅ नाम server में हमेशा के लिए सहेज लिया गया।</div>'
        +'<div style="background:#EAF3EC;border:1.5px solid #2E7D32;border-radius:10px;padding:11px;margin-top:8px;font-size:20px;font-weight:800;overflow-wrap:anywhere"><span id="cgDoneRel"></span> <span id="cgDoneName" data-i18n-skip></span></div>'
        +'<div style="font-size:16px;margin-top:8px">अब यही नाम आपके प्रमाणपत्र पर छपेगा।</div>'
        +'<div style="display:flex;margin-top:12px"><button type="button" id="cgGo" class="lvbtn gold" style="flex:1;font-size:18px;padding:12px">🖨️ प्रमाणपत्र निकालें</button></div>'
        +'</div></div>';
      document.body.appendChild(ov);
      const $=function(id){ return ov.querySelector("#"+id); }, inp=$("cgName");
      const step=function(n){ [1,2,3].forEach(function(i){ $("cgStep"+i).style.display=(i===n?"":"none"); }); };
      const end=function(v){ ov.remove(); done(v); };
      /* रजिस्ट्रेशन में "पिता/माता का नाम" लिखा हो, तो वही पहले से भरा रहता है; रिश्ता विद्यार्थी ख़ुद चुनता है */
      try{ const fnm=String((EXT_REG&&EXT_REG.father_name)||"").replace(/\s+/g," ").trim(); if(fnm && certGuardNameOk(fnm)) inp.value=fnm; }catch(e){}
      let pick=null;
      const read=function(){ const r=ov.querySelector('input[name="cgRel"]:checked'), nm=String(inp.value||"").replace(/\s+/g," ").trim();
        if(!r){ $("cgErr").textContent="पहले तीन में से एक चुनिए।"; return null; }
        if(!certGuardNameOk(nm)){ $("cgErr").textContent="नाम सही नहीं है। नाम में सिर्फ़ अक्षर हों (2 से 60), अंक या चिह्न नहीं।"; return null; }
        $("cgErr").textContent=""; return {rel:r.value, name:nm}; };
      $("cgCancel").onclick=function(){ end(null); };
      $("cgNext").onclick=function(){ const v=read(); if(!v) return; pick=v; $("cgShowRel").textContent=CERT_REL_HI[v.rel]; $("cgShowName").textContent=v.name; $("cgErr2").textContent=""; step(2); };
      $("cgBack").onclick=function(){ step(1); };
      $("cgSave").onclick=async function(){ if(!pick) return; const b=$("cgSave"); b.disabled=true; $("cgBack").disabled=true; $("cgErr2").textContent="";
        try{ const r=await httpsCallable(functions,"certGuardianSave")({rel:pick.rel, name:pick.name}), g=(r.data||{}).guardian;
          if(!g || !CERT_REL_HI[g.rel] || !g.name) throw new Error("server से नाम वापस नहीं मिला।");
          CERT_GUARD={rel:g.rel, name:String(g.name)};
          if((r.data||{}).already) $("cgDoneHead").textContent="ℹ️ आपका नाम पहले से सहेजा हुआ है। वही छपेगा।";
          $("cgDoneRel").textContent=CERT_REL_HI[g.rel]; $("cgDoneName").textContent=g.name; step(3);
        }catch(e){ $("cgErr2").textContent=String((e&&e.message)||e); b.disabled=false; $("cgBack").disabled=false; } };
      $("cgGo").onclick=function(){ end(CERT_GUARD); };
    });
  }
  function drawSeal(x,cx,cy,r,line1,line2){
    x.save(); x.strokeStyle="#0B1F3A55"; x.lineWidth=2.5; x.setLineDash([5,4]);
    x.beginPath(); x.arc(cx,cy,r,0,7); x.stroke(); x.setLineDash([]);
    x.strokeStyle="#0B1F3A33"; x.lineWidth=1.2;
    x.beginPath(); x.arc(cx,cy,r-10,0,7); x.stroke();
    x.fillStyle="#0B1F3A99"; x.textAlign="center";
    x.font="800 20px 'Noto Sans Devanagari',sans-serif"; x.fillText(line1,cx,cy-2);
    x.font="700 13px 'Noto Sans Devanagari',sans-serif"; x.fillText(line2,cx,cy+20);
    x.restore();
  }
  function drawSignature(x,cx,y,scale){
    scale=scale||1; x.save();
    x.strokeStyle="#1a2b4a"; x.lineWidth=3; x.lineCap="round";
    x.beginPath();
    x.moveTo(cx-70*scale,y);
    x.bezierCurveTo(cx-52*scale,y-28*scale, cx-32*scale,y+23*scale, cx-10*scale,y-13*scale);
    x.bezierCurveTo(cx+6*scale,y-32*scale, cx+19*scale,y+13*scale, cx+38*scale,y-6*scale);
    x.bezierCurveTo(cx+51*scale,y-15*scale, cx+61*scale,y+3*scale, cx+74*scale,y-10*scale);
    x.stroke(); x.restore();
  }
  /* (v6.42.0, खेप E-4; Founder का नियम "एक फ़ोटो प्रमाणपत्र पर") विद्यार्थी की फ़ोटो: QR और हस्ताक्षर के बीच, सुनहरे फ़्रेम में। फ़ोटो न हो, तो कुछ नहीं बनता */
  function certPhoto(x, cx, top, img){
    if(!img) return;
    const w=124, h=152, L=cx-w/2, iw=img.naturalWidth||img.width||w, ih=img.naturalHeight||img.height||h, sc=Math.max(w/iw, h/ih);
    x.save();
    roundRectPath(x, L-7, top-7, w+14, h+14, 10); x.fillStyle="#ffffff"; x.fill();
    x.strokeStyle="#F9A825"; x.lineWidth=4; x.stroke();
    roundRectPath(x, L, top, w, h, 6); x.clip();
    x.drawImage(img, L+(w-iw*sc)/2, top+(h-ih*sc)/2, iw*sc, ih*sc);
    x.restore();
  }
  function roundRectPath(x,rx,ry,rw,rh,r){
    x.beginPath(); x.moveTo(rx+r,ry);
    x.arcTo(rx+rw,ry,rx+rw,ry+rh,r); x.arcTo(rx+rw,ry+rh,rx,ry+rh,r);
    x.arcTo(rx,ry+rh,rx,ry,r); x.arcTo(rx,ry,rx+rw,ry,r); x.closePath();
  }
  /* ── (v6.14.0, पैनल-4; Founder का फ़ैसला 15-Nov-2026) English प्रमाणपत्र: पैनल English हो, तो प्रमाणपत्र सिर्फ़ English में ──
     देवनागरी का एक भी अक्षर नहीं। ढाँचा वही (लोगो, border, कोने, watermark, QR, हस्ताक्षर, मुहर: certDraw में);
     यहाँ सिर्फ़ लिखावट। वाक्य वही जो हिंदी प्रमाणपत्र की English पंक्तियों में पहले से थे; अब बड़े अक्षरों में। */
  /* नाम रोमन में: अपना प्रमाणपत्र हो और रजिस्ट्रेशन में रोमन नाम लिखा हो, तो वही (उपयोगकर्ता का अपना लिखा);
     वरना हिंदी नाम का रोमन रूप (devToRoman)। देवनागरी का कोई अक्षर नहीं बचता। */
  function certNameEn(nm){
    nm=String(nm||"").trim();
    try{ const R=EXT_REG, rn=R&&String(R.name_roman||"").trim();
      if(rn && !/[ऀ-ॿ]/.test(rn) && (nm===String(R.name_local||"").trim() || nm===rn || nm===String(R.name||"").trim())) return rn; }catch(e){}
    return devToRoman(nm).replace(/[ऀ-ॿ]+/g,"").replace(/\s+/g," ").trim();
  }
  /* कोर्स का नाम English में: कोर्स-सूची से; न मिले तो नाम के कोष्ठक से; वह भी न हो तो कोर्स का कोड */
  function certCourseEn(c){
    let en=""; try{ en=findCourseName(c.courseId, "").en||""; }catch(e){}
    if(!en || /[ऀ-ॿ]/.test(en)) en=courseEn(c.courseId, c.courseName);
    return en || String(c.courseId||"—");
  }
  async function certTextEn(x, c, W){
    const CX=W/2, FF="'Noto Sans Devanagari',sans-serif";   /* वही font-परिवार (इसमें Latin अक्षर भी हैं; पन्ने पर पहले से लदा) */
    x.textAlign="center";
    /* संस्था के नाम */
    let y=122;
    x.font="800 50px "+FF; x.fillStyle="#0B1F3A";
    x.fillText("Applied Computer School®",CX,y); y+=46;
    x.font="800 30px "+FF; x.fillStyle="#1565C0";
    x.fillText("&",CX,y); y+=42;
    x.font="700 29px "+FF; x.fillStyle="#0B1F3A";
    x.fillText("Freedom Fighter Gangadhar Prasad Memorial Trust",CX,y); y+=34;
    x.font="700 21px "+FF; x.fillStyle="#5a6b80";
    x.fillText("(FFGPMTrust)",CX,y); y+=34;
    x.strokeStyle="#F9A825"; x.lineWidth=4;
    x.beginPath(); x.moveTo(CX-240,y); x.lineTo(CX+240,y); x.stroke(); y+=88;

    /* शीर्षक */
    x.font="800 48px "+FF; x.fillStyle="#1565C0";
    x.fillText("Online Course Completion Certificate",CX,y); y+=92;

    /* नाम: मुख्य-फ़ोकस। (v1.1, ऑडिट) "S/o ____" हर विद्यार्थी (लड़की पर भी) ग़लत रिश्ता छापता था: हटाया। */
    x.font="700 27px "+FF; x.fillStyle="#0B1F3A";
    x.fillText("This is to certify that",CX,y); y+=82;
    /* (v6.17.0) नाम के आगे "Name:"; नीचे वह नाम जो विद्यार्थी ने ख़ुद चुना और server में सहेजा (Father's / Mother's / Guardian's name)।
       दोनों पंक्तियाँ fitRich से: सुरक्षित चौड़ाई (W-240) से बाहर कभी नहीं; ज़रूरत हो तो 2 पंक्तियाँ। रिश्ता बताने वाला "S/o" या "D/o" कभी नहीं। */
    const SAFE=W-240, nmEn=certNameEn(c.name)||"—", gd=c.guardian||null;
    const fN=fitRich(x, [{text:"Name:", font:"700 27px "+FF, color:"#0B1F3A"},{text:nmEn, font:"", color:"#2E7D32"}], 1, function(p){ return "800 "+p+"px "+FF; }, 60, 34, 22, CX, y, SAFE, 56);
    let extra=(fN.n-1)*56; y+=extra+18;
    const uw=Math.max(240, Math.min(SAFE/2, fN.w/2+24));   /* रेखा नाम जितनी चौड़ी */
    x.strokeStyle="#2E7D32"; x.lineWidth=3;
    x.beginPath(); x.moveTo(CX-uw,y); x.lineTo(CX+uw,y); x.stroke(); y+=46;
    if(gd && CERT_REL_EN[gd.rel]){
      const fG=fitRich(x, [{text:CERT_REL_EN[gd.rel], font:"700 24px "+FF, color:"#0B1F3A"},{text:certGuardEn(gd.name)||"-", font:"", color:"#0B1F3A"}], 1, function(p){ return "800 "+p+"px "+FF; }, 24, 17, 14, CX, y, SAFE, 32);
      extra+=(fG.n-1)*32; y+=(fG.n-1)*32; }
    y+=66;

    /* प्रमाणीकरण-वाक्य */
    const navy="700 28px "+FF, navyB="800 30px "+FF;
    const nEn = wrapRichCentered(x, [
      {text:"has passed the online examination for", font:navy, color:"#0B1F3A"},
      {text:certCourseEn(c), font:navyB, color:"#1565C0"},
      {text:"held on "+certDayEn(c.examOn)+", with", font:navy, color:"#0B1F3A"},
      {text:(c.pct!=null?c.pct:"—")+"%", font:navyB, color:"#2E7D32"},
      {text:"marks.", font:navy, color:"#0B1F3A"},
    ], CX, y, W-260, 48);
    y += (nEn-1)*48 + 78;
    x.font="700 26px "+FF; x.fillStyle="#0B1F3A";
    x.fillText("We wish him/her a bright future.",CX,y); y+=106-Math.min(46,extra);   /* नाम 2 पंक्तियों में गया हो, तो उतनी जगह यहाँ से घटती है */

    /* प्रमाणपत्र-नंबर */
    x.fillStyle="#0B1F3A"; x.font="800 34px monospace";
    x.fillText(c.certNo,CX,y); y+=36;
    x.font="700 20px "+FF; x.fillStyle="#4a5a70";
    x.fillText("Certificate No",CX,y); y+=110-Math.min(40,Math.max(0,extra-46));

    /* QR बायीं तरफ़, हस्ताक्षर और मुहर दायीं तरफ़ */
    const rowY=y, leftX=CX-300, rightX=CX+260;
    certPhoto(x, CX, rowY, c.photo);   /* (v6.42.0) */
    x.strokeStyle="#0B1F3A22"; x.lineWidth=1.5; x.strokeRect(leftX-72,rowY,144,144);
    try{
      await loadQR();
      const verifyUrl = "https://acslearn.com/verify/?cert="+encodeURIComponent(c.certNo||"");
      const qcv=document.createElement("canvas");
      new window.QRious({ element:qcv, value:verifyUrl, size:144, background:"#F5F7FA", foreground:"#0B1F3A" });
      x.drawImage(qcv,leftX-72,rowY,144,144);
    }catch(e){
      x.fillStyle="#9aa4b0"; x.font="700 15px "+FF;
      x.fillText("QR",leftX,rowY+76);
    }
    x.font="700 18px "+FF; x.fillStyle="#0B1F3A";
    x.fillText("Scan to verify",leftX,rowY+174);

    drawSignature(x, rightX, rowY+55, 1.1);
    x.strokeStyle="#0B1F3A55"; x.lineWidth=1.3;
    x.beginPath(); x.moveTo(rightX-86,rowY+74); x.lineTo(rightX+86,rowY+74); x.stroke();
    x.font="700 18px "+FF; x.fillStyle="#0B1F3A";
    x.fillText("Authorized Signatory",rightX,rowY+100);
    x.font="800 21px "+FF; x.fillStyle="#0B1F3A";
    x.fillText("Chief Trustee, FFGPMT",rightX,rowY+130);
    drawSeal(x, rightX, rowY+13, 36, "FFGPMT", "Digital Seal");

    y=rowY+236;
    const nV=wrapRichCentered(x,[{text:"Issued "+certDayNum(c.issuedOn)+" · Online verification valid till "+certDayNum(c.validUntil)+" (acslearn.com/verify)",font:"700 18px "+FF,color:"#0B1F3A"}],CX,y,W-260,25);
    y += (nV-1)*25 + 88;

    /* संस्था का ब्योरा। (v1.1, ऑडिट) शीर्षक "Institutional Details": UDYAM पंजीकरण और Trademark आवेदन मान्यता (accreditation) नहीं हैं,
       इसलिए English प्रमाणपत्र पर "Accreditations" शब्द नहीं */
    x.strokeStyle="#0B1F3A18"; x.lineWidth=1.5;
    x.beginPath(); x.moveTo(90,y-22); x.lineTo(W-90,y-22); x.stroke();
    x.fillStyle="#4a5a70"; x.font="700 18px "+FF;
    x.fillText("Institutional Details",CX,y+8); y+=54;
    x.font="700 16px monospace"; x.fillStyle="#5a6b80";
    x.fillText("ISO 9001:2015  |  UDYAM-BR-17-0000507  |  Trademark App. 6167674",CX,y); y+=78;

    /* नारा (acs-config.js का tagline_en; पहरेदार मिलाता है) */
    x.font="800 38px "+FF; x.fillStyle="#0B1F3A";
    x.lineWidth=1.2; x.strokeStyle="#0B1F3A";
    x.strokeText("In 130 languages, from village to the Global South!",CX,y);
    x.fillText("In 130 languages, from village to the Global South!",CX,y); y+=56;
    x.strokeStyle="#F9A825"; x.lineWidth=3;
    x.beginPath(); x.moveTo(90,y); x.lineTo(W-90,y); x.stroke(); y+=40;

    /* मुख्यालय का पता */
    x.font="700 16px "+FF; x.fillStyle="#4a5a70";
    x.fillText("Head Office: ACS Building, Vidyarthi Nagar, Karua-Javahartola Road, Chautham, Khagaria, Bihar - 851201",CX,y);
  }
  /* ── (v6.19.0, कन्नड़ क-2क-2; Founder का फ़ैसला 16-Nov-2026) अपनी भाषा + English वाला प्रमाणपत्र ──
     ढाँचा हिंदी + English वाले रूप जैसा: ऊपर उस भाषा की पंक्ति, नीचे छोटी English पंक्ति। फ़र्क़:
     • brand का नाम रोमन में ही (हर भाषा का नियम); ट्रस्ट का नाम उस भाषा में + English में।
     • हर पक्का वाक्य पैक से (docTr); वाक्य के साँचे पैक के "C" खाने से (उस भाषा का अपना शब्द-क्रम)। एक भी वाक्य न मिले, तो certOwn null देता है
       और प्रमाणपत्र पहले जैसा सिर्फ़ English में बनता है: देवनागरी कभी नहीं छपती।
     • नाम जैसा विद्यार्थी ने लिखा (अपनी लिपि या रोमन); देवनागरी में लिखा हो, तो रोमन रूप। नीचे की English पंक्ति ("Name:") तभी, जब ऊपर का नाम
       रोमन में न हो और रोमन नाम मालूम हो (वही नाम दो बार नहीं छपता)।
     • कोर्स का नाम English में (कोर्सों के नाम अभी उस भाषा में नहीं हैं)।
     • लंबा कोर्स-नाम या 2 पंक्तियों का नाम हो, तो बीच की ख़ाली जगहें अपने-आप घटती हैं (पहले नापकर), ताकि नीचे का पता भीतर की रेखा से बाहर न जाए। */
  function certOwn(){
    const C=docOwn(); if(!C) return null;
    const S={ C:C, brand:docTr("अप्लाइड कंप्यूटर स्कूल®")||"Applied Computer School®", trust:docTr("फ़्रीडम फ़ाइटर गंगाधर प्रसाद मेमोरियल ट्रस्ट"),
      title:docTr("ऑनलाइन कोर्स-पूर्णता प्रमाणपत्र"), certify:docTr("प्रमाणित किया जाता है कि"), name:docTr("नाम :"),
      wish:docTr("हम इनके उज्ज्वल भविष्य की कामना करते हैं।"), certno:docTr("प्रमाणपत्र नं / Certificate No"), scan:docTr("स्कैन कर सत्यापित करें"),
      sign:docTr("प्राधिकृत हस्ताक्षर"), trustee:docTr("प्रधान ट्रस्टी, FFGPMT"), slogan:docTr("130 भाषा में, गाँव से ग्लोबल साउथ तक!"),
      office:docTr("मुख्यालय / Head Office: ACS Building, Vidyarthi Nagar, Karua-Javahartola Road, Chautham, Khagaria, Bihar - 851201"),
      rel:{ father:docTr(CERT_REL_HI.father), mother:docTr(CERT_REL_HI.mother), guardian:docTr(CERT_REL_HI.guardian) },
      months:CERT_MHI.map(docTr) };
    for(const k of ["trust","title","certify","name","wish","certno","scan","sign","trustee","slogan","office"]) if(!S[k]) return null;
    if(!S.rel.father || !S.rel.mother || !S.rel.guardian || S.months.some(function(m){ return !m; })) return null;
    const f=String(C.font||"").replace(/[^A-Za-z0-9 ]/g,"");
    S.ff=(f ? "'Noto Sans Devanagari','"+f+"',sans-serif" : "'Noto Sans Devanagari',sans-serif");   /* रोमन अक्षर वही font जो बाक़ी प्रमाणपत्रों में; उस भाषा के अक्षर उसके अपने font से */
    S.font=f; S.gfam=/^[A-Za-z0-9+]+$/.test(String(C.gfam||"")) ? String(C.gfam) : "";
    try{ S.rtl=!!(window.ACS_PANEL_I18N && typeof window.ACS_PANEL_I18N.rtl==="function" && window.ACS_PANEL_I18N.rtl()); }catch(e){ S.rtl=false; }   /* (v6.54.0) उर्दू: दाएँ से बाएँ */
    return S;
  }
  function certDayOwn(S, s){ const p=String(s||"").split("-"); return p.length===3 ? docFill(S.C.cert_date,{d:Number(p[2]), month:S.months[Number(p[1])-1]||"", y:p[0]}) : "—"; }
  /* उस भाषा का font (Google Fonts से, एक बार)। न खुले, तो फ़ोन का अपना font काम करता है: प्रमाणपत्र कभी नहीं रुकता। */
  let CERT_OWN_FONT="";
  async function certFontOwn(S){
    if(!S.font || !S.gfam || !(document.fonts && document.fonts.load)) return;
    try{
      if(CERT_OWN_FONT!==S.font){ CERT_OWN_FONT=S.font;
        const l=document.createElement("link"); l.rel="stylesheet"; l.href="https://fonts.googleapis.com/css2?family="+S.gfam+":wght@700;800&display=swap"; document.head.appendChild(l);
        await new Promise(function(res){ l.onload=res; l.onerror=res; setTimeout(res,2500); }); }
      const t=S.title+" "+S.slogan;
      await Promise.race([Promise.all([document.fonts.load("700 24px '"+S.font+"'", t), document.fonts.load("800 40px '"+S.font+"'", t)]), new Promise(function(res){ setTimeout(res,2500); })]);
    }catch(e){}
  }
  function certNameOwn(nm){ nm=String(nm||"").trim(); return /[ऀ-ॿ]/.test(nm) ? certNameEn(nm) : nm; }
  /* एक पंक्ति, जो सुरक्षित चौड़ाई से बाहर न जाए: अक्षर छोटे होते हैं (min तक) */
  function certFitLine(x, text, weight, px, min, FF, maxW){ let p=px; x.font=weight+" "+p+"px "+FF; while(p>min && x.measureText(text).width>maxW){ p-=1; x.font=weight+" "+p+"px "+FF; } return p; }
  /* k = बीच की ख़ाली जगहों का गुणक (1 = पूरा)। dry = सिर्फ़ नापना (अलग canvas पर; QR नहीं बनता)। लौटाता है {y: पते की पंक्ति, gaps: घटने लायक़ जगहों का जोड़} */
  async function certTextOwn(x, c, W, S, k, dry){
    const CX=W/2, FF=S.ff, SAFE=W-240; let gaps=0;
    const G=function(n){ gaps+=n; return Math.round(n*k); };
    const RT=!!S.rtl, OWN=function(){ richDir(x, RT?"rtl":"ltr"); }, LTR=function(){ richDir(x,"ltr"); };   /* (v6.54.0) उस भाषा की पंक्ति उसकी दिशा में; English पंक्ति हमेशा बाएँ से दाएँ */
    const ZQ=function(n){ return /Nastaliq/.test(S.font) ? Math.round(n*0.82) : n; };   /* (v6.54.0) नस्तालीक़ के अक्षर ऊँचे होते हैं: हस्ताक्षर-खंड की तंग पंक्तियों में थोड़े छोटे, ताकि ऊपर की English पंक्ति से न टकराएँ */
    x.textAlign="center"; LTR();
    /* संस्था के नाम: brand रोमन में; ट्रस्ट उस भाषा में, नीचे English में */
    let y=120;
    x.font="800 48px "+FF; x.fillStyle="#0B1F3A";
    x.fillText(S.brand,CX,y); y+=44;
    x.font="800 28px "+FF; x.fillStyle="#1565C0";
    x.fillText("&",CX,y); y+=38;
    x.fillStyle="#0B1F3A"; certFitLine(x, S.trust, "700", 27, 18, FF, W-420);
    OWN(); x.fillText(S.trust,CX,y); LTR(); y+=32;
    x.font="700 19px "+FF; x.fillStyle="#5a6b80";
    x.fillText("Freedom Fighter Gangadhar Prasad Memorial Trust (FFGPMTrust)",CX,y); y+=32;
    x.strokeStyle="#F9A825"; x.lineWidth=4;
    x.beginPath(); x.moveTo(CX-240,y); x.lineTo(CX+240,y); x.stroke(); y+=34+G(34);

    /* शीर्षक */
    x.fillStyle="#1565C0"; certFitLine(x, S.title, "800", 46, 30, FF, SAFE);
    OWN(); x.fillText(S.title,CX,y); LTR(); y+=50;
    x.font="700 24px "+FF; x.fillStyle="#1565C0";
    x.fillText("Online Course Completion Certificate",CX,y); y+=40+G(40);

    x.font="700 24px "+FF; x.fillStyle="#0B1F3A";
    OWN(); x.fillText(S.certify,CX,y); LTR(); y+=44+G(22);

    /* नाम: मुख्य-फ़ोकस */
    const gd=c.guardian||null, nmOwn=certNameOwn(c.name)||"—", rn=certNameEn(c.name);
    const twoNames=/[^\x00-\x7F]/.test(nmOwn) && !!rn && !/[^\x00-\x7F]/.test(rn);   /* ऊपर का नाम अपनी लिपि में है और रोमन नाम मालूम है: तभी नीचे English पंक्तियाँ */
    const f1=fitRich(x, [{text:S.name, font:"700 26px "+FF, color:"#0B1F3A"},{text:nmOwn, font:"", color:"#2E7D32"}], 1, function(p){ return "800 "+p+"px "+FF; }, 56, 32, 22, CX, y, SAFE, 58, RT);
    y+=(f1.n-1)*58+12;
    const uw=Math.max(240, Math.min(SAFE/2, f1.w/2+24));
    x.strokeStyle="#2E7D32"; x.lineWidth=3;
    x.beginPath(); x.moveTo(CX-uw,y); x.lineTo(CX+uw,y); x.stroke(); y+=42;
    if(gd && S.rel[gd.rel]){
      const f2=fitRich(x, [{text:S.rel[gd.rel], font:"800 24px "+FF, color:"#0B1F3A"},{text:certGuardEn(gd.name)||"-", font:"", color:"#0B1F3A"}], 1, function(p){ return "800 "+p+"px "+FF; }, 24, 17, 14, CX, y, SAFE, 30, RT);
      y+=(f2.n-1)*30+32; }
    if(twoNames){
      const f3=fitRich(x, [{text:"Name:", font:"italic 700 17px "+FF, color:"#4a5a70"},{text:rn, font:"", color:"#2E7D32"}], 1, function(p){ return "italic 800 "+p+"px "+FF; }, 22, 15, 12, CX, y, SAFE, 26);
      y+=(f3.n-1)*26+26;
      if(gd && CERT_REL_EN[gd.rel]){
        const f4=fitRich(x, [{text:CERT_REL_EN[gd.rel], font:"italic 700 17px "+FF, color:"#4a5a70"},{text:certGuardEn(gd.name)||"-", font:"", color:"#4a5a70"}], 1, function(p){ return "italic 700 "+p+"px "+FF; }, 17, 13, 11, CX, y, SAFE, 22);
        y+=(f4.n-1)*22+22; } }
    y+=14+G(30);

    /* प्रमाणीकरण-वाक्य: उस भाषा का साँचा ({course}, {date}, {pct}); फिर वही वाक्य English में */
    const navy="700 26px "+FF, navyB="800 28px "+FF, crs=certCourseEn(c), pct=(c.pct!=null?c.pct:"—")+"%";
    const segs=[]; docFill(S.C.cert_sentence,{date:certDayOwn(S,c.examOn)}).split(/(\{course\}|\{pct\})/).forEach(function(t){
      if(t==="{course}") segs.push({text:nameOwn(crs), font:navyB, color:"#1565C0"});   /* (v6.20.0) कोर्स का नाम उस भाषा में (नीचे की English पंक्ति में English नाम) */
      else if(t==="{pct}") segs.push({text:pct, font:navyB, color:"#2E7D32"});
      else if(t.trim()) segs.push({text:t.trim(), font:navy, color:"#0B1F3A"}); });
    const nOwn=wrapRichCentered(x, segs, CX, y, W-260, 44, RT);
    y+=(nOwn-1)*44+46;
    const eng="italic 700 18px "+FF, engB="italic 800 19px "+FF;
    const nEn=wrapRichCentered(x, [
      {text:"has passed the online examination for", font:eng, color:"#4a5a70"},
      {text:crs, font:engB, color:"#1565C0"},
      {text:"held on "+certDayEn(c.examOn)+", with", font:eng, color:"#4a5a70"},
      {text:pct, font:engB, color:"#2E7D32"},
      {text:"marks.", font:eng, color:"#4a5a70"},
    ], CX, y, W-260, 29);
    y+=(nEn-1)*29+26+G(24);

    x.fillStyle="#0B1F3A"; certFitLine(x, S.wish, "700", 24, 17, FF, SAFE);
    OWN(); x.fillText(S.wish,CX,y); LTR(); y+=36;
    x.font="italic 700 16px "+FF; x.fillStyle="#6b7a90";
    x.fillText("We wish him/her a bright future.",CX,y); y+=44+G(44);

    /* प्रमाणपत्र-नंबर */
    x.fillStyle="#0B1F3A"; x.font="800 32px monospace";
    x.fillText(c.certNo,CX,y); y+=34;
    x.fillStyle="#4a5a70"; certFitLine(x, S.certno, "700", 19, 14, FF, SAFE);
    OWN(); x.fillText(S.certno,CX,y); LTR(); y+=44+G(50);

    /* QR बायीं तरफ़, हस्ताक्षर और मुहर दायीं तरफ़ */
    const rowY=y, leftX=CX-300, rightX=CX+260;
    if(!dry) certPhoto(x, CX, rowY, c.photo);   /* (v6.42.0) */
    x.strokeStyle="#0B1F3A22"; x.lineWidth=1.5; x.strokeRect(leftX-72,rowY,144,144);
    if(!dry){
      try{
        await loadQR();
        const verifyUrl = "https://acslearn.com/verify/?cert="+encodeURIComponent(c.certNo||"");
        const qcv=document.createElement("canvas");
        new window.QRious({ element:qcv, value:verifyUrl, size:144, background:"#F5F7FA", foreground:"#0B1F3A" });
        x.drawImage(qcv,leftX-72,rowY,144,144);
      }catch(e){
        x.fillStyle="#9aa4b0"; x.font="700 15px "+FF;
        x.fillText("QR",leftX,rowY+76);
      }
    }
    x.fillStyle="#0B1F3A"; certFitLine(x, S.scan, "700", ZQ(16), ZQ(12), FF, 300);
    OWN(); x.fillText(S.scan,leftX,rowY+172); LTR();
    x.font="italic 700 14px "+FF; x.fillStyle="#6b7a90";
    x.fillText("Scan to verify",leftX,rowY+192);

    drawSignature(x, rightX, rowY+55, 1.1);
    x.strokeStyle="#0B1F3A55"; x.lineWidth=1.3;
    x.beginPath(); x.moveTo(rightX-86,rowY+74); x.lineTo(rightX+86,rowY+74); x.stroke();
    x.fillStyle="#0B1F3A"; certFitLine(x, S.sign, "700", ZQ(17), ZQ(12), FF, 300);
    OWN(); x.fillText(S.sign,rightX,rowY+98); LTR();
    x.font="italic 700 14px "+FF; x.fillStyle="#6b7a90";
    x.fillText("Authorized Signatory",rightX,rowY+118);
    x.fillStyle="#0B1F3A"; certFitLine(x, S.trustee, "800", ZQ(20), ZQ(13), FF, 320);
    OWN(); x.fillText(S.trustee,rightX,rowY+140); LTR();
    x.font="italic 700 13px "+FF; x.fillStyle="#6b7a90";
    x.fillText("Chief Trustee, FFGPMT",rightX,rowY+158);
    drawSeal(x, rightX, rowY+13, 36, "FFGPMT", "Digital Seal");

    y=rowY+206+G(34);
    const nV=wrapRichCentered(x,[{text:docFill(S.C.cert_issued,{issued:certDayNum(c.issuedOn), valid:certDayNum(c.validUntil)}),font:"700 17px "+FF,color:"#0B1F3A"}],CX,y,W-260,23,RT);
    y+=(nV-1)*23+30;
    x.font="italic 700 14px "+FF; x.fillStyle="#6b7a90";
    x.fillText("Issued "+certDayNum(c.issuedOn)+" · Online verification valid till "+certDayNum(c.validUntil)+" (acslearn.com/verify)",CX,y);
    y+=42+G(28);

    /* संस्था का ब्योरा (English प्रमाणपत्र की तरह "Institutional Details": UDYAM पंजीकरण और Trademark आवेदन मान्यता नहीं हैं) */
    x.strokeStyle="#0B1F3A18"; x.lineWidth=1.5;
    x.beginPath(); x.moveTo(90,y-20); x.lineTo(W-90,y-20); x.stroke();
    x.fillStyle="#4a5a70"; certFitLine(x, S.C.cert_details, "700", 17, 12, FF, SAFE);
    OWN(); x.fillText(S.C.cert_details,CX,y+8); LTR(); y+=50;
    x.font="700 16px monospace"; x.fillStyle="#5a6b80";
    x.fillText("ISO 9001:2015  |  UDYAM-BR-17-0000507  |  Trademark App. 6167674",CX,y); y+=42+G(26);

    /* नारा (उस भाषा में) */
    x.fillStyle="#0B1F3A"; certFitLine(x, S.slogan, "800", 40, 24, FF, W-200);
    x.lineWidth=1.4; x.strokeStyle="#0B1F3A";
    OWN(); x.strokeText(S.slogan,CX,y);
    x.fillText(S.slogan,CX,y); LTR(); y+=54;
    x.strokeStyle="#F9A825"; x.lineWidth=3;
    x.beginPath(); x.moveTo(90,y); x.lineTo(W-90,y); x.stroke(); y+=38;

    /* मुख्यालय का पता */
    x.fillStyle="#4a5a70"; certFitLine(x, S.office, "700", 16, 11, FF, W-200);
    OWN(); x.fillText(S.office,CX,y); LTR();
    return {y:y, gaps:gaps};
  }
  /* पहले अलग canvas पर नापना; पता भीतर की रेखा से बाहर जाता हो, तो ख़ाली जगहें उतनी घटाना (आधे से कम नहीं) */
  async function certOwnDraw(x, c, W, H, S){
    await certFontOwn(S);
    const LIMIT=H-88; let k=1;
    try{ const m=document.createElement("canvas"); m.width=W; m.height=H;
      const r=await certTextOwn(m.getContext("2d"), c, W, S, 1, true);
      if(r.y>LIMIT && r.gaps>0) k=Math.max(0.5, 1-(r.y-LIMIT)/r.gaps);
      else if(r.y<LIMIT-40 && r.gaps>0) k=Math.min(1.6, 1+(LIMIT-40-r.y)/r.gaps);   /* छोटा कोर्स-नाम: जगहें थोड़ी खुलती हैं, ताकि नीचे ख़ाली पट्टी न रहे */
    }catch(e){ k=1; }
    await certTextOwn(x, c, W, S, k, false);
  }
  /* चौथा-दौर (31-Jul, Founder — A4-PDF + Founder-लिखा rich-paragraph प्रारूप + पिता-का-नाम + border
     वापस + trademark-जैसा watermark + पूरा-पेज भराव): असली node-canvas+असली-फ़ॉन्ट से कई दौर जाँचा।
     (v6.17.0, 15-Nov-2026) पिता / माता / अभिभावक का नाम अब ख़ाली रेखा नहीं: विद्यार्थी से पूछकर server में एक बार सहेजा जाता है
     (certGuardAsk, server का certGuardianSave)। रजिस्ट्रेशन का "पिता/माता का नाम" (father_name) डिब्बे में पहले से भरा रहता है। */
  /* पाँचवाँ-दौर — Founder-अनुमोदित अंतिम डिज़ाइन (31-Jul): पोर्ट्रेट A4-PDF, दोनों लोगो कोनों में,
     संस्था-नाम केंद्र में बड़े, प्रमाणपत्र-शीर्षक अकेली-पंक्ति, learner-नाम मुख्य-फ़ोकस (बड़ा/बोल्ड/हरा,
     हिंदी+अंग्रेज़ी दोनों), पिता-नाम placeholder, rich-paragraph प्रमाणीकरण-वाक्य (हिंदी+अंग्रेज़ी),
     बड़ा प्रमाणपत्र-नंबर, QR बायें+हस्ताक्षर-मुहर दायें ("प्रधान ट्रस्टी, FFGPMT"), मान्यता एक-लाइन में
     3-सूचना, बोल्ड-मोटा स्लोगन "130 भाषा में, गाँव से ग्लोबल साउथ तक!" लंबी रेखा के साथ, मुख्यालय-पता
     सबसे नीचे, चारों कोनों में ACS के 4 ब्रांड-रंग त्रिकोण, केंद्र में बड़ा ट्रेडमार्क-जैसा watermark +
     सघन दोहराया-पैटर्न। पाँच दौर के असली node-canvas+असली-Devanagari-फ़ॉन्ट preview से जाँचा।
     (v6.17.0, 15-Nov-2026) पिता / माता / अभिभावक का नाम अब ख़ाली रेखा नहीं: विद्यार्थी से पूछकर server में एक बार सहेजा जाता है
     (certGuardAsk, server का certGuardianSave)। रजिस्ट्रेशन का "पिता/माता का नाम" (father_name) डिब्बे में पहले से भरा रहता है। */
  async function certDraw(c){
    const W=1240,H=1754;   /* A4 पोर्ट्रेट @ 150dpi */
    const cv=document.createElement("canvas"); cv.width=W; cv.height=H;
    const x=cv.getContext("2d"); richDir(x,"ltr");   /* (v6.54.0) पैनल उर्दू (दाएँ से बाएँ) हो, तब भी प्रमाणपत्र का English हिस्सा बाएँ से दाएँ */
    x.fillStyle="#F5F7FA"; x.fillRect(0,0,W,H);

    const [acsLogo, ffLogo] = await Promise.all([loadImg("/logo.png"), loadImg("/assets/cert/ffgpmt-logo.png")]);

    /* बड़ा trademark-जैसा watermark — केंद्र में बड़ा हल्का ACS-सील + सघन दोहराया-पैटर्न */
    if(acsLogo){
      x.save(); x.globalAlpha=0.15;
      const wmSize=760;
      x.drawImage(acsLogo, W/2-wmSize/2, H/2-wmSize/2, wmSize, wmSize);
      x.restore();
    }
    x.save();
    x.translate(W/2,H/2); x.rotate(-0.4); x.translate(-W/2,-H/2);
    x.fillStyle="rgba(11,31,58,0.06)"; x.font="700 32px 'Noto Sans Devanagari',sans-serif"; x.textAlign="center";
    for(let wy=-200; wy<H+400; wy+=85){ for(let wx=-200; wx<W+400; wx+=200){ x.fillText("ACS · FFGPMT", wx, wy); } }
    x.restore();

    /* border — मोटी गोल्ड बाहरी + पतली नेवी भीतरी, गोल-कोनों के साथ */
    x.save();
    x.shadowColor="rgba(11,31,58,0.15)"; x.shadowBlur=20; x.shadowOffsetY=6;
    roundRectPath(x, 20, 20, W-40, H-40, 18);
    x.fillStyle="#ffffff"; x.fill();
    x.restore();
    roundRectPath(x, 26, 26, W-52, H-52, 14);
    x.strokeStyle="#F9A825"; x.lineWidth=16; x.stroke();
    roundRectPath(x, 50, 50, W-100, H-100, 6);
    x.strokeStyle="#0B1F3A"; x.lineWidth=3; x.stroke();
    /* चारों कोनों में ACS के 4 ब्रांड-रंग त्रिकोण (Founder: "कॉर्नर ग्राफिक्स वापस करो") */
    x.fillStyle="#F9A825";
    x.beginPath(); x.moveTo(W-50,50); x.lineTo(W-50,120); x.lineTo(W-120,50); x.closePath(); x.fill();
    x.fillStyle="#1565C0";
    x.beginPath(); x.moveTo(50,H-50); x.lineTo(50,H-120); x.lineTo(120,H-50); x.closePath(); x.fill();
    x.fillStyle="#0B1F3A";
    x.beginPath(); x.moveTo(50,50); x.lineTo(50,110); x.lineTo(110,50); x.closePath(); x.fill();
    x.fillStyle="#2E7D32";
    x.beginPath(); x.moveTo(W-50,H-50); x.lineTo(W-50,H-110); x.lineTo(W-110,H-50); x.closePath(); x.fill();

    const CX = W/2;
    x.textAlign="center";

    /* दोनों लोगो कोनों में (Founder: "ऊपर-लेफ्ट व राइट कॉर्नर मे शिफ्ट करो") */
    x.fillStyle="#fff"; x.beginPath(); x.arc(150,155,82,0,7); x.fill();
    if(acsLogo) x.drawImage(acsLogo,150-72,83,144,144);
    x.fillStyle="#fff"; x.beginPath(); x.arc(W-150,155,82,0,7); x.fill();
    if(ffLogo) x.drawImage(ffLogo,W-150-68,87,136,136);

    /* (v6.14.0, पैनल-4) पैनल English हो, तो लिखावट सिर्फ़ English में (certTextEn); वरना नीचे का हिंदी + English रूप, जैसा था वैसा */
    /* (v6.19.0, कन्नड़ क-2क-2) पैनल की भाषा के अपने काग़ज़ बने हों, तो उस भाषा + English में (certOwnDraw) */
    const OWN=certOwn();
    if(OWN){ await certOwnDraw(x, c, W, H, OWN); } else if(docEn()){ await certTextEn(x, c, W); } else {
    /* संस्था-नाम केंद्र में — अंग्रेज़ी नाम बड़ा (Founder: "और बड़ा करो") */
    let y=110;
    x.font="800 46px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.fillText("अप्लाइड कंप्यूटर स्कूल®",CX,y); y+=42;
    x.font="800 27px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.fillText("Applied Computer School®",CX,y); y+=36;
    x.font="800 30px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#1565C0";
    x.fillText("&",CX,y); y+=6;
    x.font="700 24px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.fillText("फ़्रीडम फ़ाइटर गंगाधर प्रसाद मेमोरियल ट्रस्ट",CX,y); y+=32;
    x.font="700 19px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.fillText("(FFGPMTrust)",CX,y); y+=28;
    x.font="700 19px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#5a6b80";
    x.fillText("Freedom Fighter Gangadhar Prasad Memorial Trust",CX,y); y+=35;
    x.strokeStyle="#F9A825"; x.lineWidth=4;
    x.beginPath(); x.moveTo(CX-240,y); x.lineTo(CX+240,y); x.stroke(); y+=65;

    /* प्रमाणपत्र-शीर्षक अकेली प्रमुख-पंक्ति में (Founder: "1 लाइन और अकेला") */
    x.font="800 46px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#1565C0";
    x.fillText("ऑनलाइन कोर्स-पूर्णता प्रमाणपत्र",CX,y); y+=54;
    x.font="700 24px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#1565C0";
    x.fillText("Online Course Completion Certificate",CX,y); y+=79;

    /* learner-नाम मुख्य-फ़ोकस — पैराग्राफ़ से अलग, बड़ा, बोल्ड, हरा (Founder: "मेन फोकस मिलना चाहिए") */
    const fn = findCourseName(c.courseId, c.courseName||c.courseId);
    const nameEn = devToRoman(c.name||"");

    x.font="700 24px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.fillText("प्रमाणित किया जाता है कि",CX,y); y+=65;

    /* (v6.16.0, Founder का फ़ैसला 15-Nov-2026) विद्यार्थी के आगे "नाम :", और नीचे "माता / पिता / अभिभावक का नाम :"
       (पहले "पिता ____" और "S/o ____" छपता था, जो लड़की के प्रमाणपत्र पर ग़लत रिश्ता बताता था)। रेखा हाथ से भरने के लिए है:
       रजिस्ट्रेशन में यह नाम अभी नहीं लिया जाता। दूरियाँ वही, ताकि नीचे का ढाँचा जहाँ था वहीं रहे। */
    /* (v6.17.0) नीचे वह नाम जो विद्यार्थी ने ख़ुद चुना और server में सहेजा (पिता / माता / अभिभावक)। चारों पंक्तियाँ fitRich से:
       सुरक्षित चौड़ाई (W-240) से बाहर कभी नहीं; ज़रूरत हो तो 2 पंक्तियाँ। */
    const dvF="'Noto Sans Devanagari',sans-serif", SAFEH=W-240, gd=c.guardian||null;
    const fNh=fitRich(x, [{text:"नाम :", font:"700 26px "+dvF, color:"#0B1F3A"},{text:c.name||"—", font:"", color:"#2E7D32"}], 1, function(p){ return "800 "+p+"px "+dvF; }, 56, 32, 22, CX, y, SAFEH, 58);
    let extra=(fNh.n-1)*58; y+=extra+10;
    const uwH=Math.max(240, Math.min(SAFEH/2, fNh.w/2+24));   /* रेखा नाम जितनी चौड़ी (छोटे नाम पर पहले जैसी) */
    x.strokeStyle="#2E7D32"; x.lineWidth=3;
    x.beginPath(); x.moveTo(CX-uwH,y); x.lineTo(CX+uwH,y); x.stroke(); y+=44;
    if(gd && CERT_REL_HI[gd.rel]){
      const f2=fitRich(x, [{text:CERT_REL_HI[gd.rel], font:"800 24px "+dvF, color:"#0B1F3A"},{text:gd.name, font:"", color:"#0B1F3A"}], 1, function(p){ return "800 "+p+"px "+dvF; }, 24, 17, 14, CX, y, SAFEH, 30);
      extra+=(f2.n-1)*30; y+=(f2.n-1)*30; }
    y+=32;
    const f3=fitRich(x, [{text:"Name:", font:"italic 700 17px "+dvF, color:"#4a5a70"},{text:nameEn||"—", font:"", color:"#2E7D32"}], 1, function(p){ return "italic 800 "+p+"px "+dvF; }, 22, 15, 12, CX, y, SAFEH, 26);
    extra+=(f3.n-1)*26; y+=(f3.n-1)*26+28;
    if(gd && CERT_REL_EN[gd.rel]){
      const f4=fitRich(x, [{text:CERT_REL_EN[gd.rel], font:"italic 700 17px "+dvF, color:"#4a5a70"},{text:certGuardEn(gd.name)||"-", font:"", color:"#4a5a70"}], 1, function(p){ return "italic 700 "+p+"px "+dvF; }, 17, 13, 11, CX, y, SAFEH, 22);
      extra+=(f4.n-1)*22; y+=(f4.n-1)*22; }
    y+=34;

    /* Founder-लिखा rich-paragraph प्रारूप, दोनों भाषा */
    const navy="700 26px 'Noto Sans Devanagari',sans-serif", navyB="800 28px 'Noto Sans Devanagari',sans-serif";
    const nHi = wrapRichCentered(x, [
      {text:"ने", font:navy, color:"#0B1F3A"},
      {text:fn.hi, font:navyB, color:"#1565C0"},
      {text:"की दिनांक "+certDayHi(c.examOn)+" को आयोजित ऑनलाइन परीक्षा", font:navy, color:"#0B1F3A"},
      {text:(c.pct!=null?c.pct:"—")+"%", font:navyB, color:"#2E7D32"},
      {text:"अंकों से पास की।", font:navy, color:"#0B1F3A"},
    ], CX, y, W-260, 44);
    y += (nHi-1)*44 + 50;

    const eng="italic 700 18px 'Noto Sans Devanagari',sans-serif", engB="italic 800 19px 'Noto Sans Devanagari',sans-serif";
    const nEn = wrapRichCentered(x, [
      {text:"has passed the online examination for", font:eng, color:"#4a5a70"},
      {text:fn.en||fn.hi, font:engB, color:"#1565C0"},
      {text:"held on "+certDayEn(c.examOn)+", with", font:eng, color:"#4a5a70"},
      {text:(c.pct!=null?c.pct:"—")+"%", font:engB, color:"#2E7D32"},
      {text:"marks.", font:eng, color:"#4a5a70"},
    ], CX, y, W-260, 29);
    y += (nEn-1)*29 + 48;

    x.font="700 24px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.fillText("हम इनके उज्ज्वल भविष्य की कामना करते हैं।",CX,y); y+=40;
    x.font="italic 700 16px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#6b7a90";
    x.fillText("We wish him/her a bright future.",CX,y); y+=89-Math.min(40,extra);   /* नाम 2 पंक्तियों में गया हो, तो उतनी जगह यहाँ से घटती है */

    /* प्रमाणपत्र-नंबर बड़ा (Founder: "बहुत छोटा है") */
    x.fillStyle="#0B1F3A"; x.font="800 32px monospace";
    x.fillText(c.certNo,CX,y); y+=35;
    x.font="700 19px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#4a5a70";
    x.fillText("प्रमाणपत्र नं / Certificate No",CX,y); y+=96-Math.min(36,Math.max(0,extra-40));

    /* QR बायीं तरफ़, सिर्फ़ FFGPMT का हस्ताक्षर+मुहर दायीं तरफ़ ("प्रधान ट्रस्टी, FFGPMT") */
    const rowY=y;
    const leftX=CX-300, rightX=CX+260;
    certPhoto(x, CX, rowY, c.photo);   /* (v6.42.0) */
    x.strokeStyle="#0B1F3A22"; x.lineWidth=1.5; x.strokeRect(leftX-72,rowY,144,144);
    try{
      await loadQR();
      const verifyUrl = "https://acslearn.com/verify/?cert="+encodeURIComponent(c.certNo||"");
      const qcv=document.createElement("canvas");
      new window.QRious({ element:qcv, value:verifyUrl, size:144, background:"#F5F7FA", foreground:"#0B1F3A" });
      x.drawImage(qcv,leftX-72,rowY,144,144);
    }catch(e){
      x.fillStyle="#9aa4b0"; x.font="700 15px 'Noto Sans Devanagari',sans-serif";
      x.fillText("QR",leftX,rowY+76);
    }
    x.font="700 16px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.fillText("स्कैन कर सत्यापित करें",leftX,rowY+172);
    x.font="italic 700 14px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#6b7a90";
    x.fillText("Scan to verify",leftX,rowY+192);

    drawSignature(x, rightX, rowY+55, 1.1);
    x.strokeStyle="#0B1F3A55"; x.lineWidth=1.3;
    x.beginPath(); x.moveTo(rightX-86,rowY+74); x.lineTo(rightX+86,rowY+74); x.stroke();
    x.font="700 17px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.fillText("प्राधिकृत हस्ताक्षर",rightX,rowY+98);
    x.font="italic 700 14px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#6b7a90";
    x.fillText("Authorized Signatory",rightX,rowY+118);
    x.font="800 20px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.fillText("प्रधान ट्रस्टी, FFGPMT",rightX,rowY+140);
    x.font="italic 700 13px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#6b7a90";
    x.fillText("Chief Trustee, FFGPMT",rightX,rowY+158);
    drawSeal(x, rightX, rowY+13, 36, "FFGPMT", "Digital Seal");

    y=rowY+240;
    x.font="700 17px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    const nV1=wrapRichCentered(x,[{text:"जारी: "+certDayNum(c.issuedOn)+" · online जाँच "+certDayNum(c.validUntil)+" तक मान्य",font:"700 17px 'Noto Sans Devanagari',sans-serif",color:"#0B1F3A"}],CX,y,W-260,23);
    y += (nV1-1)*23 + 32;
    x.font="italic 700 14px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#6b7a90";
    x.fillText("Issued "+certDayNum(c.issuedOn)+" · Online verification valid till "+certDayNum(c.validUntil)+" (acslearn.com/verify)",CX,y);
    y += 70;

    /* मान्यता एवं पंजीकरण — अब एक-लाइन में 3 सूचना (Founder: "एक लाइन मे 3 सूचना") */
    x.strokeStyle="#0B1F3A18"; x.lineWidth=1.5;
    x.beginPath(); x.moveTo(90,y-20); x.lineTo(W-90,y-20); x.stroke();
    x.fillStyle="#4a5a70"; x.font="700 17px 'Noto Sans Devanagari',sans-serif";
    x.fillText("मान्यता एवं पंजीकरण / Registrations & Accreditations",CX,y+8); y+=54;
    x.font="700 16px monospace"; x.fillStyle="#5a6b80";
    x.fillText("ISO 9001:2015  |  UDYAM-BR-17-0000507  |  Trademark App. 6167674",CX,y); y+=69;

    /* स्लोगन — बोल्ड-मोटा (stroke-outline से) + बहुत लंबी रेखा (Founder-निर्देश) */
    x.font="800 40px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#0B1F3A";
    x.lineWidth=1.4; x.strokeStyle="#0B1F3A";
    x.strokeText("130 भाषा में, गाँव से ग्लोबल साउथ तक!",CX,y);
    x.fillText("130 भाषा में, गाँव से ग्लोबल साउथ तक!",CX,y); y+=58;
    x.strokeStyle="#F9A825"; x.lineWidth=3;
    x.beginPath(); x.moveTo(90,y); x.lineTo(W-90,y); x.stroke(); y+=40;

    /* मुख्यालय-पता सबसे नीचे एक पंक्ति में (Founder: "पता कहीं भी नहीं लिखे हो") */
    x.font="700 16px 'Noto Sans Devanagari',sans-serif"; x.fillStyle="#4a5a70";
    x.fillText("मुख्यालय / Head Office: ACS Building, Vidyarthi Nagar, Karua-Javahartola Road, Chautham, Khagaria, Bihar - 851201",CX,y);
    }   /* (v6.14.0) हिंदी + English वाला रूप यहाँ पूरा */

    /* A4-PDF के रूप में देना — canvas को raster-image की तरह PDF-पेज में जड़ना */
    try{
      await loadPDFLib();
      const JsPDFCtor = window.jspdf.jsPDF;
      const doc = new JsPDFCtor({ orientation:"portrait", unit:"mm", format:"a4" });
      doc.addImage(cv.toDataURL("image/png"), "PNG", 0, 0, 210, 297);
      doc.save(c.certNo+".pdf");
    }catch(e){
      /* honest-fallback — PDF-लाइब्रेरी न खुले तो भी PNG मिल जाए, ख़ाली-हाथ न लौटे */
      const a=document.createElement("a"); a.download=c.certNo+".png"; a.href=cv.toDataURL("image/png"); a.click();
    }
  }
  LAZY["pnl-courses"] = function(){
    if(CRS_LOADED) return; CRS_LOADED=true;
    const box=$("crsList"); if(box) box.innerHTML='<span class="note">कोर्स-सूची आ रही है…</span>';
    /* (30-Jul) एक-दरवाज़ा loader — दो script-tag का const-crash बंद */
    ensureCoursesData(function(okLoad){
      if(!okLoad){ CRS_LOADED=false; if(box) box.innerHTML='<span class="note" style="color:#B71C1C">कोर्स-सूची नहीं खुली — network जाँचकर पैनल दोबारा खोलें।</span>'; return; }
      crsCollect();
      /* (29-Jul, Founder — "मेरे कोर्स" शानदार-रूप) 🟢 खंड = सिर्फ़ जीवित (url वाले) कोर्स */
      CRS_ALL = CRS_ALL.filter(function(x){ return x && x.c && x.c.url; });   /* तत्व = {g,c} लिफ़ाफ़ा */
      if(CRS_ALL.length===0){ if(box) box.innerHTML='<span class="note">पाठ वाले कोर्स अभी जुड़ रहे हैं।</span>'; }
      else { CRS_SHOWN=0; crsDrawMore(); }
      crsMineFill(); crsReportFill(); crsCenterFill();
    });
  };

} /* प्रशिक्षु-इंजन end */

/* ═══════════════════════════════════════════════════════════════
   (काम-11+, 19-Jul-2026 Founder-आदेश) साझा बैज-इंजन — बैज-योग्य हर भूमिका पर
   (jobseeker · teacher · ustad · counselor · center · workshop · foreign_agent ·
   finance_mitra · vendor)। प्रवाह: बटन → createBadgeOrder (server रक़म तय करे: हर जगह
   एक ही दर, 27-Nov-2026; शिक्षक/उस्ताद/सलाहकार पर उम्र-fee भी server जोड़े) → पुष्टि
   (30% जाँच-शुल्क खुलासा) → Razorpay checkout → verifyBadgePayment → status।
   रक़म client कभी तय नहीं करता। पैनल जिस पेज पर नहीं, वहाँ यह इंजन चुप रहता है।
   ═══════════════════════════════════════════════════════════════ */
if (MODE==="external" && ALLOWED.length>=1) {
  const BADGE_ROLE = String(ALLOWED[0]||"").toLowerCase();
  const IS_GOLD = (BADGE_ROLE === "student");   /* v3.7 काम-5: Golden — पिन/tier/RM-क़तार लागू नहीं */
  const IS_NOW = (BADGE_ROLE === "employer" || BADGE_ROLE === "entrepreneur");   /* (v6.48.0, खेप S-2) सालाना सदस्यता भुगतान होते ही चालू; पिन और RM-क़तार नहीं (server: MEMBER_NOW_ROLES) */
  const NO_PIN = IS_GOLD || IS_NOW;

  function loadRazorpay(){
    return new Promise((res,rej)=>{
      if(window.Razorpay){ res(); return; }
      const s=document.createElement("script");
      s.src="https://checkout.razorpay.com/v1/checkout.js";
      s.onload=()=>res(); s.onerror=()=>rej(new Error("भुगतान-पृष्ठ नहीं खुला — network जाँचें"));
      document.body.appendChild(s);
    });
  }
  function pinFromReg(){
    try{
      const a=String((EXT_REG&&EXT_REG.formFields&&EXT_REG.formFields.address)||"");
      let m=a.match(/PIN:\s*(\d{6})/); if(!m) m=a.match(/(\d{6})(?!.*\d)/);
      return m?m[1]:"";
    }catch(e){ return ""; }
  }

  /* (पिन-घर v1.1, 26-Nov-2026) पिन की जगह अपने ही घर से (assets/geo/pin, helper assets/acs-pin.js माँग पर लदता है)।
     बैज के पिन-खाने में 6 अंक भरते ही नीचे ज़िला और राज्य दिखते हैं; पिन सूची में न हो तो चेतावनी (रोक नहीं: शुल्क server तय करता है)। */
  function pinHelperLoad(){
    return new Promise(function(res){
      if(window.ACS_PIN){ res(true); return; }
      const sc=document.createElement("script"); sc.src="/assets/acs-pin.js";
      sc.onload=function(){ res(!!window.ACS_PIN); }; sc.onerror=function(){ res(false); };
      document.body.appendChild(sc);
    });
  }
  function badgePinWire(){
    const inp=$("badgePin"), row=$("badgePinRow");
    if(!inp||!row||inp.getAttribute("data-pin-wired")) return;
    inp.setAttribute("data-pin-wired","1");
    const hint=document.createElement("div"); hint.id="badgePinHint"; hint.style.cssText="font-size:16px;margin-top:6px;font-weight:700;display:none"; row.appendChild(hint);
    let no=0;
    inp.addEventListener("input", function(){
      inp.value=inp.value.replace(/[^0-9]/g,"");
      const mine=++no, pin=inp.value;
      hint.style.display="none"; hint.innerHTML="";
      if(pin.length!==6) return;
      pinHelperLoad().then(function(ok){ return ok ? window.ACS_PIN.get(pin).then(function(info){ return { info:info }; }) : null; }).then(function(r){
        if(mine!==no || !r) return;   /* helper न लदे: कुछ नहीं दिखता, काम नहीं रुकता */
        const info=r.info;
        if(!info){ hint.style.color="#B23A3A"; hint.innerHTML="<span>"+esc("⚠️ यह पिन सूची में नहीं मिला। एक बार फिर देखें।")+"</span>"; }
        else if(!info.districts.length){ hint.style.color="#1b4d20"; hint.innerHTML="<span>"+esc("✅ पिन मिल गया।")+"</span>"; }
        else {
          const ds=info.districts.filter(function(d){ return d.src===info.districts[0].src; }).slice(0,3);   /* एक ही स्रोत के ज़िले (LGD हो तो वही) */
          const sts=[]; ds.forEach(function(d){ if(sts.indexOf(d.stateHi)<0) sts.push(d.stateHi); });
          hint.style.color="#1b4d20";
          hint.innerHTML="<span>"+esc("📍 इस पिन की जगह:")+"</span> "+ds.map(function(d){ return "<b>"+d.district+"</b>"; }).join(" · ")+" · "+sts.map(function(x){ return "<b>"+esc(x)+"</b>"; }).join(" · ");
        }
        hint.style.display="block";
      }).catch(function(){});
    });
  }

  async function loadBadgeStatus(){
    const st=$("badgeStatus"), btn=$("badgeBuyBtn");
    if(!st||!btn) return;
    badgePinWire();
    /* registration में पता/पिन न हो (प्रशिक्षु-roles में खाना ही नहीं) → पिन-खाना दिखाओ */
    if(!NO_PIN && !pinFromReg()){ const pr=$("badgePinRow"); if(pr) pr.style.display="block"; }
    try{
      const u=auth.currentUser; if(!u) return;
      const qs=await getDocs(query(collection(db,"payments"), where("uid","==",vu(u))));
      let latest=null,t0=0;
      qs.forEach(d=>{ const p=d.data(); if(p.purpose!=="badge") return;
        if(String(p.role||"jobseeker").toLowerCase()!==BADGE_ROLE) return;
        const t=(p.createdAt&&p.createdAt.toMillis)?p.createdAt.toMillis():0;
        if(!latest||t>t0){ latest=p; t0=t; } });
      /* [SB3-WEB-08DEC] इस व्यक्ति की सालाना सदस्यता (किसी भी भूमिका से) सक्रिय है? और RM-अस्वीकृति के बाद चुनाव बाक़ी है? (server sb3Pick जैसा) */
      let memberActive=false, choiceP=null; const nowMs=Date.now();
      qs.forEach(d=>{ const p=d.data()||{};
        if(p.purpose!=="badge"||p.status!=="paid"||p.coveredBy) return;
        const ms=function(x){ return (x&&x.toMillis)?x.toMillis():0; };
        if((p.rmStatus==="approved"&&ms(p.badgeExpiresAt)>nowMs)||(p.rmStatus==="rejected"&&p.memberChoice==="keep"&&ms(p.memberUntil)>nowMs)) memberActive=true;
        if(p.rmStatus==="rejected"&&p.memberChoice==="pending") choiceP=Object.assign({ _id:d.id }, p); });
      sb3ChoiceBox(choiceP);
      /* [BADGE-RENEW-07DEC] (07-Dec-2026): स्वीकृत बैज की मियाद बीत चुकी हो, तो वह "सक्रिय" नहीं।
         तब नीचे की पहले से मौजूद पंक्ति ("सदस्यता नहीं है") और भुगतान का बटन दिखते हैं (server का hasActiveBadge भी यही मानता है)। */
      if(latest && latest.status==="paid" && latest.rmStatus==="approved"){
        const exAt=(latest.badgeExpiresAt&&latest.badgeExpiresAt.toMillis)?latest.badgeExpiresAt.toMillis():0;
        if(exAt && exAt<=Date.now()) latest=null;
      }
      if(latest && latest.status==="paid" && latest.rmStatus==="approved"){
        let till="";
        try{ const ex=latest.badgeExpiresAt&&latest.badgeExpiresAt.toDate?latest.badgeExpiresAt.toDate():null;
             if(ex) till=" ("+("0"+ex.getDate()).slice(-2)+"-"+("0"+(ex.getMonth()+1)).slice(-2)+"-"+ex.getFullYear()+" तक)"; }catch(e){}
        st.textContent=(IS_GOLD?"🏅 आपका Student Golden Badge सक्रिय है":IS_NOW?"💳 आपकी सालाना सदस्यता सक्रिय है":"✅ इस भूमिका की आपकी सालाना सदस्यता सक्रिय है, सत्यापित")+till+"।";
        st.style.color=IS_GOLD?"#8a5a00":IS_NOW?"#1565C0":"#1b4d20"; btn.style.display="none";
        /* v4.9 (Founder-टोक, 27-Jul): बैज सक्रिय ⇒ "RM जाँचेंगे/30%" वाला भुगतान-पूर्व
           नोट अब भ्रामक — छिपाओ (null-सुरक्षित; rejected/नए-आवेदक पर दिखा रहता है)। */
        { const rn=$("badgeRmNote"); if(rn) rn.style.display="none"; }
        markPhotoBadge(latest); setAptGate(latest);
        const pr=$("badgePinRow"); if(pr) pr.style.display="none"; return;
      }
      /* [SB3-WEB-08DEC] अस्वीकृत रिकॉर्ड भी "paid" होता है: पहले यही जाँच (पहले यह पंक्ति नीचे थी और कभी नहीं चलती थी; अस्वीकृत बैज "जाँच जारी" दिखता था) */
      if(latest && latest.status==="paid" && latest.rmStatus==="rejected"){
        clearAptGate();
        if(!latest.coveredBy && latest.memberChoice==="pending"){
          st.textContent="⚠️ RM ने यह भूमिका अस्वीकार की। पहले चुनें: पैसा वापस या सदस्यता रखना।"; st.style.color="#B71C1C"; btn.style.display="none"; return; }
        if(!latest.coveredBy && latest.memberChoice==="keep" && memberActive){
          st.textContent="⚠️ RM ने यह भूमिका अस्वीकार की। आपकी सालाना सदस्यता बनी है। यह भूमिका आप बिना नए शुल्क के फिर जाँच के लिए भेज सकते हैं।"; st.style.color="#1565C0";
          btn.style.display="inline-block"; { const rn=$("badgeRmNote"); if(rn) rn.style.display="none"; } return; }
        st.textContent="⚠️ पिछला बैज-आवेदन अस्वीकृत हुआ था — आप दोबारा ले सकते हैं।";
        st.style.color="#B71C1C"; btn.style.display="inline-block"; return;
      }
      if(latest && latest.status==="paid" && latest.coveredBy){
        st.textContent="⏳ यह भूमिका आपकी सालाना सदस्यता से जुड़ी है। RM की जाँच जारी है।";
        st.style.color="#8a5a00"; btn.style.display="none"; clearAptGate(); return;
      }
      if(latest && latest.status==="paid"){
        st.textContent=IS_GOLD?"⏳ भुगतान की पुष्टि हो रही है — कुछ पल में Golden Badge सक्रिय दिखेगा।"
                      :IS_NOW?"⏳ भुगतान की पुष्टि हो रही है। कुछ पल में सदस्यता सक्रिय दिखेगी।"
                              :"⏳ भुगतान हो चुका। RM की जाँच जारी है। जाँच पूरी होने पर सदस्यता सक्रिय हो जाएगी।";
        st.style.color="#8a5a00"; btn.style.display="none"; clearAptGate(); return;
      }
      if(latest && latest.rmStatus==="rejected"){
        st.textContent="⚠️ पिछला बैज-आवेदन अस्वीकृत हुआ था — आप दोबारा ले सकते हैं।";
        st.style.color="#B71C1C"; btn.style.display="inline-block"; clearAptGate(); return;
      }
      if(memberActive){   /* [SB3-WEB-08DEC] सदस्यता किसी दूसरी भूमिका से सक्रिय: यह भूमिका बिना नए शुल्क के */
        st.textContent="💳 आपकी सालाना सदस्यता सक्रिय है। यह भूमिका बिना नए शुल्क के जुड़ेगी।"; st.style.color="#1565C0";
        { const rn=$("badgeRmNote"); if(rn) rn.style.display="none"; }
        btn.style.display="inline-block"; clearAptGate(); return;
      }
      st.textContent="अभी इस भूमिका में आपकी सालाना सदस्यता नहीं है। सेवा लेने या देने के लिए यह ज़रूरी है।"; st.style.color="#555";
      btn.style.display="inline-block"; clearAptGate();
    }catch(e){
      /* status न मिले (rules/network) तो भी बटन दिखे — काम न रुके */
      st.textContent="सेवा के लिए सालाना सदस्यता ज़रूरी है।"; st.style.color="#555"; btn.style.display="inline-block";
    }
  }
  LAZY["pnl-badge"] = function(){ loadBadgeStatus(); loadMyReferrals(); };

  /* ═══ काम-8 (27-Jul): मेरे referral — record-मात्र (1-अ); gift-योग्य ═══ */
  async function loadMyReferrals(){
    const codeEl=$("myRefCode"), qEl=$("refQuota"), list=$("refList");
    /* (30-Jul LearnVern-2) link+Copy+Share — code अपने-आप भरकर पहुँचे */
    function refShareUI(code){
      if(!codeEl || document.getElementById("refLinkBox")) return;
      const link=location.origin+"/join.html?ref="+code;
      const d=document.createElement("div"); d.id="refLinkBox";
      d.innerHTML='<div class="pd" style="word-break:break-all"><b>🔗 आपका link:</b> <span id="refLinkTxt">'+link+'</span></div>'+
        '<button class="abtn" type="button" id="refCopyBtn">📋 Copy</button> '+
        '<a class="abtn ok" style="text-decoration:none" target="_blank" rel="noopener" '+HREF2('https://wa.me/?text='+
        encodeURIComponent("ACS में मुफ़्त पढ़ाई! मेरे link से जुड़ो: "+link), 'https://wa.me/?text='+encodeURIComponent(DE("ACS में मुफ़्त पढ़ाई! मेरे link से जुड़ो: ")+link))+'>🟢 WhatsApp पर भेजें</a>'+
        '<span class="note" id="refCopyMsg"></span>';
      codeEl.parentNode && codeEl.parentNode.insertBefore(d, codeEl.nextSibling);
      d.querySelector("#refCopyBtn").onclick=function(){
        try{ navigator.clipboard.writeText(link);
          document.getElementById("refCopyMsg").textContent=" ✅ copy हो गया"; }catch(e){} };
    }
    if(!list) return;
    try{
      const u=auth.currentUser; if(!u) return;
      /* code = अपना regNo — सक्रिय बैज पर ही बताओ (referral-अधिकार की शर्त) */
      let hasBadge=false;
      try{
        const qs0=await getDocs(query(collection(db,"payments"), where("uid","==",vu(u))));
        const now=Date.now();
        qs0.forEach(d=>{ const p=d.data()||{};
          if(p.purpose==="badge"&&p.status==="paid"&&p.rmStatus==="approved"){
            const ex=p.badgeExpiresAt&&p.badgeExpiresAt.toMillis?p.badgeExpiresAt.toMillis():0;
            if(ex>now) hasBadge=true; } });
      }catch(e){}
      if(codeEl) codeEl.textContent = hasBadge ? ((EXT_REG&&EXT_REG.regNo)||"—")
                                               : "— (सक्रिय बैज पर मिलेगा)";
      refShareUI((window.ACS_REGNO||codeEl.textContent||"").trim());
      const mine=await getDocs(query(collection(db,"referrals"), where("refBy","==",vu(u))));
      const gifts=await getDocs(query(collection(db,"referrals"), where("giftedToUid","==",vu(u))));
      const now2=Date.now(); let act=0, rows=[];
      window.__myRefDocs=[];   /* (29-Jul N3) जीवन-graph हेतु referral-तिथियाँ */
      mine.forEach(function(d){ const x=d.data()||{};
        const t=x.createdAt&&x.createdAt.toMillis?x.createdAt.toMillis():0; if(t) window.__myRefDocs.push(t); });
      mine.forEach(d=>{ const x=d.data()||{};
        const ex=x.expiresAt&&x.expiresAt.toMillis?x.expiresAt.toMillis():0;
        if(ex>now2) act++;
        rows.push({id:d.id,x:x,mine:true}); });
      gifts.forEach(d=>{ const x=d.data()||{}; if(x.refBy===vu(u)) return;
        rows.push({id:d.id,x:x,mine:false}); });
      if(qEl) qEl.textContent = (BADGE_ROLE==="volunteer") ? (act+" (असीमित)") : (act+" / 3");
      /* (29-Jul रात, Founder — जीवन-graph) 3 slot: हुआ ✔ / चालू ▶ / जला ✖ / आगे ⬜ */
      if(qEl && BADGE_ROLE!=="volunteer"){
        let wn=document.getElementById("refWkNote");
        if(!wn){ wn=document.createElement("div"); wn.id="refWkNote";
          qEl.parentNode && qEl.parentNode.appendChild(wn); }
        const rc = (typeof refClock==="function") ? refClock() : null;
        const usedWk = {};
        try{
          const from = BADGE_INFO && BADGE_INFO.from;
          if(from && window.__myRefDocs) window.__myRefDocs.forEach(function(t){
            const w = Math.floor((t - from)/(7*24*60*60*1000)) + 1;
            if(w>=1 && w<=3) usedWk[w]=1; });
        }catch(e){}
        function seg(w){
          const cur = rc && !rc.over && rc.wk===w;
          const past = rc ? (rc.over || rc.wk>w) : false;
          const st = usedWk[w] ? "✔ हुआ" : (cur ? "▶ चालू" : (past ? "✖ जला" : "⬜ आगे"));
          const bg = usedWk[w] ? "#2E7D32" : (cur ? "#F9A825" : (past ? "#9aa7b8" : "#e8edf4"));
          const fg = (usedWk[w]||cur) ? "#fff" : "#0B1F3A";
          return '<span style="display:inline-block;min-width:96px;text-align:center;padding:7px 8px;'+
            'border-radius:10px;margin:3px;font-weight:800;background:'+bg+';color:'+fg+'">हफ़्ता-'+w+'<br>'+st+'</span>';
        }
        let h='<div style="margin-top:8px"><b>🤝 referral-जीवन (सिर्फ़ पहले 3 सप्ताह · 1 हफ़्ता = 1 referral):</b><br>'+
          seg(1)+seg(2)+seg(3)+'</div>';
        if(rc && !rc.over) h+='<div class="note">⏳ इस हफ़्ते का slot: '+(usedWk[rc.wk]?'हो चुका ✔':('बचा है — '+rc.dWk+' दिन'))+
          ' · पूरी खिड़की का बचा समय: '+rc.dWin+' दिन</div>';
        if(rc && rc.over) h+='<div class="note">referral-समय (बैज के पहले 3 सप्ताह) पूरा हो चुका है।</div>';
        wn.innerHTML=h;
      }
      /* (29-Jul, Founder बिंदु-2) पहचान-स्तंभ की referral-पंक्ति में उपयोग-गिनती भी */
      const pr=$("pubRef");
      if(pr && pr.textContent && pr.textContent!=="—")
        pr.textContent += (BADGE_ROLE==="volunteer") ? (" · "+act+" (असीमित)") : (" · "+act+" / 3");
      if(!rows.length){ list.innerHTML='<span class="note">अभी कोई referral-प्रविष्टि नहीं। भुगतान-चक्र: हर fund का पैसा 7 कार्य-दिवस नियम से office भेजता है।</span>'; return; }
      let h="";
      rows.forEach(r=>{ const x=r.x;
        const ex=x.expiresAt&&x.expiresAt.toDate?x.expiresAt.toDate():null;
        const till=ex?(("0"+ex.getDate()).slice(-2)+"-"+("0"+(ex.getMonth()+1)).slice(-2)+"-"+ex.getFullYear()):"—";
        const st=x.status==="paid"?'<span style="color:#1b4d20;font-weight:700">✅ भुगतान हुआ</span>'
                                  :'<span style="color:#8a5a00;font-weight:700">⏳ बाक़ी (7-कार्यदिवस चक्र)</span>';
        h+='<div class="pd" style="border:1px solid #dbe3ee;border-radius:10px;padding:10px;margin:6px 0">'+
           (r.mine?'':'🎁 <b>आपको gift मिला</b> — ')+
           '₹'+Math.round((x.amountPaise||0)/100)+' · नई भूमिका: '+esc(x.newRole||"—")+
           ' · '+st+' · '+TT('अवधि: '+till+' तक', 'valid until '+till)+
           (x.giftedToRegNo?(' · 🎁 gift → '+esc(x.giftedToRegNo)):'')+
           (r.mine&&x.status==="due"&&!x.giftedToRegNo?(' <button class="abtn ok" data-refgift="'+esc(r.id)+'" type="button" style="padding:4px 10px">🎁 इसे gift करें</button>'):'')+
           '</div>';
      });
      list.innerHTML=h;
    }catch(e){
      list.innerHTML='<span class="note" style="color:#B71C1C">referral-सूची नहीं खुली: '+esc((e&&e.message)||e)+'</span>';
    }
  }
  document.addEventListener("click", async function(ev){
    const g=ev.target.closest("[data-refgift]");
    const btn=ev.target.closest("#refGiftBtn");
    if(!g && !btn) return;
    const msg=$("refMsg"); const to=(($("refGiftTo")||{}).value||"").trim().toUpperCase();
    if(!to){ if(msg){msg.className="msg err";msg.textContent="पहले लाभार्थी का ACS-नंबर भरें।";} return; }
    let oid = g ? g.getAttribute("data-refgift") : "";
    try{
      if(!oid){
        /* बटन-रास्ता: सबसे पुराना due-fund gift हो */
        const u=auth.currentUser;
        const mine=await getDocs(query(collection(db,"referrals"), where("refBy","==",vu(u))));
        let cand=null, t0=9e15;
        mine.forEach(d=>{ const x=d.data()||{};
          if(x.status!=="due"||x.giftedToRegNo) return;
          const t=x.createdAt&&x.createdAt.toMillis?x.createdAt.toMillis():0;
          if(t<t0){ t0=t; cand=d.id; } });
        if(!cand){ if(msg){msg.className="msg err";msg.textContent="gift-योग्य कोई fund नहीं।";} return; }
        oid=cand;
      }
      await httpsCallable(functions,"giftReferral")({ orderId:oid, toRegNo:to });
      if(msg){msg.className="msg ok";msg.textContent="🎁 gift दर्ज — भुगतान-चक्र में पैसा "+to+" को जाएगा।";}
      loadMyReferrals();
    }catch(e){
      if(msg){msg.className="msg err";msg.textContent="नहीं हुआ: "+((e&&e.message)||e);}
    }
  });

  function markPhotoBadge(pay){ ensurePhotoDecor(true, IS_NOW ? "blue" : IS_GOLD);
    let till=0, from=0;
    try{ till=pay&&pay.badgeExpiresAt&&pay.badgeExpiresAt.toMillis?pay.badgeExpiresAt.toMillis():0; }catch(e){}
    try{ from=pay&&pay.badgeActiveFrom&&pay.badgeActiveFrom.toMillis?pay.badgeActiveFrom.toMillis():0; }catch(e){}
    if(BADGE_INFO===null) BADGE_INFO={};
    setBadgePerfFrom(IS_GOLD?"gold":IS_NOW?"member":"green", till, from,
      (typeof EXT_REG!=="undefined"&&EXT_REG&&EXT_REG.regNo)||window.ACS_REGNO||""); }
  /* (v4.7, 22-Jul-2026) Jio-नियम v3.7 का बैज-द्वार निशान: learner-बैज (नौकरी-इच्छुक Green /
     भविष्य में विद्यार्थी Golden) सक्रिय → पूरा अभिरुचि-परीक्षण खुले। निशान device-local;
     बैज सक्रिय न मिले तो निशान हटे (refund/समाप्ति पर द्वार बंद)। */
  function setAptGate(pay){
    try{
      if(BADGE_ROLE!=="jobseeker" && BADGE_ROLE!=="student") return;
      let until=0;
      try{ const ex=pay&&pay.badgeExpiresAt&&pay.badgeExpiresAt.toDate?pay.badgeExpiresAt.toDate():null; if(ex) until=ex.getTime(); }catch(e){}
      if(!until) until=Date.now()+30*24*60*60*1000;
      localStorage.setItem("acs_apt_gate_v1", JSON.stringify({until:until, role:BADGE_ROLE}));
    }catch(e){}
  }
  function clearAptGate(){
    try{ if(BADGE_ROLE==="jobseeker"||BADGE_ROLE==="student") localStorage.removeItem("acs_apt_gate_v1"); }catch(e){}
  }
  /* boot पर एक हल्की जाँच — पैनल खोले बिना भी निशान दिखे */
  window.__acsBadgeMark = async function(){
    try{
      const u=auth.currentUser; if(!u) return;
      const qs=await getDocs(query(collection(db,"payments"), where("uid","==",vu(u))));
      let ok=false, okPay=null;
      qs.forEach(d=>{ const p=d.data()||{};
        if(p.purpose==="badge" && String(p.role||"jobseeker").toLowerCase()===BADGE_ROLE
           && p.status==="paid" && p.rmStatus==="approved"){ ok=true; okPay=p; } });
      if(ok){ markPhotoBadge(okPay); setAptGate(okPay); }
    }catch(e){}
  };

  /* [SB3-WEB-08DEC] भुगतान-खिड़की बंद की (भुगतान नहीं किया), तो server को बताओ: दूसरी भूमिका को 15 मिनट रुकना न पड़े।
     जवाब का इंतज़ार नहीं; गलती हो तो चुप (server 15 मिनट बाद अपने-आप छोड़ देता है)। */
  function sb3Release(oid){
    try{ if(oid) httpsCallable(functions,"sb3ReleaseOrder")({ orderId:oid }).catch(function(){}); }catch(e){}
  }
  /* [SB3-WEB-08DEC] RM ने सदस्यता वाली भूमिका (जिससे सालाना शुल्क दिया था) अस्वीकार की हो और चुनाव बाक़ी हो:
     Founder 08-Dec-2026 "व्यक्ति ख़ुद चुने": हर बैज-पैनल पर दो बटन: 70% पैसा वापस (सदस्यता ख़त्म), या सदस्यता रखें। */
  function sb3ChoiceBox(p){
    const st=$("badgeStatus"); let bx=$("sb3Choice");
    if(!p){ if(bx) bx.remove(); return; }
    if(!st||!st.parentNode) return;
    if(!bx){ bx=document.createElement("div"); bx.id="sb3Choice"; st.parentNode.insertBefore(bx, st); }
    bx.style.cssText="border:2px solid #B71C1C;border-radius:10px;padding:10px 12px;margin:8px 0;background:#fff7f7";
    bx.innerHTML='<div style="font-weight:800;color:#B71C1C">'+esc("⚠️ RM ने आपकी सदस्यता वाली भूमिका अस्वीकार की है। आप चुनें:")+'</div>'
      +'<div class="r2" style="margin-top:4px"><span>'+esc("राशि:")+'</span> ₹'+Math.round((p.amount||0)/100)+'</div>'
      +'<div style="margin-top:8px"><button class="abtn no" data-act="sb3-choice" data-ch="refund" data-oid="'+esc(p._id)+'">'+esc("💸 70% पैसा वापस लें (सदस्यता ख़त्म होगी)")+'</button></div>'
      +'<div style="margin-top:8px"><button class="abtn ok" data-act="sb3-choice" data-ch="keep" data-oid="'+esc(p._id)+'">'+esc("🎫 सदस्यता रखें (365 दिन; बाक़ी भूमिकाएँ बिना शुल्क)")+'</button></div>';
  }
  async function sb3Choose(b){
    const ch=b.getAttribute("data-ch"), oid=b.getAttribute("data-oid"), msg=$("badgeMsg");
    if(!confirm(ch==="refund"
      ? "पक्का? 70% पैसा वापस होगा और आपकी सालाना सदस्यता ख़त्म हो जाएगी। यह चुनाव बदला नहीं जा सकेगा।"
      : "पक्का? पैसा वापस नहीं होगा। सदस्यता भुगतान के दिन से 365 दिन चलेगी। यह चुनाव बदला नहीं जा सकेगा।")) return;
    const all=document.querySelectorAll('[data-act="sb3-choice"]');
    all.forEach(function(x){ x.disabled=true; });
    if(msg){ msg.className="msg"; msg.textContent="server पर दर्ज हो रहा है…"; }
    try{
      await httpsCallable(functions,"sb3MemberChoice")({ orderId:oid, choice:ch });
      if(msg){ msg.className="msg ok"; msg.textContent=(ch==="refund"?"✅ दर्ज हुआ: 70% पैसा वापस होगा (Razorpay से)।":"✅ दर्ज हुआ: आपकी सालाना सदस्यता बनी रहेगी।"); }
      setTimeout(loadBadgeStatus, 900);
    }catch(e){
      all.forEach(function(x){ x.disabled=false; });
      if(msg){ msg.className="msg err"; msg.textContent="नहीं हो पाया: "+(e&&e.message?e.message:e); }
    }
  }

  async function buyBadge(){
    const btn=$("badgeBuyBtn"), msg=$("badgeMsg");
    if(!btn) return;
    /* पिन: पहले registration-पते से; न हो तो पैनल के पिन-खाने से (server भी यही क्रम मानता है) */
    let pin = NO_PIN ? "" : pinFromReg();
    if(!NO_PIN && !pin){
      const inp=$("badgePin");
      pin = String((inp&&inp.value)||"").replace(/[^0-9]/g,"");
      if(pin.length!==6){
        const pr=$("badgePinRow"); if(pr) pr.style.display="block";
        if(inp) inp.focus();
        if(msg){ msg.className="msg err"; msg.textContent="पहले अपने घर का 6-अंकों का पिन कोड भरें — RM की जाँच के लिए यह ज़रूरी है।"; }
        return;
      }
    }
    btn.disabled=true; if(msg){ msg.className="msg"; msg.textContent="शुल्क तैयार किया जा रहा है…"; }
    try{
      let refCode=(($("refCode")||{}).value||"").trim();
      if(!refCode){ try{ refCode=(localStorage.getItem("acs_ref_code")||"").trim(); }catch(e){} }
      const res=await httpsCallable(functions,"createBadgeOrder")({ role:BADGE_ROLE, pincode:pin, referralCode:refCode, coverOk:true });
      const o=(res&&res.data)||{};
      /* [SB3-WEB-08DEC] एक व्यक्ति, एक सदस्यता (Founder 07-Dec-2026): सालाना सदस्यता पहले से सक्रिय हो, तो server नया शुल्क नहीं लेता
         और यह भूमिका उसी सदस्यता से जोड़ देता है (covered, ₹0)। यह सफलता है, गलती नहीं (ChatGPT अंतिम ऑडिट, 08-Dec-2026)। */
      if(o.ok && o.covered){
        btn.disabled=false;
        if(msg){ msg.className="msg ok"; msg.textContent="✅ नया शुल्क नहीं लगा। यह भूमिका आपकी सालाना सदस्यता से जुड़ गई।"; }
        loadBadgeStatus(); return;
      }
      if(!o.ok||!o.orderId) throw new Error("order नहीं बना");
      const rupee=Math.round((o.amount||0)/100);
      let line="हर जगह एक ही दर"+" · शुल्क ₹"+rupee+" (365 दिन)।";
      if(o.ageFee && o.ageFee>0){
        line="हर जगह एक ही दर"+" · मूल शुल्क ₹"+Math.round(o.baseAmount/100)+
             " + उम्र-fee ₹"+Math.round(o.ageFee/100)+" = कुल ₹"+rupee+" (365 दिन)।";
      }
      if(IS_GOLD){
        line="🏅 Student Golden Badge · शुल्क ₹"+rupee+" (365 दिन)।";
        if(o.ageFee && o.ageFee<0){
          line="🏅 Student Golden Badge · मूल ₹"+Math.round(o.baseAmount/100)+
               " − उम्र-छूट ₹"+Math.round(-o.ageFee/100)+" = ₹"+rupee+" (365 दिन)।";
        }
      }
      if(IS_NOW){
        line="💳 सालाना सदस्यता · शुल्क ₹"+rupee+" (365 दिन)।";
        if(o.ageFee && o.ageFee<0){
          line="💳 सालाना सदस्यता · मूल ₹"+Math.round(o.baseAmount/100)+
               " − उम्र-छूट ₹"+Math.round(-o.ageFee/100)+" = ₹"+rupee+" (365 दिन)।";
        }
      }
      const go=confirm(line+"\n\n"+(IS_NOW
        ? "भुगतान होते ही सदस्यता तुरंत चालू, RM की क़तार नहीं।"+(BADGE_ROLE==="entrepreneur"?"\n18 से कम उम्र पर भुगतान अभिभावक की सहमति/उपस्थिति में करें।":"")+"\nवापसी-नियम: ACS-दोष = 100%; अन्यथा (पूरा − 30%) × बचे दिन ÷ 365।\n\nभुगतान करें?"
        : IS_GOLD
        ? "भुगतान होते ही Badge तुरंत सक्रिय — RM-जाँच नहीं। 18 से कम उम्र पर भुगतान अभिभावक की सहमति/उपस्थिति में करें।\nवापसी-नियम: ACS-दोष = 100%; अन्यथा (पूरा − 30%) × बचे दिन ÷ 365।\n\nभुगतान करें?"
        : "भुगतान के बाद RM आपकी जानकारी जाँचेंगे। सत्यापन असफल हुआ तो 30% जाँच-शुल्क कटेगा।\n\nभुगतान करें?"));
      if(!go){ btn.disabled=false; if(msg) msg.textContent=""; sb3Release(o.orderId); return; }
      if(msg) msg.textContent="भुगतान-पृष्ठ खुल रहा है…";
      await loadRazorpay();
      const rzp=new window.Razorpay({
        key:o.keyId, order_id:o.orderId, amount:o.amount, currency:o.currency||"INR",
        name:o.name||"Applied Computer School", description:IS_GOLD?"Student Golden Badge (365 दिन)":IS_NOW?"सालाना सदस्यता (365 दिन)":"Verified Badge (365 दिन)",
        prefill:{ email:(auth.currentUser&&auth.currentUser.email)||"" },
        theme:{ color:"#0B1F3A" },
        handler: async function(r){
          if(msg){ msg.className="msg"; msg.textContent="भुगतान की पुष्टि हो रही है…"; }
          try{
            await httpsCallable(functions,"verifyBadgePayment")({
              razorpay_order_id:r.razorpay_order_id,
              razorpay_payment_id:r.razorpay_payment_id,
              razorpay_signature:r.razorpay_signature });
            if(msg){ msg.className="msg ok"; msg.textContent=IS_GOLD?"✅ भुगतान सफल — 🏅 Golden Badge सक्रिय!":IS_NOW?"✅ भुगतान सफल। 💳 सदस्यता सक्रिय!":"✅ भुगतान सफल — अब RM-सत्यापन होगा।"; }
            loadBadgeStatus();
          }catch(e){
            if(msg){ msg.className="msg err"; msg.textContent="भुगतान हुआ पर पुष्टि अटकी — status थोड़ी देर में अपने-आप सुधरेगा।"; }
          }
          btn.disabled=false;
        },
        modal:{ ondismiss:function(){ btn.disabled=false; sb3Release(o.orderId); if(msg){ msg.className="msg"; msg.textContent="भुगतान रद्द किया गया।"; } } }
      });
      rzp.open();
    }catch(e){
      btn.disabled=false;
      if(msg){ msg.className="msg err"; msg.textContent="नहीं हो पाया: "+(e&&e.message?e.message:e); }
    }
  }
  document.addEventListener("click",(ev)=>{
    const b=ev.target.closest('[data-act="badge-buy"]'); if(!b) return;
    buyBadge();
  });
  document.addEventListener("click",(ev)=>{   /* [SB3-WEB-08DEC] सदस्यता का चुनाव */
    const b=ev.target.closest('[data-act="sb3-choice"]'); if(!b) return;
    sb3Choose(b);
  });
}

/* ═══════════════════════════════════════════════════════════════
   (22-Jul-2026) सलाह-पैनल: पिछली अभिरुचि-रिपोर्ट की स्थिति (₹125-सेव)।
   badge-status से स्वतंत्र — रिपोर्ट सेव होना/न होना अलग बात है।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  const st = document.getElementById("apt-last-report-status");
  if (!st) return;
  (async () => {
    try {
      const u = auth.currentUser; if (!u) { st.textContent = "लॉगिन-जाँच बाक़ी…"; return; }
      const res = await httpsCallable(functions, "latestAptitudeReport")({});
      const d = (res && res.data) || {};
      if (!d.found) {
        st.innerHTML = "अभी कोई छपने-योग्य रिपोर्ट नहीं — नतीजा मुफ़्त दिखता है; चाहें तो नतीजे पर छपने-योग्य अभिरुचि-रिपोर्ट ₹125 में।";
        return;
      }
      const dt = d.paidAt ? new Date(d.paidAt).toLocaleDateString("hi-IN") : "";
      /* (v6.10.0, खेप 3-ख भाग 1) सहेजी हुई रिपोर्ट का जाँच-नंबर और मान्य तिथि server से; छपाई में QR */
      let rn = null;
      try { const r2 = await httpsCallable(functions, "reportNumber")({}); if (r2 && r2.data && r2.data.found && r2.data.reportNo) rn = r2.data; } catch (e2) {}
      const dn = function (s) { const p = String(s || "").split("-"); return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : "—"; };
      const noLine = rn ? "रिपोर्ट नंबर: " + rn.reportNo + " · online जाँच: acslearn.com/verify · " + (rn.status === "expired" ? "जाँच की अवधि " + dn(rn.validUntil) + " को पूरी हुई" : "मान्य: " + dn(rn.validUntil) + " तक") : "";
      const full = (d.reportText || "") + (noLine ? "\n" + noLine : "");
      /* (v6.14.0, पैनल-4) वही पंक्ति English में: WhatsApp और छपाई के लिए (रिपोर्ट का अपना पाठ उसी भाषा में रहता है जिसमें परीक्षण दिया गया था) */
      const noLineEn = rn ? "Report number: " + rn.reportNo + " · online verification: acslearn.com/verify · " + (rn.status === "expired" ? "verification period ended on " + dn(rn.validUntil) : "valid until " + dn(rn.validUntil)) : "";
      const fullEn = (d.reportText || "") + (noLineEn ? "\n" + noLineEn : "");
      let qr = "";
      if (rn) { try {
        if (!window.QRious) await new Promise(function (res, rej) { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js"; s.onload = res; s.onerror = rej; document.body.appendChild(s); });
        const qc = document.createElement("canvas"); new window.QRious({ element: qc, value: "https://acslearn.com/verify/?cert=" + encodeURIComponent(rn.reportNo), size: 160 }); qr = qc.toDataURL("image/png");
      } catch (e3) { qr = ""; } }
      st.innerHTML = "✅ आपकी छपने-योग्य अभिरुचि-रिपोर्ट सेव है"+(dt?" ("+esc(dt)+")":"")+"। " +
        (noLine ? '<div id="apt-old-no" style="font-weight:700;margin:6px 0">' + TT(esc(noLine), noLineEn) + '</div>' : '') +
        '<button class="abtn ok" id="apt-old-print" style="margin:4px 4px 0 0">🖨️ Print</button> ' +
        '<a class="abtn ok" id="apt-old-wa" target="_blank" rel="noopener" '+HREF2('https://wa.me/?text='+
        encodeURIComponent(full), 'https://wa.me/?text='+encodeURIComponent(fullEn))+' style="display:inline-block;text-decoration:none;margin:4px 0 0">📲 WhatsApp</a>';
      /* (v6.19.0, कन्नड़ क-2क-2) वही पंक्ति पैनल की अपनी भाषा में, अगर उस भाषा के काग़ज़ों के साँचे बने हैं (docOwn): पन्ने पर (data-tr-<भाषा>),
         WhatsApp के संदेश में (data-href-<भाषा>) और छपाई में। साँचे न हों, तो पहले जैसा English।
         ऊपर का पन्ना पहले जैसा ही बनता है; उस भाषा के निशान सिर्फ़ ownSync जोड़ता या हटाता है: पहली बार भी, और भाषा बाद में बदले तब भी (एक ही रास्ता)।
         निशान बदले, तभी पाठ हिंदी मूल में दोबारा लिखा जाता है, ताकि भाषा-इंजन उसे नए निशान से बदले। हिंदी और English के बीच बदलने पर यहाँ कुछ नहीं छुआ जाता। */
      const ownLine = function () { const C = rn ? docOwn() : null; return C ? docFill(rn.status === "expired" ? C.report_expired : C.report_valid, { no: rn.reportNo, date: dn(rn.validUntil) }) : ""; };
      const ownSync = function () { try {
        const sp = document.querySelector("#apt-old-no > span"), wa = document.getElementById("apt-old-wa"); if (!sp || !wa) return;
        const oL = ownLine(), oLang = oL ? window.ACS_PANEL_I18N.lang() : "";
        const had = Array.from(sp.attributes).map(function (x) { return x.name; }).filter(function (n) { return /^data-tr-/.test(n) && n !== "data-tr-en"; });
        if (had.length === (oL ? 1 : 0) && (!oL || (had[0] === "data-tr-" + oLang && sp.getAttribute(had[0]) === oL))) return;
        had.forEach(function (n) { sp.removeAttribute(n); });
        Array.from(wa.attributes).map(function (x) { return x.name; }).filter(function (n) { return /^data-href-/.test(n) && n !== "data-href-en"; }).forEach(function (n) { wa.removeAttribute(n); });
        if (oL) { sp.setAttribute("data-tr-" + oLang, oL); wa.setAttribute("data-href-" + oLang, "https://wa.me/?text=" + encodeURIComponent((d.reportText || "") + "\n" + oL)); }
        sp.textContent = noLine;
      } catch (e9) {} };
      const pb = document.getElementById("apt-old-print");
      if (pb) pb.onclick = () => {
        const w = window.open("", "_blank"), o2 = ownLine();
        if (w) { w.document.write("<pre style='font-size:16px;white-space:pre-wrap'>"+esc(o2 ? (d.reportText || "") + "\n" + o2 : (docEn() ? fullEn : full))+"</pre>"+(qr ? "<img src='"+qr+"' width='160' height='160' alt='QR'>" : "")); w.print(); }
      };
      if (rn) { ownSync(); document.addEventListener("acs-panel-lang", ownSync); }
    } catch(e) { st.textContent = "रिपोर्ट-स्थिति नहीं जाँची जा सकी।"; }
  })();
})();

/* ═══════════════════════════════════════════════════════════════
   (काम-11+, 19-Jul-2026 Founder-आदेश) 📒 खाता-बही — सिर्फ़ लेन-देन-रिकॉर्ड।
   ACS कोई balance नहीं रखता, निकासी नहीं (PPI-बचाव + "ACS पुल-मात्र" v1.7)।
   स्रोत: payments (rules v6 — मालिक अपना पढ़े)। scale-नियम: 50-50 खेप।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  const ROLE_HI={jobseeker:"नौकरी-इच्छुक",teacher:"शिक्षक",ustad:"उस्ताद",counselor:"सलाहकार",
    center:"केंद्र",workshop:"वर्कशॉप",foreign_agent:"विदेश एजेंट",finance_mitra:"वित्त मित्र",vendor:"विक्रेता",
    student:"विद्यार्थी",entrepreneur:"उद्यमी",employer:"नियोक्ता",volunteer:"स्वयंसेवक"};   /* (v6.48.0) चार नाम जुड़े */
  let LG_ALL=[], LG_SHOWN=0; const LG_PAGE=50;
  function stLine(p){
    /* [SB3-WEB-08DEC] दूसरा सदस्यता-शुल्क (दो भुगतान एक साथ): पूरी वापसी देय; RM-अस्वीकृति के बाद व्यक्ति का चुनाव */
    if(p.refundReason==="duplicate-membership") return ["↩ दोहरा भुगतान: पूरी राशि वापस","#8a5a00"];
    if(p.status==="paid" && p.rmStatus==="rejected" && !p.coveredBy && p.memberChoice==="pending") return ["⚠️ सत्यापन असफल: आपका चुनाव बाक़ी है","#B71C1C"];
    if(p.status==="paid" && p.rmStatus==="rejected" && !p.coveredBy && p.memberChoice==="keep") return ["💳 सदस्यता बनी है: यह भूमिका अस्वीकृत","#1565C0"];
    if(p.status==="paid" && p.rmStatus==="approved" && p.badgeType==="member") return ["💳 सदस्यता सक्रिय","#1565C0"];   /* (v6.48.0) नियोक्ता, उद्यमी */
    if(p.status==="paid" && p.rmStatus==="approved") return ["✅ बैज सक्रिय","#1b4d20"];
    if(p.status==="paid" && p.rmStatus==="rejected") return ["⚠️ सत्यापन असफल — वापसी नियम लागू","#B71C1C"];
    if(p.status==="paid") return ["⏳ भुगतान हुआ — RM-सत्यापन जारी","#8a5a00"];
    return ["🕐 शुरू हुआ — भुगतान पूरा नहीं","#555"];
  }
  function lgDrawMore(){
    const box=$("ledgerList"); if(!box) return;
    if(LG_SHOWN===0) box.innerHTML="";
    const old=$("lgMoreWrap"); if(old) old.remove();
    const end=Math.min(LG_SHOWN+LG_PAGE, LG_ALL.length);
    for(let i=LG_SHOWN;i<end;i++){
      const p=LG_ALL[i], st=stLine(p);
      const d=(p.createdAt&&p.createdAt.toDate)?p.createdAt.toDate():null;
      const dt=d?(("0"+d.getDate()).slice(-2)+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+d.getFullYear()):"—";
      const amt="₹"+Math.round((p.amount||0)/100);
      const roleHi=ROLE_HI[String(p.role||"jobseeker")]||p.role||"";
      const row=document.createElement("div"); row.className="mem";
      /* (P-3b · 18-Nov-2026) बैज के अलावा हर भुगतान अपने नाम से (पहले हर भुगतान "Verified Badge" दिखता था) */
      if(p.purpose && p.purpose!=="badge"){
        const PT={ online_course:"💻 शिक्षक का online कोर्स", aptitude_attempt:"🧭 करियर टेस्ट का चांस", aptitude_report:"🧭 करियर टेस्ट की रिपोर्ट", course_cert:"📜 कोर्स का प्रमाण पत्र" };
        const s2 = (p.duplicate&&p.refundStatus) ? ["↩ दोहरा भुगतान: पूरी राशि वापस","#8a5a00"] : (p.status==="paid" ? ["✅ भुगतान पूरा","#1b4d20"] : ["🕐 शुरू हुआ — भुगतान पूरा नहीं","#555"]);
        row.innerHTML='<div class="r1"><span class="nm"><span>'+(PT[p.purpose]||"💳 भुगतान")+'</span>'+(p.courseTitle?' : '+US(String(p.courseTitle)):'')+'</span></div>'
          +'<div class="r2">📅 '+dt+' · <span>राशि:</span> '+amt+'</div>'
          +'<div class="r2" style="color:'+s2[1]+'"><span>'+s2[0]+'</span></div>';
        box.appendChild(row); continue;
      }
      row.innerHTML='<div class="r1"><span class="nm">'+(p.badgeType==="member"?'💳 सालाना सदस्यता — ':'✅ Verified Badge — ')+roleHi+'</span></div>'
        +'<div class="r2">📅 '+dt+' · राशि: '+amt
        +((p.ageFee&&p.ageFee>0)?(' (मूल ₹'+Math.round(p.baseAmount/100)+' + उम्र-fee ₹'+Math.round(p.ageFee/100)+')'):'')+'</div>'
        +'<div class="r2" style="color:'+st[1]+'">'+st[0]+'</div>';
      box.appendChild(row);
    }
    LG_SHOWN=end;
    const w=document.createElement("div"); w.id="lgMoreWrap";
    if(LG_SHOWN<LG_ALL.length){
      const mb=document.createElement("button");
      mb.className="abtn ok"; mb.style.background="var(--blue)"; mb.style.marginTop="10px";
      mb.textContent="⬇️ और देखें ("+(LG_ALL.length-LG_SHOWN)+" बाक़ी)";
      mb.addEventListener("click", lgDrawMore);
      w.appendChild(mb);
    }
    box.appendChild(w);
  }
  LAZY["pnl-ledger"] = async function(){
    const box=$("ledgerList"); if(!box) return;
    box.innerHTML='<span class="note">हिसाब आ रहा है…</span>';
    try{
      const u=auth.currentUser; if(!u){ box.innerHTML='<span class="note">पहले login करें।</span>'; return; }
      const qs=await getDocs(query(collection(db,"payments"), where("uid","==",vu(u))));
      LG_ALL=[]; qs.forEach(d=>LG_ALL.push(d.data()||{}));
      LG_ALL.sort((a,b)=>{
        const ta=(a.createdAt&&a.createdAt.toMillis)?a.createdAt.toMillis():0;
        const tb=(b.createdAt&&b.createdAt.toMillis)?b.createdAt.toMillis():0;
        return tb-ta;
      });
      if(LG_ALL.length===0){
        box.innerHTML='<span class="note">अभी कोई लेन-देन नहीं — पहली paid-सेवा लेते ही हिसाब यहीं दिखेगा।</span>'; return;
      }
      LG_SHOWN=0; lgDrawMore();
    }catch(e){
      box.innerHTML='<span class="note" style="color:#B71C1C">हिसाब नहीं खुला — network जाँचकर पैनल दोबारा खोलें।</span>';
    }
  };
})();

/* ═══════════════════════════════════════════════════════════════
   (काम-11 कदम-3, 19-Jul-2026) 🟢 बैज-सत्यापन क़तार — founder/admin/zonal/
   regional के team-घरों पर (पैनल generator से सिर्फ़ वहीं बैठा है)।
   data = server listBadgeQueue (दायरा server जाँचता है) · फ़ैसला = decideBadge।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  const ROLE_HI={jobseeker:"नौकरी-इच्छुक",teacher:"शिक्षक",ustad:"उस्ताद",counselor:"सलाहकार",
    center:"केंद्र",workshop:"वर्कशॉप",foreign_agent:"विदेश एजेंट",finance_mitra:"वित्त मित्र",vendor:"विक्रेता",
    student:"विद्यार्थी",entrepreneur:"उद्यमी",employer:"नियोक्ता",volunteer:"स्वयंसेवक"};   /* (v6.48.0) चार नाम जुड़े */

  /* [SB3-WEB-08DEC] Founder के लिए: दो बार सदस्यता-शुल्क देने वालों की सूची। सिर्फ़ देखना: server (sb3DoubleFeeList) कुछ नहीं बदलता।
     ChatGPT अंतिम ऑडिट (08-Dec-2026): Founder की अनुमति के बिना आर्थिक रिकॉर्ड में परिवर्तन नहीं। */
  function sb3DupButton(){
    const box=$("badgeqList"); if(!box||!box.parentNode||$("sb3DupWrap")) return;
    const w=document.createElement("div"); w.id="sb3DupWrap"; w.style.marginTop="14px";
    w.innerHTML='<button class="abtn" data-sb3dup="1">'+esc("🔎 दो बार सदस्यता-शुल्क देने वालों की सूची")+'</button>'
      +'<div class="note" style="margin-top:6px">'+esc("यह सूची सिर्फ़ देखने के लिए है। किसी भुगतान-रिकॉर्ड में बदलाव Founder की अनुमति से ही होगा।")+'</div>'
      +'<div id="sb3DupList" style="margin-top:8px"></div>';
    box.parentNode.insertBefore(w, box.nextSibling);
  }
  async function sb3DupLoad(){
    const out=$("sb3DupList"); if(!out) return;
    out.innerHTML='<span class="note">सूची आ रही है…</span>';
    try{
      const res=await httpsCallable(functions,"sb3DoubleFeeList")({});
      const ppl=(res&&res.data&&res.data.people)||[];
      if(!ppl.length){ out.innerHTML='<span class="note">'+esc("✅ ऐसा कोई व्यक्ति नहीं मिला।")+'</span>'; return; }
      const dd=function(iso){ if(!iso) return "—"; const d=new Date(iso); return ("0"+d.getDate()).slice(-2)+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+d.getFullYear(); };
      const stw=function(it){ return it.refundMarked?"100% वापसी पहले से दर्ज":(it.rmStatus==="approved"?"सक्रिय":(it.memberChoice==="keep"?"सदस्यता रखी":(it.memberChoice==="pending"?"चुनाव बाक़ी":"जाँच में"))); };
      let h='<div class="note"><span>'+esc("कुल व्यक्ति:")+'</span> '+ppl.length+'</div>';
      ppl.forEach(function(x){
        h+='<div class="mem"><div class="r1"><span class="nm">'+US(x.name||"—")+' · '+esc(x.regNo||"—")+'</span></div>'
          +'<div class="r2"><span>'+esc("ज़्यादा दिया:")+'</span> ₹'+(x.extraRupees||0)+'</div>';
        (x.items||[]).forEach(function(it){
          h+='<div class="r2">'+esc(ROLE_HI[it.role]||it.role)+' · ₹'+(it.rupees||0)+' · '+dd(it.paidAt)+' · <span>'+esc(stw(it))+'</span></div>'; });
        h+='</div>'; });
      out.innerHTML=h;
    }catch(e){
      out.innerHTML='<span class="note" style="color:#B71C1C">सूची नहीं खुली: '+esc((e&&e.message)||e)+'</span>';
    }
  }
  document.addEventListener("click",function(ev){ const b=ev.target.closest&&ev.target.closest("[data-sb3dup]"); if(b) sb3DupLoad(); });

  async function loadQueue(){
    const box=$("badgeqList"); if(!box) return;
    box.innerHTML='<span class="note">सूची आ रही है…</span>';
    try{
      const res=await httpsCallable(functions,"listBadgeQueue")({});
      const items=(res&&res.data&&res.data.items)||[];
      if(String((res&&res.data&&res.data.scope)||"").toLowerCase()==="founder") sb3DupButton();
      if(items.length===0){
        box.innerHTML='<span class="note">✅ अभी कोई लंबित बैज-सत्यापन नहीं — क़तार ख़ाली है।</span>'; return;
      }
      box.innerHTML="";
      items.forEach(it=>{
        const dt=it.paidAt? (function(){const d=new Date(it.paidAt);return ("0"+d.getDate()).slice(-2)+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+d.getFullYear();})():"—";
        const row=document.createElement("div"); row.className="mem";
        row.innerHTML =
          '<div class="r1"><span class="nm">'+US(it.name||"—")+' · '+esc(it.regNo||"—")+'</span></div>'
        + '<div class="r2">भूमिका: '+(ROLE_HI[it.role]||it.role)
        + ' (पिन '+esc(it.pin||"—")+') · राशि: ₹'+(it.amountRupees||0)+' · भुगतान: '+dt+'</div>'
        + '<div class="r2">राज्य: '+esc(it.state||"—")+' · वांछित जिला: '+esc(it.district||"—")
        + (it.mobile? ' · 📱 '+esc(it.mobile) : '')+'</div>'
        + '<div class="acts">'
        + '<button class="abtn ok" data-bqact="approve" data-oid="'+it.orderId+'">✅ स्वीकृत — बैज दें (365 दिन)</button> '
        + '<button class="abtn no" data-bqact="rejopen" data-oid="'+it.orderId+'">❌ अस्वीकृत</button></div>'
        + '<div class="rejbox" id="bqrej-'+it.orderId+'"><textarea id="bqtx-'+it.orderId+'" rows="2" '
        + 'placeholder="अस्वीकृति का कारण (अनिवार्य)। सदस्यता का शुल्क इसी भूमिका से दिया गया हो, तो व्यक्ति ख़ुद चुनेगा: 70% वापसी या सदस्यता रखना। 7-दिन सुधार-खिड़की।"></textarea>'
        + '<button class="abtn no" style="margin-top:6px" data-bqact="reject" data-oid="'+it.orderId+'">कारण के साथ अस्वीकृत करें</button></div>'
        + '<div class="msg" id="bqmsg-'+it.orderId+'"></div>';
        box.appendChild(row);
      });
    }catch(e){
      box.innerHTML='<span class="note" style="color:#B71C1C">सूची नहीं खुली: '+((e&&e.message)||e)+'</span>';
    }
  }
  LAZY["pnl-badgeq"] = loadQueue;

  /* ═══ E1 (काम-7 · 27-Jul): सेवा-भूमिका सत्यापन-क़तार ═══ */
  async function loadSevaQueue(){
    const box=$("sevaqList"), msg=$("sevaqMsg");
    if(!box) return;
    box.innerHTML='<span class="note">क़तार खुल रही है…</span>';
    try{
      const res=await httpsCallable(functions,"listServiceVerifyQueue")({});
      const items=(res&&res.data&&res.data.items)||[];
      /* (27-Jul, Founder-टोक) ईमानदार-पैनल: बटन = सिर्फ़ अपना अधिकार —
         rm/hq_admin = कदम-1 (सत्यापन); 🏁/⛔ अंतिम मुहर सिर्फ़ zm/founder (1-ब)। */
      const scope=String((res&&res.data&&res.data.scope)||"").toLowerCase();
      const canFinal=(scope==="zm"||scope==="founder");
      if(!items.length){ box.innerHTML='<span class="note">आपके दायरे में अभी कोई सेवा-भूमिका आवेदन नहीं।</span>'; return; }
      let h="";
      items.forEach(function(it){
        const vf=it.verify==="verified"?'<span style="color:#1b4d20;font-weight:700">✅ सत्यापित</span>'
               : it.verify==="failed" ?'<span style="color:#B71C1C;font-weight:700">❌ असफल</span>'
               : '<span style="color:#8a5a00;font-weight:700">⏳ सत्यापन बाक़ी</span>';
        const stt=it.status==="rejected"?' · <span style="color:#B71C1C">अस्वीकृत</span>':"";
        h+='<div class="pd" style="border:1px solid #dbe3ee;border-radius:10px;padding:10px;margin:8px 0">'+
           '<b>'+US(it.name)+'</b> · <span>'+esc(cardPub(it.role)||it.role)+'</span>'+(it.orgName?' · '+US(it.orgName):'')+
           '<br>Reg: '+esc(it.regNo)+' · '+GE(it.district||"—")+' / '+GE(it.state||"—")+stt+
           '<br>'+vf+(it.verifyNote?' — '+US(it.verifyNote):'')+
           '<div style="margin-top:6px">'+
           (it.verify!=="verified"
             ? '<button class="abtn ok" data-sevaq="ok" data-reg="'+esc(it.regNo)+'">✅ भौतिक-सत्यापन</button> '+
               '<button class="abtn no" data-sevaq="fail" data-reg="'+esc(it.regNo)+'">❌ असफल</button> '
             : '')+
           (canFinal
             ? '<button class="abtn ok" style="background:#0B1F3A" data-sevaq="approve" data-reg="'+esc(it.regNo)+'">🏁 अंतिम स्वीकृति</button> '+
               '<button class="abtn no" data-sevaq="reject" data-reg="'+esc(it.regNo)+'">⛔ अस्वीकृति</button>'
             : (it.verify==="verified" ? '<span class="note">कदम-1 पूरा — अंतिम मुहर ZM/Founder करेंगे</span>' : ''))+
           '</div></div>';
      });
      box.innerHTML=h;
    }catch(e){
      box.innerHTML='<span class="note" style="color:#B71C1C">'+esc((e&&e.message)||"क़तार नहीं खुली")+'</span>';
    }
  }
  LAZY["pnl-sevaq"] = loadSevaQueue;
  document.addEventListener("click", async function(ev){
    const b=ev.target.closest("[data-sevaq]"); if(!b) return;
    const act=b.getAttribute("data-sevaq"), regNo=b.getAttribute("data-reg");
    const msg=$("sevaqMsg");
    try{
      b.disabled=true;
      if(act==="ok"||act==="fail"){
        const note=prompt(act==="ok"?"टिप्पणी (वैकल्पिक):":"असफल का कारण (अनिवार्य):","")||"";
        if(act==="fail"&&!note.trim()){ if(msg){msg.className="msg err";msg.textContent="असफल पर कारण अनिवार्य है।";} b.disabled=false; return; }
        await httpsCallable(functions,"rmVerifyService")({regNo:regNo, ok:act==="ok", note:note.trim()});
        if(msg){msg.className="msg ok";msg.textContent=(act==="ok"?"✅ सत्यापन दर्ज":"❌ असफल दर्ज")+" — "+regNo;}
      }else if(act==="approve"){
        if(!confirm("अंतिम स्वीकृति दें? (सिर्फ़ उसी राज्य के ZM या Founder से होगी)")){ b.disabled=false; return; }
        await httpsCallable(functions,"approveApplication")({regNo:regNo});
        if(msg){msg.className="msg ok";msg.textContent="🏁 स्वीकृत — "+regNo;}
      }else{
        const reason=prompt("अस्वीकृति का कारण (अनिवार्य):","")||"";
        if(!reason.trim()){ b.disabled=false; return; }
        await httpsCallable(functions,"rejectApplication")({regNo:regNo, reason:reason.trim()});
        if(msg){msg.className="msg ok";msg.textContent="⛔ अस्वीकृत — "+regNo;}
      }
      loadSevaQueue();
    }catch(e){
      if(msg){msg.className="msg err";msg.textContent="नहीं हुआ: "+((e&&e.message)||e);}
    }
    b.disabled=false;
  });

  document.addEventListener("click", async (ev)=>{
    const b=ev.target.closest("[data-bqact]"); if(!b) return;
    const act=b.getAttribute("data-bqact"), oid=b.getAttribute("data-oid");
    if(!act||!oid) return;
    if(act==="rejopen"){ const bx=$("bqrej-"+oid); if(bx) bx.classList.toggle("on"); return; }
    const msg=$("bqmsg-"+oid);
    let reason="";
    if(act==="reject"){
      const tx=$("bqtx-"+oid); reason=String((tx&&tx.value)||"").trim();
      if(!reason){ if(msg){msg.className="msg err";msg.textContent="कारण लिखना अनिवार्य है।";} return; }
    }
    if(act==="approve" && !confirm("इस आवेदक को Verified Badge दें? (365 दिन के लिए सक्रिय होगा)")) return;
    b.disabled=true; if(msg){msg.className="msg";msg.textContent="server पर दर्ज हो रहा है…";}
    try{
      await httpsCallable(functions,"decideBadge")({ orderId:oid, action:(act==="reject"?"reject":"approve"), reason:reason });
      if(msg){msg.className="msg ok";msg.textContent = act==="reject"
        ? "⚠️ अस्वीकृत दर्ज। सदस्यता का शुल्क इसी भूमिका से दिया गया था, तो व्यक्ति ख़ुद चुनेगा: 70% वापसी या सदस्यता रखना। 7-दिन सुधार-खिड़की।"
        : "✅ बैज सक्रिय — 365 दिन।";}
      setTimeout(loadQueue, 900);
    }catch(e){
      b.disabled=false;
      if(msg){msg.className="msg err";msg.textContent="नहीं हुआ: "+((e&&e.message)||e);}
    }
  });
})();


/* ═══════════════════════════════════════════════════════════════
   (काम-9अ · 28-Jul-2026) k9-block — नामांकन-इंजन (server: v9अ functions)।
   केंद्र/वर्कशॉप: pnl-enroll · learner: pnl-myctr। data device पर नहीं —
   सब Firestore (rules v8: अपना ही दिखे) + server-callables।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  function rb(t){ return String(t==null?"":t).replace(/\[/g,"(").replace(/\]/g,")"); }
  function dt(ts){ try{ return ts&&ts.toDate ? ts.toDate().toLocaleDateString("hi-IN") : "—"; }catch(e){ return "—"; } }
  function seatBar(f,se){
    var pct=se?Math.min(100,Math.round(f/se*100)):0, h;
    if(se<=60){ h='<div class="k9seat">';
      for(var i=0;i<se;i++) h+='<span class="k9dot'+(i<f?' f':'')+'"></span>';
      h+='</div>'; }
    else h='<div class="k9bar"><i style="width:'+pct+'%"></i></div>';
    return '<div class="k9seatwrap">'+h+'<div class="k9seatlbl"><b>'+f+'</b> / '+se+' seat भरीं · '+pct+' प्रतिशत</div></div>'; }
  var K9C=null;
  function k9Courses(cb){
    if(K9C){ cb(K9C); return; }
    if(typeof SELF_EMP_COURSES!=="undefined" && window.MG_NAMES
       && typeof ALL_SECTORS!=="undefined" && typeof GOVT_JOBS!=="undefined"
       && typeof GOVT_SCHOLAR_COURSES!=="undefined"){ collect(); cb(K9C); return; }
    /* (30-Jul) courses_data एक-दरवाज़े से — बाक़ी 3 फ़ाइलें पुरानी श्रृंखला से */
    var need=["/assets/mg_names.js","/assets/udyam_data.js","/assets/govt_jobs_embassy.js"], i=0;
    ensureCoursesData(function(){ next(); });
    function next(){
      if(i>=need.length){ collect(); cb(K9C); return; }
      var sc=document.createElement("script"); sc.src=need[i++];
      sc.onload=next; sc.onerror=next;   /* एक फ़ाइल रुके तो बाक़ी चलें */
      document.body.appendChild(sc);
    }
    function collect(){ K9C=[];
      ((typeof ACADEMIC_COURSES!=="undefined")?ACADEMIC_COURSES:[]).forEach(function(c){ c._ac=true; K9C.push(c); });
      ((typeof GOVT_SCHOLAR_COURSES!=="undefined")?GOVT_SCHOLAR_COURSES:[]).forEach(function(c){ c._sc=true; K9C.push(c); });
      [ (typeof SELF_EMP_COURSES!=="undefined")?SELF_EMP_COURSES:[],
        (typeof PRIVATE_JOB_COURSES!=="undefined")?PRIVATE_JOB_COURSES:[],
        (typeof LOCAL_JOB_COURSES!=="undefined")?LOCAL_JOB_COURSES:[],
        (typeof GOVT_JOB_COURSES!=="undefined")?GOVT_JOB_COURSES:[]
      ].forEach(function(L){ (L||[]).forEach(function(c){ K9C.push(c); }); }); }
  }
  function k9Prog(courseId){
    /* device-local प्रगति (v3.2) — url-उपसर्ग से पढ़े-पाठ गिनती ÷ कुल पाठ */
    var c=(K9C||[]).find(function(x){return x.id===courseId;});
    if(!c||!c.url||!c.lessons) return null;
    var d={}; try{ d=JSON.parse(localStorage.getItem("acs_learn_progress")||"{}"); }catch(e){}
    var r=d.read||{}, n=0, k; for(k in r){ if(k.indexOf(c.url)===0) n++; }
    return Math.min(100, Math.round(n/c.lessons*100));
  }
  function call(name, data){ return httpsCallable(functions, name)(data); }
  function isInst(){ return !!(EXT_REG && (EXT_REG.role==="center"||EXT_REG.role==="workshop")); }

  /* ───────── केंद्र/वर्कशॉप — pnl-enroll ───────── */
  var OF_ALL=[], EN_ALL=[], EN_SHOWN=0;
  async function k9LoadInst(){
    var u=auth.currentUser; if(!u||!isInst()) return;
    var qs=await getDocs(query(collection(db,"offerings"), where("centerUid","==",vu(u))));
    OF_ALL=[]; qs.forEach(function(d){ OF_ALL.push(d.data()||{}); });
    var es=await getDocs(query(collection(db,"enrollments"), where("centerUid","==",vu(u))));
    EN_ALL=[]; es.forEach(function(d){ var x=d.data()||{}; x._id=d.id; EN_ALL.push(x); });
    drawOfferings(); drawPending(); EN_SHOWN=0; drawActive(false);
    var sid=$("instShareId");
    if(sid){ sid.textContent=(EXT_REG&&EXT_REG.regNo)||"—";
      var wa=$("instShareWa");
      if(wa){ wa.href="https://wa.me/?text="+encodeURIComponent("मेरे केंद्र से जुड़ने के लिए ACS पर यह ID खोजें: "+((EXT_REG&&EXT_REG.regNo)||"")+" — acslearn.com");
        /* (v6.14.0) पहले हिंदी पता, फिर English पता: भाषा-इंजन इसी क्रम से सही मूल याद रखता है */
        wa.setAttribute("data-href-en","https://wa.me/?text="+encodeURIComponent(DE("मेरे केंद्र से जुड़ने के लिए ACS पर यह ID खोजें: ")+((EXT_REG&&EXT_REG.regNo)||"")+" (acslearn.com)")); ownMsgSync(); }
    }
  }
  function drawOfferings(){
    var box=$("ofList"); if(!box) return;
    if(OF_ALL.length===0){ box.innerHTML='<span class="note">अभी कोई घोषणा नहीं — ऊपर से पहली घोषणा करें।</span>'; return; }
    box.innerHTML="";
    OF_ALL.forEach(function(o){
      var d=document.createElement("div"); d.className="k9off";
      d.innerHTML='<div class="t">'+CN(o.courseId,o.courseName)+' '+
        (o.status==="open"?'<span class="chip appr">खुली</span>':'<span class="chip">बंद</span>')+'</div>'+
        '<div class="m">💰 ₹'+esc(o.feeRupees)+' · ⏳ '+US(rb(o.durationText))+' · 📅 '+TT(esc(o.startDate)+' से '+esc(o.endDate), esc(o.startDate)+' to '+esc(o.endDate))+'</div>'+
        (o.subjects?'<div class="m">📚 विषय: '+US(rb(o.subjects))+'</div>':'')+
        seatBar(o.filledCount||0,o.seats)+
        (o.status==="open"?'<button class="abtn" style="background:#B71C1C;margin-top:8px" data-k9close="'+esc(o.courseId)+'">⛔ घोषणा बंद</button>':'');
      box.appendChild(d);
    });
  }
  function pendRow(e, forInst){
    var who=forInst ? (US(rb(e.studentName))+' · '+esc(e.studentRegNo)) : US(rb(e.centerName));
    var g=e.minor?(e.guardianOk?' 🛡️':' <span style="color:#B71C1C">🛡️ Guardian-दस्तावेज़ नहीं</span>'):'';
    var h='<div class="r1"><span class="nm">'+who+g+'</span> · '+CN(e.courseId,e.courseName)+
      (e.status==="requested"?' <span class="chip">⏳ निवेदन</span>':' <span class="chip">📩 प्रस्ताव</span>')+'</div>';
    var mine=(e.status==="requested")===forInst; /* फ़ैसला दूसरे पक्ष का: requested→केंद्र · offered→विद्यार्थी */
    if(mine) h+='<button class="abtn ok" data-k9acc="'+esc(e._id)+'">✅ स्वीकारें</button> '+
                '<button class="abtn no" data-k9ret="'+esc(e._id)+'">❌ लौटाएँ</button>';
    else h+='<button class="abtn" data-k9wd="'+esc(e._id)+'">↩ वापस लें</button>';
    return h;
  }
  function drawPending(){
    var box=$("enrPendList"); if(!box) return;
    var P=EN_ALL.filter(function(e){return e.status==="requested"||e.status==="offered";});
    if(P.length===0){ box.innerHTML='<span class="note">अभी कोई निवेदन/प्रस्ताव लंबित नहीं।</span>'; return; }
    box.innerHTML="";
    P.forEach(function(e){ var d=document.createElement("div"); d.className="lrow"; d.innerHTML=pendRow(e,true); box.appendChild(d); });
  }
  function feeLines(e){
    var f=e.feeEntries||[]; if(f.length===0) return '<span class="note">कोई फीस-प्रविष्टि नहीं।</span>';
    return f.map(function(x){ return '🧾 '+esc(x.receiptNo)+' · ₹'+esc(x.amountRupees)+' · '+dt(x.at)+(x.note?' · '+US(rb(x.note)):''); }).join("<br>");
  }
  function drawActive(more){
    var box=$("enrActiveList"); if(!box) return;
    var A=EN_ALL.filter(function(e){return e.status==="active";});
    if(A.length===0){ box.innerHTML='<span class="note">अभी कोई active नामांकन नहीं।</span>'; return; }
    if(!more) box.innerHTML="";
    var from=EN_SHOWN, to=Math.min(A.length, from+50); EN_SHOWN=to;   /* scale-नियम: 50-खेप */
    A.slice(from,to).forEach(function(e){
      var d=document.createElement("div"); d.className="lrow";
      var g=e.minor?(e.guardianOk?' 🛡️':''):'';
      d.innerHTML='<div class="r1"><span class="nm">'+US(rb(e.studentName))+g+'</span> · '+esc(e.studentRegNo)+'</div>'+
        '<div class="r2">'+CN(e.courseId,e.courseName)+' · नामांकन: '+dt(e.enrolledAt)+'<br>'+feeLines(e)+'</div>'+
        '<button class="abtn ok" data-k9fee="'+esc(e._id)+'">💰 फीस-दर्ज</button> '+
        '<a class="abtn" style="text-decoration:none" target="_blank" rel="noopener" '+HREF2('https://wa.me/?text='+
        encodeURIComponent("ACS रसीद — "+rb(e.studentName)+" ("+e.studentRegNo+") · "+rb(e.courseName)+" · "+feePlain(e)),
        'https://wa.me/?text='+encodeURIComponent(DE("ACS रसीद — ")+rb(e.studentName)+" ("+e.studentRegNo+") · "+(courseEn(e.courseId,e.courseName)||rb(e.courseName))+" · "+feePlain(e,true)))+'>📲 रसीद WhatsApp</a>';
      box.appendChild(d);
    });
    var old=$("k9More"); if(old) old.remove();
    if(to<A.length){ var mb=document.createElement("button"); mb.className="abtn"; mb.id="k9More";
      mb.textContent="और देखें ("+(A.length-to)+" बाक़ी)"; mb.onclick=function(){ drawActive(true); }; box.appendChild(mb); }
  }
  function feePlain(e, en){ var f=e.feeEntries||[]; if(!f.length) return en ? DE("कोई फीस-प्रविष्टि नहीं") : "कोई फीस-प्रविष्टि नहीं";
    return f.map(function(x){ return x.receiptNo+" ₹"+x.amountRupees; }).join(", "); }

  LAZY["pnl-enroll"]=async function(){
    var box=$("ofList"); if(!box||!isInst()) return;
    box.innerHTML='<span class="note">हिसाब आ रहा है…</span>';
    k9Courses(function(A){
      var cat=$("ofCatSel"), sec=$("ofSecSel"), sel=$("ofCourseSel");
      if(!cat||!sec||!sel||!A) return;
      if(cat._k9) return; cat._k9=true;
      function og(sel,label){ var g=document.createElement("optgroup"); g.label=label; sel.appendChild(g); return g; }
      function opt(par,val,txt,en){ var o=document.createElement("option"); o.value=val; o.textContent=txt; if(en) o.setAttribute("data-tr-en", en); par.appendChild(o); }
      function fillCourses(list){
        sel.innerHTML='<option value="">चुनें…</option>';
        list.forEach(function(c){ opt(sel,c.id,rb(c.name_hi||c.name_en||c.id),c.name_en); });
        var w=$("ofCourseWrap"); if(w) w.style.display=""; }
      function fillSector(mg){
        sel.innerHTML='<option value="">चुनें…</option>';
        var acs=A.filter(function(c){return String(c.mg)===String(mg) && !c._ac;});
        if(acs.length){ var g1=og(sel,"📚 ACS-कोर्स (पाठ बने/बनेंगे)");
          acs.forEach(function(c){ opt(g1,c.id,rb(c.name_hi||c.name_en||c.id),c.name_en); }); }
        var U=(typeof ALL_SECTORS!=="undefined")?ALL_SECTORS:[];
        var uds=U.filter(function(u){return String(u.mg)===String(mg);});
        if(uds.length){ var g2=og(sel,"🏭 उद्यम-सूची ("+uds.length+") — माँग पर कोर्स बनेगा");
          uds.forEach(function(u){ opt(g2,"UDY-"+u.n,rb(u.name),bracketEn(u.name)); }); }
        var w=$("ofCourseWrap"); if(w) w.style.display=""; }
      function fillGovt(){
        sel.innerHTML='<option value="">चुनें…</option>';
        var g0=og(sel,"📚 तैयारी-कोर्स");
        A.filter(function(c){return !c._ac && !c._sc && !c.mg;})
          .forEach(function(c){ opt(g0,c.id,rb(c.name_hi||c.name_en||c.id),c.name_en); });
        var G=(typeof GOVT_JOBS!=="undefined")?GOVT_JOBS:{};
        var g1=og(sel,"🏛️ सरकारी पद — स्थायी ("+((G.permanent||[]).length)+")");
        (G.permanent||[]).forEach(function(j,i){ opt(g1,"GOV-P"+(i+1),rb(j.name)+" — तैयारी",bracketEn(j.name)?bracketEn(j.name)+": preparation":""); });
        var g2=og(sel,"📝 सरकारी पद — संविदा ("+((G.contract||[]).length)+")");
        (G.contract||[]).forEach(function(j,i){ opt(g2,"GOV-C"+(i+1),rb(j.name)+" — तैयारी",bracketEn(j.name)?bracketEn(j.name)+": preparation":""); });
        var g3=og(sel,"🎓 छात्रवृत्ति/प्रवेश-परीक्षा");
        A.filter(function(c){return c._sc;})
          .forEach(function(c){ opt(g3,c.id,rb(c.name_hi||c.name_en||c.id),c.name_en); });
        var w=$("ofCourseWrap"); if(w) w.style.display=""; }
      var NCERT = window.ACADEMIC_SUBJECTS || {};   /* साझा घर — assets/academic_subjects.js (v2.0, 31-Jul) */
      function subBox(){ return $("ofSubBox"); }
      function subjList(cid){   /* नया ढाँचा — courses/hi/index.html के subjectsForClass() जैसा ही तर्क */
        if(cid.indexOf("AC-UG-")===0){ var fac=cid.replace("AC-UG-",""); return (NCERT.ugc&&NCERT.ugc[fac])||[]; }
        var n=parseInt(cid.replace("AC",""),10);
        if(n>=11){ var s=NCERT.senior||{}, out=[];
          if(s.science) out=out.concat(s.science); if(s.commerce) out=out.concat(s.commerce);
          if(s.arts) out=out.concat(s.arts); if(s.skill) out=out.concat(s.skill);
          return out; }
        if(n>=9) return NCERT.secondary||[];
        return NCERT.middle||[];
      }
      function drawSubs(cid){
        var box=subBox(); if(!box) return;
        var L=subjList(cid);
        var h='<label style="font-size:16px;font-weight:700;color:var(--navy);display:block;margin-bottom:6px">विषय चुनें:</label><div class="k9subs">'+
          '<label><input type="checkbox" id="ofSubAll"> ✅ सभी विषय</label>';
        L.forEach(function(sub,i){ h+='<label><input type="checkbox" class="ofSub" value="'+sub+'"> '+sub+'</label>'; });
        h+='</div>'; box.innerHTML=h; box.style.display="";
        var all=$("ofSubAll");
        function paint(){ box.querySelectorAll(".k9subs label").forEach(function(l){
          var c=l.querySelector("input"); l.className=c&&c.checked?"on":""; }); }
        all.onchange=function(){ box.querySelectorAll(".ofSub").forEach(function(c){ c.checked=all.checked; }); paint(); };
        box.querySelectorAll(".ofSub").forEach(function(c){ c.onchange=paint; });
      }
      function wrapShow(id,on){ var w=$(id); if(w) w.style.display=on?"":"none"; }
      cat.onchange=function(){
        wrapShow("ofCourseWrap",false); wrapShow("ofSecWrap",false); sel.value="";
        var sb=subBox(); if(sb){ sb.style.display="none"; sb.innerHTML=""; }
        if(cat.value==="ac"){ fillCourses(A.filter(function(c){return c._ac;})); return; }
        if(cat.value==="gv"){ fillGovt(); return; }
        if(cat.value!=="vo") return;
        if(!sec._k9){ sec._k9=true;
          var M=window.MG_NAMES||{}; var k;
          for(k=1;k<=24;k++){ var m=M[k]||M[String(k)]; if(!m) continue;
            var o=document.createElement("option"); o.value=String(k);
            o.textContent=(m.e||"")+" "+m.n; sec.appendChild(o); }
          }
        wrapShow("ofSecWrap",true);
        sec.onchange=function(){ if(sec.value) fillSector(sec.value); };
      };
      sel.onchange=function(){ var sb=subBox(); if(sb){ sb.style.display="none"; sb.innerHTML=""; }
        if(cat.value==="ac" && /^AC/.test(sel.value)) drawSubs(sel.value); };
      /* अंतिम-तिथि अपने-आप: समय-सीमा (माह/दिन/साल) + प्रारंभ-तिथि */
      function autoEnd(){
        var st=$("ofStart"), en=$("ofEnd"), du=$("ofDur");
        if(!st||!en||!du||!st.value) return;
        var t=du.value, m=t.match(/(\d+)\s*(माह|महीना|महीने|month|months|mah)/i),
            dd=t.match(/(\d+)\s*(दिन|day|days|din)/i),
            yy=t.match(/(\d+)\s*(साल|वर्ष|year|years|sal|varsh)/i);
        var d=new Date(st.value); if(isNaN(d.getTime())) return;
        if(yy) d.setFullYear(d.getFullYear()+parseInt(yy[1],10));
        else if(m) d.setMonth(d.getMonth()+parseInt(m[1],10));
        else if(dd) d.setDate(d.getDate()+parseInt(dd[1],10));
        else return;
        d.setDate(d.getDate()-1);   /* अवधि का आख़िरी दिन */
        en.value=d.toISOString().slice(0,10);
      }
      var stEl=$("ofStart"), duEl=$("ofDur");
      if(stEl) stEl.onchange=autoEnd; if(duEl){ duEl.onchange=autoEnd; duEl.oninput=autoEnd; }
    });
    try{ await k9LoadInst(); }
    catch(e){ box.innerHTML='<span class="note" style="color:#B71C1C">नहीं खुला: '+esc((e&&e.message)||e)+'</span>'; }
  };

  /* ───────── learner — pnl-myctr ───────── */
  var MC_ALL=[];
  async function k9LoadMine(){
    var u=auth.currentUser; if(!u) return;
    var qs=await getDocs(query(collection(db,"enrollments"), where("studentUid","==",vu(u))));
    MC_ALL=[]; qs.forEach(function(d){ var x=d.data()||{}; x._id=d.id; MC_ALL.push(x); });
    var box=$("mcList"); if(!box) return;
    if(MC_ALL.length===0){ box.innerHTML='<span class="note">अभी कोई नामांकन नहीं — ऊपर केंद्र खोजकर निवेदन भेजें।</span>'; return; }
    box.innerHTML="";
    MC_ALL.forEach(function(e){
      var d=document.createElement("div"); d.className="lrow"; var h;
      if(e.status==="requested"||e.status==="offered") h=pendRow(e,false);
      else if(e.status==="active"){
        var pr=k9Prog(e.courseId);
        h='<div class="r1"><span class="nm">'+CN(e.courseId,e.courseName)+'</span> <span class="chip ok">✅ active</span></div>'+
          '<div class="r2">🏫 '+US(rb(e.centerName))+' · नामांकन-तिथि: '+dt(e.enrolledAt)+
          (pr!==null?('<br>📈 प्रगति: '+pr+' प्रतिशत'+(pr>=80?' · <span class="chip ok">🎯 परीक्षा के योग्य</span>':'')):'')+
          '<br>'+feeLines(e)+'</div>';
      } else h='<div class="r1"><span class="nm">'+CN(e.courseId,e.courseName)+'</span> <span class="chip">'+
          (e.status==="returned"?'❌ लौटाया':'↩ वापस लिया')+'</span></div>'+
          (e.returnReason?'<div class="r2">कारण: '+US(rb(e.returnReason))+'</div>':'');
      d.innerHTML=h; box.appendChild(d);
    });
  }
  /* (29-Jul, Founder) 🧭 दरवाज़ा-इंजन: बैज > ₹100-चांस > झलक — पैनल अब अंधा नहीं।
     नियम-मुहर: दोनों हों तो बैज जीते (365-दिन असीमित); unused चांस मरता नहीं —
     record में सुरक्षित, बैज-मियाद बाद काम आए (Founder 29-Jul)। */
  LAZY["pnl-aptitude"]=async function(){
    var box=$("aptGateBox"); if(!box) return;
    var back=encodeURIComponent(location.pathname);
    var u=auth.currentUser;
    function draw(h){ box.innerHTML=h; }
    try{
      var badgeTill=0;
      if(u){
        var qs=await getDocs(query(collection(db,"payments"), where("uid","==",vu(u))));
        qs.forEach(function(d){ var p=d.data()||{};
          if(p.purpose==="badge"&&p.status==="paid"&&p.rmStatus==="approved"){
            var ex=p.badgeExpiresAt&&p.badgeExpiresAt.toMillis?p.badgeExpiresAt.toMillis():0;
            if(ex>Date.now()&&ex>badgeTill) badgeTill=ex; } });
      }
      var chance=false;
      if(u){ try{ var cr=await httpsCallable(functions,"checkAptitudeAttempt")({});
        chance=!!(cr.data&&cr.data.available); }catch(e){} }
      var goBtn='<a class="abtn ok" style="display:inline-block;text-decoration:none" '+HREF2('/aptitude-test.html?back='+back, '/en/aptitude-test.html?back='+back)+'>▶️ नया टेस्ट दें / जारी रखें</a>';
      /* (29-Jul, Founder — रोगी→रिपोर्ट→दवा→दुकान) आख़िरी टेस्ट की रिपोर्ट यहीं:
         ⭐ सेक्टर · 5+ उद्यम + सफलता-संभावना · 📚 कोर्स-कड़ी · 🎬 विशेषज्ञ-video ·
         🧑‍🏫 सलाहकार — पन्ने की पूरी उपयोगिता एक जगह। */
      function reportHTML(){
        var ap={}; try{ ap=JSON.parse(localStorage.getItem("acs_apt_sess_v1")||"{}"); }catch(e){}
        var P=ap.prev;
        if(!P||!P.udy||!P.udy.length)
          return '<div class="pd">अभी आपकी कोई रिपोर्ट नहीं बनी — नीचे से टेस्ट दीजिए, रिपोर्ट यहीं दिखेगी।</div>';
        var h='<div class="pd"><b>📊 आपकी रिपोर्ट ('+new Date(P.at).toLocaleDateString("hi-IN")+')</b></div>'+
          '<div class="pd">⭐ आपका मन इन क्षेत्रों में लगता है: '+P.mg.map(function(m){return '<span class="chip appr">'+TT(esc(m), mgEn(m))+'</span>';}).join(' ')+'</div>'+
          '<div class="pd"><b>🏭 इन कामों में आगे बढ़ सकते हैं:</b></div>';
        P.udy.slice(0,6).forEach(function(u2,i){
          var sLine=(typeof u2.s==="number")
            ? (u2.s>=4?"मन बहुत गहरा लगा — शुरुआत के लिए सबसे अच्छा":(u2.s>=2?"मन अच्छा लगा — सफल होने की अच्छी उम्मीद":"मन लगा — आज़माने लायक़"))
            : "आपकी रुचि यहाँ दिखी";
          h+='<div class="lrow"><div class="r1"><span class="nm">'+(i+1)+'. '+TT(esc(u2.nm), parenEn(u2.nm))+'</span></div>'+
            '<div class="r2">💡 '+sLine+' <span class="note">(यह अनुमान है)</span></div>'+
            (u2.c?'<a class="abtn ok" style="text-decoration:none" href="'+esc(u2.c)+'">📚 कोर्स पढ़ें</a> ':'')+
            '<a class="abtn" style="text-decoration:none" target="_blank" rel="noopener" '+HREF2('https://www.youtube.com/results?search_query='+
            encodeURIComponent(u2.nm+" expert documentary"), 'https://www.youtube.com/results?search_query='+encodeURIComponent((parenEn(u2.nm)||u2.nm)+" expert documentary"))+'>🎬 दुनिया के उस्ताद देखें</a></div>';
        });
        h+='<div class="pd">🧑‍🏫 राह पर बात करनी हो — <a href="/hi/salah.html" style="font-weight:800">सलाहकार-पन्ना खोलें</a></div>';
        return h;
      }
      if(badgeTill){
        draw('<div class="pd"><b>🏅 आपका बैज चालू है ('+new Date(badgeTill).toLocaleDateString("hi-IN")+' तक)</b> — पूरा अभिरुचि-परीक्षण 365 दिन, जितनी बार चाहें, मुफ़्त।</div>'+
          reportHTML()+goBtn+
          '<div class="note">📜 छपने-योग्य अभिरुचि-रिपोर्ट PDF ₹125 में — मर्ज़ी हो तो लें; नतीजा वैसे भी मुफ़्त दिखता है।</div>');
        return;
      }
      if(chance){
        draw('<div class="pd"><b>🎫 आपका ₹100 वाला 1 मौक़ा तैयार है</b> — पूरा अभिरुचि-परीक्षण खुला।</div>'+reportHTML()+goBtn);
        return;
      }
      draw(reportHTML()+
        '<div class="pd">🎁 पहले मुफ़्त झलक लीजिए — 24 आसान प्रश्न, बीच में कहानियाँ।</div>'+
        '<a class="abtn ok" style="background:var(--blue);display:inline-block;text-decoration:none" '+HREF2('/aptitude-test.html?back='+back, '/en/aptitude-test.html?back='+back)+'>🧭 मुफ़्त झलक दें</a>'+
        '<div class="note">🏅 सक्रिय Golden Pass पर पूरा अभिरुचि-परीक्षण साल-भर मुफ़्त · बिना Pass ₹100 प्रति प्रयास · छपने-योग्य रिपोर्ट-PDF ₹125 — आपकी मर्ज़ी।</div>');
    }catch(e){
      draw('<span class="note" style="color:#B71C1C">स्थिति नहीं खुली: '+esc((e&&e.message)||e)+'</span>');
    }
  };
  LAZY["pnl-myctr"]=async function(){
    var box=$("mcList"); if(!box) return;
    box.innerHTML='<span class="note">सूची आ रही है…</span>';
    k9Courses(function(){});   /* प्रगति-% के लिए पहले से गरम */
    try{ await k9LoadMine(); }
    catch(e){ box.innerHTML='<span class="note" style="color:#B71C1C">नहीं खुली: '+esc((e&&e.message)||e)+'</span>'; }
  };

  /* ───────── बटन-तार (एक साझा click-सुनना) ───────── */
  document.addEventListener("click", async function(ev){
    var b=ev.target.closest("[data-k9close],[data-k9acc],[data-k9ret],[data-k9wd],[data-k9fee],#ofDeclare,#addStuFind,#mcFindBtn,#instShareCopy,[data-k9off],[data-k9req]");
    if(!b) return;
    var msg=$("enrMsg")||$("mcMsg")||$("ofMsg");
    function say(ok,t){ if(msg){ msg.className="msg "+(ok?"ok":"err"); msg.textContent=t; } }
    try{
      if(b.id==="ofDeclare"){
        b.disabled=true;
        var subs=[]; document.querySelectorAll("#ofSubBox .ofSub:checked").forEach(function(c){ subs.push(c.value); });
        var allS=$("ofSubAll");
        var r=await call("declareOffering",{ courseId:$("ofCourseSel").value, feeRupees:Number($("ofFee").value),
          durationText:$("ofDur").value, seats:Number($("ofSeats").value),
          startDate:$("ofStart").value, endDate:$("ofEnd").value,
          subjectsText:(allS&&allS.checked)?"सभी NCERT-विषय":subs.join(", ") });
        b.disabled=false; var m1=$("ofMsg"); if(m1){m1.className="msg ok";m1.textContent="📣 घोषणा दर्ज — "+r.data.offeringId;}
        await k9LoadInst(); return;
      }
      if(b.hasAttribute("data-k9close")){
        if(!confirm("घोषणा बंद करें? नए नामांकन रुक जाएँगे — active अछूते रहेंगे।")) return;
        await call("closeOffering",{ courseId:b.getAttribute("data-k9close") }); await k9LoadInst(); return;
      }
      if(b.id==="addStuFind"){
        b.disabled=true;
        var card=$("addStuCard"); if(card) card.innerHTML='<span class="note">खोज रहे…</span>';
        var res=await call("lookupStudent",{ regNo:$("addStuReg").value.trim() });
        b.disabled=false; var d=res.data;
        var opts=OF_ALL.filter(function(o){return o.status==="open";})
          .map(function(o){return '<option value="'+esc(o.courseId)+'"'+CNA(o.courseId,o.courseName)+'>'+esc(rb(o.courseName))+'</option>';}).join("");
        if(card) card.innerHTML='<div class="lrow"><div class="r1"><span class="nm">'+US(rb(d.name))+'</span> · '+esc(d.regNo)+
          (d.minor?' 🛡️ (नाबालिग)':'')+'</div>'+
          (opts?('<select id="addStuCourse">'+opts+'</select> <button class="abtn ok" data-k9off="'+esc(d.regNo)+'">📩 प्रस्ताव भेजें</button>')
               :'<span class="note">पहले ऊपर कोई कोर्स घोषित करें।</span>')+'</div>';
        return;
      }
      if(b.hasAttribute("data-k9off")){
        b.disabled=true;
        await call("offerEnrollment",{ studentRegNo:b.getAttribute("data-k9off"), courseId:$("addStuCourse").value });
        say(true,"📩 प्रस्ताव गया — विद्यार्थी की हाँ पर active होगा।");
        var c2=$("addStuCard"); if(c2) c2.innerHTML=""; await k9LoadInst(); return;
      }
      if(b.id==="mcFindBtn"){
        b.disabled=true;
        var cc=$("mcCtrCard"); if(cc) cc.innerHTML='<span class="note">खोज रहे…</span>';
        var cr=await call("lookupCenter",{ regNo:$("mcCtrReg").value.trim() });
        b.disabled=false; var C=cr.data;
        var rows=(C.offerings||[]).map(function(o){
          var full=(o.filledCount||0)>=o.seats;
          return '<div class="k9off"><div class="t">'+CN(o.courseId,o.courseName)+'</div>'+
            '<div class="m">💰 ₹'+esc(o.feeRupees)+' · ⏳ '+US(rb(o.durationText))+' · 📅 '+TT(esc(o.startDate)+' से '+esc(o.endDate), esc(o.startDate)+' to '+esc(o.endDate))+'</div>'+
            (o.subjects?'<div class="m">📚 विषय: '+US(rb(o.subjects))+'</div>':'')+
            seatBar(o.filledCount||0,o.seats)+
            (full?'<span class="chip">seat भर गईं</span>'
                 :'<button class="abtn ok" data-k9req="'+esc(o.courseId)+'" data-ctr="'+esc(C.regNo)+'">✉️ निवेदन भेजें</button>')+'</div>';
        }).join("");
        if(cc) cc.innerHTML='<div class="lrow"><div class="r1"><span class="nm">'+US(rb(C.name))+'</span> · '+esc(C.regNo)+
          '</div><div class="r2">'+GE(rb(C.district||"—"))+' / '+GE(rb(C.state||"—"))+'</div></div>'+
          (rows||'<span class="note">इस केंद्र की कोई खुली कोर्स-घोषणा नहीं।</span>');
        return;
      }
      if(b.hasAttribute("data-k9req")){
        b.disabled=true;
        await call("requestEnrollment",{ centerRegNo:b.getAttribute("data-ctr"), courseId:b.getAttribute("data-k9req") });
        say(true,"✉️ निवेदन गया — केंद्र की हाँ पर active होगा।"); await k9LoadMine(); return;
      }
      if(b.hasAttribute("data-k9acc")){
        b.disabled=true;
        await call("acceptEnrollment",{ enrollId:b.getAttribute("data-k9acc") });
        say(true,"✅ नामांकन active — seat दर्ज।");
        if(isInst()) await k9LoadInst(); else await k9LoadMine(); return;
      }
      if(b.hasAttribute("data-k9ret")){
        var why=prompt("लौटाने का कारण लिखें (ज़रूरी):"); if(!why) return;
        await call("declineOrWithdraw",{ enrollId:b.getAttribute("data-k9ret"), reason:why });
        if(isInst()) await k9LoadInst(); else await k9LoadMine(); return;
      }
      if(b.hasAttribute("data-k9wd")){
        if(!confirm("अपना निवेदन/प्रस्ताव वापस लें?")) return;
        await call("declineOrWithdraw",{ enrollId:b.getAttribute("data-k9wd") });
        if(isInst()) await k9LoadInst(); else await k9LoadMine(); return;
      }
      if(b.hasAttribute("data-k9fee")){
        var amt=prompt("रक़म (₹) लिखें:"); if(!amt) return;
        var nt=prompt("नोट (जैसे: पहली किस्त) — ख़ाली भी चलेगा:")||"";
        var fr=await call("recordFee",{ enrollId:b.getAttribute("data-k9fee"), amountRupees:Number(amt), note:nt });
        say(true,"🧾 फीस दर्ज — रसीद "+fr.data.receiptNo); await k9LoadInst(); return;
      }
      if(b.id==="instShareCopy"){
        try{ await navigator.clipboard.writeText((EXT_REG&&EXT_REG.regNo)||""); say(true,"📋 ID copy हुई।"); }
        catch(e){ say(false,"copy नहीं हुई — ID हाथ से लिखें।"); }
        return;
      }
    }catch(e){
      b.disabled=false;
      say(false,"नहीं हुआ: "+((e&&e.message)||e));
    }
  });

  /* ───── 🪪 परिचय-पत्र designer (device-local — फ़ोटो कहीं नहीं जाती) ───── */
  var ID_IMG=null;
  function rr(x,px,py,pw,ph,r){ x.beginPath(); x.moveTo(px+r,py); x.arcTo(px+pw,py,px+pw,py+ph,r);
    x.arcTo(px+pw,py+ph,px,py+ph,r); x.arcTo(px,py+ph,px,py,r); x.arcTo(px,py,px+pw,py,r); x.closePath(); }
  function idDraw(){
    var cv=$("idCanvas"); if(!cv) return;
    var x=cv.getContext("2d"), W=cv.width, H=cv.height; try{ x.direction="ltr"; }catch(e){}
    var name=($("idName")&&$("idName").value.trim())||DT("नाम");   /* (v6.14.0, पैनल-4) पक्के शब्द पैनल की भाषा में (DT) */
    var role=($("idRole")&&$("idRole").value.trim())||"";
    var no=($("idNo")&&$("idNo").value.trim())||"";
    var isStu=($("idWho")&&$("idWho").value==="student");
    var inst=rb((EXT_REG&&((EXT_REG.formFields&&(EXT_REG.formFields.org_name||EXT_REG.formFields.center_name||EXT_REG.formFields.workshop_name))||EXT_REG.name_local))||DT("ACS केंद्र"));   /* (v6.36) registration "org_name" लिखता है */
    x.clearRect(0,0,W,H);
    /* कार्ड — गोल-कोना, हल्की छाया-पट्टी */
    rr(x,6,6,W-12,H-12,34); x.fillStyle="#0B1F3A"; x.fill();
    /* सजावट: दाएँ-ऊपर सोने की बड़ी चाप + हरी पतली चाप */
    x.save(); rr(x,6,6,W-12,H-12,34); x.clip();
    x.beginPath(); x.arc(W-40,10,190,0,7); x.strokeStyle="rgba(249,168,37,.28)"; x.lineWidth=46; x.stroke();
    x.beginPath(); x.arc(W-40,10,255,0,7); x.strokeStyle="rgba(46,125,50,.30)"; x.lineWidth=16; x.stroke();
    /* watermark */
    x.save(); x.translate(W/2,H/2); x.rotate(-0.32);
    x.font="800 150px sans-serif"; x.fillStyle="rgba(245,247,250,.05)"; x.textAlign="center";
    x.fillText("ACS™",0,50); x.restore();
    /* ऊपर तिरंगा-रेखा */
    var g=x.createLinearGradient(0,0,W,0); g.addColorStop(0,"#F9A825"); g.addColorStop(.5,"#F5F7FA"); g.addColorStop(1,"#2E7D32");
    x.fillStyle=g; x.fillRect(6,6,W-12,12);
    /* header — brand */
    x.fillStyle="#F5F7FA"; x.textAlign="left"; x.font="800 30px 'Noto Sans Devanagari',sans-serif";
    x.fillText(DT("अप्लाइड कंप्यूटर स्कूल®"),44,62);
    x.fillStyle="#9fb3cc"; x.font="700 19px sans-serif"; x.fillText("acslearn.com",44,90);
    /* बड़ी पहचान-पट्टी: किसका कार्ड */
    x.fillStyle="#F9A825"; rr(x,W-268,34,224,44,22); x.fill();
    x.fillStyle="#0B1F3A"; x.font="800 22px 'Noto Sans Devanagari',sans-serif"; x.textAlign="center";
    x.fillText(DT(isStu?"🎓 विद्यार्थी परिचय-पत्र":"👨‍🏫 Staff परिचय-पत्र"), W-156, 64); x.textAlign="left";
    /* फ़ोटो — गोल चौखट + gradient-ring (DP-नीति) */
    var pcx=150, pcy=300, prd=104;
    var rg=x.createLinearGradient(pcx-prd,pcy-prd,pcx+prd,pcy+prd);
    rg.addColorStop(0,"#F9A825"); rg.addColorStop(.55,"#2E7D32"); rg.addColorStop(1,"#1565C0");
    x.beginPath(); x.arc(pcx,pcy,prd+9,0,7); x.fillStyle=rg; x.fill();
    x.beginPath(); x.arc(pcx,pcy,prd,0,7); x.fillStyle="#F5F7FA"; x.fill();
    x.save(); x.beginPath(); x.arc(pcx,pcy,prd,0,7); x.clip();
    if(ID_IMG){ var r0=Math.max((prd*2)/ID_IMG.width,(prd*2)/ID_IMG.height),
        sw=(prd*2)/r0, sh=(prd*2)/r0*0+ (prd*2)/r0, sx=(ID_IMG.width-sw)/2, sy=(ID_IMG.height-sh)/2;
      x.drawImage(ID_IMG,sx,sy,sw,sh,pcx-prd,pcy-prd,prd*2,prd*2); }
    else{ x.fillStyle="#9fb3cc"; x.font="800 120px sans-serif"; x.textAlign="center";
      x.fillText((name[0]||"A"),pcx,pcy+42); x.textAlign="left"; }
    x.restore();
    /* ब्योरा */
    var tx=300, ty=210;
    x.fillStyle="#F5F7FA"; x.font="800 44px 'Noto Sans Devanagari',sans-serif";
    x.fillText(name.slice(0,18),tx,ty);
    if(role){ x.fillStyle="#F9A825"; x.font="700 27px 'Noto Sans Devanagari',sans-serif";
      x.fillText((isStu?"📚 ":"🧑‍💼 ")+role.slice(0,28),tx,ty+46); }
    x.fillStyle="#cdd9ea"; x.font="700 25px monospace";
    if(no) x.fillText("🪪 "+no,tx,ty+96);
    /* केंद्र-पंक्ति — Founder-आदेश: केंद्र का नाम साफ़ दिखे */
    x.fillStyle="#F5F7FA"; x.font="700 24px 'Noto Sans Devanagari',sans-serif";
    x.fillText("🏫 "+inst.slice(0,30),tx,ty+146);
    x.fillStyle="#9fb3cc"; x.font="700 21px 'Noto Sans Devanagari',sans-serif";
    x.fillText(DT("📅 वैध: जारी-तिथि से 365 दिन"),tx,ty+188);
    /* नीचे सुनहरी पट्टी */
    x.fillStyle="#F9A825"; x.fillRect(6,H-58,W-12,52);
    x.fillStyle="#0B1F3A"; x.font="800 22px 'Noto Sans Devanagari',sans-serif"; x.textAlign="center";
    x.fillText("From Village to World 🌍 · "+inst.slice(0,26), W/2, H-24); x.textAlign="left";
    var out=$("idPrev"), sv=$("idSave");
    if(out){ out.src=cv.toDataURL("image/png"); out.style.display=""; }
    if(sv){ sv.href=cv.toDataURL("image/png"); sv.style.display="inline-block"; }
    ID_DRAWN=true;
  }
  /* (v6.14.0, पैनल-4) भाषा बदले और कार्ड बन चुका हो, तो कार्ड नई भाषा में दोबारा बने (पुरानी भाषा का चित्र न बचे) */
  var ID_DRAWN=false;
  document.addEventListener("acs-panel-lang", function(){ if(ID_DRAWN){ try{ idDraw(); }catch(e){} } });
  LAZY["pnl-idcard"]=function(){
    var who=$("idWho"); if(!who||who._k9) return; who._k9=true;
    who.onchange=function(){
      var w=$("idStuWrap"); if(!w) return;
      if(who.value==="student"){
        w.style.display="";
        var ss=$("idStuSel"); if(ss && ss.options.length<=1){
          EN_ALL.filter(function(e){return e.status==="active";}).forEach(function(e){
            var o=document.createElement("option"); o.value=e._id;
            o.textContent=rb(e.studentName)+" · "+e.studentRegNo; o.setAttribute("data-i18n-skip",""); ss.appendChild(o); });
          ss.onchange=function(){
            var e=EN_ALL.find(function(z){return z._id===ss.value;}); if(!e) return;
            $("idName").value=rb(e.studentName); $("idNo").value=e.studentRegNo;
            $("idRole").value=((docEn()&&nameOwn(courseEn(e.courseId,e.courseName)))||rb(e.courseName)).slice(0,26); };   /* (v6.14.0) English पैनल में कोर्स का English नाम */
        }
      } else w.style.display="none";
    };
    var ph=$("idPhoto");
    if(ph) ph.onchange=function(){
      var f=ph.files&&ph.files[0]; if(!f) return;
      var img=new Image(); img.onload=function(){ ID_IMG=img; };
      img.src=URL.createObjectURL(f);
    };
    var mk=$("idMake"); if(mk) mk.onclick=function(){ try{ idDraw(); }catch(e){
      var m=$("idMsg"); if(m){m.className="msg err";m.textContent="कार्ड नहीं बना: "+((e&&e.message)||e);} } };
  };
})(); /* k9-block end */

/* ═══════════════════════════════════════════════════════════════
   (K-1b · 17-Nov-2026) k1-block: कक्षा-परत के पर्दे (server: class_server.js v1.2)।
   केंद्र/वर्कशॉप: pnl-class (बैच तय करना, बैच सौंपना, समय, माफ़ी) ·
   शिक्षक/उस्ताद: pnl-myclass (हाँ/ना, विद्यार्थी-सूची, 15 दिन की सूचना, रोक) ·
   विद्यार्थी: pnl-myctr के भीतर mcClass (शिक्षक का नाम और समय)।
   data सिर्फ़ server-callables से; browser कुछ सीधे नहीं पढ़ता, कुछ नहीं लिखता।
   हर हिंदी टुकड़ा अपने अलग <span> में: भाषा-इंजन उसे पूरा मिलाकर बदलता है।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  function call(name, data){ return httpsCallable(functions, name)(data); }
  function S(t){ return '<span>'+t+'</span>'; }
  function rb(t){ return String(t==null?"":t).replace(/\[/g,"(").replace(/\]/g,")"); }
  function dms(m){ try{ return m ? new Date(m).toLocaleDateString("hi-IN") : "—"; }catch(e){ return "—"; } }
  var DAYS=["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"];
  function when(c){
    return (c.days||[]).map(function(d){ return S(DAYS[d]||""); }).join(", ")+' · '+
      esc(c.from)+' - '+esc(c.to); }   /* समय का जोड़ा हर भाषा में एक-सा (16:00 - 17:30): कोई शब्द नहीं, तो अनुवाद भी नहीं चाहिए */
  function isInst(){ return !!(EXT_REG && (EXT_REG.role==="center"||EXT_REG.role==="workshop")); }
  function isWs(){ return !!(EXT_REG && EXT_REG.role==="workshop"); }
  function chip(c){
    if(c.status==="offered") return ' <span class="chip prov">📩 प्रस्ताव</span>';
    if(c.status==="notice")  return ' <span class="chip rej">⏳ सूचना पर</span>';
    if(c.status==="active")  return ' <span class="chip appr">✅ चालू</span>';
    return ''; }
  function btn(act, label, extra, cls){ return '<button class="abtn k1b '+(cls||'k1n')+'" data-k1="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function red(act, label, extra){ return '<button class="abtn k1b no" data-k1="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  var CL=null, FORM=null, ROS={};
  /* (design D-1) कक्षा के पाँच खाने: एक बार में एक ही खुलता है। हाज़िरी और काम में लिखी हुई बात खाना बदलने पर भी याद रहती है। */
  var TAB={};
  async function tabGo(id, act){
    if(TAB[id]===act){ delete TAB[id]; return; }
    if(act==="ros") ROS[id]=(await call("classRoster",{ classId:id })).data;
    else if(act==="att"){ if(!ATT[id]) await attLoad(id); }
    else if(act==="wk"){ if(!WK[id]) await wkLoad(id); }
    else if(act==="pg") await pgLoad(id);
    else if(act==="nt") await ntLoad(id);
    TAB[id]=act;
  }
  function say(ok,t){ var m=$("clsMsg")||$("myClsMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.textContent=t; } }

  /* दिन और समय का छोटा फ़ॉर्म: बैच सौंपते समय (give) और समय बदलते समय (time) */
  function formHtml(){
    var give=FORM.mode==="give", h='<div class="k9grid" style="margin-top:10px">';
    if(give) h+='<div class="k9f"><label>'+(isWs()?'उस्ताद की ACS-ID':'शिक्षक की ACS-ID')+'</label>'+
      '<input id="k1Reg" type="text" placeholder="'+(isWs()?'ACS-US-2026-XXXXXX':'ACS-TE-2026-XXXXXX')+'" value="'+esc(FORM.reg||"")+'"></div>'+
      '<div class="k9f"><label>&nbsp;</label>'+btn("find","🔎 खोजें")+'</div>'+
      '<div class="k9full" id="k1Who">'+(FORM.who||"")+'</div>';
    h+='<div class="k9full"><b>'+S("कक्षा के दिन:")+'</b><br>';
    DAYS.forEach(function(n,i){ h+='<label style="display:inline-block;margin:4px 12px 4px 0;font-size:17px">'+
      '<input type="checkbox" class="k1day" value="'+i+'"'+((FORM.days||[]).indexOf(i)>-1?' checked':'')+'> '+S(n)+'</label>'; });
    h+='</div><div class="k9f"><label>शुरू होने का समय</label><input id="k1From" type="time" value="'+esc(FORM.from||"")+'"></div>'+
      '<div class="k9f"><label>ख़त्म होने का समय</label><input id="k1To" type="time" value="'+esc(FORM.to||"")+'"></div>'+
      '<div class="k9f"><label>&nbsp;</label>'+btn("send", give?"📩 प्रस्ताव भेजें":"🕒 नया समय भेजें", "", "ok")+obtn("cancel","✖ बंद करें")+'</div></div>';
    return h;
  }
  function keepForm(){
    if(!FORM) return;
    var r=$("k1Reg"); if(r) FORM.reg=r.value.trim();
    var f=$("k1From"), t=$("k1To"); if(f) FORM.from=f.value; if(t) FORM.to=t.value;
    var d=[]; document.querySelectorAll(".k1day:checked").forEach(function(x){ d.push(Number(x.value)); }); FORM.days=d;
  }
  function rosHtml(id){
    var r=ROS[id]; if(!r) return "";
    var h='<div class="r2" style="margin-top:8px">'+S("कुल विद्यार्थी:")+' <b>'+r.total+'</b>'+(r.waiting?' · '+S("इंतज़ार में:")+' <b>'+r.waiting+'</b>':'')+'</div>';
    if(!r.students.length) h+='<div class="r2">'+S("इस बैच में अभी कोई विद्यार्थी नहीं।")+'</div>';
    r.students.forEach(function(s,i){
      h+='<div class="r2">'+(i+1)+'. '+US(rb(s.name))+' · '+esc(s.regNo)+
        (s.minor?(s.guardianOk?' 🛡️':' <span style="color:#B71C1C">🛡️ Guardian-दस्तावेज़ नहीं</span>'):'')+'</div>'; });
    return h;
  }
  /* ───────── (K-3b · 18-Nov-2026) हाज़िरी ─────────
     शिक्षक/उस्ताद: आज या पिछले 3 दिन की हाज़िरी लगाए या सुधारे (हर विद्यार्थी: उपस्थित, अनुपस्थित या छुट्टी)।
     केंद्र/वर्कशॉप: सिर्फ़ देखे। विद्यार्थी: सिर्फ़ अपनी (mcClass में)। server: class_server.js v1.5 */
  var ATT={}, MYATT=null, AM={ P:"उपस्थित", A:"अनुपस्थित", L:"छुट्टी" };
  function dd(d){ var p=String(d||"").split("-"); return p.length===3 ? p[2]+"/"+p[1]+"/"+p[0] : "—"; }
  function pc(v){ return (v===null||v===undefined) ? "—" : v+"%"; }
  function attDays(d){ var out=[], t=Date.parse(d.today+"T00:00:00Z"), f=Date.parse(d.firstOpen+"T00:00:00Z");
    for(var x=t; x>=f && out.length<8; x-=86400000) out.push(new Date(x).toISOString().slice(0,10)); return out; }
  async function attLoad(id, date){
    var r=(await call("listAttendance", date?{ classId:id, date:date }:{ classId:id })).data||{};
    ATT[id]={ data:r, date:r.date||r.today, marks:Object.assign({}, r.dayMarks||{}), saved:!!r.dayMarks }; }
  function attHtml(id, side){
    var a=ATT[id]; if(!a) return "";
    var d=a.data, I=' data-id="'+esc(id)+'"', L=d.students||[];
    var h='<div class="k1att"><div class="r2"><b>'+S("📋 हाज़िरी")+'</b> · '+S("हाज़िरी के कुल दिन:")+' <b>'+(d.daysHeld||0)+'</b>'+
      (d.lastDate?' · '+S("आख़िरी हाज़िरी:")+' <b>'+dd(d.lastDate)+'</b>':'')+'</div>';
    if(!L.length){ return h+'<div class="r2">'+S("इस बैच में अभी कोई विद्यार्थी नहीं।")+'</div></div>'; }
    if(side==="teacher" && d.canMark){
      h+='<div class="r2">'+S("किस दिन की हाज़िरी:")+'</div><div>'+attDays(d).map(function(x){
        return '<button type="button" class="k1d'+(x===a.date?' on':'')+'" data-k1="attday"'+I+' data-d="'+x+'">'+dd(x)+'</button>'; }).join(" ")+'</div>'+
        '<div class="r2">'+S(a.saved?"इस दिन की हाज़िरी लग चुकी है। नीचे से सुधार सकते हैं।":"इस दिन की हाज़िरी अभी नहीं लगी।")+'</div>'+
        '<div>'+obtn("attall","✅ सब उपस्थित",I)+'</div>';
      L.forEach(function(s,i){
        h+='<div class="k1ar"><div class="r2">'+(i+1)+'. '+US(rb(s.name))+' · '+esc(s.regNo)+'</div><div class="k1seg">'+["P","A","L"].map(function(v){
          return '<button type="button" class="k1m k1m'+v+(a.marks[s.regNo]===v?' on':'')+'" data-k1="attm"'+I+' data-r="'+esc(s.regNo)+'" data-v="'+v+'">'+AM[v]+'</button>'; }).join(" ")+'</div></div>'; });
      h+='<div>'+btn("attsave","✔ हाज़िरी सहेजें",I,"ok")+'</div>';
    }
    h+='<div class="r2" style="margin-top:10px"><b>'+S("अब तक का हिसाब:")+'</b></div>';
    L.forEach(function(s,i){
      h+='<div class="r2">'+(i+1)+'. '+US(rb(s.name))+' · '+esc(s.regNo)+'<br>'+S("उपस्थित")+' <b>'+s.present+'</b> · '+S("अनुपस्थित")+' <b>'+s.absent+'</b> · '+
        S("छुट्टी")+' <b>'+s.leave+'</b> · <b>'+pc(s.pct)+'</b></div>'; });
    return h+'</div>';
  }
  /* विद्यार्थी की अपनी हाज़िरी: एक कोर्स की पंक्ति */
  function myAttHtml(offeringId){
    if(!MYATT) return "";
    var m=null; MYATT.forEach(function(x){ if(x.offeringId===offeringId) m=x; }); if(!m) return "";
    if(!m.days) return '<div class="r2">📋 '+S("अभी कोई हाज़िरी दर्ज नहीं।")+'</div>';
    var IC={ P:"✅", A:"❌", L:"🌙" };
    return '<div class="r2">📋 '+S("हाज़िरी के कुल दिन:")+' <b>'+m.days+'</b> · '+S("उपस्थित")+' <b>'+m.present+'</b> · '+S("अनुपस्थित")+' <b>'+m.absent+'</b> · '+
      S("छुट्टी")+' <b>'+m.leave+'</b> · <b>'+pc(m.pct)+'</b></div><div class="r2">'+
      (m.last||[]).map(function(x){ return '<span class="k1c">'+dd(x.date).slice(0,5)+' '+(IC[x.mark]||"")+'</span>'; }).join(" ")+'</div>';
  }
  /* ───────── (K-4b · 18-Nov-2026) काम व अंक ─────────
     शिक्षक/उस्ताद: काम दे (नाम, ब्योरा, आख़िरी तारीख़, पूरे अंक) और हर विद्यार्थी का नतीजा लिखे (जमा + अंक, नहीं किया, दोबारा)।
     केंद्र/वर्कशॉप: सिर्फ़ देखे। विद्यार्थी: सिर्फ़ अपना (mcClass में)। कक्षा offline है: यहाँ कुछ upload नहीं होता। server: class_server.js v1.6 */
  var WK={}, MYWORK=null, WS={ S:"जमा", N:"नहीं किया", R:"दोबारा" }, WC={ S:"k1mP", N:"k1mA", R:"k1mL" };
  async function wkLoad(id){ var old=WK[id]||{}; WK[id]={ data:(await call("listWork",{ classId:id })).data||{}, form:null, open:old.open||null, edits:old.edits||{} }; }
  function wkKeep(id){
    var k=WK[id]; if(!k) return;
    if(k.form){ var a=$("k1WTitle"), b=$("k1WDet"), c=$("k1WDue"), d=$("k1WMax"); if(a) k.form.title=a.value; if(b) k.form.details=b.value; if(c) k.form.due=c.value; if(d) k.form.max=d.value; }
    document.querySelectorAll('.k1wm[data-id="'+id+'"]').forEach(function(x){ var e=k.edits[x.getAttribute("data-r")]; if(e) e.marks=x.value; });
    document.querySelectorAll('.k1wr[data-id="'+id+'"]').forEach(function(x){ var e=k.edits[x.getAttribute("data-r")]; if(e) e.remark=x.value; });
  }
  function wkHtml(id, side){
    var k=WK[id]; if(!k) return "";
    var d=k.data, I=' data-id="'+esc(id)+'"', L=d.students||[], works=d.works||[], can=(side==="teacher"&&d.canMark), nm={};
    L.forEach(function(x){ nm[x.regNo]=x.name; });
    var h='<div class="k1att"><div class="r2"><b>'+S("📝 काम व अंक")+'</b> · '+S("दिए गए काम:")+' <b>'+works.length+'</b></div>';
    if(can){
      if(k.form) h+='<div class="k9grid" style="margin-top:8px"><div class="k9f" style="grid-column:1/-1"><label>काम का नाम</label><input id="k1WTitle" type="text" maxlength="100" value="'+esc(k.form.title||"")+'"></div>'+
        '<div class="k9f" style="grid-column:1/-1"><label>ब्योरा (चाहें तो)</label><input id="k1WDet" type="text" maxlength="500" value="'+esc(k.form.details||"")+'"></div>'+
        '<div class="k9f"><label>आख़िरी तारीख़</label><input id="k1WDue" type="date" value="'+esc(k.form.due||"")+'"></div>'+
        '<div class="k9f"><label>पूरे अंक (1 से 100)</label><input id="k1WMax" type="number" min="1" max="100" value="'+esc(k.form.max||"")+'"></div>'+
        '<div class="k9full">'+btn("wksave","✔ काम दें",I,"ok")+btn("wkcancel","✖ बंद करें",I)+'</div></div>';
      else h+='<div>'+btn("wknew","➕ नया काम दें",I)+'</div>';
    }
    if(!works.length) h+='<div class="r2">'+S("अभी कोई काम नहीं दिया गया।")+'</div>';
    works.forEach(function(w){
      var W=' data-w="'+esc(w.workId)+'"', c=w.counts||{};
      h+='<div class="k1ar"><div class="r2"><b>'+US(rb(w.title))+'</b></div>'+(w.details?'<div class="r2">'+US(rb(w.details))+'</div>':'')+
        '<div class="r2">'+S("आख़िरी तारीख़:")+' <b>'+dd(w.dueDate)+'</b> · '+S("पूरे अंक:")+' <b>'+w.maxMarks+'</b></div>'+
        '<div class="r2">'+S("जमा")+' <b>'+(c.S||0)+'</b> · '+S("नहीं किया")+' <b>'+(c.N||0)+'</b> · '+S("दोबारा")+' <b>'+(c.R||0)+'</b> · '+S("बाक़ी")+' <b>'+(c.open||0)+'</b></div>';
      if(can){
        var on=(k.open===w.workId), none=!((c.S||0)+(c.N||0)+(c.R||0));
        h+='<div>'+btn("wkopen", on?"✖ अंक बंद करें":"✏️ अंक लिखें", I+W)+(none?red("wkdel","🗑 काम हटाएँ",I+W):'')+'</div>';
        if(on){
          (w.results||[]).forEach(function(r,i){ var e=k.edits[r.regNo]||{};
            h+='<div class="k1ar"><div class="r2">'+(i+1)+'. '+US(rb(nm[r.regNo]||""))+' · '+esc(r.regNo)+'</div><div class="k1seg">'+["S","N","R"].map(function(v){
              return '<button type="button" class="k1m '+WC[v]+(e.status===v?' on':'')+'" data-k1="wkst"'+I+' data-r="'+esc(r.regNo)+'" data-v="'+v+'">'+WS[v]+'</button>'; }).join(" ")+'</div>'+
              '<div class="k1wf">'+(e.status==="S"?'<label>'+S("अंक")+' <input type="number" class="k1wm" min="0" max="'+w.maxMarks+'"'+I+' data-r="'+esc(r.regNo)+'" value="'+esc(e.marks==null?"":e.marks)+'"> / '+w.maxMarks+'</label>':'')+
              '<input type="text" class="k1wr" maxlength="200" placeholder="टिप्पणी (चाहें तो)"'+I+' data-r="'+esc(r.regNo)+'" value="'+esc(e.remark||"")+'"></div></div>'; });
          h+='<div>'+btn("wkmark","✔ अंक सहेजें",I+W,"ok")+'</div>';
        }
      }
      h+='</div>';
    });
    if(L.length){ h+='<div class="r2" style="margin-top:10px"><b>'+S("अब तक के अंक:")+'</b></div>';
      L.forEach(function(x,i){ h+='<div class="r2">'+(i+1)+'. '+US(rb(x.name))+' · '+esc(x.regNo)+'<br>'+S("अंक")+' <b>'+x.got+' / '+x.full+'</b> · <b>'+pc(x.pct)+'</b>'+
        (x.again?' · '+S("दोबारा")+' <b>'+x.again+'</b>':'')+'</div>'; }); }
    return h+'</div>';
  }
  /* विद्यार्थी का अपना काम और अंक: एक कोर्स */
  function myWorkHtml(offeringId){
    if(!MYWORK) return "";
    var m=null; MYWORK.forEach(function(x){ if(x.offeringId===offeringId) m=x; }); if(!m||!(m.works||[]).length) return "";
    var h='<div class="r2">📝 '+S("काम व अंक:")+' <b>'+m.got+' / '+m.full+'</b> · <b>'+pc(m.pct)+'</b></div>';
    m.works.forEach(function(w){
      var st = w.status==="S" ? '✅ '+S("जमा")+' · <b>'+w.marks+' / '+w.maxMarks+'</b>' : w.status==="N" ? '❌ '+S("नहीं किया") : w.status==="R" ? '🔁 '+S("दोबारा करना है") : '⏳ '+S("बाक़ी");
      h+='<div class="k1ar"><div class="r2"><b>'+US(rb(w.title))+'</b> · '+S("आख़िरी तारीख़:")+' '+dd(w.dueDate)+'</div>'+(w.details?'<div class="r2">'+US(rb(w.details))+'</div>':'')+
        '<div class="r2">'+st+'</div>'+(w.remark?'<div class="r2">'+S("शिक्षक की टिप्पणी:")+' '+US(rb(w.remark))+'</div>':'')+'</div>'; });
    return h;
  }
  /* ───────── (K-5b · 18-Nov-2026) प्रगति और सूचना-पट ─────────
     प्रगति: हर विद्यार्थी की हाज़िरी और अंक एक जगह (शिक्षक और केंद्र दोनों के लिए; server के दो पुराने काम, नया कुछ नहीं)।
     सूचना-पट: शिक्षक या केंद्र पूरे बैच के लिए छोटी सूचना लिखे; विद्यार्थी पढ़े। एक-तरफ़ा; भेजने के बाद न बदले, न हटे। server: class_server.js v1.7 */
  var PG={}, NT={}, MYNT=null, RL={ teacher:"शिक्षक", ustad:"उस्ताद", center:"केंद्र", workshop:"वर्कशॉप" };
  async function pgLoad(id){ var a=(await call("listAttendance",{ classId:id })).data||{}, w=(await call("listWork",{ classId:id })).data||{}; PG[id]={ att:a, wk:w }; }
  function pgHtml(id){
    var p=PG[id]; if(!p) return "";
    var W={}; (p.wk.students||[]).forEach(function(x){ W[x.regNo]=x; });
    var L=p.att.students||[], h='<div class="k1att"><div class="r2"><b>'+S("📊 प्रगति")+'</b> · '+S("हाज़िरी के कुल दिन:")+' <b>'+(p.att.daysHeld||0)+'</b> · '+S("दिए गए काम:")+' <b>'+((p.wk.works||[]).length)+'</b></div>';
    if(!L.length) return h+'<div class="r2">'+S("इस बैच में अभी कोई विद्यार्थी नहीं।")+'</div></div>';
    L.forEach(function(x,i){ var w=W[x.regNo]||{ got:0, full:0, pct:null };
      h+='<div class="k1ar"><div class="r2">'+(i+1)+'. '+US(rb(x.name))+' · '+esc(x.regNo)+'</div><div class="r2">'+S("हाज़िरी:")+' <b>'+x.present+' / '+(x.present+x.absent)+'</b> · <b>'+pc(x.pct)+'</b></div>'+bar(x.pct)+
        '<div class="r2">'+S("काम व अंक:")+' <b>'+w.got+' / '+w.full+'</b> · <b>'+pc(w.pct)+'</b></div>'+bar(w.pct)+'</div>'; });
    return h+'</div>';
  }
  async function ntLoad(id){ var old=NT[id]||{}; NT[id]={ data:(await call("listNotices",{ classId:id })).data||{}, text:old.text||"" }; }
  function ntKeep(id){ var k=NT[id], x=document.querySelector('.k1nt[data-id="'+id+'"]'); if(k&&x) k.text=x.value; }
  function ntLine(x){ return '<div class="k1ar"><div class="r2">'+dms(x.atMs)+' · <b>'+S(RL[x.byRole]||"शिक्षक")+'</b></div><div class="r2">'+US(rb(x.text))+'</div></div>'; }
  function ntHtml(id){
    var k=NT[id]; if(!k) return "";
    var d=k.data, I=' data-id="'+esc(id)+'"', L=d.notices||[];
    var h='<div class="k1att"><div class="r2"><b>'+S("📣 सूचना-पट")+'</b> · '+S("कुल सूचनाएँ:")+' <b>'+(d.total||0)+'</b></div>';
    if(d.canPost) h+='<div class="r2">'+S("सूचना पूरे बैच को दिखती है। भेजने के बाद वह बदली या हटाई नहीं जा सकती।")+'</div>'+
      '<div class="k1wf"><input type="text" class="k1nt k1wr" maxlength="300" placeholder="पूरे बैच के लिए सूचना लिखें"'+I+' value="'+esc(k.text||"")+'"></div><div>'+btn("ntsend","📣 सूचना भेजें",I,"ok")+'</div>';
    if(!L.length) h+='<div class="r2">'+S("अभी कोई सूचना नहीं।")+'</div>';
    return h+L.map(ntLine).join("")+'</div>';
  }
  function acc(ico, label, extra, body, open){ if(!body) return ""; return '<details class="k1acc'+(open?' k1accn':'')+'"'+(open?' open':'')+'><summary><span class="ai">'+ico+'</span>'+S(label)+(extra||'')+'</summary><div class="k1accb">'+body+'</div></details>'; }
  function myNtHtml(offeringId){
    if(!MYNT) return "";
    var m=null; MYNT.forEach(function(x){ if(x.offeringId===offeringId) m=x; }); if(!m||!(m.notices||[]).length) return "";
    return '<div class="r2">📣 '+S("सूचनाएँ:")+'</div>'+m.notices.slice(0,5).map(ntLine).join("");
  }
  /* एक कक्षा की पंक्ति: side = "center" (केंद्र देख रहा है) या "teacher" */
  /* (design D-1) कक्षा-कार्ड: माथा, ध्यान वाली पट्टी, पाँच खाने (tab), फिर दूसरे दर्जे के काम; लाल काम "और विकल्प" के भीतर */
  function bar(p){ if(p===null||p===undefined||isNaN(p)) return ''; var v=Math.max(0,Math.min(100,Math.round(p))); return '<div class="k1bar'+(v<50?' lo':(v<75?' mid':''))+'"><i style="width:'+v+'%"></i></div>'; }
  function tab(act, ico, label, id, on){ return '<button class="k1tab'+(on?' on':'')+'" data-k1="'+act+'"'+id+' aria-pressed="'+(on?'true':'false')+'"><span class="ti">'+ico+'</span><span class="tl">'+S(label)+'</span></button>'; }
  function obtn(act, label, extra){ return '<button class="abtn k1b ol" data-k1="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function dbtn(act, label, extra){ return '<button class="abtn k1b ol dg" data-k1="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function clsRow(c, side){
    var id=' data-id="'+esc(c.classId)+'"', live=(c.status==="active"||c.status==="notice"), K=c.classId;
    var h='<div class="app k1row k1card st-'+esc(c.status)+'"><div class="k1h"><div class="k1ti">'+
      (side==="center" ? US(rb(c.teacherName)) : CN(c.courseId,c.courseName))+'</div><div class="k1sub">'+
      (side==="center" ? '<span class="k1bt">'+esc(c.teacherRegNo)+'</span>' : '<span class="k1bt">'+S("बैच")+' '+c.batchNo+'</span>')+chip(c)+'</div></div>'+
      (side==="teacher"?'<div class="k1meta"><span class="mi">🏫</span><span>'+US(rb(c.centerName))+'</span></div>':'')+
      '<div class="k1meta"><span class="mi">🗓️</span><span>'+(c.days||[]).map(function(d){ return S(DAYS[d]||""); }).join(", ")+'</span></div>'+
      '<div class="k1meta"><span class="mi">🕓</span><span>'+esc(c.from)+' - '+esc(c.to)+'</span></div>';
    if(c.status==="notice") h+='<div class="k1meta"><span class="mi">⏳</span><span>'+S("कक्षा का आख़िरी दिन:")+' <b>'+dms(c.lastDayMs)+'</b>'+
      (side==="center"&&c.noticeReason?' · '+S("कारण:")+' '+US(rb(c.noticeReason)):'')+'</span></div>';
    if(c.pendingSched){ h+='<div class="k1call"><div class="ct">'+S("🕒 नया समय सुझाया गया है:")+' <b>'+when(c.pendingSched)+'</b></div>';
      if(side==="teacher") h+='<div class="k1two">'+btn("sy","✅ मंज़ूर",id,"ok")+dbtn("sn","❌ नामंज़ूर",id)+'</div>';
      else h+='<div class="cs">'+S("हाँ का इंतज़ार है।")+'</div>';
      h+='</div>'; }
    if(c.status==="left_no_notice"){
      h+='<div class="k1call rd"><div class="ct">'+S("⚠️ यह कक्षा बिना सूचना छोड़ी गई। इसकी फ़ीस रोकी गई है।")+'</div></div></div>'; return h; }
    var ab=c.abandon, late=!!ab&&Date.now()>ab.replyByMs;
    if(ab){
      h+='<div class="k1call rd"><div class="ct">🚩 '+S(side==="center"?"आपकी शिकायत दर्ज है:":"केंद्र ने शिकायत की है कि आप बिना सूचना आना बंद कर चुके हैं:")+' '+US(rb(ab.reason))+'</div>';
      if(ab.status==="replied") h+='<div class="cs">'+S(side==="center"?"शिक्षक का जवाब:":"आपका जवाब:")+' '+US(rb(ab.reply))+'</div><div class="cs">'+S("अब फ़ैसला ACS करेगा।")+'</div>';
      else if(!late) h+='<div class="cs">'+S("जवाब देने की आख़िरी तारीख़:")+' <b>'+dms(ab.replyByMs)+'</b></div>';
      else h+='<div class="cs">'+S("7 दिन में जवाब नहीं आया।")+'</div>';
      if(side==="teacher"&&ab.status==="open"&&!late) h+='<div>'+btn("abreply","✍️ शिकायत का जवाब दें",id,"ok")+'</div>';
      if(side==="center") h+='<div>'+(ab.status==="open"&&late?red("abconfirm","⚖️ निशान लगाएँ (फ़ीस रोकें)",id):'')+obtn("abwd","↩ शिकायत वापस लें",id)+'</div>';
      h+='</div>';
    }
    if(side==="teacher"&&c.status==="offered") h+='<div class="k1two">'+btn("acc","✅ स्वीकारें",id,"ok")+dbtn("dec","❌ मना करें",id)+'</div>';
    var T=live?TAB[K]:"";
    if(live) h+='<div class="k1tabs">'+tab("ros","👥","विद्यार्थी",id,T==="ros")+tab("att","📋","हाज़िरी",id,T==="att")+tab("wk","📝","काम व अंक",id,T==="wk")+tab("pg","📊","प्रगति",id,T==="pg")+tab("nt","📣","सूचना-पट",id,T==="nt")+'</div>';
    if(T==="ros") h+='<div class="k1pane">'+rosHtml(K)+'</div>';
    else if(T==="att") h+=attHtml(K, side); else if(T==="wk") h+=wkHtml(K, side); else if(T==="pg") h+=pgHtml(K); else if(T==="nt") h+=ntHtml(K);
    var foot="", more="";
    if(side==="teacher"){
      if(c.status==="active") foot+=obtn("notice","📤 15 दिन की सूचना दें",id);
      if(c.status==="notice") foot+=obtn("unnotice","↩ सूचना वापस लें",id);
      if(live) more+=dbtn("leave","🚪 बिना सूचना अभी छोड़ें",id);
    } else {
      foot+=obtn("time","🕒 समय बदलें",id);
      more+=dbtn("end", c.status==="offered"?"↩ प्रस्ताव वापस लें":"↩ कक्षा वापस लें", id+' data-st="'+esc(c.status)+'"');
      if(live&&!ab) more+=dbtn("abrep","🚩 शिक्षक बिना सूचना आना बंद कर चुका है",id);
    }
    if(foot||more) h+='<div class="k1foot">'+foot+(more?'<details class="k1more"><summary>'+S("⋯ और विकल्प")+'</summary><div>'+more+'</div></details>':'')+'</div>';
    if(side!=="teacher"&&FORM&&FORM.mode==="time"&&FORM.id===c.classId) h+=formHtml();
    return h+'</div>';
  }

  /* ───────── केंद्र/वर्कशॉप: pnl-class ───────── */
  function drawInst(){
    var box=$("clsList"); if(!box||!CL) return;
    var L=CL.asCenter||[];
    if(!L.length){ box.innerHTML='<span class="note">अभी कोई घोषित कोर्स नहीं। पहले "Enrollment" पैनल से कोर्स घोषित करें।</span>'; return; }
    var h="";
    L.forEach(function(o){
      var cid=' data-cid="'+esc(o.courseId)+'"';
      h+='<div class="k9off"><div class="t">'+CN(o.courseId,o.courseName)+' '+
        (o.status==="open"?'<span class="chip appr">खुली</span>':'<span class="chip">बंद</span>')+'</div>'+
        '<div class="m">👥 '+S("कुल विद्यार्थी:")+' <b>'+o.students+'</b> · '+S("बैच:")+' <b>'+o.batches.length+'</b>'+
        (o.waiting?' · ⏳ '+S("इंतज़ार में:")+' <b>'+o.waiting+'</b>':'')+'</div>';
      if(o.waiting) h+='<div class="m" style="color:#B71C1C">'+S(isWs()?"वर्कशॉप में 10 से ज़्यादा शागिर्द नहीं बैठ सकते। बाक़ी इंतज़ार में रहेंगे।"
        :"एक बैच में 30 से ज़्यादा नहीं बैठ सकते। इंतज़ार वालों के लिए बैच बढ़ाएँ।")+'</div>';
      if(o.maxBatches>1){ h+='<div class="m">'+S("बैच की संख्या:")+' <select data-k1sel="'+esc(o.courseId)+'" style="font-size:17px;padding:6px 8px">';
        for(var n=1;n<=o.maxBatches;n++) h+='<option value="'+n+'"'+(n===o.batches.length?' selected':'')+'>'+n+'</option>';
        h+='</select> '+btn("bset","✔ बैच तय करें",cid)+'</div>'; }
      o.batches.forEach(function(b){
        var busy=b.classes.some(function(c){ return c.status!=="notice" && !c.abandon; });   /* सूचना या शिकायत वाले बैच के लिए अगला शिक्षक तय हो सकता है */
        h+='<div class="m" style="margin-top:12px"><b>'+S("बैच")+' '+b.batchNo+'</b> · '+S("विद्यार्थी:")+' <b>'+b.size+'</b></div>';
        b.classes.forEach(function(c){ h+=clsRow(c,"center"); });
        if(!busy){ h+=btn("give", isWs()?"🧑‍🏫 यह बैच उस्ताद को सौंपें":"🧑‍🏫 यह बैच शिक्षक को सौंपें", cid+' data-b="'+b.batchNo+'"');
          if(FORM&&FORM.mode==="give"&&FORM.cid===o.courseId&&FORM.b===b.batchNo) h+=formHtml(); }
      });
      (o.heldFees||[]).forEach(function(x){
        h+='<div class="app k1row"><div class="r1"><span class="nm">'+US(rb(x.teacherName))+'</span><span>'+esc(x.teacherRegNo)+'</span><span>'+S("बैच")+' '+x.batchNo+'</span></div>'+
          '<div class="r2" style="color:#B71C1C">'+S("⚠️ इन्होंने बिना सूचना कक्षा छोड़ी। इस कक्षा की फ़ीस रोकें।")+'</div>'+
          btn("forgive","🤝 माफ़ करें (रोक हटाएँ)",' data-id="'+esc(x.classId)+'"')+'</div>'; });
      h+='</div>';
    });
    box.innerHTML=h;
  }
  /* ───────── शिक्षक/उस्ताद: pnl-myclass ───────── */
  function drawMine(){
    var box=$("myClsList"), sb=$("myClsStand"); if(!box||!CL) return;
    var st=CL.standing||{}, s="";
    if(st.lifetime) s='<div class="note" style="color:#B71C1C">'+S("⛔ दो बार बिना सूचना कक्षा छोड़ी गई। अब नई कक्षा हमेशा के लिए बंद है।")+'</div>';
    else if(st.blocked&&st.applied) s='<div class="note">'+S("⏳ आपका आवेदन दर्ज है। नई कक्षा इस तारीख़ के बाद मिल सकती है:")+' <b>'+dms(st.blockedUntilMs)+'</b></div>';
    else if(st.blocked) s='<div class="k1call rd"><div class="ct">'+S("⛔ बिना सूचना कक्षा छोड़ने से नई कक्षा मिलना बंद है। दोबारा आवेदन के 6 महीने बाद नई कक्षा मिल सकती है।")+'</div><div>'+
      btn("apply","📝 दोबारा आवेदन करें")+'</div></div>';
    if(sb) sb.innerHTML=s;
    var L=CL.asTeacher||[];
    if(!L.length){ box.innerHTML='<span class="note">अभी कोई कक्षा नहीं। कोई बैच सौंपा जाएगा, तो यहीं दिखेगा।</span>'; return; }
    box.innerHTML=L.map(function(c){ return clsRow(c,"teacher"); }).join("");
  }
  /* ───────── विद्यार्थी: pnl-myctr के भीतर ───────── */
  function drawStudent(){
    var box=$("mcClass"); if(!box||!CL) return;
    var L=CL.asStudent||[]; if(!L.length){ box.innerHTML=""; return; }
    var h='<div class="pd" style="margin-top:14px"><b>'+S("🧑‍🏫 मेरी कक्षा:")+'</b></div>';
    L.forEach(function(e){
      var t=e.teacher, O=e.offeringId, ma=null, mw=null, mn=null;
      (MYATT||[]).forEach(function(x){ if(x.offeringId===O) ma=x; }); (MYWORK||[]).forEach(function(x){ if(x.offeringId===O) mw=x; }); (MYNT||[]).forEach(function(x){ if(x.offeringId===O) mn=x; });
      h+='<div class="app k1row k1card '+(t?'st-active':(e.batchNo?'st-offered':''))+'"><div class="k1h"><div class="k1ti">'+CN(e.courseId,e.courseName)+'</div><div class="k1sub">'+
        (e.batchNo?'<span class="k1bt">'+S("बैच")+' '+e.batchNo+'</span>':'')+'</div></div>'+
        '<div class="k1meta"><span class="mi">🏫</span><span>'+US(rb(e.centerName))+'</span></div>';
      if(t) h+='<div class="k1meta"><span class="mi">🧑‍🏫</span><span>'+S(t.teacherRole==="ustad"?"उस्ताद:":"शिक्षक:")+' '+US(rb(t.teacherName))+'</span></div>'+
        '<div class="k1meta"><span class="mi">🗓️</span><span>'+(t.days||[]).map(function(d){ return S(DAYS[d]||""); }).join(", ")+'</span></div>'+
        '<div class="k1meta"><span class="mi">🕓</span><span>'+esc(t.from)+' - '+esc(t.to)+'</span></div>';
      else h+='<div class="k1call"><div class="ct">'+S(e.batchNo?"इस बैच के शिक्षक अभी तय नहीं हुए।":"अभी आप इंतज़ार में हैं। बैच में जगह बनते ही यहाँ दिखेगा।")+'</div></div>';
      /* (design D-2) तीन हिस्से मुड़ने वाले: सूचनाएँ खुली, हाज़िरी और काम के माथे पर प्रतिशत की पट्टी */
      h+=acc("📣","सूचनाएँ", mn&&(mn.notices||[]).length?' · <b>'+mn.notices.length+'</b>':'', myNtHtml(O), true)+
         acc("📋","हाज़िरी", ma&&ma.days?' · <b>'+pc(ma.pct)+'</b>'+bar(ma.pct):'', myAttHtml(O), false)+
         acc("📝","काम व अंक", mw&&(mw.works||[]).length?' · <b>'+mw.got+' / '+mw.full+'</b> · <b>'+pc(mw.pct)+'</b>'+bar(mw.pct):'', myWorkHtml(O), false)+'</div>'; });
    box.innerHTML=h;
  }
  async function reload(){ var r=await call("listMyClasses",{}); CL=r.data||{}; drawInst(); drawMine(); drawStudent(); }
  function failTo(id){ return function(e){ var b=$(id); if(b) b.innerHTML='<span class="note" style="color:#B71C1C">नहीं खुला: '+esc((e&&e.message)||e)+'</span>'; }; }
  LAZY["pnl-class"]=async function(){ if(!isInst()) return; try{ await reload(); }catch(e){ failTo("clsList")(e); } };
  LAZY["pnl-myclass"]=async function(){ try{ await reload(); }catch(e){ failTo("myClsList")(e); } };
  var oldMyCtr=LAZY["pnl-myctr"];
  LAZY["pnl-myctr"]=async function(){
    if(typeof oldMyCtr==="function") await oldMyCtr();
    if($("mcClass")){ try{ await reload(); }catch(e){ /* कक्षा की जानकारी न आए, तो नामांकन-सूची वैसी ही रहे */ }
      /* (K-3b) अपनी हाज़िरी: न आए (पुराना server), तो कक्षा की पंक्ति वैसी ही रहे */
      if(CL && (CL.asStudent||[]).length){ try{ MYATT=((await call("myAttendance",{})).data||{}).items||null; drawStudent(); }catch(e){ MYATT=null; }
        /* (K-4b) अपना काम और अंक: न आए, तो बाक़ी पंक्ति वैसी ही रहे */
        try{ MYWORK=((await call("myWork",{})).data||{}).items||null; drawStudent(); }catch(e){ MYWORK=null; }
        /* (K-5b) अपने बैच की सूचनाएँ */
        try{ MYNT=((await call("myNotices",{})).data||{}).items||null; drawStudent(); }catch(e){ MYNT=null; } } }
  };

  /* ───────── ACS (Founder, Admin): pnl-abandon ───────── */
  var ABQ=[];
  function drawAbq(){
    var box=$("abqList"); if(!box) return;
    if(!ABQ.length){ box.innerHTML='<span class="note">अभी फ़ैसले के लिए कोई शिकायत नहीं है।</span>'; return; }
    box.innerHTML=ABQ.map(function(x){
      var id=' data-id="'+esc(x.classId)+'"';
      return '<div class="app k1row"><div class="r1"><span class="nm">'+CN(x.courseId,x.courseName)+'</span><span>'+S("बैच")+' '+x.batchNo+'</span></div>'+
        '<div class="r2">🏫 '+US(rb(x.centerName))+' · '+esc(x.centerRegNo)+'</div>'+
        '<div class="r2">🧑‍🏫 '+US(rb(x.teacherName))+' · '+esc(x.teacherRegNo)+'</div>'+
        '<div class="r2"><b>'+S("केंद्र की शिकायत:")+'</b> '+US(rb(x.reason))+' · '+dms(x.reportedAtMs)+'</div>'+
        '<div class="r2"><b>'+S("शिक्षक का जवाब:")+'</b> '+US(rb(x.reply))+' · '+dms(x.repliedAtMs)+'</div>'+
        '<div>'+red("abup","⚖️ शिकायत सही है (निशान लगे)",id)+btn("abno","✅ शिकायत ग़लत है (कुछ न बदले)",id,"ok")+'</div></div>';
    }).join("");
  }
  async function loadAbq(){ ABQ=((await call("listAbandonCases",{})).data||{}).items||[]; drawAbq(); }
  LAZY["pnl-abandon"]=async function(){ try{ await loadAbq(); }catch(e){ failTo("abqList")(e); } };
  function sayAbq(ok,t){ var m=$("abqMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.textContent=t; } }

  document.addEventListener("click", async function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest("[data-k1]"):null; if(!b) return;
    var act=b.getAttribute("data-k1"), id=b.getAttribute("data-id")||"", cid=b.getAttribute("data-cid")||"", why;
    try{
      Object.keys(NT).forEach(ntKeep);
      Object.keys(WK).forEach(wkKeep);   /* (K-4b) कोई भी बटन पर्दा दोबारा बनाए, उससे पहले लिखे हुए अंक और फ़ॉर्म याद रख लो */
      if(act==="cancel"){ FORM=null; drawInst(); return; }
      if(act==="give"){ FORM={ mode:"give", cid:cid, b:Number(b.getAttribute("data-b")), days:[] }; drawInst(); return; }
      if(act==="time"){
        var cur=null; ((CL&&CL.asCenter)||[]).forEach(function(o){ o.batches.forEach(function(x){ x.classes.forEach(function(c){ if(c.classId===id) cur=c; }); }); });
        FORM={ mode:"time", id:id, days:cur?(cur.days||[]).slice():[], from:cur?cur.from:"", to:cur?cur.to:"" }; drawInst(); return; }
      if(act==="find"){
        keepForm(); if(!FORM.reg){ say(false,"ACS-ID लिखें।"); return; }
        var lk=(await call("lookupTeacher",{ regNo:FORM.reg })).data;
        FORM.who='<span class="nm">'+US(rb(lk.name))+'</span> · '+esc(lk.regNo)+' '+
          (lk.blockedForLife||lk.blocked ? '<span class="chip canc">⛔ इन्हें अभी नई कक्षा नहीं दी जा सकती</span>'
                                         : '<span class="chip appr">✅ बैच सौंपा जा सकता है</span>');
        drawInst(); return;
      }
      if(act==="send"){
        keepForm(); b.disabled=true;
        if(FORM.mode==="give"){
          await call("assignClassTeacher",{ courseId:FORM.cid, batchNo:FORM.b, teacherRegNo:FORM.reg, days:FORM.days, from:FORM.from, to:FORM.to });
          FORM=null; await reload(); say(true,"📩 प्रस्ताव भेजा गया। हाँ का इंतज़ार है।"); return; }
        var sm=(await call("setClassSchedule",{ classId:FORM.id, days:FORM.days, from:FORM.from, to:FORM.to })).data;
        FORM=null; await reload(); say(true, sm.mode==="changed"?"🕒 समय बदल गया।":"🕒 नया समय सुझाया गया। हाँ का इंतज़ार है।"); return;
      }
      if(act==="bset"){
        var sel=document.querySelector('select[data-k1sel="'+cid+'"]');
        await call("setBatches",{ courseId:cid, batches:Number(sel&&sel.value) }); await reload(); say(true,"✔ बैच तय हो गए।"); return; }
      if(act==="pg"||act==="nt"||act==="wk"||act==="att"||act==="ros"){ await tabGo(id, act); drawInst(); drawMine(); return; }
      if(act==="ntsend"){
        var N0=NT[id]; if(!N0) return;
        if(!String(N0.text||"").trim()){ b.disabled=false; say(false,"सूचना लिखें।"); return; }
        if(!confirm("यह सूचना पूरे बैच को भेजें? भेजने के बाद यह बदली या हटाई नहीं जा सकती।")) return;
        await call("postNotice",{ classId:id, text:N0.text }); N0.text=""; await ntLoad(id); drawInst(); drawMine(); say(true,"📣 सूचना भेज दी गई।"); return; }
      if(act.indexOf("wk")===0){
        var K0=WK[id], wid=b.getAttribute("data-w")||""; if(!K0) return; wkKeep(id);
        if(act==="wknew"){ var t7=""; try{ t7=new Date(Date.parse(K0.data.today+"T00:00:00Z")+7*86400000).toISOString().slice(0,10); }catch(e){}
          K0.form={ title:"", details:"", due:t7, max:"10" }; drawMine(); return; }
        if(act==="wkcancel"){ K0.form=null; drawMine(); return; }
        if(act==="wksave"){
          if(!String(K0.form.title||"").trim()){ b.disabled=false; say(false,"काम का नाम लिखें।"); return; }
          await call("setWork",{ classId:id, title:K0.form.title, details:K0.form.details, dueDate:K0.form.due, maxMarks:Number(K0.form.max) });
          await wkLoad(id); drawMine(); say(true,"✔ काम दे दिया गया।"); return; }
        if(act==="wkdel"){
          if(!confirm("यह काम हटाएँ?")) return;
          await call("removeWork",{ classId:id, workId:wid }); if(K0.open===wid){ K0.open=null; K0.edits={}; } await wkLoad(id); drawMine(); say(true,"🗑 काम हटा दिया गया।"); return; }
        if(act==="wkopen"){
          if(K0.open===wid){ K0.open=null; K0.edits={}; } else { K0.open=wid; K0.edits={};
            (K0.data.works||[]).forEach(function(w){ if(w.workId===wid) (w.results||[]).forEach(function(r){ K0.edits[r.regNo]={ status:r.status||"", marks:r.marks, remark:r.remark||"" }; }); }); }
          drawMine(); return; }
        if(act==="wkst"){ var e0=K0.edits[b.getAttribute("data-r")]; if(e0){ e0.status=b.getAttribute("data-v"); if(e0.status!=="S") e0.marks=null; } drawMine(); return; }
        if(act==="wkmark"){
          var res={}, bad0=false; Object.keys(K0.edits).forEach(function(r){ var e=K0.edits[r]; if(!e.status) return;
            if(e.status==="S" && (e.marks===""||e.marks===null||e.marks===undefined)) bad0=true;
            res[r]={ status:e.status, marks:e.status==="S"?Number(e.marks):null, remark:e.remark||"" }; });
          if(bad0){ b.disabled=false; say(false,"जमा वाले हर विद्यार्थी के अंक लिखें।"); return; }
          if(!Object.keys(res).length){ b.disabled=false; say(false,"कम से कम एक विद्यार्थी का नतीजा चुनें।"); return; }
          await call("markWork",{ classId:id, workId:wid, results:res }); K0.open=null; K0.edits={}; await wkLoad(id); drawMine(); say(true,"✔ अंक सहेज लिए गए।"); return; }
        return; }
      if(act==="attday"){ await attLoad(id, b.getAttribute("data-d")); drawMine(); return; }
      if(act==="attm"){ if(ATT[id]){ ATT[id].marks[b.getAttribute("data-r")]=b.getAttribute("data-v"); drawMine(); } return; }
      if(act==="attall"){ if(ATT[id]){ (ATT[id].data.students||[]).forEach(function(x){ ATT[id].marks[x.regNo]="P"; }); drawMine(); } return; }
      if(act==="attsave"){
        var A0=ATT[id]; if(!A0) return;
        if((A0.data.students||[]).some(function(x){ return !A0.marks[x.regNo]; })){ b.disabled=false; say(false,"हर विद्यार्थी की हाज़िरी लगाएँ, फिर सहेजें।"); return; }
        var ar=(await call("markAttendance",{ classId:id, date:A0.date, marks:A0.marks })).data||{};
        await attLoad(id, A0.date); drawMine(); say(true, ar.corrected?"✔ हाज़िरी सुधार दी गई।":"✔ हाज़िरी सहेज ली गई।"); return; }
      if(act==="end"){
        if(b.getAttribute("data-st")==="offered"){ if(!confirm("यह प्रस्ताव वापस लें?")) return; why=""; }
        else { why=prompt("कक्षा वापस लेने का कारण लिखें (ज़रूरी):"); if(!why) return; }
        await call("endClass",{ classId:id, reason:why }); await reload(); say(true,"↩ कक्षा वापस ले ली गई।"); return; }
      if(act==="forgive"){
        why=prompt("माफ़ी का कारण लिखें (ज़रूरी):"); if(!why) return;
        await call("forgiveLeave",{ classId:id, reason:why }); await reload(); say(true,"🤝 माफ़ी दर्ज हुई। रोक हट गई।"); return; }
      if(act==="acc"){ await call("respondClass",{ classId:id, accept:true }); await reload(); say(true,"✅ कक्षा चालू हो गई।"); return; }
      if(act==="dec"){
        if(!confirm("यह प्रस्ताव मना करें?")) return;
        await call("respondClass",{ classId:id, accept:false }); await reload(); say(true,"❌ प्रस्ताव मना कर दिया गया।"); return; }
      if(act==="sy"||act==="sn"){
        await call("respondSchedule",{ classId:id, accept:act==="sy" }); await reload();
        say(true, act==="sy"?"🕒 नया समय लागू हो गया।":"🕒 पुराना समय ही रहेगा।"); return; }
      if(act==="notice"){
        why=prompt("कक्षा छोड़ने का कारण लिखें (ज़रूरी):"); if(!why) return;
        await call("giveNotice",{ classId:id, reason:why }); await reload(); say(true,"📤 सूचना दर्ज हुई। 15 दिन तक कक्षा चलती रहेगी।"); return; }
      if(act==="unnotice"){ await call("cancelNotice",{ classId:id }); await reload(); say(true,"↩ सूचना वापस ले ली गई।"); return; }
      if(act==="leave"){
        if(!confirm("बिना 15 दिन की सूचना कक्षा छोड़ने पर इस कक्षा की पूरी फ़ीस रुकेगी और आपको नई कक्षा नहीं मिलेगी।\nक्या आप सचमुच अभी छोड़ना चाहते हैं?")) return;
        why=prompt("कक्षा छोड़ने का कारण लिखें (ज़रूरी):"); if(!why) return;
        await call("endClass",{ classId:id, confirm:true, reason:why }); await reload(); say(true,"🚪 कक्षा छोड़ दी गई।"); return; }
      if(act==="apply"){ await call("applyAfterBlock",{}); await reload(); say(true,"📝 आवेदन दर्ज हुआ।"); return; }
      if(act==="abrep"){
        why=prompt("क्या हुआ, लिखें (ज़रूरी)। शिक्षक को जवाब के लिए 7 दिन मिलेंगे:"); if(!why) return;
        await call("reportAbandon",{ classId:id, reason:why }); await reload(); say(true,"🚩 शिकायत दर्ज हुई। शिक्षक को जवाब के लिए 7 दिन मिले हैं।"); return; }
      if(act==="abwd"){
        if(!confirm("यह शिकायत वापस लें?")) return;
        await call("withdrawAbandon",{ classId:id }); await reload(); say(true,"↩ शिकायत वापस ले ली गई।"); return; }
      if(act==="abconfirm"){
        if(!confirm("निशान लगाने पर इस शिक्षक की इस कक्षा की फ़ीस रुकेगी और उसे नई कक्षा मिलना बंद हो जाएगा।\nक्या आप निशान लगाना चाहते हैं?")) return;
        await call("confirmAbandon",{ classId:id }); await reload(); say(true,"⚖️ निशान लग गया।"); return; }
      if(act==="abreply"){
        why=prompt("अपना जवाब लिखें (ज़रूरी):"); if(!why) return;
        await call("replyAbandon",{ classId:id, reply:why }); await reload(); say(true,"✍️ जवाब दर्ज हुआ। अब फ़ैसला ACS करेगा।"); return; }
      if(act==="abup"||act==="abno"){
        why=prompt("फ़ैसले का कारण लिखें (ज़रूरी):"); if(!why) return;
        await call("decideAbandon",{ classId:id, uphold:act==="abup", note:why }); await loadAbq();
        sayAbq(true, act==="abup"?"⚖️ फ़ैसला दर्ज: शिकायत सही मानी गई।":"✅ फ़ैसला दर्ज: शिकायत ग़लत मानी गई।"); return; }
    }catch(e){
      b.disabled=false;
      (act==="abup"||act==="abno"?sayAbq:say)(false,"नहीं हुआ: "+((e&&e.message)||e));
    }
  });
})(); /* k1-block end */

/* ═══════════════════════════════════════════════════════════════
   (P-1b · 18-Nov-2026) oc-block: शिक्षक/उस्ताद का paid online कोर्स (server: class_server.js v1.8)।
   (P-2b · 18-Nov-2026) मंज़ूर कोर्स की कक्षाएँ और हर कक्षा की YouTube कड़ी (server: class_server.js v1.9)।
   (P-5b · 18-Nov-2026) विद्यार्थी-सूची (नाम, ACS नंबर, खोली कक्षाएँ; फ़ोन/email/फ़ीस कभी नहीं), पूरा कोर्स रद्द करना
   (कारण ज़रूरी; हर विद्यार्थी को 100 प्रतिशत वापस), ACS की "⛔ रद्द" सूची और "वापसी आगे बढ़ाएँ" (server: class_server.js v2.1)।
   शिक्षक/उस्ताद: pnl-online (प्रस्ताव लिखना, बदलना, जाँच को भेजना, वापस लेना, मसौदा हटाना) ·
   Founder/Admin: pnl-ocq (जाँच में, मंज़ूर, लौटाए गए; मंज़ूर करना या कारण लिखकर लौटाना)।
   Founder के फ़ैसले (18-Nov): पहले live कक्षा; वीडियो अभी YouTube पर; जाँच Founder और Admin।
   अभी कुछ बिकता नहीं: फ़ीस, दाख़िला और कक्षा की कड़ी अगली खेपों (P-2, P-3) में।
   data सिर्फ़ server-callables से। हर हिंदी टुकड़ा अपने अलग <span> में (भाषा-इंजन उसे पूरा मिलाकर बदलता है)।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  function call(name, data){ return httpsCallable(functions, name)(data); }
  function S(t){ return '<span>'+t+'</span>'; }
  function rb(t){ return String(t==null?"":t).replace(/\[/g,"(").replace(/\]/g,")"); }
  function fd(s){ return /^\d{4}-\d{2}-\d{2}$/.test(String(s||"")) ? String(s).split("-").reverse().join("-") : "—"; }   /* 25-11-2026: हर भाषा में एक-सा */
  var DAYS=["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"];
  function pbtn(act, label, extra){ return '<button class="abtn k1b ok" data-oc="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function obtn(act, label, extra){ return '<button class="abtn k1b ol" data-oc="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function dbtn(act, label, extra){ return '<button class="abtn k1b ol dg" data-oc="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function meta(ico, body){ return '<div class="k1meta"><span class="mi">'+ico+'</span><span>'+body+'</span></div>'; }
  var CHIP={ draft:'<span class="chip">📝 मसौदा</span>', review:'<span class="chip prov">⏳ जाँच में</span>',
             approved:'<span class="chip appr">✅ मंज़ूर हुआ</span>', returned:'<span class="chip canc">↩ लौटाया गया</span>', cancelled:'<span class="chip canc">⛔ रद्द</span>' };
  function tomorrow(){ return new Date(Date.now()+5.5*3600000+86400000).toISOString().slice(0,10); }
  var OC=null, OF=null, Q=null, QS="review";
  /* (P-2b) मंज़ूर कोर्स की कक्षाएँ और हर कक्षा की YouTube कड़ी: CLS = server की सूची, OPEN = खुला हुआ, INP = लिखी हुई कड़ी (पर्दा दोबारा बने तो भी रहे) */
  var CLS={}, OPEN={}, INP={}, MORE={};
  /* (P-8b) भरपाई-कक्षा का फ़ॉर्म: MKF["कोर्स_कक्षा"] = { kind: "told" (शिक्षक बताकर रद्द करे) | "untold" (बिना बताए न हुई), reason, date, from, to } */
  var MKF={};
  function todayD(){ return new Date(Date.now()+5.5*3600000).toISOString().slice(0,10); }
  /* (P-5b) विद्यार्थी-सूची: LRN = server की सूची (50-50 करके), LOPEN = खुली हुई */
  var LRN={}, LOPEN={};
  var ROLE_L={ student:"🎓 विद्यार्थी", jobseeker:"💼 नौकरी-इच्छुक", entrepreneur:"🏭 उद्यमी" };
  function msDate(ms){ return ms ? fd(new Date(Number(ms)+5.5*3600000).toISOString().slice(0,10)) : "—"; }
  function lrnHtml(cid, side){
    var R=LRN[cid]; if(!LOPEN[cid]||!R) return "";
    var L=R.items||[], h='<div class="k1pane ocln"><div class="r2">'+S("कुल विद्यार्थी:")+' <b>'+(R.total||0)+'</b> · '+S("अभी जुड़े:")+' <b>'+(R.active||0)+'</b> · '+
      S("कक्षाएँ हो चुकीं:")+' <b>'+(R.held||0)+' / '+(R.classes||0)+'</b></div>'+
      '<div class="note">'+S("यहाँ सिर्फ़ नाम और ACS नंबर दिखते हैं। विद्यार्थी का फ़ोन, email या फ़ीस नहीं दिखती।")+'</div>';
    if(!L.length) h+='<div class="r2">'+S("अभी कोई विद्यार्थी नहीं जुड़ा है।")+'</div>';
    L.forEach(function(x,i){
      var chip=x.status==="withdrawn"?' <span class="chip">↩ छोड़ दिया</span>':(x.status==="cancelled"?' <span class="chip canc">⛔ रद्द</span>':'');
      h+='<div class="k1ar ocs"><div class="r2"><b>'+(i+1)+'.</b> '+US(rb(x.name))+' · '+esc(x.regNo||"")+' · '+S(ROLE_L[x.role]||ROLE_L.student)+chip+'</div>'+
        '<div class="r2">'+S("खोली कक्षाएँ:")+' <b>'+(x.attended||0)+'</b> · '+S("जुड़े:")+' '+msDate(x.enrolledAtMs)+'</div>'+
        (side==="teacher"&&x.status==="active"?'<div>'+obtn("msg","✉️ संदेश",' data-id="'+esc(cid)+'" data-r="'+esc(x.regNo||"")+'"')+'</div>':'')+'</div>';
    });
    if(L.length<(R.total||0)) h+='<div>'+obtn("lrmore","⬇ और विद्यार्थी दिखाएँ",' data-id="'+esc(cid)+'"')+'</div>';
    return h+'</div>';
  }
  function keepLinks(){ document.querySelectorAll(".oclink").forEach(function(x){ INP[x.getAttribute("data-id")+"_"+x.getAttribute("data-n")]=x.value; }); }
  function clsRow(cid, s, canSet){
    var k=' data-id="'+esc(cid)+'" data-n="'+s.n+'"', key=cid+"_"+s.n, F=MKF[key], st=s.state, ended=(st==="past"||st==="wait"||st==="missed");
    var chip=st==="open"?' <span class="chip appr">🔴 अभी चालू</span>':(st==="past"?' <span class="chip">बीत गई</span>'
      :(st==="missed"?' <span class="chip canc">⛔ नहीं हुई</span>':(st==="wait"?' <span class="chip prov">⚠️ कड़ी नहीं लगी</span>':'')));
    if(s.makeup) chip+=' <span class="chip">🔁 भरपाई-कक्षा</span>';
    var h='<div class="k1ar ocs'+(st==="missed"?' ocmiss':'')+'"><div class="r2"><b>'+S("कक्षा")+' '+s.n+'</b> · '+S(DAYS[s.day]||"")+' '+fd(s.date)+' · '+esc(s.from)+' - '+esc(s.to)+chip+'</div>';
    if(s.makeup) h+='<div class="r2">'+S("पहले की तारीख़:")+' '+fd(s.origDate)+'</div>';
    if(st==="missed") h+='<div class="k1call rd"><div class="ct">'+S("यह कक्षा नहीं हुई। इसकी कड़ी नहीं लगी थी।")+'</div>'+
      '<div class="cs">'+S("इसकी 2 गिनती लगी। इसकी भरपाई-कक्षा की तारीख़ तय करें।")+'</div></div>';
    else if(st==="wait") h+='<div class="k1call"><div class="ct">'+S("कक्षा ख़त्म हुई, पर इसकी कड़ी नहीं लगी।")+'</div>'+
      '<div class="cs">'+S("कक्षा नहीं हो सकी, तो 24 घंटे के भीतर इसे रद्द करके भरपाई-कक्षा तय करें (1 गिनती)।")+'</div>'+
      '<div class="cs">'+S("वरना यह बिना बताए गिनी जाएगी (2 गिनती)।")+'</div></div>';
    else h+=s.link?'<div class="r2 oclk">🔗 <a href="'+esc(s.link)+'" target="_blank" rel="noopener">'+esc(s.link)+'</a></div>'
             :'<div class="r2">'+S(st==="past"?"इस कक्षा की कड़ी नहीं लगी थी।":"अभी कड़ी नहीं लगी।")+'</div>';
    if(canSet&&!ended) h+='<div class="ocl"><input type="url" class="oclink" inputmode="url" autocomplete="off" placeholder="https://youtu.be/..."'+k+' value="'+esc(INP[key]!=null?INP[key]:s.link)+'">'+
      '<div>'+pbtn("lset","💾 कड़ी सहेजें",k)+(s.link?dbtn("lclr","✖ कड़ी हटाएँ",k):'')+'</div></div>';
    /* (P-8b) कक्षा न हो सके: बताकर रद्द (1 गिनती) या बिना बताए न हुई कक्षा की भरपाई (2 गिनती) */
    if(canSet&&F) h+=mkForm(cid, s, F);
    else if(canSet&&s.canMakeup) h+='<div>'+pbtn("mkm","📅 भरपाई-कक्षा तय करें",k)+'</div>';
    else if(canSet&&s.canCancel) h+=(st==="wait"?'<div>'+obtn("mkx","🚫 कक्षा नहीं हो सकी",k)+'</div>'
      :'<details class="k1more"><summary>'+S(ended?"⋯ कक्षा नहीं हो सकी?":"⋯ कक्षा नहीं हो सकेगी?")+'</summary><div>'+dbtn("mkx", ended?"🚫 कक्षा नहीं हो सकी":"🚫 यह कक्षा नहीं हो सकेगी",k)+'</div></details>');
    return h+'</div>';
  }
  /* (P-8b) भरपाई-कक्षा का फ़ॉर्म: तारीख़, शुरू और ख़त्म का समय; बताकर रद्द करने पर कारण भी */
  function mkForm(cid, s, F){
    var k=' data-id="'+esc(cid)+'" data-n="'+s.n+'"', told=F.kind==="told";
    var h='<div class="k9grid ocmk" style="margin-top:8px">';
    if(told) h+='<div class="k9f k9full"><label>कक्षा न होने का कारण (ज़रूरी)</label><textarea class="mkin" data-f="reason"'+k+' rows="2" maxlength="300">'+esc(F.reason||"")+'</textarea></div>';
    h+='<div class="k9f"><label>भरपाई-कक्षा की तारीख़</label><input type="date" class="mkin" data-f="date"'+k+' min="'+todayD()+'" value="'+esc(F.date||"")+'"></div>'+
      '<div class="k9f"><label>शुरू होने का समय</label><input type="time" class="mkin" data-f="from"'+k+' value="'+esc(F.from||"")+'"></div>'+
      '<div class="k9f"><label>ख़त्म होने का समय</label><input type="time" class="mkin" data-f="to"'+k+' value="'+esc(F.to||"")+'"></div>'+
      '<div class="k9full note">'+S("भरपाई-कक्षा अभी से कम से कम 12 घंटे बाद, और 30 दिन के भीतर हो।")+'</div>'+
      (told?'<div class="k9full note">'+S("विद्यार्थियों को कारण नहीं, नई तारीख़ और समय दिखेगा। पुरानी तारीख़ की कड़ी हट जाएगी।")+'</div>':'')+
      '<div class="k9full">'+pbtn("mksave", told?"✅ रद्द करें और भरपाई-कक्षा तय करें":"✅ भरपाई-कक्षा तय करें", k)+obtn("mkclose","✖ बंद करें",k)+'</div></div>';
    return h;
  }
  function keepMk(){ document.querySelectorAll(".mkin").forEach(function(x){ var F=MKF[x.getAttribute("data-id")+"_"+x.getAttribute("data-n")]; if(F) F[x.getAttribute("data-f")]=x.value; }); }
  function clsHtml(cid, side){
    var R=CLS[cid]; if(!OPEN[cid]||!R) return "";
    var canSet=side==="teacher"&&R.canSet&&!VIEW, L=R.classes||[];
    var rank={ missed:0, wait:1 }, up=L.filter(function(x){ return x.state!=="past"; }).sort(function(a,b){ return (rank[a.state]!=null?rank[a.state]:2)-(rank[b.state]!=null?rank[b.state]:2); }),
        past=L.filter(function(x){ return x.state==="past"; });
    var h='<div class="k1pane"><div class="r2">'+S("कुल कक्षाएँ:")+' <b>'+L.length+'</b> · '+S("कड़ी लगी:")+' <b>'+(R.linked||0)+'</b>'+
      (R.missed?' · '+S("भरपाई बाक़ी:")+' <b>'+R.missed+'</b>':'')+'</div>';
    if(canSet) h+='<div class="note">'+S("YouTube पर हर कक्षा का live बनाते समय \"Unlisted\" चुनें। फिर उसकी कड़ी यहाँ डालें।")+'</div>'+
      '<div class="note">'+S("फ़ीस देने वाले विद्यार्थी को कड़ी कक्षा से 15 मिनट पहले से कक्षा ख़त्म होने तक मिलती है।")+'</div>'+
      '<div class="note">'+S("कोई कक्षा न हो सके, तो उसी कक्षा में \"कक्षा नहीं हो सकेगी\" दबाएँ और भरपाई-कक्षा की तारीख़ दें।")+'</div>';
    if(!up.length) h+='<div class="r2">'+S("आगे कोई कक्षा नहीं है।")+'</div>';
    var shown=MORE[cid]?up.length:Math.min(up.length,6);
    up.slice(0,shown).forEach(function(x){ h+=clsRow(cid,x,canSet); });
    if(shown<up.length) h+='<div>'+obtn("lmore","⬇ सब आने वाली कक्षाएँ दिखाएँ",' data-id="'+esc(cid)+'"')+'</div>';
    if(past.length) h+='<details class="k1more ocpast"'+(past.some(function(x){ return MKF[cid+"_"+x.n]; })?' open':'')+'><summary>'+S("बीती कक्षाएँ")+' ('+past.length+')</summary><div>'+past.map(function(x){ return clsRow(cid,x,canSet&&x.canCancel); }).join("")+'</div></details>';
    return h+'</div>';
  }
  /* (P-8b) रद्द कक्षाओं की गिनती: नियम और गिनी गई कक्षाएँ (शिक्षक का अपना पैनल) */
  function cpItem(i){
    return '<div class="k1ar ocs"><div class="r2">'+US(rb(i.title))+' · '+S("कक्षा")+' '+i.n+' · '+fd(i.date)+' · '+esc(i.from||"")+' - '+esc(i.to||"")+'</div>'+
      '<div class="r2">'+(i.kind==="told"?S("बताकर रद्द: 1 गिनती"):S("बिना बताए नहीं हुई: 2 गिनती"))+(i.reason?' · '+US(rb(i.reason)):'')+'</div></div>';
  }
  function cpRules(cp){
    var R=["कक्षा न हो सके, तो उसकी भरपाई-कक्षा ज़रूरी है।","कक्षा से पहले बताकर रद्द करें, या कक्षा के बाद 24 घंटे के भीतर बताएँ: 1 गिनती।",
      "कक्षा की कड़ी न लगे और 24 घंटे में कोई न बताए: 2 गिनती।","पिछले 90 दिन में 3 गिनती: निशान (चेतावनी)।",
      "पिछले 90 दिन में 5 गिनती: नया online कोर्स भेजने पर रोक। चल रहे कोर्स चलते रहेंगे।"];
    var h='<details class="k1more ocrules"><summary>'+S("📋 कक्षा न हो सके तो: नियम और आपकी गिनती")+' ('+((cp&&cp.points)||0)+')</summary><div>'+
      '<ol class="ocrl">'+R.map(function(t){ return '<li>'+S(t)+'</li>'; }).join("")+'</ol>';
    var L=(cp&&cp.items)||[];
    if(L.length) h+='<div class="r2"><b>'+S("गिनी गई कक्षाएँ (90 दिन):")+'</b></div>'+L.map(cpItem).join("");
    else h+='<div class="note">'+S("अभी आपकी कोई गिनती नहीं है।")+'</div>';
    return h+'</div></details>';
  }
  function say(ok,t){ var m=$("ocMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.textContent=t; } }
  function sayQ(ok,t){ var m=$("ocqMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.textContent=t; } }
  function failTo(id){ return function(e){ var b=$(id); if(b) b.innerHTML='<span class="note" style="color:#B71C1C">नहीं खुला: '+esc((e&&e.message)||e)+'</span>'; }; }

  /* एक कोर्स का कार्ड: side = "teacher" (अपना कोर्स) या "acs" (जाँच करने वाला) */
  function card(c, side){
    var st=String(c.status||""), id=' data-id="'+esc(c.courseId)+'"';
    var h='<div class="app k1row k1card st-'+esc(st)+'"><div class="k1h"><div class="k1ti">'+US(rb(c.title))+'</div><div class="k1sub">'+(CHIP[st]||"")+'</div></div>';
    if(side==="acs") h+=meta("🧑‍🏫", US(rb(c.teacherName))+' · '+esc(c.teacherRegNo||"")+' · '+S(c.teacherRole==="ustad"?"उस्ताद":"शिक्षक"));
    if(c.className) h+=meta("🏷️", S("कक्षा का नाम:")+' '+US(rb(c.className)));   /* (v6.36) बोर्ड और बैनर वाला नाम */
    h+=meta("🎥", S("live कक्षा"))+
       meta("🗣️", S("पढ़ाने की भाषा:")+' '+US(rb(c.lang)))+
       meta("🗓️", (c.days||[]).map(function(d){ return S(DAYS[d]||""); }).join(", "))+
       meta("🕓", esc(c.from||"")+' - '+esc(c.to||"")+' · '+(c.minutes||0)+' '+S("मिनट"))+
       meta("📅", S("पहली कक्षा:")+' <b>'+fd(c.startDate)+'</b> · '+S("आख़िरी कक्षा:")+' <b>'+fd(c.lastDate)+'</b>')+
       meta("🔢", S("कुल कक्षाएँ:")+' <b>'+(c.classes||0)+'</b>')+
       meta("💰", S("फ़ीस:")+' <b>₹'+(c.fee||0)+'</b>')+
       meta("📄", US(rb(c.about)));
    /* (P-3b) मंज़ूर कोर्स: जुड़े विद्यार्थी और पैसा (शिक्षक: अपना 90 प्रतिशत हिस्सा; ACS: कुल फ़ीस) */
    if(st==="approved") h+=meta("👥", S("जुड़े विद्यार्थी:")+' <b>'+(c.enrolled||0)+'</b>')+
      (side==="teacher"? meta("💵", S("आपका हिस्सा (90 प्रतिशत, दर्ज):")+' <b>₹'+(c.teacherRupees||0)+'</b>')
                       : meta("💵", S("कुल फ़ीस:")+' <b>₹'+(c.grossRupees||0)+'</b>'));
    if(st==="returned") h+='<div class="k1call rd"><div class="ct">'+S("ACS ने यह कोर्स लौटाया है। कारण:")+' '+US(rb(c.returnReason))+'</div>'+
      (side==="teacher"?'<div class="cs">'+S("कमी ठीक करके दोबारा भेजें।")+'</div>':'')+'</div>';
    if(st==="review") h+='<div class="k1call"><div class="ct">'+S(side==="teacher"?"ACS की जाँच का इंतज़ार है।":"यह कोर्स आपकी जाँच का इंतज़ार कर रहा है।")+'</div></div>';
    /* (P-8b) भरपाई-कक्षा बाक़ी (शिक्षक); शिक्षक की रद्द कक्षाओं की गिनती (ACS) */
    if(side==="teacher"&&st==="approved"&&c.needMakeup) h+='<div class="k1call rd"><div class="ct">'+S("⚠️ भरपाई-कक्षा बाक़ी:")+' <b>'+c.needMakeup+'</b></div>'+
      '<div class="cs">'+S("\"🎥 कक्षाएँ और कड़ी\" खोलकर उसकी तारीख़ तय करें।")+'</div></div>';
    if(side==="acs"&&c.cp&&(c.cp.points||c.cp.needMakeup)) h+='<div class="k1call'+(c.cp.stop?' rd':'')+'"><div class="ct">'+S("⚠️ इस शिक्षक की रद्द कक्षाओं की गिनती (90 दिन):")+' <b>'+c.cp.points+'</b>'+
      (c.cp.stop?' '+S("(रोक)"):(c.cp.mark?' '+S("(निशान)"):''))+'</div>'+(c.cp.needMakeup?'<div class="cs">'+S("भरपाई-कक्षा बाक़ी:")+' '+c.cp.needMakeup+'</div>':'')+'</div>';
    if(st==="approved") h+='<div class="k1call gn"><div class="ct">'+S("✅ ACS ने यह कोर्स मंज़ूर किया है।")+'</div>'+
      '<div class="cs">'+S("कोर्स विद्यार्थियों की सूची में है। पहली कक्षा शुरू होने तक वे फ़ीस देकर जुड़ सकते हैं।")+'</div></div>';
    /* (P-5b) रद्द कोर्स: किसने, कब, कारण; हर जुड़े विद्यार्थी को पूरी फ़ीस वापस */
    if(st==="cancelled") h+=meta("👥", S("जुड़े विद्यार्थी:")+' <b>'+(c.enrolled||0)+'</b>')+
      '<div class="k1call rd"><div class="ct">'+S("⛔ यह कोर्स रद्द हुआ। कारण:")+' '+US(rb(c.cancelReason))+'</div>'+
      '<div class="cs">'+S(c.cancelledBy==="acs"?"ACS ने रद्द किया।":"शिक्षक ने रद्द किया।")+' '+msDate(c.cancelledAtMs)+'</div>'+
      '<div class="cs">'+S("हर जुड़े विद्यार्थी को पूरी फ़ीस (100 प्रतिशत) वापस जाती है।")+'</div></div>';
    var foot="", more="";
    if(side==="teacher"){
      if(st==="draft"||st==="returned"){ foot+=pbtn("send","📤 जाँच के लिए भेजें",id)+obtn("edit","✏️ बदलें",id); more+=dbtn("drop","🗑️ मसौदा हटाएँ",id); }
      if(st==="review") foot+=obtn("back","↩ जाँच से वापस लें",id);
    } else if(st==="review"){
      foot+=pbtn("ok","✅ मंज़ूर करें",id)+'<button class="abtn k1b no" data-oc="ret"'+id+'>↩ कारण लिखकर लौटाएँ</button> ';
    }
    if(st==="approved") foot+=obtn("cls", side==="teacher"?"🎥 कक्षाएँ और कड़ी":"🎥 कक्षाएँ देखें", id+' aria-expanded="'+(OPEN[c.courseId]?'true':'false')+'"');
    if(st==="approved"||st==="cancelled") foot+=obtn("lrn","👥 विद्यार्थी-सूची", id+' aria-expanded="'+(LOPEN[c.courseId]?'true':'false')+'"');
    if(st==="approved"&&side==="teacher") foot+=LIVEB.btn(c.courseId,"teacher");   /* (v6.38, P-7b) live कक्षा का पट */
    if(st==="approved"&&!VIEW) more+=dbtn("ccl","⛔ कोर्स रद्द करें (पूरी फ़ीस वापस)",id);
    if(foot||more) h+='<div class="k1foot">'+foot+(more?'<details class="k1more"><summary>'+S("⋯ और विकल्प")+'</summary><div>'+more+'</div></details>':'')+'</div>';
    if(side==="teacher"&&OF&&OF.courseId===c.courseId) h+=formHtml();
    if(st==="approved") h+=clsHtml(c.courseId, side);
    if(st==="approved"||st==="cancelled") h+=lrnHtml(c.courseId, side);
    if(st==="approved"&&side==="teacher") h+=LIVEB.slot(c.courseId);
    return h+'</div>';
  }

  /* प्रस्ताव का फ़ॉर्म: नया कोर्स (courseId नहीं) या मसौदा/लौटाया हुआ कोर्स बदलना */
  function formHtml(){
    var f=OF, h='<div class="k9grid" style="margin-top:10px">';
    h+='<div class="k9f k9full"><label>कोर्स का नाम (5 से 80 अक्षर)</label><input id="ocTitle" type="text" maxlength="80" value="'+esc(f.title||"")+'"></div>';
    h+='<div class="k9f k9full"><label>कोर्स का परिचय (20 से 600 अक्षर)</label><textarea id="ocAbout" rows="4" maxlength="600">'+esc(f.about||"")+'</textarea></div>';
    h+='<div class="k9f"><label>पढ़ाने की भाषा</label><input id="ocLang" type="text" maxlength="40" value="'+esc(f.lang||"")+'"></div>';
    h+='<div class="k9f"><label>कुल कक्षाएँ (1 से 300)</label><input id="ocClasses" type="number" min="1" max="300" step="1" value="'+esc(f.classes==null?"":f.classes)+'"></div>';
    h+='<div class="k9full"><b>'+S("कक्षा के दिन:")+'</b><br>';
    DAYS.forEach(function(n,i){ h+='<label style="display:inline-block;margin:4px 12px 4px 0;font-size:17px">'+
      '<input type="checkbox" class="ocday" value="'+i+'"'+((f.days||[]).indexOf(i)>-1?' checked':'')+'> '+S(n)+'</label>'; });
    h+='</div><div class="k9f"><label>शुरू होने का समय</label><input id="ocFrom" type="time" value="'+esc(f.from||"")+'"></div>'+
      '<div class="k9f"><label>ख़त्म होने का समय</label><input id="ocTo" type="time" value="'+esc(f.to||"")+'"></div>'+
      '<div class="k9f"><label>पहली कक्षा की तारीख़</label><input id="ocStart" type="date" min="'+tomorrow()+'" value="'+esc(f.startDate||"")+'"></div>'+
      '<div class="k9f"><label>फ़ीस (पूरे रुपये में)</label><input id="ocFee" type="number" min="1" max="100000" step="1" value="'+esc(f.fee==null?"":f.fee)+'"></div>'+
      '<div class="k9full note">'+S("एक कक्षा 20 मिनट से 180 मिनट तक की हो।")+'</div>'+
      '<div class="k9full">'+pbtn("save","💾 मसौदा सहेजें")+obtn("cancel","✖ बंद करें")+'</div></div>';
    return h;
  }
  function keepForm(){
    if(!OF) return;
    var v=function(id){ var e=$(id); return e?e.value:undefined; };
    if($("ocTitle")){ OF.title=v("ocTitle"); OF.about=v("ocAbout"); OF.lang=v("ocLang"); OF.classes=v("ocClasses"); OF.from=v("ocFrom"); OF.to=v("ocTo"); OF.startDate=v("ocStart"); OF.fee=v("ocFee");
      var d=[]; document.querySelectorAll(".ocday:checked").forEach(function(x){ d.push(Number(x.value)); }); OF.days=d; }
  }

  /* ───────── शिक्षक/उस्ताद: pnl-online ───────── */
  function drawMine(){
    var box=$("ocList"); if(!box||!OC) return;
    var sample=!!(VIEW&&VIEW.sample), h="";
    if(!OC.allowed&&!sample){ box.innerHTML='<span class="note">आपका खाता स्वीकृत होने के बाद यहाँ online कोर्स बना सकेंगे।</span>'; return; }
    if(OC.blocked) h+='<div class="k1call rd"><div class="ct">'+S("⚠️ आपका खाता अभी नई कक्षा के लिए बंद है। आप नया कोर्स जाँच के लिए नहीं भेज सकते।")+'</div></div>';
    /* (P-8b) रद्द कक्षाओं की गिनती: रोक (5), निशान (3), भरपाई बाक़ी */
    var cp=OC.cp;
    if(cp&&cp.stop) h+='<div class="k1call rd"><div class="ct">'+S("⛔ पिछले 90 दिन में आपकी रद्द कक्षाओं की गिनती:")+' <b>'+cp.points+'</b></div>'+
      '<div class="cs">'+S("5 या ज़्यादा गिनती पर नया online कोर्स जाँच के लिए नहीं भेजा जा सकता।")+'</div>'+
      '<div class="cs">'+S("आपके चल रहे कोर्स चलते रहेंगे। यह रोक ACS हटा सकता है।")+'</div></div>';
    else if(cp&&cp.mark) h+='<div class="k1call"><div class="ct">'+S("⚠️ निशान: पिछले 90 दिन में आपकी रद्द कक्षाओं की गिनती:")+' <b>'+cp.points+'</b></div>'+
      '<div class="cs">'+S("5 गिनती होने पर नया कोर्स भेजने पर रोक लगेगी।")+'</div></div>';
    if(cp&&cp.needMakeup) h+='<div class="k1call rd"><div class="ct">'+S("⚠️ भरपाई-कक्षा बाक़ी:")+' <b>'+cp.needMakeup+'</b></div>'+
      '<div class="cs">'+S("नीचे कोर्स के \"🎥 कक्षाएँ और कड़ी\" में उसकी तारीख़ तय करें।")+'</div></div>';
    if(OC.allowed||sample) h+=cpRules(cp);
    var L=OC.items||[];
    if(OF&&!OF.courseId) h+=formHtml();
    else if(OC.canCreate||sample) h+='<div>'+pbtn("new","➕ नया कोर्स लिखें")+'</div>';
    else h+='<div class="note">'+S("एक समय में 5 से ज़्यादा अधूरे या जाँच वाले कोर्स नहीं रखे जा सकते।")+'</div>';
    if(!L.length) h+='<div class="note">'+S("अभी आपका कोई online कोर्स नहीं है।")+'</div>';
    L.forEach(function(c){ h+=card(c,"teacher"); });
    box.innerHTML=h;
  }
  async function reload(){ OC=((await call("listMyOnlineCourses",{})).data)||{}; drawMine(); }
  LAZY["pnl-online"]=async function(){ try{ await reload(); }catch(e){ failTo("ocList")(e); } };

  /* ───────── ACS (Founder, Admin): pnl-ocq ───────── */
  var QT=[["review","⏳ जाँच में"],["approved","✅ मंज़ूर हुए"],["returned","↩ लौटाए गए"],["cancelled","⛔ रद्द"],["refund","💸 वापसी बाक़ी"],["msgk","🚩 शिकायतें"],["bnr","🏷️ बैनर-नाम"],["cpk","🚫 रद्द कक्षाएँ"]];
  /* (P-8b) "🚫 रद्द कक्षाएँ": जिन शिक्षकों की online कक्षा रद्द हुई या बिना बताए नहीं हुई; गिनती शून्य करना (कारण के साथ) */
  function cpCard(x){
    var id=' data-id="'+esc(x.teacherRegNo)+'"';
    var h='<div class="app k1row k1card st-'+(x.stop?'returned':(x.mark?'review':'approved'))+'"><div class="k1h"><div class="k1ti">'+US(rb(x.teacherName))+'</div><div class="k1sub">'+
      (x.stop?'<span class="chip canc">'+S("⛔ रोक")+'</span>':(x.mark?'<span class="chip prov">'+S("⚠️ निशान")+'</span>':''))+'</div></div>'+
      meta("🧑‍🏫", esc(x.teacherRegNo||"")+' · '+S(x.teacherRole==="ustad"?"उस्ताद":"शिक्षक"))+
      meta("🔢", S("गिनती (90 दिन):")+' <b>'+(x.points||0)+'</b> · '+S("बताकर रद्द:")+' '+(x.told||0)+' · '+S("बिना बताए:")+' '+(x.untold||0))+
      (x.needMakeup?meta("📅", S("भरपाई-कक्षा बाक़ी:")+' <b>'+x.needMakeup+'</b>'):'');
    (x.items||[]).slice(0,10).forEach(function(i){ h+=cpItem(i); });
    if(x.points) h+='<div class="k1foot">'+obtn("cplift", x.stop?"🔓 रोक हटाएँ (गिनती शून्य करें)":"🔓 गिनती शून्य करें", id)+'</div>';
    return h+'</div>';
  }
  /* (P-6b) संदेश-शिकायतें: KST = खुली या बंद, KT = पढ़ी गई बातचीत (शिकायत-वार) */
  var KST="open", KT={};
  /* (N-2b) बैनर-नाम: केंद्र, वर्कशॉप, शिक्षक और उस्ताद का माँगा हुआ नाम; BST = जाँच में, मंज़ूर या लौटाए गए */
  var BST="pending", BSTS=[["pending","⏳ जाँच में"],["approved","✅ मंज़ूर हुए"],["rejected","↩ लौटाए गए"]];
  var BROLE={ center:"केंद्र", workshop:"वर्कशॉप", teacher:"शिक्षक", ustad:"उस्ताद" };
  function bcard(x){
    var id=' data-id="'+esc(x.regNo)+'"', pend=x.status==="pending", ok=x.status==="approved";
    var h='<div class="app k1row k1card st-'+(pend?"review":(ok?"approved":"returned"))+'"><div class="k1h"><div class="k1ti">'+US(rb(x.name))+'</div><div class="k1sub">'+
      (pend?'<span class="chip prov">'+S("⏳ जाँच में")+'</span>':(ok?'<span class="chip appr">'+S("✅ मंज़ूर हुआ")+'</span>':'<span class="chip canc">'+S("↩ लौटाया गया")+'</span>'))+'</div></div>'+
      meta("🏢", S(BROLE[x.role]||"—")+' · '+esc(x.regNo||""))+
      meta("🏷️", S("पुराना नाम:")+' '+(x.old?US(rb(x.old)):S("कोई नहीं")))+
      (x.district?meta("📍", GE(x.district)):"")+
      meta("🕒", msWhen(x.askedAtMs));
    if(x.watch) h+='<div class="k1call rd"><div class="ct">'+S("⚠️ इस नाम में किसी संस्था या सरकार का नाम है।")+'</div><div class="cs">'+S("उस संस्था की लिखित अनुमति के बिना यह नाम मंज़ूर न करें।")+'</div></div>';
    if(x.status==="rejected"&&x.reason) h+='<div class="k1call"><div class="ct">'+S("लौटाने का कारण:")+' '+US(rb(x.reason))+'</div></div>';
    if(pend) h+='<div class="k1foot">'+pbtn("bok","✅ नाम मंज़ूर करें",id)+obtn("bret","↩ कारण लिखकर लौटाएँ",id)+'</div>';
    return h+'</div>';
  }
  function msWhen(ms){ if(!ms) return "—"; var d=new Date(Number(ms)+5.5*3600000).toISOString(); return d.slice(8,10)+"-"+d.slice(5,7)+"-"+d.slice(0,4)+" "+d.slice(11,16); }
  function kcard(k){
    var id=' data-id="'+esc(k.complaintId)+'"', open=k.status==="open", T=KT[k.complaintId];
    var h='<div class="app k1row k1card st-returned"><div class="k1h"><div class="k1ti">'+US(rb(k.courseTitle))+'</div><div class="k1sub">'+
      (open?'<span class="chip canc">🚩 खुली</span>':'<span class="chip">✔ बंद</span>')+'</div></div>'+
      meta("🧑‍🎓", US(rb(k.studentName))+' · '+esc(k.studentRegNo||"")+(k.minor?' <span class="chip">'+S("18 से कम")+'</span>':''))+
      meta("👨‍🏫", US(rb(k.teacherName))+' · '+esc(k.teacherRegNo||""))+
      meta("🕒", msWhen(k.atMs))+
      '<div class="k1call rd"><div class="ct">'+S("शिकायत:")+' '+US(rb(k.reason))+'</div></div>';
    if(!open) h+='<div class="k1call"><div class="ct">'+S("क्या किया:")+' '+US(rb(k.closeNote))+'</div>'+(k.blocked?'<div class="cs">'+S("⛔ इस शिक्षक के संदेश बंद हैं।")+'</div>':'')+'</div>';
    if(T){ h+='<div class="k1pane omk">'+(T.items||[]).map(function(m){
        return '<div class="omb'+(m.fromSide==="teacher"?'':' me')+'"><div class="omt">'+US(rb(m.text))+'</div><div class="omm">'+S(m.fromSide==="teacher"?"🧑‍🏫 शिक्षक":"🎓 विद्यार्थी")+' · '+msWhen(m.atMs)+'</div></div>'; }).join("")+
        ((T.items||[]).length?'':'<div class="note">'+S("इस बातचीत में अभी कोई संदेश नहीं है।")+'</div>')+'</div>'; }
    var foot=obtn("kread", T?"✖ बातचीत छिपाएँ":"💬 बातचीत पढ़ें", id), more="";
    if(open){ foot+=pbtn("kclose","✔ शिकायत बंद करें",id); more+=dbtn("kblock","⛔ बंद करें और शिक्षक के संदेश रोकें",id); }
    else if(k.blocked) foot+=obtn("kopen","🔓 शिक्षक के संदेश फिर खोलें",id);
    h+='<div class="k1foot">'+foot+(more?'<details class="k1more"><summary>'+S("⋯ और विकल्प")+'</summary><div>'+more+'</div></details>':'')+'</div>';
    return h+'</div>';
  }
  function refRow(r){
    var k=' data-id="'+esc(r.enrollmentId)+'"';
    var why=r.why==="cancelled"?S("⛔ कोर्स रद्द: पूरी फ़ीस (100 प्रतिशत)"):S("↩ विद्यार्थी ने छोड़ा: 90 प्रतिशत");
    return '<div class="app k1row k1card st-returned"><div class="k1h"><div class="k1ti">'+US(rb(r.courseTitle))+'</div><div class="k1sub"><span class="chip canc">'+S(r.stuck?"⚠️ वापसी अटकी":"💸 वापसी बाक़ी")+'</span></div></div>'+
      meta("🧑‍🎓", US(rb(r.studentName))+' · '+esc(r.studentRegNo))+
      meta("💰", S("लौटानी है:")+' <b>₹'+(r.refundRupees||0)+'</b> · '+why)+
      meta("🧾", 'order: '+esc(r.orderId)+(r.paymentId?' · payment: '+esc(r.paymentId):''))+
      (r.stuck?'<div class="k1call rd"><div class="ct">'+S("यह वापसी बीच में अटकी है।")+'</div><div class="cs">'+S("पहले Razorpay के dashboard पर यह payment खोलकर देखें कि वापसी गई या नहीं।")+'</div>'+
        '<div class="cs">'+S("गई हो, तो उसका नंबर यहाँ दर्ज करें। न गई हो, तो वहीं से भेजें और फिर दर्ज करें।")+'</div></div>'
      :'<div class="k1call rd"><div class="ct">'+S("Razorpay ने यह वापसी अपने-आप नहीं भेजी।")+'</div><div class="cs">'+S("Razorpay के dashboard से यह payment खोलकर वापसी भेजें। फिर यहाँ दर्ज करें।")+'</div></div>')+
      '<div class="k1foot">'+pbtn("rdone","✅ वापसी भेज दी (दर्ज करें)",k)+'</div></div>';
  }
  function drawQ(){
    var box=$("ocqList"); if(!box||!Q) return;
    var h='<div class="k1seg oc6">'+QT.map(function(t){ return '<button type="button" class="k1m ocq'+(QS===t[0]?' on':'')+'" data-oc="qs" data-v="'+t[0]+'" aria-pressed="'+(QS===t[0]?'true':'false')+'">'+S(t[1])+'</button>'; }).join(" ")+'</div>';
    var L=Q.items||[];
    if(QS==="refund"){ h+='<div class="k1foot" style="margin-top:10px">'+pbtn("rrun","💸 वापसी आगे बढ़ाएँ")+'</div>'+
        '<div class="note">'+S("रद्द कोर्स की जो वापसी अभी कतार में हैं, यह बटन उन्हें Razorpay से भेजता है।")+'</div>'+
        '<div class="r2" style="margin-top:10px">'+S("कुल:")+' <b>'+L.length+'</b></div>';
      if(!L.length) h+='<span class="note">'+S("अभी कोई वापसी बाक़ी नहीं है।")+'</span>';
      L.forEach(function(r){ h+=refRow(r); }); box.innerHTML=h; return; }
    if(QS==="bnr"){ h+='<div class="note" style="margin-top:10px">'+S("यहाँ केंद्र, वर्कशॉप, शिक्षक और उस्ताद के माँगे हुए बैनर-नाम आते हैं।")+' '+S("मंज़ूरी के बाद यही नाम नेटवर्क की खोज में सबको दिखता है।")+'</div>'+
        '<div class="k1seg">'+BSTS.map(function(t){ return '<button type="button" class="k1m ocq'+(BST===t[0]?' on':'')+'" data-oc="bst" data-v="'+t[0]+'" aria-pressed="'+(BST===t[0]?'true':'false')+'">'+S(t[1])+'</button>'; }).join(" ")+'</div>';
      if(MYDESIG==="founder") h+='<div class="k1call"><div class="ct">'+S("पहले के कुछ नामांकन, पेशकश और कक्षाओं में केंद्र के नाम की जगह मालिक का नाम दर्ज हुआ था।")+'</div>'+
        '<div class="cs">'+S("यह बटन उन्हें केंद्र के अपने नाम से ठीक करता है। प्रमाणपत्र नहीं बदलते।")+'</div><div class="k1foot">'+obtn("brepair","🔧 पुराने नाम ठीक करें")+'</div></div>';
      h+='<div class="r2" style="margin-top:10px">'+S("कुल:")+' <b>'+(Q.total||0)+'</b></div>';
      if(!L.length) h+='<span class="note">'+S("इस सूची में अभी कोई नाम नहीं है।")+'</span>';
      L.forEach(function(x){ h+=bcard(x); }); box.innerHTML=h; return; }
    if(QS==="cpk"){ h+='<div class="note" style="margin-top:10px">'+S("यहाँ वे शिक्षक हैं जिनकी online कक्षा रद्द हुई, या बिना बताए नहीं हुई।")+'</div>'+
        '<div class="note">'+S("बताकर रद्द = 1 गिनती। बिना बताए = 2 गिनती। 90 दिन में 3 गिनती = निशान, 5 गिनती = नए कोर्स पर रोक।")+'</div>'+
        '<div class="r2" style="margin-top:10px">'+S("कुल:")+' <b>'+(Q.total||0)+'</b></div>';
      if(!L.length) h+='<span class="note">'+S("अभी किसी शिक्षक की कोई गिनती नहीं है।")+'</span>';
      L.forEach(function(x){ h+=cpCard(x); }); box.innerHTML=h; return; }
    if(QS==="msgk"){ h+='<div class="note" style="margin-top:10px">'+S("यहाँ विद्यार्थियों की संदेश-शिकायतें हैं। शिक्षक को शिकायत नहीं दिखती।")+'</div>'+
        '<div class="k1foot">'+obtn("kst", KST==="open"?"📁 बंद शिकायतें देखें":"🚩 खुली शिकायतें देखें")+'</div>'+
        '<div class="r2" style="margin-top:10px">'+S(KST==="open"?"खुली शिकायतें:":"बंद शिकायतें:")+' <b>'+(Q.total||0)+'</b></div>';
      if(!L.length) h+='<span class="note">'+S(KST==="open"?"अभी कोई खुली शिकायत नहीं है।":"अभी कोई बंद शिकायत नहीं है।")+'</span>';
      L.forEach(function(k){ h+=kcard(k); }); box.innerHTML=h; return; }
    h+='<div class="r2" style="margin-top:10px">'+S("कुल:")+' <b>'+(Q.total||0)+'</b></div>';
    if(!L.length) h+='<span class="note">'+S(QS==="review"?"अभी जाँच के लिए कोई कोर्स नहीं है।":"इस सूची में अभी कोई कोर्स नहीं है।")+'</span>';
    L.forEach(function(c){ h+=card(c,"acs"); });
    box.innerHTML=h;
  }
  async function loadQ(){ Q=((await call(QS==="refund"?"listOnlineRefundsDue":(QS==="msgk"?"listMsgComplaints":(QS==="bnr"?"listBannerRequests":(QS==="cpk"?"listCancelMarks":"listOnlineCourseQueue"))),{ status:QS==="msgk"?KST:(QS==="bnr"?BST:QS) })).data)||{}; drawQ(); }
  LAZY["pnl-ocq"]=async function(){ try{ await loadQ(); }catch(e){ failTo("ocqList")(e); } };

  document.addEventListener("click", async function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest("[data-oc]"):null; if(!b) return;
    var act=b.getAttribute("data-oc"), id=b.getAttribute("data-id")||"", acs=!!b.closest("#pnl-ocq");
    try{
      keepForm(); keepLinks(); keepMk();
      /* (P-8b) भरपाई-कक्षा */
      if(act==="mkx"||act==="mkm"){
        var sN=Number(b.getAttribute("data-n")), s0=null; ((CLS[id]&&CLS[id].classes)||[]).forEach(function(x){ if(x.n===sN) s0=x; }); if(!s0) return;
        MKF[id+"_"+sN]={ kind:act==="mkx"?"told":"untold", reason:"", date:"", from:s0.from, to:s0.to }; drawMine(); return; }
      if(act==="mkclose"){ delete MKF[id+"_"+b.getAttribute("data-n")]; drawMine(); return; }
      if(act==="mksave"){
        var mN=Number(b.getAttribute("data-n")), MF=MKF[id+"_"+mN]; if(!MF) return;
        if(MF.kind==="told"&&String(MF.reason||"").trim().length<5){ say(false,"कक्षा न होने का कारण लिखें (कम से कम 5 अक्षर)।"); return; }
        if(!MF.date||!MF.from||!MF.to){ say(false,"भरपाई-कक्षा की तारीख़, शुरू और ख़त्म का समय भरें।"); return; }
        if(!confirm(MF.kind==="told"?"यह कक्षा रद्द करें? इसकी 1 गिनती लगेगी। विद्यार्थियों को नई तारीख़ दिखेगी।":"भरपाई-कक्षा की यह तारीख़ तय करें?")) return;
        b.disabled=true;
        var mr=((await call(MF.kind==="told"?"cancelOnlineClass":"setMakeupClass", { courseId:id, classNo:mN, reason:MF.reason||"", date:MF.date, from:MF.from, to:MF.to })).data)||{};
        delete MKF[id+"_"+mN]; CLS[id]=((await call("listOnlineClasses",{ courseId:id })).data)||{}; await reload();
        var mk=mr.makeup||MF;
        say(true,"🔁 भरपाई-कक्षा तय हुई: "+String(mk.date).split("-").reverse().join("-")+", "+mk.from+" - "+mk.to); return; }
      if(act==="cplift"){
        var lr=prompt("गिनती शून्य करने का कारण लिखें (ज़रूरी):"); if(!lr) return;
        if(String(lr).trim().length<5){ sayQ(false,"थोड़ा पूरा लिखें (कम से कम 5 अक्षर)।"); return; }
        if(!confirm("इस शिक्षक की गिनती शून्य करें? निशान और रोक हट जाएँगे। बाक़ी भरपाई-कक्षा फिर भी देनी होगी।")) return;
        b.disabled=true; await call("liftCancelStop",{ regNo:id, reason:lr }); await loadQ(); sayQ(true,"🔓 गिनती शून्य हुई। निशान और रोक हट गए।"); return; }
      if(act==="cls"){
        if(OPEN[id]){ delete OPEN[id]; drawMine(); drawQ(); return; }
        b.disabled=true; CLS[id]=((await call("listOnlineClasses",{ courseId:id })).data)||{}; OPEN[id]=1; drawMine(); drawQ(); return; }
      if(act==="lmore"){ MORE[id]=1; drawMine(); drawQ(); return; }
      /* (P-6b) शिक्षक की विद्यार्थी-सूची से बातचीत; ACS की संदेश-शिकायतें */
      if(act==="msg"){ navGo("pnl-omsg"); if(OM_OPEN) OM_OPEN(id, b.getAttribute("data-r")||""); return; }
      if(act==="kst"){ KST=KST==="open"?"closed":"open"; KT={}; b.disabled=true; await loadQ(); return; }
      /* (N-2b) बैनर-नाम की जाँच */
      if(act==="bst"){ BST=b.getAttribute("data-v")||"pending"; b.disabled=true; await loadQ(); return; }
      if(act==="bok"){
        if(!confirm("यह नाम मंज़ूर करें? मंज़ूरी के बाद यही नाम खोज में सबको दिखेगा।")) return;
        b.disabled=true; await call("decideBannerName",{ regNo:id, approve:true }); await loadQ(); sayQ(true,"✅ नाम मंज़ूर हुआ। अब यही नाम सबको दिखेगा।"); return; }
      if(act==="bret"){
        var br=prompt("नाम लौटाने का कारण लिखें (ज़रूरी):"); if(!br) return;
        if(String(br).trim().length<5){ sayQ(false,"थोड़ा पूरा लिखें (कम से कम 5 अक्षर)।"); return; }
        b.disabled=true; await call("decideBannerName",{ regNo:id, approve:false, reason:br }); await loadQ(); sayQ(true,"↩ नाम कारण के साथ लौटाया गया।"); return; }
      if(act==="brepair"){
        if(!confirm("सब केंद्रों के पुराने नाम ठीक करें? इसमें थोड़ा समय लग सकता है।")) return;
        b.disabled=true; var rp=((await call("repairBannerNames",{})).data)||{};
        var qm=$("ocqMsg"); if(qm){ qm.className="msg ok"; qm.innerHTML=S("🔧 पुराने नाम ठीक हुए। बदले गए रिकॉर्ड:")+' <b>'+(rp.changed||0)+'</b>'; }
        b.disabled=false; return; }
      if(act==="kread"){
        if(KT[id]){ delete KT[id]; drawQ(); return; }
        b.disabled=true; KT[id]=((await call("readComplaintThread",{ complaintId:id })).data)||{ items:[] }; drawQ(); return; }
      if(act==="kclose"||act==="kblock"){
        var kn=prompt(act==="kblock"?"क्या किया, यह लिखें (ज़रूरी)। इस शिक्षक के सब संदेश रुक जाएँगे:":"क्या किया, यह लिखें (ज़रूरी):"); if(!kn) return;
        if(String(kn).trim().length<5){ sayQ(false,"थोड़ा पूरा लिखें (कम से कम 5 अक्षर)।"); return; }
        if(act==="kblock"&&!confirm("इस शिक्षक के सब संदेश रोकें? वह किसी भी विद्यार्थी को संदेश नहीं भेज सकेगा, और विद्यार्थी भी उसे नहीं।")) return;
        b.disabled=true; await call("closeMsgComplaint",{ complaintId:id, note:kn, block:act==="kblock" });
        delete KT[id]; await loadQ(); sayQ(true, act==="kblock"?"⛔ शिकायत बंद हुई और शिक्षक के संदेश रोक दिए गए।":"✔ शिकायत बंद हुई।"); return; }
      if(act==="kopen"){
        var on=prompt("संदेश फिर खोलने का कारण लिखें (ज़रूरी):"); if(!on) return;
        if(String(on).trim().length<5){ sayQ(false,"थोड़ा पूरा लिखें (कम से कम 5 अक्षर)।"); return; }
        b.disabled=true; await call("unblockTeacherMsg",{ complaintId:id, note:on }); await loadQ(); sayQ(true,"🔓 शिक्षक के संदेश फिर खुल गए।"); return; }
      if(act==="lrn"){
        if(LOPEN[id]){ delete LOPEN[id]; drawMine(); drawQ(); return; }
        b.disabled=true; LRN[id]=((await call("listOnlineLearners",{ courseId:id, offset:0 })).data)||{}; LOPEN[id]=1; drawMine(); drawQ(); return; }
      if(act==="lrmore"){
        var R0=LRN[id]||{ items:[] }; b.disabled=true;
        var R1=((await call("listOnlineLearners",{ courseId:id, offset:(R0.items||[]).length })).data)||{};
        R1.items=(R0.items||[]).concat(R1.items||[]); LRN[id]=R1; drawMine(); drawQ(); return; }
      if(act==="ccl"){
        var cr=prompt("यह कोर्स रद्द करने का कारण लिखें (ज़रूरी)। हर जुड़ा विद्यार्थी यह कारण देखेगा:"); if(!cr) return;
        if(String(cr).trim().length<5){ (acs?sayQ:say)(false,"कारण थोड़ा पूरा लिखें (कम से कम 5 अक्षर)।"); return; }
        if(!confirm("यह कोर्स पूरा रद्द करें? हर जुड़े विद्यार्थी को पूरी फ़ीस वापस जाएगी। रद्द किया हुआ कोर्स दोबारा चालू नहीं होता।")) return;
        b.disabled=true; var cx=((await call("cancelOnlineCourse",{ courseId:id, reason:cr })).data)||{};
        delete OPEN[id]; delete LOPEN[id];
        if(acs) await loadQ(); else await reload();
        (acs?sayQ:say)(true, cx.left?"⛔ कोर्स रद्द हुआ। कुछ वापसी अभी कतार में हैं; वे अपने-आप आगे जाएँगी।":"⛔ कोर्स रद्द हुआ। सब विद्यार्थियों की पूरी फ़ीस वापस भेज दी गई।"); return; }
      if(act==="rrun"){
        b.disabled=true; var rr=((await call("runOnlineRefunds",{})).data)||{};
        await loadQ();
        sayQ(true, rr.left?"💸 वापसी आगे बढ़ी। कुछ वापसी अभी बाक़ी हैं; बटन फिर दबाएँ।":(rr.due?"💸 वापसी आगे बढ़ी। Razorpay ने कुछ वापसी नहीं लीं; वे नीचे की सूची में हैं।":"💸 कतार की सब वापसी भेज दी गईं।")); return; }
      if(act==="lset"||act==="lclr"){
        var no=Number(b.getAttribute("data-n")), v=act==="lclr"?"":String(INP[id+"_"+no]||"").trim();
        if(act==="lset"&&!v){ say(false,"YouTube की कड़ी डालें।"); return; }
        if(act==="lclr"&&!confirm("इस कक्षा की कड़ी हटाएँ?")) return;
        b.disabled=true; await call("setOnlineClassLink",{ courseId:id, classNo:no, link:v });
        delete INP[id+"_"+no]; CLS[id]=((await call("listOnlineClasses",{ courseId:id })).data)||{}; drawMine();
        say(true, act==="lclr"?"✖ कड़ी हटा दी गई।":"🔗 कड़ी सहेजी गई।"); return; }
      if(act==="new"){ OF={ days:[] }; drawMine(); return; }
      if(act==="cancel"){ OF=null; drawMine(); return; }
      if(act==="edit"){ var c0=null; ((OC&&OC.items)||[]).forEach(function(x){ if(x.courseId===id) c0=x; }); if(!c0) return;
        OF={ courseId:c0.courseId, title:c0.title, about:c0.about, lang:c0.lang, classes:c0.classes, days:(c0.days||[]).slice(), from:c0.from, to:c0.to, startDate:c0.startDate, fee:c0.fee };
        drawMine(); return; }
      if(act==="save"){
        if(!String(OF.title||"").trim()){ say(false,"कोर्स का नाम लिखें।"); return; }
        b.disabled=true;
        var d={ title:OF.title, about:OF.about, lang:OF.lang, classes:Number(OF.classes), days:OF.days, from:OF.from, to:OF.to, startDate:OF.startDate, fee:Number(OF.fee) };
        if(OF.courseId) d.courseId=OF.courseId;
        await call("saveOnlineCourse", d); OF=null; await reload(); say(true,"💾 मसौदा सहेजा गया। अब इसे जाँच के लिए भेजें।"); return; }
      if(act==="send"){
        if(!confirm("यह कोर्स ACS की जाँच के लिए भेजें? जाँच के समय इसे बदला नहीं जा सकता।")) return;
        b.disabled=true; await call("submitOnlineCourse",{ courseId:id }); OF=null; await reload(); say(true,"📤 कोर्स जाँच के लिए भेजा गया।"); return; }
      if(act==="back"){
        b.disabled=true; await call("withdrawOnlineCourse",{ courseId:id }); await reload(); say(true,"↩ कोर्स जाँच से वापस आ गया। अब आप इसे बदल सकते हैं।"); return; }
      if(act==="drop"){
        if(!confirm("यह मसौदा हटाएँ? हटाने के बाद यह वापस नहीं आता।")) return;
        b.disabled=true; await call("withdrawOnlineCourse",{ courseId:id, drop:true }); if(OF&&OF.courseId===id) OF=null; await reload(); say(true,"🗑️ मसौदा हटा दिया गया।"); return; }
      if(act==="qs"){ QS=b.getAttribute("data-v")||"review"; await loadQ(); return; }
      if(act==="ok"){
        if(!confirm("यह कोर्स मंज़ूर करें?")) return;
        b.disabled=true; await call("decideOnlineCourse",{ courseId:id, approve:true }); await loadQ(); sayQ(true,"✅ कोर्स मंज़ूर हुआ।"); return; }
      if(act==="rdone"){
        var rn=prompt("Razorpay की वापसी का नंबर (rfnd_…) या छोटा नोट लिखें (ज़रूरी):"); if(!rn) return;
        b.disabled=true; await call("markOnlineRefundPaid",{ enrollmentId:id, note:rn }); await loadQ(); sayQ(true,"✅ वापसी दर्ज हुई।"); return; }
      if(act==="ret"){
        var why=prompt("लौटाने का कारण लिखें (ज़रूरी):"); if(!why) return;
        b.disabled=true; await call("decideOnlineCourse",{ courseId:id, approve:false, reason:why }); await loadQ(); sayQ(true,"↩ कोर्स कारण के साथ लौटाया गया।"); return; }
    }catch(e){
      b.disabled=false;
      (acs?sayQ:say)(false,"नहीं हुआ: "+((e&&e.message)||e));
    }
  });
})(); /* oc-block end */

/* ═══════════════════════════════════════════════════════════════
   (P-3b · 18-Nov-2026) ol-block: विद्यार्थी, नौकरी-इच्छुक और उद्यमी के घर में "💻 शिक्षकों के online कोर्स" (pnl-olearn)।
   server: class_server.js v2.0 (खेप P-3a): listOnlineCatalog · createOnlineCourseOrder · verifyOnlineCoursePayment ·
   syncOnlinePayments · myOnlineCourses · openOnlineClass · withdrawOnlineEnrollment।
   फ़ीस की रक़म हमेशा server तय करता है। पहली कक्षा से पहले छोड़ने पर 90 प्रतिशत वापस (Founder का फ़ैसला 15)।
   18 से कम उम्र: भुगतान अभिभावक की सहमति से ही (server भी जाँचता है)।
   कक्षा की कड़ी दो कदम में: "▶ कक्षा खोलें" से server कड़ी देता है, फिर "▶ YouTube पर कक्षा देखें" (popup-रोक से बचाव)।
   (P-5b · 18-Nov-2026) शिक्षक या ACS ने कोर्स रद्द किया: कार्ड पर "⛔ कोर्स रद्द", कारण, और पूरी फ़ीस की वापसी की हालत।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  function call(name, data){ return httpsCallable(functions, name)(data); }
  function S(t){ return '<span>'+t+'</span>'; }
  function rb(t){ return String(t==null?"":t).replace(/\[/g,"(").replace(/\]/g,")"); }
  function fd(s){ return /^\d{4}-\d{2}-\d{2}$/.test(String(s||"")) ? String(s).split("-").reverse().join("-") : "—"; }
  var DAYS=["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"];
  function pbtn(act, label, extra){ return '<button class="abtn k1b ok" data-ol="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function dbtn(act, label, extra){ return '<button class="abtn k1b ol dg" data-ol="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function obtn(act, label, extra){ return '<button class="abtn k1b ol" data-ol="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function meta(ico, body){ return '<div class="k1meta"><span class="mi">'+ico+'</span><span>'+body+'</span></div>'; }
  function days(x){ return (x.days||[]).map(function(d){ return S(DAYS[d]||""); }).join(", "); }
  function roleOf(r){ return S(r==="ustad"?"उस्ताद":"शिक्षक"); }
  function loadRzp(){
    return new Promise(function(res,rej){
      if(window.Razorpay){ res(); return; }
      var s=document.createElement("script"); s.src="https://checkout.razorpay.com/v1/checkout.js";
      s.onload=function(){ res(); }; s.onerror=function(){ rej(new Error("भुगतान-पृष्ठ नहीं खुला — network जाँचें")); };
      document.body.appendChild(s);
    });
  }
  function isMinor(){
    try{ var d=new Date(String((EXT_REG&&EXT_REG.dob)||"")); if(isNaN(d.getTime())) return false;
      var n=new Date(), a=n.getFullYear()-d.getFullYear(); if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate())) a--; return a<18; }catch(e){ return false; }
  }
  var MINE=null, CAT=null, LINK={};
  function say(ok,t){ var m=$("olMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.textContent=t; } }
  function failTo(id){ return function(e){ var b=$(id); if(b) b.innerHTML='<span class="note" style="color:#B71C1C">नहीं खुला: '+esc((e&&e.message)||e)+'</span>'; }; }

  function refundSay(st){
    return S(st==="refunded"?"वापसी Razorpay से भेज दी गई है। बैंक में आने में 5 से 7 कार्य-दिवस लग सकते हैं।"
      :(st==="due"?"वापसी ACS का दफ़्तर भेजेगा।":"वापसी हो रही है।"));
  }
  /* मेरा एक कोर्स */
  function mineCard(x){
    var id=' data-id="'+esc(x.courseId)+'"', act=x.status==="active", ccl=x.status==="cancelled";
    var h='<div class="app k1row k1card st-'+(act?'active':'returned')+'"><div class="k1h"><div class="k1ti">'+US(rb(x.title))+'</div><div class="k1sub">'+
      (act?'<span class="chip appr">✅ जुड़े हैं</span>':(ccl?'<span class="chip canc">⛔ कोर्स रद्द</span>':'<span class="chip">↩ छोड़ दिया</span>'))+'</div></div>'+
      (x.className?meta("🏷️", S("कक्षा का नाम:")+' '+US(rb(x.className))):'')+
      meta("🧑‍🏫", US(rb(x.teacherName))+' · '+roleOf(x.teacherRole))+
      meta("🗣️", S("पढ़ाने की भाषा:")+' '+US(rb(x.lang)))+
      meta("🗓️", days(x))+
      meta("🕓", esc(x.from)+' - '+esc(x.to))+
      meta("📅", S("पहली कक्षा:")+' <b>'+fd(x.startDate)+'</b> · '+S("आख़िरी कक्षा:")+' <b>'+fd(x.lastDate)+'</b>');
    if(act){
      h+=meta("📊", S("कक्षाएँ हो चुकीं:")+' <b>'+(x.held||0)+' / '+(x.classes||0)+'</b> · '+S("आपने खोलीं:")+' <b>'+(x.attended||0)+'</b>');
      var nx=x.next;
      if(nx&&nx.state==="open"){
        h+='<div class="k1call gn"><div class="ct">'+S("🔴 कक्षा अभी चालू है:")+' '+S("कक्षा")+' '+nx.n+'</div><div class="olgo">'+
          (LINK[x.courseId] ? '<a class="abtn k1b ok" target="_blank" rel="noopener" href="'+esc(LINK[x.courseId])+'">▶ <span>YouTube पर कक्षा देखें</span></a>'
                            : pbtn("open","▶ कक्षा खोलें",id+' data-n="'+nx.n+'"'))+LIVEB.btn(x.courseId,"learner")+'</div></div>'+LIVEB.slot(x.courseId);
      } else if(nx){
        h+='<div class="k1call"><div class="ct">'+S("अगली कक्षा:")+' '+S("कक्षा")+' '+nx.n+' · '+S(DAYS[nx.day]||"")+' '+fd(nx.date)+' · '+esc(nx.from)+' - '+esc(nx.to)+(nx.makeup?' <span class="chip">🔁 भरपाई-कक्षा</span>':'')+'</div>'+
          '<div class="cs">'+S("कक्षा की कड़ी कक्षा से 15 मिनट पहले यहीं खुलेगी।")+'</div></div>';
      } else h+='<div class="note">'+S("इस कोर्स की सब कक्षाएँ हो चुकी हैं।")+'</div>';
      /* (P-8b) न हुई कक्षा (शिक्षक भरपाई की तारीख़ देंगे) और आने वाली भरपाई-कक्षाएँ */
      (x.missed||[]).forEach(function(m){ h+='<div class="k1call rd"><div class="ct">'+S("⚠️ यह कक्षा नहीं हुई:")+' '+S("कक्षा")+' '+m.n+' · '+fd(m.date)+'</div>'+
        '<div class="cs">'+S("शिक्षक इसकी भरपाई-कक्षा की तारीख़ देंगे। वह यहीं दिखेगी।")+'</div></div>'; });
      (x.makeups||[]).forEach(function(m){ h+='<div class="k1call"><div class="ct">'+S("🔁 भरपाई-कक्षा:")+' '+S("कक्षा")+' '+m.n+' · '+S(DAYS[m.day]||"")+' '+fd(m.date)+' · '+esc(m.from)+' - '+esc(m.to)+'</div>'+
        '<div class="cs">'+S("पहले की तारीख़:")+' '+fd(m.origDate)+'</div></div>'; });
      h+='<div class="k1foot">'+obtn("msg","✉️ शिक्षक को संदेश",id)+
        (x.canWithdraw?'<details class="k1more"><summary>'+S("⋯ और विकल्प")+'</summary><div>'+dbtn("leave","↩ कोर्स छोड़ें (90 प्रतिशत वापस)",id)+'</div></details>':'')+'</div>';
    } else if(ccl){
      /* (P-5b) रद्द कोर्स: कारण और पूरी फ़ीस की वापसी */
      h+='<div class="k1call rd"><div class="ct">'+S("⛔ यह कोर्स रद्द हो गया है। कारण:")+' '+US(rb(x.cancelReason))+'</div>'+
        '<div class="cs">'+S("आपकी पूरी फ़ीस वापस:")+' <b>₹'+(x.refundRupees||x.feeRupees||0)+'</b></div><div class="cs">'+refundSay(x.refundStatus)+'</div></div>';
    } else if(x.refundRupees){
      h+='<div class="k1call"><div class="ct">'+S("वापसी:")+' <b>₹'+x.refundRupees+'</b></div><div class="cs">'+refundSay(x.refundStatus)+'</div></div>';
    }
    return h+'</div>';
  }
  /* जुड़ने के लिए खुला एक कोर्स */
  function catCard(c){
    var id=' data-id="'+esc(c.courseId)+'"';
    var h='<div class="app k1row k1card st-review"><div class="k1h"><div class="k1ti">'+US(rb(c.title))+'</div><div class="k1sub"><span class="k1bt">₹'+(c.fee||0)+'</span></div></div>'+
      (c.className?meta("🏷️", S("कक्षा का नाम:")+' '+US(rb(c.className))):'')+
      meta("🧑‍🏫", US(rb(c.teacherName))+' · '+roleOf(c.teacherRole))+
      meta("📄", US(rb(c.about)))+
      meta("🗣️", S("पढ़ाने की भाषा:")+' '+US(rb(c.lang)))+
      meta("🗓️", days(c))+
      meta("🕓", esc(c.from)+' - '+esc(c.to)+' · '+(c.minutes||0)+' '+S("मिनट"))+
      meta("📅", S("पहली कक्षा:")+' <b>'+fd(c.startDate)+'</b> · '+S("आख़िरी कक्षा:")+' <b>'+fd(c.lastDate)+'</b>')+
      meta("🔢", S("कुल कक्षाएँ:")+' <b>'+(c.classes||0)+'</b>')+
      meta("👥", S("जुड़े विद्यार्थी:")+' <b>'+(c.enrolled||0)+'</b>');
    if(c.joined) h+='<div class="k1call gn"><div class="ct">'+S("✅ आप इस कोर्स से जुड़े हैं।")+'</div></div>';
    else if(c.own) h+='<div class="note">'+S("यह आपका अपना कोर्स है।")+'</div>';
    else h+='<div class="k1foot">'+pbtn("buy",'💳 <span>फ़ीस देकर जुड़ें</span> (₹'+(c.fee||0)+')',id)+'</div>';
    return h+'</div>';
  }
  function drawMine(){
    var box=$("olMine"); if(!box||!MINE) return;
    box.innerHTML=MINE.length ? MINE.map(mineCard).join("") : '<span class="note">'+S("आप अभी किसी शिक्षक के online कोर्स से नहीं जुड़े हैं।")+'</span>';
  }
  function drawCat(){
    var box=$("olCat"); if(!box||!CAT) return;
    box.innerHTML=CAT.length ? CAT.map(catCard).join("") : '<span class="note">'+S("अभी जुड़ने के लिए कोई कोर्स खुला नहीं है।")+'</span>';
  }
  async function reload(){
    try{ await call("syncOnlinePayments",{}); }catch(e){ /* देखने का मोड, या पुराना server: सूची फिर भी खुले */ }
    MINE=(((await call("myOnlineCourses",{})).data)||{}).items||[];
    CAT=(((await call("listOnlineCatalog",{})).data)||{}).items||[];
    drawMine(); drawCat();
  }
  LAZY["pnl-olearn"]=async function(){ try{ await reload(); }catch(e){ failTo("olMine")(e); } };

  document.addEventListener("click", async function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest("[data-ol]"):null; if(!b) return;
    var act=b.getAttribute("data-ol"), id=b.getAttribute("data-id")||"";
    try{
      if(act==="buy"){
        if(!confirm("पहली कक्षा शुरू होने से पहले कोर्स छोड़ें, तो 90 प्रतिशत फ़ीस वापस मिलती है। पहली कक्षा शुरू होने के बाद फ़ीस वापस नहीं होती। भुगतान करें?")) return;
        var ga=false;
        if(isMinor()){ if(!confirm("आपकी उम्र 18 साल से कम है। यह भुगतान अभिभावक की सहमति से ही हो सकता है। क्या आपके अभिभावक इस भुगतान से सहमत हैं?")) return; ga=true; }
        b.disabled=true;
        var o=((await call("createOnlineCourseOrder",{ courseId:id, guardianAgree:ga })).data)||{};
        await loadRzp();
        var rz=new window.Razorpay({ key:o.keyId, order_id:o.orderId, amount:o.amount, currency:"INR", name:"Applied Computer School", description:String(o.title||"").slice(0,250),
          handler:async function(rsp){
            try{ var v=((await call("verifyOnlineCoursePayment",{ razorpay_order_id:rsp.razorpay_order_id, razorpay_payment_id:rsp.razorpay_payment_id, razorpay_signature:rsp.razorpay_signature })).data)||{};
              await reload(); say(true, v.duplicate?"यह कोर्स पहले से जुड़ा था। दूसरा भुगतान पूरा वापस होगा।":"🎉 आप कोर्स से जुड़ गए।");
            }catch(e2){ say(false,"नहीं हुआ: "+((e2&&e2.message)||e2)); b.disabled=false; } },
          modal:{ ondismiss:function(){ b.disabled=false; } } });
        rz.open(); return;
      }
      if(act==="msg"){ navGo("pnl-omsg"); if(OM_OPEN) OM_OPEN(id, ""); return; }
      if(act==="open"){
        b.disabled=true;
        var r=((await call("openOnlineClass",{ courseId:id, classNo:Number(b.getAttribute("data-n")) })).data)||{};
        LINK[id]=r.link; drawMine(); say(true,"▶ कक्षा की कड़ी तैयार है। \"YouTube पर कक्षा देखें\" दबाएँ।"); return;
      }
      if(act==="leave"){
        if(!confirm("कोर्स छोड़ें? पहली कक्षा से पहले छोड़ने पर फ़ीस का 90 प्रतिशत वापस मिलता है। छोड़ने के बाद कक्षा की कड़ी नहीं मिलेगी।")) return;
        b.disabled=true;
        var w=((await call("withdrawOnlineEnrollment",{ courseId:id })).data)||{};
        await reload(); say(true, w.refundStatus==="refunded"?"↩ कोर्स छोड़ दिया। वापसी Razorpay से भेज दी गई है।":"↩ कोर्स छोड़ दिया। वापसी ACS का दफ़्तर भेजेगा।"); return;
      }
    }catch(e){ b.disabled=false; say(false,"नहीं हुआ: "+((e&&e.message)||e)); }
  });
})(); /* ol-block end */

/* ═══════════════════════════════════════════════════════════════
   (P-6b · 19-Nov-2026) om-block: "✉️ संदेश" (pnl-omsg): शिक्षक और उसके online कोर्स के विद्यार्थी के बीच निजी संदेश।
   server: class_server.js v2.2 (खेप P-6a): listMyThreads · openThread · sendMessage · reportThread ·
   myGuardianContact · setGuardianEmail · confirmGuardianEmail।
   Founder के तीन पहरे: 18 से कम उम्र के विद्यार्थी के हर संदेश की प्रति अभिभावक के email पर (email code से पक्का);
   कोई संदेश न मिटे, न बदले (यहाँ ऐसा कोई बटन ही नहीं); विद्यार्थी का "🚩 शिकायत" बटन (शिक्षक को कभी नहीं दिखता)।
   संदेश में फ़ोन नंबर, email या कड़ी नहीं: server रोकता है। देखने के मोड में बातचीत पढ़ी जाती है, लिखने का डिब्बा नहीं दिखता।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  function call(name, data){ return httpsCallable(functions, name)(data); }
  function S(t){ return '<span>'+t+'</span>'; }
  function rb(t){ return String(t==null?"":t).replace(/\[/g,"(").replace(/\]/g,")"); }
  function pbtn(act, label, extra){ return '<button class="abtn k1b ok" data-om="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function obtn(act, label, extra){ return '<button class="abtn k1b ol" data-om="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function dbtn(act, label, extra){ return '<button class="abtn k1b ol dg" data-om="'+act+'"'+(extra||'')+'>'+label+'</button> '; }
  function meta(ico, body){ return '<div class="k1meta"><span class="mi">'+ico+'</span><span>'+body+'</span></div>'; }
  function when(ms){ if(!ms) return "—"; var d=new Date(Number(ms)+5.5*3600000).toISOString(); return d.slice(8,10)+"-"+d.slice(5,7)+"-"+d.slice(0,4)+" "+d.slice(11,16); }
  var LIST=null, COURSES=null, GC=null, TH=null, CUR=null, DRAFT="";
  function learnerHouse(){ return !!$("pnl-olearn"); }
  function say(ok,t){ var m=$("omMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.textContent=t; } }
  function failTo(id){ return function(e){ var b=$(id); if(b) b.innerHTML='<span class="note" style="color:#B71C1C">नहीं खुला: '+esc((e&&e.message)||e)+'</span>'; }; }

  /* अभिभावक का email (सिर्फ़ 18 से कम उम्र के विद्यार्थी के घर में) */
  function drawGuard(){
    var box=$("omGuard"); if(!box) return;
    if(!GC||!GC.minor){ box.innerHTML=""; return; }
    if(GC.verified&&!GC.edit){ box.innerHTML='<div class="k1call gn"><div class="ct">'+S("🛡️ अभिभावक का email जुड़ा है:")+' <b>'+esc(GC.email)+'</b></div>'+
        '<div class="cs">'+S("आपके और शिक्षक के बीच के हर संदेश की प्रति इसी email पर जाती है।")+'</div>'+
        (VIEW?'':'<div>'+obtn("gedit","✏️ email बदलें")+'</div>')+'</div>'; return; }
    var h='<div class="k1call omg"><div class="ct">'+S("🛡️ अभिभावक का email जोड़ें")+'</div>'+
      '<div class="cs">'+S("18 साल से कम उम्र में संदेश तभी खुलते हैं, जब अभिभावक का email जुड़ जाए। उस email पर हर संदेश की प्रति जाएगी।")+'</div>';
    if(VIEW){ box.innerHTML=h+'<div class="cs">'+S("अभी अभिभावक का email नहीं जुड़ा है।")+'</div></div>'; return; }
    if(GC.pending) h+='<div class="cs">'+S("code भेजा गया:")+' <b>'+esc(GC.pending)+'</b></div><div class="cs">'+S("अभिभावक से code पूछकर यहाँ लिखें।")+'</div>'+
      '<div class="omf"><input id="omCode" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="6 अंकों का code"></div>'+
      '<div>'+pbtn("gconf","✅ code जाँचें")+obtn("gnew","↻ दूसरा email या नया code")+'</div>';
    else h+='<div class="omf"><input id="omGmail" type="email" inputmode="email" autocomplete="off" maxlength="120" placeholder="अभिभावक का email"></div>'+
      '<div>'+pbtn("gsend","📧 code भेजें")+(GC.verified?obtn("gkeep","↩ पुराना email ही रखें"):'')+'</div>';
    box.innerHTML=h+'</div>';
  }

  /* बातचीत की सूची */
  function drawList(){
    var box=$("omList"); if(!box||!LIST) return;
    var L=LIST.items||[], h="";
    if(LIST.blocked) h+='<div class="k1call rd"><div class="ct">'+S("⛔ आपके संदेश ACS ने बंद किए हैं। आप पुराने संदेश पढ़ सकते हैं।")+'</div></div>';
    L.forEach(function(t){
      var id=' data-id="'+esc(t.courseId)+'"'+(t.side==="teacher"?' data-r="'+esc(t.regNo)+'"':'');
      h+='<div class="app k1row k1card st-active omrow"><div class="k1h"><div class="k1ti">'+US(rb(t.otherName))+'</div><div class="k1sub">'+
        (t.unread?'<span class="chip appr">🔵 '+S("नए संदेश:")+' <b>'+t.unread+'</b></span>':'')+'</div></div>'+
        meta("📗", US(rb(t.courseTitle))+(t.side==="teacher"?' · '+esc(t.regNo):''))+
        (t.lastAtMs?meta("💬", (t.lastSide===t.side?S("आप:")+' ':'')+US(rb(t.lastText))+' · '+when(t.lastAtMs)):'')+
        (t.complaint?'<div class="note">'+S("🚩 आपकी शिकायत ACS के पास है।")+'</div>':'')+
        '<div class="k1foot">'+obtn("open","💬 बातचीत खोलें",id)+'</div></div>';
    });
    if(learnerHouse()&&COURSES){
      var has={}; L.forEach(function(t){ if(t.side==="student") has[t.courseId]=1; });
      COURSES.filter(function(c){ return c.status==="active"&&!has[c.courseId]; }).forEach(function(c){
        h+='<div class="app k1row k1card st-review omrow"><div class="k1h"><div class="k1ti">'+US(rb(c.title))+'</div></div>'+
          meta("🧑‍🏫", US(rb(c.teacherName)))+'<div class="k1foot">'+obtn("open","✉️ शिक्षक को संदेश लिखें",' data-id="'+esc(c.courseId)+'"')+'</div></div>'; });
    }
    if(!h) h='<span class="note">'+S("अभी कोई बातचीत नहीं है।")+'</span>';
    if(!learnerHouse()) h+='<div class="note">'+S("किसी विद्यार्थी को संदेश लिखने के लिए \"💻 मेरे online कोर्स\" में \"👥 विद्यार्थी-सूची\" खोलें।")+'</div>';
    box.innerHTML=h;
  }

  /* एक बातचीत */
  var LOCK={ guardian:{ teacher:"🔒 इस विद्यार्थी के अभिभावक का email अभी नहीं जुड़ा है। जुड़ने पर ही संदेश जाएगा।", student:"🔒 अभिभावक का email जुड़ने के बाद ही संदेश खुलेंगे। ऊपर अभिभावक का email जोड़ें।" },
    blocked:"⛔ इस शिक्षक के संदेश ACS ने बंद किए हैं।", inactive:"यह कोर्स अब चालू नहीं है। पुराने संदेश पढ़ सकते हैं, नया नहीं भेज सकते।" };
  function drawThread(){
    var box=$("omThread"); if(!box) return;
    if(!TH){ box.innerHTML=""; return; }
    var t=TH, me=t.side, h='<div class="k1card omth" id="omTh"><div class="k1h"><div class="k1ti">💬 '+US(rb(t.otherName))+'</div><div class="k1sub">'+
      '<span class="chip">'+S(me==="teacher"?"🎓 विद्यार्थी":"🧑‍🏫 शिक्षक")+'</span></div></div>'+
      meta("📗", US(rb(t.courseTitle))+(me==="teacher"?' · '+esc(t.regNo):''));
    if(t.minor) h+='<div class="note">'+S("🛡️ इस बातचीत के हर संदेश की प्रति अभिभावक के email पर जाती है।")+'</div>';
    if((t.shown||0)<(t.total||0)) h+='<div>'+obtn("more","⬆ पुराने संदेश दिखाएँ")+'</div>';
    var I=t.items||[];
    if(!I.length) h+='<div class="note">'+S("अभी कोई संदेश नहीं है। पहला संदेश लिखें।")+'</div>';
    I.forEach(function(m){
      var who=m.mine?"🙂 आप":(m.fromSide==="teacher"?"🧑‍🏫 शिक्षक":"🎓 विद्यार्थी"), cp="";
      if(t.minor&&m.copy==="sent") cp=' · '+S("✔ अभिभावक को प्रति गई");
      else if(t.minor&&(m.copy==="pending"||m.copy==="failed")) cp=' · '+S("⏳ अभिभावक को प्रति बाक़ी");
      h+='<div class="omb'+(m.mine?' me':'')+'"><div class="omt">'+US(rb(m.text))+'</div><div class="omm">'+S(who)+' · '+when(m.atMs)+cp+'</div></div>';
    });
    if(t.lock) h+='<div class="k1call rd"><div class="ct">'+S(t.lock==="guardian"?LOCK.guardian[me]:LOCK[t.lock])+'</div></div>';
    else if(!VIEW) h+='<div class="omf"><textarea id="omText" maxlength="500" rows="3" placeholder="अपना संदेश लिखें">'+esc(DRAFT)+'</textarea></div>'+
      '<div class="note">'+S("फ़ोन नंबर, email या कड़ी (link) न लिखें। बात ACS पर ही करें।")+'</div>'+
      '<div class="k1foot">'+pbtn("send","📨 भेजें")+'</div>';
    var foot=obtn("close","✖ बातचीत बंद करें");
    if(me==="student"&&!VIEW){ if(t.complaint) h+='<div class="note">'+S("🚩 आपकी शिकायत ACS के पास है।")+'</div>';
      else foot+='<details class="k1more"><summary>'+S("⋯ और विकल्प")+'</summary><div>'+dbtn("rep","🚩 शिकायत करें")+'</div></details>'; }
    box.innerHTML=h+'<div class="k1foot">'+foot+'</div></div>';
  }
  function keepDraft(){ var e=$("omText"); if(e) DRAFT=e.value; }
  async function openT(cid, regNo, more){
    var d={ courseId:cid }; if(regNo) d.regNo=regNo; if(more) d.more=more;
    var r=((await call("openThread", d)).data)||{};
    if(more&&TH&&CUR&&CUR.cid===cid){ r.items=(r.items||[]).concat(TH.items||[]); }
    else DRAFT="";
    TH=r; CUR={ cid:cid, regNo:regNo||"" }; drawThread();
    var e=$("omTh"); if(e&&e.scrollIntoView&&!more) e.scrollIntoView({ block:"start" });
  }
  async function loadList(){
    LIST=((await call("listMyThreads",{})).data)||{ items:[] };
    if(learnerHouse()){
      try{ COURSES=(((await call("myOnlineCourses",{})).data)||{}).items||[]; }catch(e){ COURSES=[]; }
      try{ GC=((await call("myGuardianContact",{})).data)||null; }catch(e){ GC=null; }
    }
    drawGuard(); drawList();
  }
  OM_OPEN=function(cid, regNo){ openT(cid, regNo).catch(function(e){ say(false,"नहीं खुला: "+((e&&e.message)||e)); }); };
  LAZY["pnl-omsg"]=async function(){ try{ await loadList(); }catch(e){ failTo("omList")(e); } };

  document.addEventListener("click", async function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest("[data-om]"):null; if(!b) return;
    var act=b.getAttribute("data-om"), id=b.getAttribute("data-id")||"";
    try{
      keepDraft();
      if(act==="open"){ b.disabled=true; await openT(id, b.getAttribute("data-r")||""); b.disabled=false; return; }
      if(act==="close"){ TH=null; CUR=null; DRAFT=""; drawThread(); return; }
      if(act==="more"){ if(!CUR) return; b.disabled=true; await openT(CUR.cid, CUR.regNo, (TH.items||[]).length); return; }
      if(act==="send"){
        if(!CUR) return; var tx=String(DRAFT||"").trim();
        if(!tx){ say(false,"पहले संदेश लिखें।"); return; }
        b.disabled=true; var r=((await call("sendMessage",{ courseId:CUR.cid, regNo:CUR.regNo||undefined, text:tx })).data)||{};
        DRAFT=""; await openT(CUR.cid, CUR.regNo); try{ LIST=((await call("listMyThreads",{})).data)||LIST; drawList(); }catch(e2){}
        say(true, r.copy==="failed"?"📨 संदेश गया। अभिभावक को प्रति अभी नहीं जा सकी; अगले संदेश के साथ जाएगी।":(r.copy==="sent"?"📨 संदेश गया। अभिभावक को प्रति भी गई।":"📨 संदेश गया।")); return; }
      if(act==="rep"){
        var rs=prompt("शिकायत लिखें (ज़रूरी)। यह सिर्फ़ ACS देखेगा, शिक्षक को नहीं दिखेगी:"); if(!rs) return;
        if(String(rs).trim().length<5){ say(false,"शिकायत थोड़ी पूरी लिखें (कम से कम 5 अक्षर)।"); return; }
        b.disabled=true; await call("reportThread",{ courseId:CUR.cid, reason:rs }); await openT(CUR.cid, ""); say(true,"🚩 शिकायत ACS के पास पहुँच गई।"); return; }
      if(act==="gedit"){ GC.edit=true; drawGuard(); return; }
      if(act==="gkeep"){ GC.edit=false; drawGuard(); return; }
      if(act==="gnew"){ GC.pending=""; GC.edit=true; drawGuard(); return; }
      if(act==="gsend"){
        var em=String(($("omGmail")||{}).value||"").trim(); if(!em){ say(false,"अभिभावक का email लिखें।"); return; }
        b.disabled=true; var gs=((await call("setGuardianEmail",{ email:em })).data)||{};
        GC.pending=gs.sentTo||""; GC.edit=true; drawGuard(); say(true,"📧 code अभिभावक के email पर भेजा गया।"); return; }
      if(act==="gconf"){
        var cd=String(($("omCode")||{}).value||"").trim(); if(!/^\d{6}$/.test(cd)){ say(false,"6 अंकों का code लिखें।"); return; }
        b.disabled=true; await call("confirmGuardianEmail",{ code:cd });
        GC=((await call("myGuardianContact",{})).data)||GC; drawGuard(); if(CUR) await openT(CUR.cid, CUR.regNo); say(true,"✅ अभिभावक का email जुड़ गया। अब संदेश खुल गए।"); return; }
    }catch(e){ b.disabled=false; say(false,"नहीं हुआ: "+((e&&e.message)||e)); }
  });
})(); /* om-block end */

/* ═══════════════════════════════════════════════════════════════
   (E-3 · 19-Nov-2026, Founder के चेहरे वाले नियम) pnl-xface: परीक्षा में चेहरे की जाँच।
   ACS EXAM ऐप की (और v6.43.0 से वेबसाइट की भी) वे कोर्स-परीक्षाएँ जिनमें मशीन ने झंडा उठाया। फ़ैसला इंसान का (Founder, चालू HQ Admin, चालू एग्जामिनेशन Head)।
   server: exam_server.js v1.3 (examFaceQueue, examFaceView, examFaceDecide)। यह टीम का पैनल है: देखने के मोड में नहीं खुलता।
   फ़ोटो की कड़ी 15 मिनट चलती है; पन्ने में कुछ सेव नहीं होता।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  function call(name, data){ return httpsCallable(functions, name)(data); }
  function S(t){ return '<span>'+t+'</span>'; }
  var XS="open", XQ=null, XV={};
  var BAND={ match:"✅ मेल", unsure:"⚠️ मेल पर शक", nomatch:"❌ मेल नहीं", noface:"❌ फ़ोटो में चेहरा नहीं", noref:"⚠️ रजिस्ट्रेशन फ़ोटो में चेहरा नहीं",
    bad:"⚠️ फ़ोटो नहीं खुली", err:"⚠️ जाँच नहीं हो सकी", one:"🙂 एक चेहरा", many:"👥 एक से ज़्यादा चेहरे" };
  var KIND={ start:"📸 शुरू की फ़ोटो", leave:"🚶 चेहरा हटा", back:"↩ चेहरा लौटा", many:"👥 एक से ज़्यादा चेहरे" };
  var FLAG={ "start:unsure":"शुरू की फ़ोटो: मेल पर शक", "start:nomatch":"शुरू की फ़ोटो: रजिस्ट्रेशन फ़ोटो से मेल नहीं", "start:noface":"शुरू की फ़ोटो में चेहरा नहीं",
    "start:noref":"रजिस्ट्रेशन की फ़ोटो में चेहरा नहीं मिला", "start:bad":"शुरू की फ़ोटो नहीं खुली", "start:err":"शुरू की फ़ोटो जाँची नहीं जा सकी",
    "start:many":"शुरू में एक से ज़्यादा चेहरे", "leave":"चेहरा कैमरे से हटा", "many":"एक से ज़्यादा चेहरे दिखे",
    "back:nomatch":"लौटा चेहरा मेल नहीं खाता", "back:unsure":"लौटा चेहरा: मेल पर शक", "back:noface":"लौटे चेहरे की फ़ोटो में चेहरा नहीं",
    "back:noref":"लौटे चेहरे की जाँच: रजिस्ट्रेशन फ़ोटो में चेहरा नहीं", "back:bad":"लौटे चेहरे की फ़ोटो नहीं खुली", "back:err":"लौटे चेहरे की जाँच नहीं हो सकी",
    "nostart":"शुरू की फ़ोटो नहीं आई", "camoff":"वेबसाइट पर कैमरा बंद रहा" };   /* (v6.43.0) */
  function via(x){ if(x.via!=="web") return S("📱 ACS EXAM ऐप से");
    return S("💻 वेबसाइट से")+(x.dev==="pc"?' '+S("(माउस वाला कंप्यूटर)"):(x.dev==="touch"?' '+S("(फ़ोन या टैबलेट)"):"")); }
  function when(ms){ if(!ms) return "—"; var d=new Date(Number(ms)+5.5*3600000).toISOString(); return d.slice(8,10)+"-"+d.slice(5,7)+"-"+d.slice(0,4)+" "+d.slice(11,16); }
  function band(b, sc){ return S(BAND[b]||"—")+(sc===null||sc===undefined?"":' <span data-i18n-skip>('+Number(sc).toFixed(2)+')</span>'); }
  function flags(L){ var seen={}, out=[]; (L||[]).forEach(function(f){ if(seen[f]) { seen[f]++; return; } seen[f]=1; out.push(f); });
    return out.map(function(f){ return '<span class="chip canc">'+S(FLAG[f]||"झंडा")+(seen[f]>1?' <span data-i18n-skip>×'+seen[f]+'</span>':'')+'</span>'; }).join(" "); }
  function row(i, t){ return '<div class="k1row"><span>'+i+'</span> '+t+'</div>'; }
  function verdict(r){ if(!r) return "";
    return '<div class="k1call'+(r.verdict==="bad"?' rd':'')+'"><div class="ct">'+S(r.verdict==="bad"?"❌ फ़ैसला: गड़बड़":"✅ फ़ैसला: सही है")+'</div>'+
      '<div class="cs">'+when(r.at)+(r.note?' · '+US(r.note):'')+'</div></div>'; }
  function pics(v){
    if(v.gone) return '<div class="note">'+S("इस परीक्षा की फ़ोटो 7 दिन बाद मिट चुकी हैं।")+'</div>';
    var h='<div style="display:flex;flex-wrap:wrap;gap:10px;margin:10px 0">';
    h+='<figure style="margin:0;width:140px;text-align:center">'+(v.ref?'<img src="'+esc(v.ref)+'" alt="" loading="lazy" style="width:140px;height:170px;object-fit:cover;border-radius:12px;border:3px solid #1565C0">':'<div class="note">'+S("रजिस्ट्रेशन की फ़ोटो नहीं मिली")+'</div>')+
      '<figcaption style="font-size:16px;font-weight:700">'+S("🪪 रजिस्ट्रेशन की फ़ोटो")+'</figcaption></figure>';
    (v.photos||[]).forEach(function(p){
      h+='<figure style="margin:0;width:140px;text-align:center">'+(p.url?'<img src="'+esc(p.url)+'" alt="" loading="lazy" style="width:140px;height:170px;object-fit:cover;border-radius:12px;border:3px solid #cfd8e3">':'<div class="note">—</div>')+
        '<figcaption style="font-size:16px;line-height:1.4">'+S(KIND[p.k]||"फ़ोटो")+'<br>'+when(p.at)+'<br>'+band(p.band, p.score)+'</figcaption></figure>';
    });
    return h+'</div>';
  }
  function card(x){
    var id=' data-id="'+esc(x.sid)+'"', open=x.fq==="open", v=XV[x.sid];
    var h='<div class="app k1row k1card st-'+(open?"review":(x.fq==="ok"?"approved":"returned"))+'"><div class="k1h"><div class="k1ti">'+US(x.name||"—")+'</div><div class="k1sub">'+
      (open?'<span class="chip prov">'+S("⏳ जाँच बाक़ी")+'</span>':(x.fq==="ok"?'<span class="chip appr">'+S("✅ सही है")+'</span>':'<span class="chip canc">'+S("❌ गड़बड़")+'</span>'))+
      (x.minor?' <span class="chip">'+S("18 से कम")+'</span>':'')+'</div></div>'+
      row("🪪", esc(x.regNo||"—"))+row("📚", CN(x.courseId, x.course||x.courseId||"—"))+row("🕒", when(x.endAt||x.startedAt))+row("🧭", via(x))+
      row("📸", S("शुरू की फ़ोटो:")+' '+band(x.band, x.score))+row("🖼️", S("फ़ोटो:")+' <b>'+(x.photos||0)+'</b>')+
      '<div style="margin:8px 0">'+flags(x.flags)+'</div>'+verdict(x.review);
    if(v) h+=pics(v)+(v.via==="web"?'<div class="note">'+S("वेबसाइट पर पन्ना छोड़ने की चेतावनियाँ:")+' <b data-i18n-skip>'+(Number(v.warn)||0)+' / '+(Number(v.warnMax)||3)+'</b></div>':'')+
      (v.events&&v.events.length?'<div class="note">'+S(v.via==="web"?"वेबसाइट की घटनाएँ:":"ऐप की घटनाएँ:")+' <span data-i18n-skip>'+v.events.map(function(e){ return esc(e.k); }).join(", ")+'</span></div>':'');
    var foot='<button class="abtn k1b ol" data-xf="view"'+id+'>'+S(v?"✖ फ़ोटो छिपाएँ":"📷 फ़ोटो देखें")+'</button> ';
    if(open||XQ&&XQ.you==="founder"){ foot+='<button class="abtn k1b" data-xf="ok"'+id+'>'+S("✅ सही है")+'</button> '+'<button class="abtn k1b ol dg" data-xf="bad"'+id+'>'+S("❌ गड़बड़ (कारण लिखें)")+'</button> '; }
    return h+'<div class="k1foot">'+foot+'</div></div>';
  }
  function draw(){
    var box=$("xfList"); if(!box||!XQ) return;
    var h='<div class="k1seg">'+[["open","⏳ जाँच बाक़ी"],["done","✔ फ़ैसला हो चुका"]].map(function(t){
      return '<button type="button" class="k1m'+(XS===t[0]?' on':'')+'" data-xf="seg" data-v="'+t[0]+'" aria-pressed="'+(XS===t[0]?'true':'false')+'">'+S(t[1])+'</button>'; }).join(" ")+'</div>';
    var L=XQ.items||[];
    if(!L.length) h+='<span class="note">'+S(XS==="open"?"अभी जाँच के लिए कोई परीक्षा नहीं है।":"अभी कोई फ़ैसला दर्ज नहीं है।")+'</span>';
    L.forEach(function(x){ h+=card(x); });
    if(XQ.more) h+='<div class="note">'+S("सिर्फ़ पहली 100 परीक्षाएँ दिख रही हैं।")+'</div>';
    box.innerHTML=h;
  }
  function say(ok, t){ var m=$("xfMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.innerHTML=S(t); } }
  async function load(){ XQ=((await call("examFaceQueue",{ show:XS })).data)||{ items:[] }; XV={}; draw(); }
  LAZY["pnl-xface"]=async function(){ try{ await load(); }catch(e){ var b=$("xfList"); if(b) b.innerHTML='<span class="note" style="color:#B71C1C">'+S("नहीं खुला:")+' '+esc((e&&e.message)||e)+'</span>'; } };
  document.addEventListener("click", async function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest("[data-xf]"):null; if(!b) return;
    var act=b.getAttribute("data-xf"), id=b.getAttribute("data-id")||"";
    try{
      if(act==="seg"){ XS=b.getAttribute("data-v")||"open"; b.disabled=true; await load(); return; }
      if(act==="view"){ if(XV[id]){ delete XV[id]; draw(); return; } b.disabled=true; XV[id]=((await call("examFaceView",{ sid:id })).data)||{}; draw(); return; }
      if(act==="ok"){
        if(!confirm("यह परीक्षा सही मानें? झंडा हट जाएगा और यह फ़ैसला दर्ज रहेगा।")) return;
        b.disabled=true; await call("examFaceDecide",{ sid:id, verdict:"ok" }); await load(); say(true,"✅ फ़ैसला दर्ज हुआ: सही है।"); return; }
      if(act==="bad"){
        var r=prompt("गड़बड़ का कारण लिखें (ज़रूरी):"); if(!r) return;
        if(String(r).trim().length<5){ say(false,"थोड़ा पूरा लिखें (कम से कम 5 अक्षर)।"); return; }
        b.disabled=true; await call("examFaceDecide",{ sid:id, verdict:"bad", note:r }); await load(); say(true,"❌ फ़ैसला दर्ज हुआ: गड़बड़।"); return; }
    }catch(e){ b.disabled=false; say(false, String((e&&e.message)||e)); }
  });
})();

/* ═══════════════════════════════════════════════════════════════
   (N-4 · 25-Nov-2026, Founder का आदेश) pnl-nvq: 📝 सूची-सुधार निवेदन (नेटवर्क)।
   रजिस्टर्ड यूज़र ने नेटवर्क की सूची के किसी नाम में सुधार माँगा, या नया फ़र्म जोड़ना चाहा (पन्ना /network/nivedan/,
   रजिस्ट्रेशन नंबर + पासवर्ड + OTP के बाद)। फ़ैसला RM का: rm = अपने ज़िले, zm = अपना राज्य, Admin और Founder = सब।
   server: office का network_nivedan.js v1.1 (listListingEdits, decideListingEdit)। टीम का पैनल: देखने के मोड में नहीं खुलता।
   सूची 50-50 की खेप में (next); "और निवेदन दिखाएँ" अगली खेप जोड़ता है। क्रम: पुराने पहले।
   फ़ाइल की कड़ी 15 मिनट चलती है; उद्यम प्रमाणपत्र सिर्फ़ जाँच के लिए। server की ग़लती का details.reason → यहाँ का अपना वाक्य।
   ═══════════════════════════════════════════════════════════════ */
(function(){
  function call(name, data){ return httpsCallable(functions, name)(data); }
  function S(t){ return '<span>'+t+'</span>'; }
  function TR(hi, en){ return '<span'+(en?' data-tr-en="'+esc(en)+'"':'')+'>'+esc(hi||"—")+'</span>'; }
  var NS="pending", NQ=null;
  var FIELD=[["name","नाम"],["address","पता"],["pin","पिन"],["panchayat","पंचायत / गाँव"],["block","प्रखंड"],["udyamNo","उद्यम रजिस्ट्रेशन नंबर"]];
  var REL={ owner:"मालिक या संचालक", staff:"कर्मचारी", known:"ग्राहक या जानकार", other:"कुछ और" };
  var ERR={ scope:"यह पैनल आपके पद या कार्य-क्षेत्र का नहीं है।", hold:"आप पर hold लगा है। अभी यह काम नहीं होगा।",
    note:"अस्वीकार का कारण लिखें (कम से कम 3 अक्षर)।", done:"इस निवेदन पर फ़ैसला हो चुका है।", gone:"यह निवेदन नहीं मिला।" };
  function errText(e){
    var c=String((e&&e.code)||""), d=(e&&e.details)||{};
    if(d.reason&&ERR[d.reason]) return ERR[d.reason];
    if(/not-found$/.test(c)) return "यह सुविधा अभी server पर चालू नहीं हुई।";
    return "नहीं हुआ। थोड़ी देर बाद कोशिश करें।";
  }
  function when(ms){ if(!ms) return "—"; var d=new Date(Number(ms)+5.5*3600000).toISOString(); return d.slice(8,10)+"-"+d.slice(5,7)+"-"+d.slice(0,4)+" "+d.slice(11,16); }
  function row(i, t){ return '<div class="k1row"><span>'+i+'</span> '+t+'</div>'; }
  function changes(x){
    var b=x.before||null, a=x.after||{}, h="";
    FIELD.forEach(function(f){ if(a[f[0]]===undefined) return;
      h+='<div class="k1row"><b>'+S(f[1])+'</b>: '+(b?S("पहले")+' '+US(b[f[0]]||"—")+' → ':'')+S("अब")+' '+US(a[f[0]])+'</div>'; });
    return h;
  }
  function card(x){
    var L=x.listing||{}, by=x.by||{}, u=x.udyam, ln=x.links||{}, id=' data-id="'+esc(x.reqId)+'"', open=x.status==="pending";
    var h='<div class="app k1row k1card st-'+(open?"review":(x.status==="approved"?"approved":"returned"))+'"><div class="k1h"><div class="k1ti">'+
      (x.mode==="naya"?S("➕ नया फ़र्म"):S("✏️ सुधार का निवेदन"))+' · <span data-i18n-skip>'+esc(x.reqId)+'</span></div><div class="k1sub">'+
      (open?'<span class="chip prov">'+S("⏳ जाँच बाक़ी")+'</span>':(x.status==="approved"?'<span class="chip appr">'+S("✅ स्वीकृत")+'</span>':'<span class="chip canc">'+S("❌ अस्वीकृत")+'</span>'))+'</div></div>';
    h+=row("📍", GE(L.districtHi||L.district||"—")+' · '+GE(L.stateHi||L.state||"—")+(L.id?' · <span data-i18n-skip>'+esc(L.id)+'</span>'+(L.page?' · <a href="'+esc(L.page)+'" target="_blank" rel="noopener">'+S("सूची में देखें")+'</a>':''):' · '+S("नया फ़र्म: अभी सूची में नहीं")));
    h+=row("🕒", when(x.createdMs));
    h+=row("🪪", S("भेजने वाले:")+' '+US(by.name||"—")+' · <span data-i18n-skip>'+esc(by.regNo||"—")+'</span>'+(by.role?' · '+S(esc(cardPub(by.role)||by.role)):'')+
      (x.relation?' · '+S("संबंध:")+' '+S(REL[x.relation]||"कुछ और"):''));
    h+=changes(x);
    if(u) h+=row("🏷️", S("धंधा:")+' '+TR(u.mgHi, u.mgEn)+' · '+(u.n>0?TR(u.hi, u.en):S("नया नाम:")+' '+US(u.newName||"—")));
    if(x.note) h+=row("📝", US(x.note));
    var fl="";
    if(ln.photo) fl+='<a class="abtn k1b ol" href="'+esc(ln.photo)+'" target="_blank" rel="noopener">'+S("📷 फ़ोटो देखें")+'</a> ';
    if(ln.cert) fl+='<a class="abtn k1b ol" href="'+esc(ln.cert)+'" target="_blank" rel="noopener">'+S("📄 उद्यम प्रमाणपत्र (सिर्फ़ जाँच के लिए)")+'</a> ';
    if(ln.audit) fl+='<a class="abtn k1b ol" href="'+esc(ln.audit)+'" target="_blank" rel="noopener">'+S("📄 ऑडिट रिपोर्ट")+'</a> ';
    if(fl) h+='<div style="margin:8px 0">'+fl+'</div>';
    if(x.decision) h+='<div class="k1call'+(x.status==="rejected"?' rd':'')+'"><div class="ct">'+S(x.status==="approved"?"✅ स्वीकार हुआ":"❌ अस्वीकार हुआ")+'</div>'+
      '<div class="cs">'+when(x.decision.at)+(x.decision.note?' · '+US(x.decision.note):'')+'</div></div>';
    if(open) h+='<div class="k1foot"><button class="abtn k1b" data-nvq="ok"'+id+'>'+S("✅ स्वीकार करें")+'</button> '+
      '<button class="abtn k1b ol dg" data-nvq="no"'+id+'>'+S("❌ अस्वीकार करें (कारण लिखें)")+'</button></div>';
    return h+'</div>';
  }
  function draw(){
    var box=$("nvqList"); if(!box||!NQ) return;
    var h='<div class="k1seg">'+[["pending","⏳ जाँच बाक़ी"],["approved","✅ स्वीकृत"],["rejected","❌ अस्वीकृत"]].map(function(t){
      return '<button type="button" class="k1m'+(NS===t[0]?' on':'')+'" data-nvq="seg" data-v="'+t[0]+'" aria-pressed="'+(NS===t[0]?'true':'false')+'">'+S(t[1])+'</button>'; }).join(" ")+'</div>';
    var L=NQ.items||[];
    if(!L.length) h+='<span class="note">'+S(NS==="pending"?"आपके कार्य-क्षेत्र में अभी कोई निवेदन जाँच में नहीं है।":"इस खाने में अभी कुछ नहीं है।")+'</span>';
    if(L.length) h+='<div class="note" style="margin:6px 0">'+S("क्रम: पुराने निवेदन पहले।")+'</div>';
    L.forEach(function(x){ h+=card(x); });
    if(NQ.more&&NQ.next) h+='<div style="margin-top:10px"><button type="button" class="abtn k1b ol" data-nvq="more">'+S("⬇ और निवेदन दिखाएँ")+'</button></div>';
    box.innerHTML=h;
  }
  function say(ok, t){ var m=$("nvqMsg"); if(m){ m.className="msg "+(ok?"ok":"err"); m.innerHTML=S(t); } }
  async function load(more){
    var d={ status:NS }; if(more&&NQ&&NQ.next) d.after=NQ.next;
    var r=((await call("listListingEdits",d)).data)||{ items:[] };
    if(more&&NQ){ var seen={}; (NQ.items||[]).forEach(function(x){ seen[x.reqId]=1; }); r.items=(NQ.items||[]).concat((r.items||[]).filter(function(x){ return !seen[x.reqId]; })); }
    NQ=r; draw(); }
  LAZY["pnl-nvq"]=async function(){ try{ await load(); }catch(e){ var b=$("nvqList"); if(b) b.innerHTML='<span class="note" style="color:#B71C1C">'+S(errText(e))+'</span>'; } };
  document.addEventListener("click", async function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest("[data-nvq]"):null; if(!b) return;
    var act=b.getAttribute("data-nvq"), id=b.getAttribute("data-id")||"";
    try{
      if(act==="seg"){ NS=b.getAttribute("data-v")||"pending"; b.disabled=true; await load(); return; }
      if(act==="more"){ b.disabled=true; await load(true); return; }
      if(act==="ok"){
        if(!confirm("यह निवेदन स्वीकार करें? फ़ोटो और ऑडिट रिपोर्ट सबको दिखेंगी। website पर बदलाव अगली छपाई में आएगा।")) return;
        b.disabled=true; await call("decideListingEdit",{ reqId:id, ok:true }); await load(); say(true,"✅ स्वीकार दर्ज हुआ।"); return; }
      if(act==="no"){
        var r=prompt("अस्वीकार का कारण लिखें (ज़रूरी):"); if(!r) return;
        if(String(r).trim().length<3){ say(false,"अस्वीकार का कारण लिखें (कम से कम 3 अक्षर)।"); return; }
        b.disabled=true; await call("decideListingEdit",{ reqId:id, ok:false, note:String(r).trim() }); await load(); say(true,"❌ अस्वीकार दर्ज हुआ।"); return; }
    }catch(e){ b.disabled=false; say(false, errText(e)); }
  });
})();
