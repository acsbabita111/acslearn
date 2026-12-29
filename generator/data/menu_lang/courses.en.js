/* ============================================================
   menu_lang/courses.en.js v1.1 (परत-3, 10-Dec-2026, पैनल-ऑडिट v1.1) : कोर्स-सूची का English पन्ना (/courses/en/)
   Founder का नियम (16-Nov-2026): जो पन्ना उस भाषा में नहीं बना, वह English में दिखे। अब तक 13 भाषाओं में
   "कोर्स" मेन्यू हिंदी पन्ने /courses/hi/ पर खुलता था (पैनल-ऑडिट v1.0, खुला होल-1)।
   v1.1: हिंदी पन्ना Founder के 10-Dec के आदेश से साफ़ रूप में (दो बटन, कोई भाषण नहीं: generator/sudhar_courses_saaf.js);
   यह अनुवाद उसी नए पन्ने के हर हिंदी टुकड़े का English। यंत्र: generator/build_menu_lang.js।
   बायाँ = हिंदी पन्ने में जैसा लिखा है हूबहू; दायाँ = अनुवाद। हिंदी पन्ना बदले, तो यंत्र FAIL बताएगा।
   data के नाम (भाषा, समूह, हुनर) पन्ने की भाषा-परत (PG_EN) English में दिखाती है।
   v1.2 (13-Dec-2026): तीसरा बटन "स्कूल की पढ़ाई" और उसके 35 विषय-कार्ड। विषयों के English नाम का एकमात्र घर
   generator/data/school_subjects.js (en); यहाँ नीचे वहीं से जुड़ते हैं, दोबारा नहीं लिखे गए।
   v1.3 (29-Dec-2026): तीन परदे और सरकारी साइटों की सूची। English में हुनर की सूची इसी पन्ने के #hunar पर (अलग पन्ना नहीं)।
   मूल भाषा: हिंदी। यह अनुवाद Claude का बनाया है।
   ============================================================ */
"use strict";
const SCHOOL_EN = {}; require("../school_subjects.js").forEach(x => { SCHOOL_EN[x.hi] = x.en; });
module.exports = {
  /* Google-Translate खिड़की: मूल पन्ना English */
  SWAPS: [{ from: "pageLanguage:'hi'", to: "pageLanguage:'en'" }],
  /* शिक्षा मंत्रालय का पोर्टल: हिंदी पन्ने पर /hi/, English पन्ने पर उसका मुख्य पता */
  LINKS: { "https://examprepkaro.education.gov.in/hi/": "https://examprepkaro.education.gov.in/", "/hunar.html": "#hunar" },
  T: {
    "415 भाषाएँ बोलना सीखो — हिंदी से, मुफ़्त, प्रमाणपत्र के साथ | Applied Computer School®": "Learn to Speak 415 Languages from Hindi: Free, with Certificate | Applied Computer School®",
    "हिंदी बोलने वालों के लिए दुनिया की 415 भाषाएँ — 390 भाषाओं का 90-दिन कोर्स (2,150 वाक्य), ऑनलाइन परीक्षा और प्रमाणपत्र (CEFR A2 पर आधारित)। साथ में हुनर के कोर्स। ऑनलाइन पढ़ाई हमेशा मुफ़्त।": "415 world languages for Hindi speakers: a 90-day course for 390 languages (2,150 sentences), online exam and certificate (based on CEFR A2). Also skill courses. Online learning is always free.",
    "दुनिया की 415 भाषाएँ — 390 भाषाओं का 90-दिन कोर्स, ऑनलाइन परीक्षा और प्रमाणपत्र (CEFR A2 पर आधारित)। हिंदी से सीखो, मुफ़्त।": "415 world languages: a 90-day course for 390 languages, online exam and certificate (based on CEFR A2). Learn from Hindi, free.",
    "✅ जुड़ना और सीखना — सबके लिए निःशुल्क": "✅ Joining and learning: free for everyone",
    "कोर्स": "Courses",
    "कोर्स चुनें": "Choose a course type",
    "415 भाषाएँ": "415 languages",
    "भाषा बोलना सीखो": "Learn to speak a language",
    "💬 भाषा चुनो": "💬 Choose a language",
    "1172 उद्यम": "1172 enterprises",
    "उद्यम का हुनर सीखो": "Learn an enterprise skill",
    "🛠️ कोर्स शुरू करो": "🛠️ Start a course",
    "स्कूल मदद": "School help",
    "सरकारी मुफ़्त तैयारी": "Free government exam prep",
    "🎯 एग्ज़ाम प्रेप करो": "🎯 Prepare for exams",
    "स्कूल की किताबें": "School books",
    "कक्षा 6-8": "Class 6-8", "कक्षा 9-10": "Class 9-10", "कक्षा 11-12": "Class 11-12", "कॉलेज": "College", "पीएचडी": "PhD",
    "सरकारी नौकरी": "Government jobs", "छात्रवृत्ति": "Scholarships", "दुनिया के बड़े नाम": "World's big names",
    "अपनी कक्षा चुनो": "Choose your class", "मदद खोजो": "Search for help", "🔍 क्या चाहिए? जैसे: रेलवे": "🔍 What do you need? e.g. railway",
    "यह नहीं मिला। छोटा शब्द लिखो, जैसे: नवोदय, लोन, सेना": "Not found. Type a short word, e.g. navodaya, loan, army",
    "🌐 साइट खोलो": "🌐 Open the site",
    "ये साइटें ACS की नहीं हैं। बटन दबाने पर उनकी अपनी साइट खुलेगी।": "These sites do not belong to ACS. The button opens their own website.",
    "NCERT किताब": "NCERT books",
    "एग्ज़ाम प्रेप करो (Exam Prep Karo)": "Exam Prep Karo",
    "🔍 भाषा का नाम लिखो": "🔍 Type a language name",
    "भाषा का नाम लिखो": "Type a language name",
    "खोज मिटाओ": "Clear search",
    "परिचय": "Intro",
    "415 भाषाएँ बोलना सीखो — ACS काम की भाषा (हिंदी से)": "Learn to speak 415 languages: ACS Languages for Work (from Hindi)",
    "<button type=\"button\" class=\"cx-back\" onclick=\"cxCloseGroup()\">← सभी समूह</button><div class=\"cx-vtitle\">": "<button type=\"button\" class=\"cx-back\" onclick=\"cxCloseGroup()\">← All groups</button><div class=\"cx-vtitle\">",
    "🙂 हिंदी तो आप जानते हो!": "🙂 These courses are taught in Hindi!",
    "यहाँ हिंदी से <b>दूसरी भाषा</b> सीखते हैं। जैसे: <b>अंग्रेज़ी</b>, <b>अरबी</b>, <b>जापानी</b>। उसका नाम लिखो।": "Here you learn <b>another language</b> through Hindi. For example: <b>English</b>, <b>Arabic</b>, <b>Japanese</b>. Type its name.",
    "भाषा मिली": "language found",
    "भाषाएँ मिलीं": "languages found",
    " · सबसे सही सबसे ऊपर": " · best match first",
    "और {n} भाषाएँ दिखाओ ⬇": "Show {n} more languages ⬇",
    "😕 \"{q}\" नाम की भाषा नहीं मिली।": "😕 No language named \"{q}\" was found.",
    "ऐसे लिखकर देखो: <b>जापानी</b>, <b>japani</b>, <b>Japan</b> या देश का नाम।": "Try typing like this: <b>Japanese</b>, <b>japani</b>, <b>Japan</b> or a country name.",
    "क्या आप इनमें से कोई खोज रहे हो? 👇": "Are you looking for one of these? 👇",
    "नमस्ते ACS, मुझे यह भाषा सीखनी है: ": "Hello ACS, I want to learn this language: ",
    "💬 यह भाषा हमें बताओ (व्हाट्सऐप)": "💬 Tell us this language (WhatsApp)"
  }
};
/* मदद की साइटें: अनुवाद भी उसी एक घर से (नाम, किसकी, क्या मिलेगा, और नाम-पट्ट) */
require("../madad_sites.js").forEach(x => { const T = module.exports.T; T[x.hi] = x.en; T[x.k] = x.ke; T[x.p] = x.pe; if (x.np) T[x.hi.replace(/\s*\([^)]*\)/, "")] = x.en; });
Object.assign(module.exports.T, SCHOOL_EN);   /* 35 स्कूल-विषय (v1.2) */
