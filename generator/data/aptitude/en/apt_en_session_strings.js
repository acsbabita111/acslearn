/* ============================================================
   generator/data/aptitude/en/apt_en_session_strings.js — v1.0 (12-Nov-2026) · परत-3
   पूरी परीक्षा के इंजन (/assets/apt-session.js) के हिंदी वाक्यांशों का English।
   क्रम = इंजन में पहली बार आने का क्रम। हर जोड़ा: [हिंदी लंगर, English]।
   लंगर = उस हिंदी वाक्यांश का एक छोटा टुकड़ा; builder इससे पक्का करता है कि English सही वाक्यांश पर लगा।
   builder (generator/build_apt_session_en.js) यह भी जाँचता है: गिनती बराबर · HTML के tag हूबहू वही · English में देवनागरी शून्य।
   इंजन में कोई हिंदी वाक्यांश जुड़े/बदले तो यहाँ जोड़ें/बदलें; वरना builder रुक जाएगा (fail-closed)।
   ============================================================ */
/* v2.0 (13-Nov-2026): इंजन v2.0 के नए वाक्य (server से खंड, नई घड़ी, विराम, 5 सेक्टर का स्कोर) जोड़े गए; हटे हुए वाक्यों के जोड़े हटे। */
module.exports = {
  lang: "en",
  dateLocale: "en-IN",
  art: {"क":"A"},
  pairs: [
    ["टेस्ट-सामग्री","<p>The test material did not open. Please open the page again.</p>"],
    ["खाता और बैज","<p id=\"apt-buy-msg\">🔎 Checking your account and Badge…</p>"],
    ["आज आप 2 परीक्षाएँ","<div class=\"apt-note\">⛔ You have already taken 2 tests today. You can take the next test after 12 midnight (India time).</div>"],
    ["पहले से चल रही है","<div class=\"apt-note\">⏳ One of your tests is already running, but its answers are not on this phone. Finish it on the phone where you started it. If you wish, you can leave it from here: a test you leave is counted in today's 2 tests.</div>"],
    ["वह परीक्षा छोड़ें","<div class=\"apt-nav\"><button class=\"apt-btn ghost\" id=\"apt-drop-open\">❌ Leave that test</button></div>"],
    ["जवाब नहीं मिला","No reply came from the server."],
    ["दोबारा जाँचें","<div class=\"apt-nav\"><button class=\"apt-btn blue\" id=\"apt-regate\">🔄 Check again</button></div>"],
    ["फुल टेस्ट मुफ़्त है","<p style=\"font-weight:700;color:var(--navy,#0B1F3A)\">The Full Test is free. First register with your email and log in.</p>"],
    ["रजिस्ट्रेशन करें","<div class=\"apt-nav\"><a class=\"apt-btn gold\" href=\"/join.html\">📝 Register</a></div>"],
    ["हर खंड में 40 प्रश्न</p>","<p class=\"apt-q\">🎖️ 120 questions · 3 sections · 40 questions in each section</p>"],
    ["<p>हर खंड के लिए अधिकतम 40 मिनट","<p>Each section has a maximum of 40 minutes and a minimum of 10 minutes.</p>"],
    ["<p>पहले और दूसरे खंड के बाद 1 से 5 मिनट का विराम मिलता है।</p>","<p>After the first and the second section you get a break of 1 to 5 minutes.</p>"],
    ["एक दिन में कुल 2","<p>You can take a total of 2 tests in one day.</p>"],
    ["फुल टेस्ट अपने-आप","<p><b>Already registered?</b> Log in: the Full Test will open by itself. It is free for everyone.</p>"],
    ["पक्का वह परीक्षा","Are you sure you want to leave that test? It will be counted in today's 2 tests."],
    ["परीक्षा बंद की जा रही है…","Closing the test…"],
    ["झलक","Warm-up"],
    ["फुल टेस्ट","Full Test"],
    ["फुल टेस्ट",": Full Test"],
    ["पिछला हिसाब (","<p class=\"apt-q\">📊 Last result ("],
    ["<p class=\"apt-q\" style=\"font-size:19px\">⭐ आपके सबसे मज़बूत सेक्टर","<p class=\"apt-q\" style=\"font-size:19px\">⭐ Your strongest sectors (score out of 100):</p>"],
    ["आपके लिए उद्यम","<p class=\"apt-q\" style=\"font-size:19px\">🏭 Enterprises for you:</p><div class=\"apt-opts\" style=\"text-align:left\">"],
    ["ACS कोड","ACS code "],   /* (22-Dec-2026, apt-session v2.32, website zip V3) */
    ["सेक्टर: ","Sector: "],   /* (22-Dec-2026, apt-session v2.30) हर उद्यम के नीचे उसका सेक्टर */
    ["सिर्फ़ इसी फ़ोन में रखा","<p class=\"apt-hint\">This summary is kept only on this phone. A new test starts from below.</p>"],
    ["प्रश्न-फ़ाइल","<div class=\"apt-card\"><p>⚠️ The question file did not download (network).</p>"],
    ["दोबारा दबाइए","<p>Check your internet and press again.</p><div class=\"apt-nav\"><button class=\"apt-btn blue\" id=\"apt-retry\">🔄 Try again</button></div></div>"],
    ["मिनट"," min "],
    ["सेकंड"," sec"],
    ["समूह-","Group-"],
    ["120 प्रश्न, 3 खंड","<p class=\"apt-q\">🧭 Full test: 120 questions, 3 sections</p>"],
    ["हर खंड में 40 प्रश्न हैं","<p>Each section has 40 questions. Each section has a maximum of 40 minutes and a minimum of 10 minutes.</p>"],
    ["घड़ी शुरू होने के बाद","<p>After the first and the second section you get a break of 1 to 5 minutes. Once the clock starts it does not stop, even if you close the page.</p>"],
    ["इसी फ़ोन से लौटिए","<p>If the page closes midway, come back on this same phone: the test will continue from there.</p>"],
    ["प्रयास अधूरा","<div class=\"apt-note\">You have one unfinished attempt: "],
    ["हो चुके"," questions done.</div>"],
    ["जारी रखें","<div class=\"apt-nav\"><button class=\"apt-btn green\" id=\"apt-resume\">▶ Continue from there</button> "],
    ["नया प्रयास","<button class=\"apt-btn ghost\" id=\"apt-fresh\">🆕 New attempt</button></div>"],
    ["जन्म का साल","<p>First choose your year of birth (it stays only on your phone):</p>"],
    ["शुरू करें","<button class=\"apt-btn green\" id=\"apt-go\">🚀 Start</button></div>"],
    ["आपका जन्म का साल इसी फ़ोन में रहता है", "<div class=\"apt-note\">🔒 Your birth year stays on this phone. At the end of the test, the options you chose (only as numbers) go to the server. The server counts the scores from them and keeps only the result in your account: your 5 strongest sectors and their scores. Your answers are not saved on the server. To run the test, the server also keeps a test record for a short time. That record also shows which sectors your next sections were built from.<details style=\"margin-top:8px\"><summary style=\"cursor:pointer;font-weight:700\">What goes to the server and what it keeps (full details)</summary><p>To choose the questions, the phone tells the server three things: your age group, the numbers of your top sectors and enterprises, and the numbers of the questions that already came on this phone.</p><p>The server does not separately save your age group, the enterprise numbers, or the list of questions already seen. But your top sectors do stay in the record during the test: the server keeps the names of the sector groups from which the questions of sections 2 and 3 were chosen, so that the same section gives exactly the same questions if it is asked again. The questions of sections 2 and 3 are chosen from the sectors and enterprises you showed interest in. So the names of the sector groups and the numbers of the questions given can show the direction of your interest.</p><p>During the test the server keeps this record: your account identity, the test language, the way you entered, a random number used to choose questions, the start and finish time of each section and the time limits, the numbers of the questions given to you, and the names of their sector groups. A count of how many tests you started and finished today is also kept.</p><p>When the test is finished, left, or out of time, the test record is deleted. The count is deleted 48 hours after your last test. The payment record is kept for accounts.</p><p>When the test is finished, the server keeps only the result in your account: 5 sectors, their scores and the time of the test. This is what lets the report be saved, and the result also shows on another phone (for the last 30 days). Your answers are not kept.</p></details></div>"],
    ["10 साल","This test is for ages 10 and above."],
    ["अधूरी परीक्षा छोड़ दी जाएगी","The unfinished test will be left, and it will be counted in today's 2 tests. Start a new one?"],
    ["<div class=\"apt-card\"><p>परीक्षा बंद की जा रही है","<div class=\"apt-card\"><p>Closing the test…</p></div>"],
    ["प्रश्न आ रहे हैं","<div class=\"apt-card\"><p>Questions are loading…</p></div>"],
    ["भुगतान-सुविधा","⚠️ The payment feature has not loaded yet. Please open the page again."],
    ["विराम: खंड","<p class=\"apt-q\">☕ Break: section "],
    ["पूरा हुआ"," is complete</p>"],
    ["कम से कम 1 मिनट रुकिए","<p>Wait for at least 1 minute. After 5 minutes the next section will start by itself.</p>"],
    ["⏳ रुकिए…","⏳ Please wait…"],
    ["🔄 दोबारा","🔄 Try again"],
    ["नहीं आ पाए","⚠️ The questions for the next section could not load. Check your net and press \"Try again\"."],
    ["⏳ अगले खंड के प्रश्न आ रहे हैं…","⏳ The questions for the next section are loading…"],
    ["अगला खंड शुरू करें","Start the next section ➜"],
    ["अपने-आप शुरू होगा","The next section will start by itself in: "],
    ["विराम का कम से कम समय","Minimum break time left: "],
    ["सब प्रश्न हो गए","<p class=\"apt-q\">✅ All questions of this section are done.</p>"],
    ["कम से कम समय अभी बाक़ी","<p>The minimum time for this section is still left:</p>"],
    ["तब तक","<p>Until then, press \"← Back\" to see your answers and change them.</p>"],
    ["पिछला","<div class=\"apt-nav\"><button class=\"apt-btn ghost\" id=\"apt-prev\">← Back</button> "],
    ["परीक्षा छोड़ें","<button class=\"apt-btn ghost apt-mini\" id=\"apt-cancel\">❌ Leave the test</button></div></div>"],
    ["❌ परीक्षा छोड़ें","❌ Leave the test"],
    ["← पिछला","← Back"],
    ["आगे ➜","Next ➜"],
    ["अभी छोड़ें","⏭ Skip for now (it will come again)"],
    ["पक्का परीक्षा छोड़नी है","Are you sure you want to leave the test? Your answers so far will be erased, and this test will be counted in today's 2 tests."],
    ["सब खंड पूरे","<div class=\"apt-card\"><p class=\"apt-q\">🏁 All sections complete!</p>"],
    ["जवाब मिले","<p>Answers given: "],
    ["जमा करने के बाद",". After you submit, this attempt will be locked.</p>"],
    ["जवाब बदल लें","<p>If you wish, go back with \"← Back\" and change your answers.</p>"],
    ["अंतिम जमा","<button class=\"apt-btn green\" id=\"apt-lock\">✅ Final submit</button> "],
    ["पक्का जमा","Submit for sure? After this, the attempt cannot be changed."],
    ["रिपोर्ट —","ACS Aptitude Test Report: "],
    ["सबसे मज़बूत सेक्टर (स्कोर 100 में से):","Strongest sectors (score out of 100):"],
    ["योग्यता का प्रमाण","(This shows the direction of your interest. It is not proof of ability.)"],
    ["⏳ परीक्षा का नतीजा server पर दर्ज हो रहा है, रुकिए…", "⏳ The test result is being recorded on the server, please wait…"],   /* (18-Dec-2026, apt-session v2.26, server zip v1.14, S04) */
    ["यह परीक्षा पूरी नहीं मानी गई (तीनों खंड और कम से कम 100 प्रश्नों के जवाब ज़रूरी हैं)। इसलिए इसकी रिपोर्ट सेव नहीं होती। नतीजा इसी पन्ने पर देख सकते हैं।", "This test was not counted as complete (all three parts and answers to at least 100 questions are needed). So its report cannot be saved. You can see the result on this page."],   /* (18-Dec-2026, apt-session v2.26, server zip v1.14, S04) */
    ["किसी उद्यम में साफ़ रुचि नहीं","This test did not show a clear interest in any enterprise. You can take the test again."],   /* (22-Dec-2026, apt-session v2.32, website zip V3) */
    ["भुगतान तैयार","Preparing the payment…"],
    ["यह नई परीक्षा है","This is a new test, continue"],   /* (17-Dec-2026, apt-session v2.24) "पुरानी रसीद" के नीचे का अलग बटन */
    ["नहीं हो पाया","Could not complete: "],
    ["रिपोर्ट सेव हो गई","✅ Report saved."],
    ["Print करें","<button class=\"apt-btn blue\" id=\"apt-report-print\">🖨️ Print</button> "],
    ["WhatsApp करें","\">📲 Send on WhatsApp</a>"],
    ["रिपोर्ट नंबर","Report number: "],
    ["online जाँच"," · online verification: acslearn.com/verify · valid till: "],
    ["अवधि पूरी हुई"," · online verification: acslearn.com/verify · verification period ended: "],   /* (17-Dec-2026, apt-session v2.19) */
    ["नतीजा बन रहा","<div class=\"apt-card\"><p>Preparing your result…</p></div>"],
    ["कोर्स-दिशा","<p>No clear course direction has come up yet. Give more answers in a new attempt.</p>"],
    ["कोर्स उपलब्ध","\">📚 Read: course available (in Hindi) ✅</a>"],
    ["पाठ जल्द","<span class=\"apt-hint\">Lessons coming soon</span> <a class=\"apt-btn2 apt-mini\" href=\"https://wa.me/919431210092?text="],
    ["कोर्स चाहिए","I want this course: "],
    ["उद्यम "," (enterprise "],
    ["कोर्स माँगें","\">📲 Ask for this course</a>"],
    ["इतने उद्यमों में","Enterprises in which this test showed a clear interest: "],   /* (22-Dec-2026, apt-session v2.32, website zip V3) */
    ["समय पूरा हो गया","<div class=\"apt-note\">⏱ Time is over. The result was made from the answers received.</div>"],
    ["बुला रही","🌟 This world is calling you!"],
    ["रुचि की दिशा","🏆 The direction of your interest"],
    ["बहुत कम मिले","<p>Too few answers were given, so the result could not be made. Please make a new attempt.</p>"],
    ["किसी 1 से","</div><p>Start with any 1 of these. The rest can come later.</p>"],
    ["योग्यता का प्रमाण","<div class=\"apt-note\">📝 This shows the direction of your interest. It is not proof of ability.</div>"],
    ["25 जनवरी 2027 तक यह रिपोर्ट मुफ़्त", "<div class=\"apt-note\">🎁 Until 25 January 2027 this report is saved free: you need neither the Golden Badge nor ₹125. When it is saved, the Print and WhatsApp options will open.</div>"],   /* (18-Dec-2026, apt-session v2.25, server zip v1.13) 26 जनवरी 2027 तक रिपोर्ट मुफ़्त */
    ["यह नतीजा (उद्यमों के नाम)", "<div class=\"apt-note\">📱 This result (the names of the enterprises) is recorded in your account, and for 30 days it also shows on another phone. The report with Print, WhatsApp and a check number is made only when you pay ₹125 to save it.</div>"],   /* (22-Dec-2026, apt-session v2.31) नतीजे में अब उद्यमों के नाम */
    ["यह रिपोर्ट सेव हो जाएगी","<div class=\"apt-note\">📄 If you pay ₹125, this report will be saved, and the Print and WhatsApp options will open. The report of each new test is saved for a separate ₹125.</div>"],
    ["₹125 की यह फ़ीस वापस नहीं होती","<div class=\"apt-note\">This ₹125 fee is not refunded. If a technical error debits the money twice or wrongly, that is corrected separately.</div>"],
    ["सक्रिय गोल्डन बैज (सालाना सदस्यता) ज़रूरी","<div class=\"apt-note\">🏅 To save this report, you need an active Golden Badge (yearly membership). Without the badge, the ₹125 payment does not open.</div>"],   /* (16-Dec-2026, फ़ीस-नियम v1.2, ChatGPT ऑडिट W01) */
    ["रिपोर्ट सेव करें","<button class=\"apt-btn gold\" id=\"apt-report-save-btn\">📄 Save this report (₹125)</button></div>"],
    ["यह रिपोर्ट मुफ़्त सेव करें", "<button class=\"apt-btn gold\" id=\"apt-report-save-btn\">📄 Save this report free</button></div>"],   /* (18-Dec-2026, apt-session v2.25, server zip v1.13) 26 जनवरी 2027 तक रिपोर्ट मुफ़्त */
    ["ताज़ा प्रश्न","<div class=\"apt-nav\"><button class=\"apt-btn green\" id=\"apt-again\">🆕 New attempt (fresh questions)</button></div>"],
    ["आपका पिछला नतीजा", "<p class=\"apt-q\">📊 Your last result</p>"],   /* (18-Dec-2026, apt-session v2.27, server zip v1.15, S10) */
    ["यह नतीजा server पर आपके खाते में दर्ज है", "<p class=\"apt-hint\">This result is recorded on the server in your account, so it shows on any phone (for the last 30 days). Test day: "]   /* (18-Dec-2026, apt-session v2.27, server zip v1.15, S10) */
  ],
  payPairs: [
    ["भुगतान-पृष्ठ नहीं खुला","The payment page did not open. Check your network."],
    ["चांस नहीं दिखा","The payment went through but the attempt is not showing. Please open the page again."],
    ["Login / Dashboard","Please log in first: press 'Login / Dashboard' below."],
    ["शुल्क तैयार","Preparing the fee…"],
    ["order नहीं बना","The order could not be created"],
    ["भुगतान-पृष्ठ खुल रहा","The payment page is opening…"],
    ["1 पूरा चांस","Aptitude Test: 1 full attempt (₹100)"],
    ["भुगतान रद्द","The payment was cancelled."],
    ["पुष्टि हो रही","Confirming the payment…"],
    ["भुगतान सफल","✅ Payment successful. The test is opening…"],
    ["नहीं हो पाया","Could not complete: "],
    ["भुगतान दर्ज हो गया है, पर रिपोर्ट अभी सेव नहीं हो पाई। पन्ना दोबारा खोलने पर यह अपने-आप सेव हो जाएगी।","The payment is recorded, but the report could not be saved yet. It will be saved by itself when you open the page again."],
    ["पहले लॉगिन करें।","Please log in first."],
    ["रिपोर्ट सेव","Aptitude report save (₹125)"],
    ["रिपोर्ट सेव करने की सुविधा कुछ ही देर में चालू होगी। थोड़ी देर बाद दोबारा दबाइए।","Saving the report will be available in a short while. Please press again after some time."]
  ]
};
