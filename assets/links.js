/* ============================================================
   links.js  —  menu + paths का एकमात्र घर (परत 1)
   जगह: /assets/links.js
   ------------------------------------------------------------
   v7.0 (29-Dec-2026): patti_nav और patti (ऊपर की एक-सी पट्टी, नीचे की दो लाइन)।
   v5.2 (08-Dec-2026): labels.gu (ગુજરાતી, खेप गु-5; शब्द गुजराती पैनल-पैक जैसे)।
   v6.0 (10-Dec-2026, पैनल-ऑडिट v1.1): courses.href_en = /courses/en/ (English कोर्स-पन्ना बना; अब तक 13 भाषाओं में कोर्स-मेन्यू हिंदी पन्ने पर खुलता था)।
   v5.9 (09-Dec-2026): labels.ne (नेपाली, खेप ने-5; मेन्यू के दस नाम नेपाली करियर-पन्ने के मेन्यू जैसे हूबहू (वाणी = वाणी), बाक़ी शब्द नेपाली पैनल-पैक और करियर-पन्ने जैसे)।
   v5.8 (09-Dec-2026): labels.pa (ਪੰਜਾਬੀ, खेप प-5; मेन्यू के दस नाम पंजाबी करियर-पन्ने के मेन्यू जैसे हूबहू (वाणी = ਵਾਣੀ), बाक़ी शब्द पंजाबी पैनल-पैक और करियर-पन्ने जैसे)।
   v5.7 (09-Dec-2026): labels.as (অসমীয়া, खेप अ-5; मेन्यू के दस नाम असमिया करियर-पन्ने के मेन्यू जैसे हूबहू (वाणी = বাণী), बाक़ी शब्द असमिया पैनल-पैक और करियर-पन्ने जैसे)।
   v5.6 (09-Dec-2026): labels.ml (മലയാളം, खेप म-5; मेन्यू के दस नाम मलयालम करियर-पन्ने के मेन्यू जैसे हूबहू (वाणी = വാണി), बाक़ी शब्द मलयालम पैनल-पैक और करियर-पन्ने जैसे)।
   v5.5 (09-Dec-2026): labels.te (తెలుగు, खेप ते-5; मेन्यू के दस नाम तेलुगु करियर-पन्ने के मेन्यू जैसे हूबहू, बाक़ी शब्द तेलुगु पैनल-पैक जैसे)।
   v5.3 (09-Dec-2026): labels.ta (தமிழ், खेप त-5; शब्द तमिल career-पन्ने और पैनल-पैक जैसे)।
   v5.4 (09-Dec-2026): labels.mr (मराठी, खेप म-5; पहली देवनागरी लिपि वाली भाषा; शब्द मराठी पैनल-पैक जैसे)।
   v5.1 (08-Dec-2026): labels.ur (उर्दू, खेप उ-1; शब्द उर्दू पैनल-पैक जैसे)।
   v5 (17-Nov-2026): labels = भाषा-घर के पन्नों के लिए मेन्यू के नाम उसी भाषा में (पहली पंक्ति: कन्नड़)।
   v4: दो consumers + दो भाषाएँ, एक source —
   • label_en/href_en: EN pages के लिए (होल: courses/network/contact के EN pages बनने पर href_en बदलें)
   • नया होमपेज/मास्टर टेम्पलेट → ACS_LINKS.menu + ACS_LINKS.paths
   • पुराना script.js (58 pages) → ACS_LINKS.build(lang) + ACS_LINKS.login
   MENU = 10 items — अटल। सब पते असली (audit-पुष्ट)।
   ============================================================ */

const ACS_LINKS = {

  /* ---------- 10-item MENU (अटल क्रम; key = script.js/T_KEY से मेल) ---------- */
  menu: [
    { key: "home",     icon: "🏠", label: "होम",         href: "/", label_en: "Home", href_en: "/en/" },
    { key: "mission",  icon: "🎯", label: "मिशन",        href: "/hi/mission.html", label_en: "Mission", href_en: "/en/mission.html" },
    { key: "salah",    icon: "🧭", label: "सलाह",         href: "/career.html", label_en: "Counseling", href_en: "/en/career.html",
      /* (28-Dec-2026, Founder 18:23) सलाह और करियर टेस्ट का एक ही पन्ना; हर भाषा में अपना */
      href_lang: { am: "/am/career.html", ar: "/ar/career.html", as: "/as/career.html", az: "/az/career.html", bn: "/bn/career.html", brx: "/brx/career.html", de: "/de/career.html", doi: "/doi/career.html", es: "/es/career.html", fa: "/fa/career.html", fr: "/fr/career.html", gom: "/gom/career.html", gu: "/gu/career.html", ha: "/ha/career.html", he: "/he/career.html", id: "/id/career.html", ja: "/ja/career.html", kk: "/kk/career.html", km: "/km/career.html", kn: "/kn/career.html", ko: "/ko/career.html", ks: "/ks/career.html", mai: "/mai/career.html", ml: "/ml/career.html", mni: "/mni/career.html", mr: "/mr/career.html", ms: "/ms/career.html", my: "/my/career.html", ne: "/ne/career.html", or: "/or/career.html", pa: "/pa/career.html", ps: "/ps/career.html", pt: "/pt/career.html", ru: "/ru/career.html", sa: "/sa/career.html", sat: "/sat/career.html", sd: "/sd/career.html", si: "/si/career.html", so: "/so/career.html", sw: "/sw/career.html", ta: "/ta/career.html", te: "/te/career.html", th: "/th/career.html", tl: "/tl/career.html", tr: "/tr/career.html", ur: "/ur/career.html", uz: "/uz/career.html", vi: "/vi/career.html", yo: "/yo/career.html", zh: "/zh/career.html", zu: "/zu/career.html" } },
    { key: "udyam",    icon: "🌍", label: "उद्यम",        href: "/udyam/", label_en: "Enterprises", href_en: "/en/industries/" },
    { key: "courses",  icon: "📚", label: "कोर्स",        href: "/courses/hi/", label_en: "Courses", href_en: "/courses/en/" },
    /* (Founder-आदेश 14-Jul-2026) रजिस्ट्रेशन अब पहले guide-पृष्ठ खोले — 12 भूमिकाएँ,
       दस्तावेज़-सूची, अधिकार-कर्तव्य, टीम-योग्यताएँ; वहीं से form का बटन। menu-नाम वही (10-लॉक)। */
    { key: "register", icon: "📝", label: "रजिस्ट्रेशन",   href: "/registration-guide.html", label_en: "Registration", href_en: "/registration-guide.html" },
    { key: "verify",   icon: "🏆", label: "प्रमाण पत्र",   href: "/verify/", label_en: "Certificate", href_en: "/en/verify/" },
    { key: "network",  icon: "🤝", label: "नेटवर्क",       href: "/hi/network.html", label_en: "Network", href_en: "/en/network.html" },
    { key: "vani",     icon: "📱", label: "वाणी",          href: "/vani/", label_en: "Vani", href_en: "/vani/en/" },
    { key: "contact",  icon: "📞", label: "संपर्क",        href: "/contact/hi/", label_en: "Contact", href_en: "/contact/en/" }
  ],

  /* ---------- 🔑 Login/Dashboard (menu का साथी — 11वाँ item नहीं) ---------- */
  login: {
    icon: "🔑",
    href: "/dashboard/",
    label: { hi: "लॉगिन", en: "Log in" }
  },

  /* ---------- ऊपर की एक-सी पट्टी और नीचे की दो लाइन (v7, 29-Dec-2026, Founder 19:30 और 19:54: सब पन्नों पर एक जैसा) ----------
     patti_nav: पट्टी के छह काम। नाम: हिंदी और English यहीं; बाक़ी भाषाओं में patti (नीचे) और labels से।
     patti: हर भाषा के छह शब्द, इसी क्रम में: करियर, भाषा, हुनर, स्कूल, लॉगिन, "मूल भाषा: हिंदी"।
     पहले तीन और आख़िरी दो शब्द उसी भाषा के पुराने पन्नों से हूबहू; "स्कूल" नया शब्द है (AI-मसौदा)।
     सातवाँ खाना "आज ही ACS से जुड़िए" का परदा: शीर्षक नया (AI-मसौदा); चार भूमिकाओं के नाम पैनल-पैक से हूबहू। */
  patti_nav: [
    { key: "career", hi: "करियर टेस्ट", en: "Career test", href: "/career.html", href_en: "/en/career.html", w: 0 },
    { key: "bhasha", hi: "भाषा सीखो", en: "Languages", href: "/bhasha.html", href_en: "/courses/en/", w: 1 },
    { key: "hunar", hi: "हुनर सीखो", en: "Skills", href: "/hunar.html", href_en: "/courses/en/#hunar", w: 2 },
    { key: "school", hi: "स्कूल मदद", en: "School help", href: "/courses/hi/#school", href_en: "/courses/en/#school", w: 3 },
    { key: "mission", hi: "मिशन", en: "Mission", href: "/hi/mission.html", href_en: "/en/mission.html" },
    { key: "contact", hi: "संपर्क", en: "Contact", href: "/contact/hi/", href_en: "/contact/en/" }
  ],
  /* हिंदी और English के बाक़ी शब्द: नीचे की कड़ियाँ और "ACS से जुड़िए" का परदा */
  patti_mool: {
    hi: { refund: "रिफंड", privacy: "निजता", terms: "नियम", judo: ["आज ही ACS से जुड़िए", "विद्यार्थी", "शिक्षक", "उस्ताद", "वर्कशॉप"] },
    en: { refund: "Refund", privacy: "Privacy", terms: "Terms", judo: ["Join ACS today", "Student", "Teacher", "Ustad (skill master)", "Workshop"] }
  },
  patti: {
    zh: ["职业", "语言", "技能", "学校", "登录", "原文语言：印地语", ["今天就加入 ACS", "学生", "教师", "技艺师傅", "工坊"]],
    es: ["Carrera", "Idioma", "Oficio", "Escuela", "Inicio de sesión", "Idioma original: hindi", ["Únete hoy a ACS", "Estudiantes", "Docente", "Maestro de oficio", "Taller"]],
    ar: ["مهنة", "لغة", "مهارة", "المدرسة", "الدخول", "اللغة الأصلية: الهندية", ["انضم إلى ACS اليوم", "الطلاب", "مدرّس", "معلّم حرفة", "ورشة"]],
    fr: ["Carrière", "Langue", "Métier", "École", "Connexion", "Langue d'origine : hindi", ["Rejoignez ACS aujourd'hui", "Étudiants", "Enseignant", "Maître artisan", "Atelier"]],
    bn: ["ক্যারিয়ার", "ভাষা", "দক্ষতা", "স্কুল", "লগইন", "মূল ভাষা: হিন্দি", ["আজই ACS-এ যোগ দিন", "শিক্ষার্থী", "শিক্ষক", "ওস্তাদ", "ওয়ার্কশপ"]],
    pt: ["Carreira", "Idioma", "Profissão", "Escola", "Entrar", "Idioma original: hindi", ["Junte-se à ACS hoje", "Estudantes", "Professor", "Mestre artesão", "Oficina"]],
    ru: ["Профессия", "Язык", "Навык", "Школа", "Вход", "Язык оригинала: хинди", ["Присоединяйтесь к ACS сегодня", "Ученики", "Учитель", "Мастер", "Мастерская"]],
    id: ["Karier", "Bahasa", "Keterampilan", "Sekolah", "Masuk", "Bahasa asli: Hindi", ["Bergabunglah dengan ACS hari ini", "Siswa", "Guru", "Ahli kerajinan", "Bengkel"]],
    ur: ["کیریئر", "زبان", "ہنر", "اسکول", "لاگ اِن", "اصل زبان: ہندی", ["آج ہی ACS سے جڑیں", "طالب علم", "معلم", "استاد", "ورکشاپ"]],
    de: ["Karriere", "Sprache", "Beruf", "Schule", "Anmelden", "Originalsprache: Hindi", ["Mach heute bei ACS mit", "Schüler", "Lehrer", "Handwerksmeister", "Werkstatt"]],
    ja: ["キャリア", "語学", "技能", "学校", "ログイン", "原語：ヒンディー語", ["今日 ACS に参加しよう", "学生", "先生", "職人の親方", "工房"]],
    mr: ["करिअर", "भाषा", "कौशल्य", "शाळा", "लॉगिन", "मूळ भाषा: हिंदी", ["आजच ACS शी जोडा", "विद्यार्थी", "शिक्षक", "उस्ताद", "कार्यशाळा"]],
    te: ["కెరీర్", "భాష", "నైపుణ్యం", "పాఠశాల", "లాగిన్", "మూల భాష: హిందీ", ["ఈరోజే ACS లో చేరండి", "విద్యార్థులు", "ఉపాధ్యాయులు", "ఉస్తాద్", "వర్క్‌షాప్"]],
    ko: ["진로", "언어", "기술", "학교", "로그인", "원어: 힌디어", ["오늘 ACS와 함께하세요", "학생", "교사", "기술 장인", "작업장"]],
    he: ["קריירה", "שפה", "מיומנות", "בית ספר", "כניסה", "שפת המקור: הינדי", ["הצטרפו ל-ACS היום", "תלמידים", "מורה", "אומן", "בית מלאכה"]],
    ta: ["தொழில்", "மொழி", "திறன்", "பள்ளி", "உள்நுழைவு", "மூல மொழி: இந்தி", ["இன்றே ACS-இல் சேருங்கள்", "மாணவர்கள்", "ஆசிரியர்", "உஸ்தாத்", "பணிமனை"]],
    kn: ["ವೃತ್ತಿ", "ಭಾಷೆ", "ಕೌಶಲ್ಯ", "ಶಾಲೆ", "ಲಾಗಿನ್", "ಮೂಲ ಭಾಷೆ: ಹಿಂದಿ", ["ಇಂದೇ ACS ಸೇರಿ", "ವಿದ್ಯಾರ್ಥಿಗಳು", "ಶಿಕ್ಷಕ", "ಉಸ್ತಾದ್", "ಕಾರ್ಯಾಗಾರ"]],
    gu: ["કારકિર્દી", "ભાષા", "કૌશલ્ય", "શાળા", "લૉગિન", "મૂળ ભાષા: હિન્દી", ["આજે જ ACS સાથે જોડાઓ", "વિદ્યાર્થી", "શિક્ષક", "ઉસ્તાદ", "વર્કશોપ"]],
    ml: ["കരിയർ", "ഭാഷ", "കഴിവ്", "സ്കൂൾ", "ലോഗിൻ", "മൂല ഭാഷ: ഹിന്ദി", ["ഇന്നുതന്നെ ACS-ൽ ചേരൂ", "വിദ്യാർത്ഥികൾ", "അധ്യാപകൻ", "ഉസ്താദ്", "വർക്ക്‌ഷോപ്പ്"]],
    pa: ["ਕਰੀਅਰ", "ਭਾਸ਼ਾ", "ਹੁਨਰ", "ਸਕੂਲ", "ਲੌਗਇਨ", "ਮੂਲ ਭਾਸ਼ਾ: ਹਿੰਦੀ", ["ਅੱਜ ਹੀ ACS ਨਾਲ ਜੁੜੋ", "ਵਿਦਿਆਰਥੀ", "ਅਧਿਆਪਕ", "ਉਸਤਾਦ", "ਵਰਕਸ਼ਾਪ"]],
    or: ["କ୍ୟାରିଅର୍", "ଭାଷା", "ଦକ୍ଷତା", "ସ୍କୁଲ", "ଲଗଇନ", "ମୂଳ ଭାଷା: ହିନ୍ଦୀ", ["ଆଜି ହିଁ ACS ସହ ଯୋଡ଼ି ହୁଅନ୍ତୁ", "ବିଦ୍ୟାର୍ଥୀ", "ଶିକ୍ଷକ", "ଓସ୍ତାଦ", "ୱର୍କସପ"]],
    as: ["কেৰিয়াৰ", "ভাষা", "দক্ষতা", "স্কুল", "লগইন", "মূল ভাষা: হিন্দী", ["আজিয়েই ACS-ত যোগ দিয়ক", "শিক্ষাৰ্থী", "শিক্ষক", "ওস্তাদ", "ৱৰ্কশ্বপ"]],
    ne: ["करियर", "भाषा", "सीप", "विद्यालय", "लगइन", "मूल भाषा: हिन्दी", ["आजै ACS सँग जोडिनुहोस्", "विद्यार्थी", "शिक्षक", "उस्ताद", "कार्यशाला"]],
    ms: ["Kerjaya", "Bahasa", "Kemahiran", "Sekolah", "Log masuk", "Bahasa asal: Hindi", ["Sertai ACS hari ini", "Pelajar", "Guru", "Guru Kemahiran", "Bengkel"]],
    tl: ["Karera", "Wika", "Kasanayan", "Paaralan", "Mag-log in", "Orihinal na wika: Hindi", ["Sumali sa ACS ngayon", "Mga estudyante", "Guro", "Maestro ng kasanayan", "Talyer"]],
    vi: ["Nghề nghiệp", "Ngôn ngữ", "Kỹ năng", "Trường học", "Đăng nhập", "Ngôn ngữ gốc: tiếng Hindi", ["Tham gia ACS hôm nay", "Học sinh", "Giáo viên", "Thầy dạy nghề", "Xưởng"]],
    th: ["อาชีพ", "ภาษา", "ทักษะ", "โรงเรียน", "เข้าสู่ระบบ", "ภาษาต้นฉบับ: ฮินดี", ["ร่วมกับ ACS วันนี้", "นักเรียน", "ครู", "ครูช่าง", "โรงฝึกงาน"]],
    sw: ["Kazi", "Lugha", "Ujuzi", "Shule", "Kuingia", "Lugha asili: Kihindi", ["Jiunge na ACS leo", "Wanafunzi", "Mwalimu", "Fundi mwalimu", "Karakana"]],
    tr: ["Kariyer", "Dil", "Beceri", "Okul", "Giriş", "Orijinal dil: Hintçe", ["Bugün ACS'ye katıl", "Öğrenciler", "Öğretmen", "Zanaat Ustası", "Atölye"]],
    fa: ["شغل", "زبان", "مهارت", "مدرسه", "ورود", "زبان اصلی: هندی", ["همین امروز به ACS بپیوندید", "دانش‌آموزان", "معلم", "استادکار", "کارگاه"]],
    uz: ["Kasb", "Til", "Koʻnikma", "Maktab", "Kirish", "Asl til: hind tili", ["Bugunoq ACSga qoʻshiling", "Oʻquvchilar", "Oʻqituvchi", "Hunar ustasi", "Ustaxona"]],
    kk: ["Мансап", "Тіл", "Дағды", "Мектеп", "Кіру", "Түпнұсқа тілі: хинди", ["Бүгін ACS-ке қосылыңыз", "Оқушылар", "Мұғалім", "Кәсіп шебері", "Шеберхана"]],
    az: ["Karyera", "Dil", "Bacarıq", "Məktəb", "Giriş", "Orijinal dil: hind dili", ["Bu gün ACS-ə qoşulun", "Şagirdlər", "Müəllim", "Sənət ustası", "Emalatxana"]],
    so: ["Shaqo", "Luqad", "Xirfad", "Dugsi", "Gelitaan", "Luqadda asalka: Hindi", ["Maanta ku biir ACS", "Ardayda", "Macallin", "Macallinka farsamada", "Aqoon-is-weydaarsi"]],
    am: ["ሙያ", "ቋንቋ", "ክህሎት", "ትምህርት ቤት", "መግቢያ", "የመጀመሪያ ቋንቋ: ሂንዲ", ["ዛሬውኑ ACSን ይቀላቀሉ", "ተማሪዎች", "አስተማሪ", "የእጅ ሙያ አስተማሪ", "ወርክሾፕ"]],
    ha: ["Aiki", "Harshe", "Sana'a", "Makaranta", "Shiga asusu", "Harshen asali: Hindi", ["Shiga ACS yau", "Ɗalibai", "Malami", "Malamin sana’a", "Wurin koyon aiki"]],
    yo: ["Iṣẹ́", "Èdè", "Iṣẹ́-ọwọ́", "Ilé-ìwé", "Wíwọlé", "Èdè àkọ́kọ́: Hindi", ["Darapọ̀ mọ́ ACS lónìí", "Akẹ́kọ̀ọ́", "Olùkọ́", "Ọ̀gá iṣẹ́ ọwọ́", "Ilé iṣẹ́ ọwọ́"]],
    zu: ["Umsebenzi", "Ulimi", "Ikhono", "Isikole", "Ukungena", "Ulimi lokuqala: isiHindi", ["Joyina i-ACS namuhla", "Abafundi", "Uthisha", "Ingcweti engumqeqeshi", "Indawo yokusebenzela"]],
    si: ["වෘත්තිය", "භාෂාව", "කුසලතාව", "පාසල", "ඇතුළු වීම", "මුල් භාෂාව: හින්දි", ["අදම ACS සමඟ එක්වන්න", "ශිෂ්‍යයන්", "ගුරුවරයා", "ශිල්ප ගුරු", "වැඩමුළුව"]],
    my: ["အလုပ်", "ဘာသာစကား", "ကျွမ်းကျင်မှု", "ကျောင်း", "ဝင်ရောက်ခြင်း", "မူရင်းဘာသာ: ဟိန္ဒီ", ["ယနေ့ပဲ ACS နှင့် ပူးပေါင်းပါ", "ကျောင်းသားများ", "ဆရာ", "ဆရာကြီး (အတတ်ပညာ)", "အလုပ်ရုံ"]],
    km: ["អាជីព", "ភាសា", "ជំនាញ", "សាលារៀន", "ចូលគណនី", "ភាសាដើម: ហិណ្ឌី", ["ចូលរួម ACS ថ្ងៃនេះ", "សិស្ស", "គ្រូ", "ជាងឯក", "រោងជាង"]],
    ps: ["مسلک", "ژبه", "مهارت", "ښوونځی", "ننوتل", "اصلي ژبه: هندي", ["نن له ACS سره یوځای شئ", "زده کوونکي", "ښوونکی", "د هنر استاد", "ورکشاپ"]],
    sd: ["ڪيريئر", "ٻولي", "هنر", "اسڪول", "لاگ ان", "اصل ٻولي: هندي", ["اڄ ئي ACS سان جڙو", "شاگرد", "استاد", "هنر جو استاد", "ورڪشاپ"]],
    mai: ["करियर", "भाषा", "लूरि", "स्कूल", "लॉगिन", "मूल भाषा: हिन्दी", ["आइये ACS सँ जुड़ू", "विद्यार्थी", "शिक्षक", "उस्ताद", "वर्कशॉप"]],
    sa: ["वृत्तिमार्गः", "भाषा", "वृत्तिकौशलम्", "विद्यालयः", "प्रवेशः", "मूलभाषा: हिन्दी", ["अद्यैव ACS इत्यनेन सह संयुज्यताम्", "छात्राः", "शिक्षकः", "उस्ताद् (निपुणशिक्षकः)", "कार्यशाला"]],
    gom: ["करियर", "भास", "कसब", "शाळा", "लॉगइन", "मूळ भास: हिंदी", ["आयजूच ACS कडेन जोडात", "विद्यार्थी", "शिक्षक", "उस्ताद", "कार्यशाळा"]],
    doi: ["करियर", "भाशा", "हुनर", "स्कूल", "लॉगिन", "मूल भाशा: हिंदी", ["अज्ज गै ACS कन्नै जुड़ो", "विद्यार्थी", "मास्टर", "उस्ताद", "वर्कशॉप"]],
    ks: ["کیریَر", "زَبان", "ہُنَر", "سکول", "لاگ اِن", "اَصٕل زَبان: ہِندی", ["اَز ہی ACS سٕتۍ جُڑِو", "طالبِ عِلٕم", "ٹیٖچَر", "وۄستاد", "وَرکشاپ"]],
    mni: ["কেরিয়র", "লোন", "হৈবা", "স্কুল", "লোগইন", "হৌরকফম লোন: হিন্দী", ["ACS: য়াওবা", "মহৈরোয়শিং", "ওজা", "উস্তাদ", "ৱর্কশোপ"]],
    brx: ["केरियार", "राव", "सोलो", "फरायसालि", "लगइन", "गुबै राव: हिन्दि", ["दिनैनो ACS जों फोनांजाब", "फरायसाफोर", "फोरोंगिरि", "अस्ताद", "वार्कशप"]],
    sat: ["ᱠᱮᱨᱤᱭᱟᱨ", "ᱯᱟᱹᱨᱥᱤ", "ᱠᱟᱹᱢᱤ", "ᱤᱥᱠᱩᱞ", "ᱞᱚᱜᱤᱱ", "ᱢᱩᱞ ᱯᱟᱹᱨᱥᱤ: ᱦᱤᱱᱫᱤ", ["ᱛᱮᱦᱮᱧ ᱜᱮ ACS ᱥᱟᱞᱟᱜ ᱡᱚᱲᱟᱣ ᱢᱮ", "ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱠᱚ", "ᱢᱟᱪᱮᱛ", "ᱩᱥᱛᱟᱫ", "ᱣᱟᱨᱠᱥᱚᱯ"]]
  },

  /* ---------- भाषा-घर (/kn/ …) के पन्नों पर मेन्यू और नीचे की कड़ियों के नाम, उसी भाषा में (v5, 17-Nov-2026) ----------
     Founder का आदेश (16-Nov-2026): कन्नड़ में सब कुछ कन्नड़ में। जिस भाषा की पंक्ति यहाँ है, उसके भाषा-घर के पन्नों पर
     acs-universal.js मेन्यू, नीचे का मेन्यू, नीति की तीन कड़ियाँ और बटनों के नाम यहीं से लेता है। जिस भाषा की पंक्ति नहीं है,
     वहाँ पहले जैसा English रहता है। नई भाषा = यहाँ एक नई पंक्ति (पते वही रहते हैं; सिर्फ़ "होम" उसी भाषा के घर पर जाता है)।
     नाम सादे पाठ में (HTML का कोई चिह्न नहीं)। जाँच: generator/dev_mirror_runtime_check.js और generator/dev_lang_public_check.js। */
  labels: {
    kn: { home: "ಮುಖಪುಟ", mission: "ಧ್ಯೇಯ", salah: "ಮಾರ್ಗದರ್ಶನ", udyam: "ಉದ್ಯಮಗಳು", courses: "ಕೋರ್ಸ್‌ಗಳು",
          register: "ನೋಂದಣಿ", verify: "ಪ್ರಮಾಣಪತ್ರಗಳು", network: "ಜಾಲ", vani: "ವಾಣಿ", contact: "ಸಂಪರ್ಕ",
          refund: "ಮರುಪಾವತಿ ನೀತಿ", privacy: "ಗೌಪ್ಯತೆ ನೀತಿ", terms: "ನಿಯಮ ಮತ್ತು ಷರತ್ತುಗಳು",
          top: "ಪುಟದ ಮೇಲಕ್ಕೆ ಹೋಗಿ", back: "ಹಿಂದೆ ಹೋಗಿ", menu: "ಮೆನು", close: "ಮುಚ್ಚಿ",
          footer: "ಅಡಿಟಿಪ್ಪಣಿ ಮೆನು", wa: "WhatsApp ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ", logo: "ACS ಲೋಗೋ" },
    bn: { home: "হোম", mission: "মিশন", salah: "পরামর্শ", udyam: "উদ্যোগ", courses: "কোর্স",
          register: "নিবন্ধন", verify: "সার্টিফিকেট", network: "নেটওয়ার্ক", vani: "বাণী", contact: "যোগাযোগ",
          refund: "ফেরত নীতি", privacy: "গোপনীয়তা নীতি", terms: "নিয়ম ও শর্তাবলি",
          top: "পাতার উপরে যান", back: "পিছনে যান", menu: "মেনু", close: "বন্ধ করুন",
          footer: "নিচের মেনু", wa: "WhatsApp-এ যোগাযোগ করুন", logo: "ACS লোগো" },
    or: { home: "ମୂଳ ପୃଷ୍ଠା", mission: "ଲକ୍ଷ୍ୟ", salah: "ମାର୍ଗଦର୍ଶନ", udyam: "ଉଦ୍ୟୋଗ", courses: "କୋର୍ସ",
          register: "ପଞ୍ଜୀକରଣ", verify: "ପ୍ରମାଣପତ୍ର", network: "ନେଟୱର୍କ", vani: "ବାଣୀ", contact: "ଯୋଗାଯୋଗ",
          refund: "ଫେରସ୍ତ ନୀତି", privacy: "ଗୋପନୀୟତା ନୀତି", terms: "ନିୟମ ଓ ସର୍ତ୍ତାବଳୀ",
          top: "ପୃଷ୍ଠାର ଉପରକୁ ଯାଆନ୍ତୁ", back: "ପଛକୁ ଯାଆନ୍ତୁ", menu: "ମେନୁ", close: "ବନ୍ଦ କରନ୍ତୁ",
          footer: "ତଳ ମେନୁ", wa: "WhatsAppରେ ଯୋଗାଯୋଗ କରନ୍ତୁ", logo: "ACS ଲୋଗୋ" },
    ur: { home: "ہوم", mission: "مشن", salah: "رہنمائی", udyam: "کاروبار", courses: "کورس",
          register: "رجسٹریشن", verify: "سرٹیفکیٹ", network: "نیٹ ورک", vani: "وانی", contact: "رابطہ",
          refund: "رقم واپسی کی پالیسی", privacy: "رازداری کی پالیسی", terms: "قواعد و شرائط",
          top: "صفحے کے اوپر جائیں", back: "پیچھے جائیں", menu: "مینو", close: "بند کریں",
          footer: "نیچے کا مینو", wa: "WhatsApp پر رابطہ کریں", logo: "ACS لوگو" },
    gu: { home: "હોમ", mission: "મિશન", salah: "માર્ગદર્શન", udyam: "વ્યવસાય", courses: "કોર્સ",
          register: "નોંધણી", verify: "પ્રમાણપત્રો", network: "નેટવર્ક", vani: "વાણી", contact: "સંપર્ક",
          refund: "રિફંડ નીતિ", privacy: "ગોપનીયતા નીતિ", terms: "નિયમો અને શરતો",
          top: "પાનાની ઉપર જાઓ", back: "પાછળ જાઓ", menu: "મેનૂ", close: "બંધ કરો",
          footer: "નીચેનું મેનૂ", wa: "WhatsApp પર સંપર્ક કરો", logo: "ACS લોગો" },
    ta: { home: "முகப்பு", mission: "நோக்கம்", salah: "வழிகாட்டல்", udyam: "தொழில்கள்", courses: "படிப்புகள்",
          register: "பதிவு", verify: "சான்றிதழ்கள்", network: "வலைப்பின்னல்", vani: "வாணி", contact: "தொடர்புக்கு",
          refund: "பணத்திருப்பக் கொள்கை", privacy: "தனியுரிமைக் கொள்கை", terms: "விதிமுறைகளும் நிபந்தனைகளும்",
          top: "பக்கத்தின் மேலே செல்லுங்கள்", back: "பின்னால் செல்லுங்கள்", menu: "மெனு", close: "மூடு",
          footer: "கீழ் மெனு", wa: "WhatsApp-இல் தொடர்புகொள்ளுங்கள்", logo: "ACS சின்னம்" },
    mr: { home: "होम", mission: "मिशन", salah: "मार्गदर्शन", udyam: "व्यवसाय", courses: "कोर्स",
          register: "नोंदणी", verify: "प्रमाणपत्र", network: "नेटवर्क", vani: "वाणी", contact: "संपर्क",
          refund: "परतावा धोरण", privacy: "गोपनीयता धोरण", terms: "नियम आणि अटी",
          top: "पानाच्या वर जा", back: "मागे जा", menu: "मेनू", close: "बंद करा",
          footer: "खालचा मेनू", wa: "WhatsApp वर संपर्क करा", logo: "ACS लोगो" },
    te: { home: "హోమ్", mission: "మిషన్", salah: "మార్గదర్శనం", udyam: "వ్యాపారం", courses: "కోర్సులు",
          register: "నమోదు", verify: "సర్టిఫికెట్", network: "నెట్‌వర్క్", vani: "వాణి", contact: "సంప్రదింపు",
          refund: "రీఫండ్ విధానం", privacy: "గోప్యతా విధానం", terms: "నియమాలు మరియు షరతులు",
          top: "పేజీ పైకి వెళ్లండి", back: "వెనక్కి వెళ్లండి", menu: "మెనూ", close: "మూసివేయండి",
          footer: "కింది మెనూ", wa: "WhatsApp లో సంప్రదించండి", logo: "ACS లోగో" },
    ml: { home: "ഹോം", mission: "ദൗത്യം", salah: "മാർഗനിർദേശം", udyam: "സംരംഭങ്ങൾ", courses: "കോഴ്സുകൾ",
          register: "രജിസ്ട്രേഷൻ", verify: "സർട്ടിഫിക്കറ്റുകൾ", network: "ശൃംഖല", vani: "വാണി", contact: "ബന്ധപ്പെടുക",
          refund: "റീഫണ്ട് നയം", privacy: "സ്വകാര്യതാ നയം", terms: "നിബന്ധനകളും വ്യവസ്ഥകളും",
          top: "പേജിന്റെ മുകളിലേക്ക് പോകൂ", back: "തിരികെ പോകൂ", menu: "മെനു", close: "അടയ്ക്കൂ",
          footer: "അടിക്കുറിപ്പ് മെനു", wa: "WhatsApp-ൽ ബന്ധപ്പെടൂ", logo: "ACS ലോഗോ" },
    as: { home: "মূল পৃষ্ঠা", mission: "লক্ষ্য", salah: "পথ-নিৰ্দেশনা", udyam: "ব্যৱসায়", courses: "পাঠ্যক্ৰম",
          register: "পঞ্জীয়ন", verify: "প্ৰমাণপত্ৰ", network: "নেটৱৰ্ক", vani: "বাণী", contact: "যোগাযোগ",
          refund: "ধন ঘূৰাই দিয়াৰ নীতি", privacy: "গোপনীয়তাৰ নীতি", terms: "চৰ্ত আৰু নিয়মাৱলী",
          top: "পৃষ্ঠাৰ ওপৰলৈ যাওক", back: "উভতি যাওক", menu: "মেনু", close: "বন্ধ কৰক",
          footer: "তলৰ মেনু", wa: "WhatsAppত যোগাযোগ কৰক", logo: "ACS লোগো" },
    pa: { home: "ਮੁੱਖ ਪੰਨਾ", mission: "ਮਿਸ਼ਨ", salah: "ਮਾਰਗਦਰਸ਼ਨ", udyam: "ਕਾਰੋਬਾਰ", courses: "ਕੋਰਸ",
          register: "ਰਜਿਸਟ੍ਰੇਸ਼ਨ", verify: "ਸਰਟੀਫ਼ਿਕੇਟ", network: "ਨੈੱਟਵਰਕ", vani: "ਵਾਣੀ", contact: "ਸੰਪਰਕ",
          refund: "ਰਿਫੰਡ ਨੀਤੀ", privacy: "ਨਿੱਜਤਾ ਨੀਤੀ", terms: "ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ",
          top: "ਪੰਨੇ ਦੇ ਉੱਪਰ ਜਾਓ", back: "ਵਾਪਸ ਜਾਓ", menu: "ਮੀਨੂ", close: "ਬੰਦ ਕਰੋ",
          footer: "ਫ਼ੁੱਟਰ ਮੀਨੂ", wa: "WhatsApp 'ਤੇ ਸੰਪਰਕ ਕਰੋ", logo: "ACS ਲੋਗੋ" },
    ne: { home: "गृहपृष्ठ", mission: "लक्ष्य", salah: "मार्गदर्शन", udyam: "व्यवसाय", courses: "कोर्स",
          register: "दर्ता", verify: "प्रमाणपत्र", network: "सञ्जाल", vani: "वाणी", contact: "सम्पर्क",
          refund: "फिर्ता नीति", privacy: "गोपनीयता नीति", terms: "नियम र सर्तहरू",
          top: "पृष्ठको माथि जानुहोस्", back: "पछाडि जानुहोस्", menu: "मेनु", close: "बन्द गर्नुहोस्",
          footer: "फुटर मेनु", wa: "WhatsApp मा सम्पर्क गर्नुहोस्", logo: "ACS लोगो" },
    zh: { home: "首页", mission: "使命", salah: "指导", udyam: "创业", courses: "课程",
          register: "注册", verify: "证书", network: "网络", vani: "Vani 语音", contact: "联系",
          refund: "退款政策", privacy: "隐私政策", terms: "条款与条件",
          top: "回到页面顶部", back: "返回", menu: "菜单", close: "关闭",
          footer: "页脚菜单", wa: "通过 WhatsApp 联系", logo: "ACS 标志" },
    es: { home: "Inicio", mission: "Misión", salah: "Orientación", udyam: "Negocios", courses: "Cursos",
          register: "Registro", verify: "Certificado", network: "Red", vani: "Vani", contact: "Contacto",
          refund: "Política de reembolso", privacy: "Política de privacidad", terms: "Términos y condiciones",
          top: "Ir al inicio de la página", back: "Volver", menu: "Menú", close: "Cerrar",
          footer: "Menú del pie de página", wa: "Contactar por WhatsApp", logo: "Logotipo de ACS" },
    ar: { home: "الرئيسية", mission: "الرسالة", salah: "الإرشاد", udyam: "المشاريع", courses: "الدورات",
          register: "التسجيل", verify: "الشهادة", network: "الشبكة", vani: "فاني", contact: "اتصل بنا",
          refund: "سياسة الاسترداد", privacy: "سياسة الخصوصية", terms: "الشروط والأحكام",
          top: "إلى أعلى الصفحة", back: "رجوع", menu: "القائمة", close: "إغلاق",
          footer: "قائمة أسفل الصفحة", wa: "تواصل عبر WhatsApp", logo: "شعار ACS" },
    fr: { home: "Accueil", mission: "Mission", salah: "Conseil", udyam: "Entreprises", courses: "Cours",
          register: "Inscription", verify: "Certificat", network: "Réseau", vani: "Vani", contact: "Contact",
          refund: "Politique de remboursement", privacy: "Politique de confidentialité", terms: "Conditions d'utilisation",
          top: "Haut de la page", back: "Retour", menu: "Menu", close: "Fermer",
          footer: "Menu du bas de page", wa: "Contacter par WhatsApp", logo: "Logo d'ACS" },
    pt: { home: "Início", mission: "Missão", salah: "Orientação", udyam: "Negócios", courses: "Cursos",
          register: "Cadastro", verify: "Certificado", network: "Rede", vani: "Vani", contact: "Contato",
          refund: "Política de reembolso", privacy: "Política de privacidade", terms: "Termos e condições",
          top: "Ir ao início da página", back: "Voltar", menu: "Menu", close: "Fechar",
          footer: "Menu do rodapé", wa: "Falar pelo WhatsApp", logo: "Logo da ACS" },
    ru: { home: "Главная", mission: "Миссия", salah: "Совет", udyam: "Предприятия", courses: "Курсы",
          register: "Регистрация", verify: "Сертификат", network: "Сеть", vani: "Вани", contact: "Контакты",
          refund: "Правила возврата денег", privacy: "Политика приватности", terms: "Правила и условия",
          top: "Наверх страницы", back: "Назад", menu: "Меню", close: "Закрыть",
          footer: "Нижнее меню", wa: "Написать в WhatsApp", logo: "Логотип ACS" },
    id: { home: "Beranda", mission: "Misi", salah: "Bimbingan", udyam: "Usaha", courses: "Kursus",
          register: "Pendaftaran", verify: "Sertifikat", network: "Jaringan", vani: "Vani", contact: "Kontak",
          refund: "Kebijakan pengembalian uang", privacy: "Kebijakan privasi", terms: "Syarat dan ketentuan",
          top: "Ke atas halaman", back: "Kembali", menu: "Menu", close: "Tutup",
          footer: "Menu bawah", wa: "Hubungi lewat WhatsApp", logo: "Logo ACS" },
    de: { home: "Start", mission: "Mission", salah: "Beratung", udyam: "Unternehmen", courses: "Kurse",
          register: "Registrierung", verify: "Zertifikat", network: "Netzwerk", vani: "Vani", contact: "Kontakt",
          refund: "Rückzahlungsregeln", privacy: "Datenschutzrichtlinie", terms: "Nutzungsbedingungen",
          top: "Zum Seitenanfang", back: "Zurück", menu: "Menü", close: "Schließen",
          footer: "Fußzeilenmenü", wa: "Per WhatsApp schreiben", logo: "ACS-Logo" },
    ja: { home: "ホーム", mission: "使命", salah: "相談", udyam: "事業", courses: "コース",
          register: "登録", verify: "証明書", network: "ネットワーク", vani: "ヴァーニー", contact: "お問い合わせ",
          refund: "返金の方針", privacy: "個人情報の方針", terms: "利用の条件",
          top: "ページの上へ", back: "もどる", menu: "メニュー", close: "閉じる",
          footer: "下のメニュー", wa: "WhatsAppで連絡する", logo: "ACSのロゴ" },
    sd: { home: "هوم", mission: "مشن", salah: "صلاح", udyam: "ڪاروبار", courses: "ڪورس", register: "رجسٽريشن", verify: "سرٽيفڪيٽ", network: "نيٽ ورڪ", vani: "واڻي", contact: "رابطو", refund: "واپسي جا قاعدا", privacy: "رازداريءَ جي پاليسي", terms: "شرط ۽ ضابطا", top: "صفحي جي مٿي وڃو", back: "پوئتي", menu: "مينيو", close: "بند ڪريو", footer: "هيٺيون مينيو", wa: "WhatsApp تي رابطو ڪريو", logo: "ACS جو لوگو" },
    fa: { home: "خانه", mission: "مأموریت", salah: "مشاوره", udyam: "کسب‌وکارها", courses: "دوره‌ها", register: "ثبت‌نام", verify: "گواهی", network: "شبکه", vani: "وانی", contact: "تماس", refund: "قوانین بازپرداخت", privacy: "سیاست حریم خصوصی", terms: "شرایط و مقررات", top: "رفتن به بالای صفحه", back: "بازگشت", menu: "منو", close: "بستن", footer: "منوی پایین صفحه", wa: "تماس با WhatsApp", logo: "نشان ACS" },
    he: { home: "דף הבית", mission: "המשימה", salah: "ייעוץ", udyam: "עסקים", courses: "קורסים", register: "הרשמה", verify: "תעודה", network: "רשת", vani: "ואני", contact: "צור קשר", refund: "כללי החזר", privacy: "מדיניות פרטיות", terms: "תנאים והתניות", top: "לראש הדף", back: "חזרה", menu: "תפריט", close: "סגירה", footer: "תפריט תחתון", wa: "פנייה ב-WhatsApp", logo: "הלוגו של ACS" },
    ps: { home: "کور", mission: "ماموریت", salah: "مشوره", udyam: "کاروبارونه", courses: "کورسونه", register: "نوم لیکنه", verify: "سند", network: "شبکه", vani: "واڼي", contact: "اړیکه", refund: "د پیسو بېرته ورکولو قاعدې", privacy: "د محرمیت پالیسي", terms: "شرطونه او قواعد", top: "د پاڼې سر ته لاړ شئ", back: "شاته", menu: "مېنو", close: "بندول", footer: "ښکتنی مېنو", wa: "په WhatsApp اړیکه", logo: "د ACS لوګو" },
    si: { home: "මුල් පිටුව", mission: "මෙහෙවර", salah: "උපදෙස්", udyam: "ව්‍යවසාය", courses: "පාඨමාලා", register: "ලියාපදිංචිය", verify: "සහතිකය", network: "ජාලය", vani: "වානි", contact: "සම්බන්ධ වන්න", refund: "ආපසු ගෙවීමේ නීති", privacy: "රහස්‍යතා ප්‍රතිපත්තිය", terms: "කොන්දේසි සහ නීති", top: "පිටුවේ ඉහළට", back: "ආපසු", menu: "මෙනුව", close: "වසන්න", footer: "පහළ මෙනුව", wa: "WhatsApp හරහා සම්බන්ධ වන්න", logo: "ACS ලාංඡනය" },
    ms: { home: "Laman utama", mission: "Misi", salah: "Nasihat", udyam: "Perusahaan", courses: "Kursus", register: "Pendaftaran", verify: "Sijil", network: "Rangkaian", vani: "Vani", contact: "Hubungi", refund: "Peraturan bayaran balik", privacy: "Dasar privasi", terms: "Terma dan syarat", top: "Pergi ke atas halaman", back: "Kembali", menu: "Menu", close: "Tutup", footer: "Menu bawah", wa: "Hubungi di WhatsApp", logo: "Logo ACS" },
    tr: { home: "Ana sayfa", mission: "Misyon", salah: "Danışmanlık", udyam: "Girişimler", courses: "Kurslar", register: "Kayıt", verify: "Sertifika", network: "Ağ", vani: "Vani", contact: "İletişim", refund: "İade kuralları", privacy: "Gizlilik politikası", terms: "Şartlar ve koşullar", top: "Sayfanın başına git", back: "Geri", menu: "Menü", close: "Kapat", footer: "Alt menü", wa: "WhatsApp ile iletişim", logo: "ACS logosu" },
    az: { home: "Əsas səhifə", mission: "Missiya", salah: "Məsləhət", udyam: "Sahibkarlıq", courses: "Kurslar", register: "Qeydiyyat", verify: "Sertifikat", network: "Şəbəkə", vani: "Vani", contact: "Əlaqə", refund: "Geri ödəniş qaydaları", privacy: "Məxfilik siyasəti", terms: "Şərtlər və qaydalar", top: "Səhifənin əvvəlinə keç", back: "Geri", menu: "Menyu", close: "Bağla", footer: "Aşağı menyu", wa: "WhatsApp ilə əlaqə", logo: "ACS loqosu" },
    kk: { home: "Басты бет", mission: "Миссия", salah: "Кеңес", udyam: "Кәсіптер", courses: "Курстар", register: "Тіркелу", verify: "Сертификат", network: "Желі", vani: "Вани", contact: "Байланыс", refund: "Ақша қайтару ережелері", privacy: "Құпиялылық саясаты", terms: "Шарттар мен ережелер", top: "Беттің басына өту", back: "Артқа", menu: "Мәзір", close: "Жабу", footer: "Төменгі мәзір", wa: "WhatsApp арқылы байланыс", logo: "ACS логотипі" },
    uz: { home: "Bosh sahifa", mission: "Missiya", salah: "Maslahat", udyam: "Tadbirkorlik", courses: "Kurslar", register: "Roʻyxatdan oʻtish", verify: "Sertifikat", network: "Tarmoq", vani: "Vani", contact: "Aloqa", refund: "Pul qaytarish qoidalari", privacy: "Maxfiylik siyosati", terms: "Shart va qoidalar", top: "Sahifa boshiga oʻtish", back: "Orqaga", menu: "Menyu", close: "Yopish", footer: "Pastki menyu", wa: "WhatsApp orqali aloqa", logo: "ACS logotipi" },
    vi: { home: "Trang chủ", mission: "Sứ mệnh", salah: "Tư vấn", udyam: "Kinh doanh", courses: "Khóa học", register: "Đăng ký", verify: "Chứng chỉ", network: "Mạng lưới", vani: "Vani", contact: "Liên hệ", refund: "Quy định hoàn tiền", privacy: "Chính sách riêng tư", terms: "Điều khoản và điều kiện", top: "Lên đầu trang", back: "Quay lại", menu: "Menu", close: "Đóng", footer: "Menu dưới", wa: "Liên hệ qua WhatsApp", logo: "Logo ACS" },
    tl: { home: "Home", mission: "Misyon", salah: "Payo", udyam: "Negosyo", courses: "Mga kurso", register: "Pagpaparehistro", verify: "Sertipiko", network: "Ugnayan", vani: "Vani", contact: "Makipag-ugnayan", refund: "Mga tuntunin sa pagsasauli", privacy: "Patakaran sa pagkapribado", terms: "Mga tuntunin at kondisyon", top: "Pumunta sa itaas ng page", back: "Bumalik", menu: "Menu", close: "Isara", footer: "Menu sa ibaba", wa: "Makipag-ugnayan sa WhatsApp", logo: "Logo ng ACS" },
    sw: { home: "Mwanzo", mission: "Dhamira", salah: "Ushauri", udyam: "Biashara", courses: "Kozi", register: "Usajili", verify: "Cheti", network: "Mtandao", vani: "Vani", contact: "Mawasiliano", refund: "Kanuni za marejesho", privacy: "Sera ya faragha", terms: "Vigezo na masharti", top: "Nenda juu ya ukurasa", back: "Rudi", menu: "Menyu", close: "Funga", footer: "Menyu ya chini", wa: "Wasiliana kwa WhatsApp", logo: "Nembo ya ACS" },
    ha: { home: "Gida", mission: "Manufa", salah: "Shawara", udyam: "Sana’o’i", courses: "Kwasa-kwasai", register: "Rajista", verify: "Takardar shaida", network: "Hanyar sadarwa", vani: "Vani", contact: "Tuntuɓa", refund: "Ƙa’idojin mayar da kuɗi", privacy: "Manufar sirri", terms: "Sharuɗa da ƙa’idoji", top: "Je saman shafi", back: "Koma baya", menu: "Menu", close: "Rufe", footer: "Menu na ƙasa", wa: "Tuntuɓa ta WhatsApp", logo: "Tambarin ACS" },
    so: { home: "Bogga hore", mission: "Hadafka", salah: "Talo", udyam: "Ganacsiyo", courses: "Koorsooyin", register: "Diiwaangelin", verify: "Shahaado", network: "Shabakad", vani: "Vani", contact: "La xiriir", refund: "Xeerarka celinta lacagta", privacy: "Siyaasadda sirta", terms: "Shuruudaha iyo xeerarka", top: "Tag bogga dushiisa", back: "Dib u noqo", menu: "Liis", close: "Xidh", footer: "Liiska hoose", wa: "WhatsApp nagala soo xiriir", logo: "Astaanta ACS" },
    yo: { home: "Ojú ìwé àkọ́kọ́", mission: "Iṣẹ́ àfojúsùn", salah: "Ìmọ̀ràn", udyam: "Òwò", courses: "Àwọn ẹ̀kọ́", register: "Ìforúkọsílẹ̀", verify: "Ìwé ẹ̀rí", network: "Àsopọ̀", vani: "Vani", contact: "Kàn sí wa", refund: "Òfin ìdápadà owó", privacy: "Ìlànà àṣírí", terms: "Òfin àti àdéhùn", top: "Lọ sókè ojú ìwé", back: "Padà", menu: "Àkójọ", close: "Pa á dé", footer: "Àkójọ ìsàlẹ̀", wa: "Kàn sí wa lórí WhatsApp", logo: "Àmì ACS" },
    zu: { home: "Ikhasi lasekhaya", mission: "Injongo", salah: "Iseluleko", udyam: "Amabhizinisi", courses: "Izifundo", register: "Ukubhalisa", verify: "Isitifiketi", network: "Inethiwekhi", vani: "Vani", contact: "Xhumana nathi", refund: "Imithetho yokubuyiselwa kwemali", privacy: "Inqubomgomo yemfihlo", terms: "Imigomo nemibandela", top: "Iya phezulu ekhasini", back: "Emuva", menu: "Imenyu", close: "Vala", footer: "Imenyu engezansi", wa: "Xhumana nathi ku-WhatsApp", logo: "Uphawu lwe-ACS" },
    am: { home: "መነሻ", mission: "ተልዕኮ", salah: "ምክር", udyam: "የንግድ ሥራዎች", courses: "ኮርሶች", register: "ምዝገባ", verify: "የምስክር ወረቀት", network: "መረብ", vani: "ቫኒ", contact: "ያግኙን", refund: "የተመላሽ ደንቦች", privacy: "የግላዊነት ፖሊሲ", terms: "ውሎችና ሁኔታዎች", top: "ወደ ገጹ ላይ ይሂዱ", back: "ተመለስ", menu: "ምናሌ", close: "ዝጋ", footer: "የታች ምናሌ", wa: "በWhatsApp ያግኙን", logo: "የACS አርማ" },
    ko: { home: "홈", mission: "사명", salah: "상담", udyam: "사업", courses: "강좌", register: "등록", verify: "수료증", network: "네트워크", vani: "바니", contact: "연락처", refund: "환불 규칙", privacy: "개인정보 처리방침", terms: "이용 약관", top: "페이지 맨 위로", back: "뒤로", menu: "메뉴", close: "닫기", footer: "아래 메뉴", wa: "WhatsApp으로 연락", logo: "ACS 로고" },
    th: { home: "หน้าแรก", mission: "พันธกิจ", salah: "คำปรึกษา", udyam: "ธุรกิจ", courses: "หลักสูตร", register: "ลงทะเบียน", verify: "ใบรับรอง", network: "เครือข่าย", vani: "วาณี", contact: "ติดต่อ", refund: "กฎการคืนเงิน", privacy: "นโยบายความเป็นส่วนตัว", terms: "ข้อกำหนดและเงื่อนไข", top: "ไปด้านบนของหน้า", back: "กลับ", menu: "เมนู", close: "ปิด", footer: "เมนูด้านล่าง", wa: "ติดต่อทาง WhatsApp", logo: "โลโก้ ACS" },
    km: { home: "ទំព័រដើម", mission: "បេសកកម្ម", salah: "យោបល់", udyam: "អាជីវកម្ម", courses: "វគ្គសិក្សា", register: "ការចុះឈ្មោះ", verify: "វិញ្ញាបនបត្រ", network: "បណ្ដាញ", vani: "វ៉ានី", contact: "ទំនាក់ទំនង", refund: "វិធានសងប្រាក់", privacy: "គោលការណ៍ឯកជនភាព", terms: "លក្ខខណ្ឌប្រើប្រាស់", top: "ទៅខាងលើទំព័រ", back: "ត្រឡប់", menu: "ម៉ឺនុយ", close: "បិទ", footer: "ម៉ឺនុយខាងក្រោម", wa: "ទាក់ទងតាម WhatsApp", logo: "ឡូហ្គោ ACS" },
    my: { home: "ပင်မစာမျက်နှာ", mission: "ရည်မှန်းချက်", salah: "အကြံဉာဏ်", udyam: "လုပ်ငန်းများ", courses: "သင်တန်းများ", register: "မှတ်ပုံတင်ခြင်း", verify: "လက်မှတ်", network: "ကွန်ရက်", vani: "ဗာနီ", contact: "ဆက်သွယ်ရန်", refund: "ငွေပြန်အမ်းစည်းကမ်း", privacy: "ကိုယ်ရေးလုံခြုံမှုမူဝါဒ", terms: "သုံးစွဲမှုစည်းကမ်းချက်", top: "စာမျက်နှာထိပ်သို့", back: "နောက်သို့", menu: "မီနူး", close: "ပိတ်ရန်", footer: "အောက်ခြေမီနူး", wa: "WhatsApp ဖြင့် ဆက်သွယ်ရန်", logo: "ACS လိုဂို" },
    mai: { home: "होम", mission: "मिशन", salah: "सलाह", udyam: "उद्यम", courses: "कोर्स", register: "पंजीकरण", verify: "प्रमाणपत्र", network: "नेटवर्क", vani: "वाणी", contact: "सम्पर्क", refund: "पाइ वापसीक नीति", privacy: "गोपनीयता नीति", terms: "उपयोगक शर्त", top: "पन्नाक ऊपर जाउ", back: "पाछाँ", menu: "मेनू", close: "बन्द करू", footer: "पन्नाक नीचाँक मेनू", wa: "WhatsApp सँ सम्पर्क करू", logo: "ACS क लोगो" },
    sa: { home: "मुखपृष्ठम्", mission: "ध्येयकार्यम्", salah: "परामर्शः", udyam: "उद्यमाः", courses: "पाठ्यक्रमाः", register: "पञ्जीकरणम्", verify: "प्रमाणपत्रम्", network: "सम्पर्कजालम्", vani: "वाणी", contact: "सम्पर्कः", refund: "धनप्रत्यर्पणनीतिः", privacy: "गोपनीयतानीतिः", terms: "उपयोगस्य निबन्धनानि", top: "पृष्ठस्य उपरि गम्यताम्", back: "प्रतिगम्यताम्", menu: "विकल्पसूची", close: "पिधीयताम्", footer: "पृष्ठस्य अधोभागस्य विकल्पसूची", wa: "WhatsApp-द्वारा सम्पर्कः क्रियताम्", logo: "ACS-प्रतीकचिह्नम्" },
    gom: { home: "मुखेल पान", mission: "मिशन", salah: "सल्लो", udyam: "उद्देग", courses: "कोर्स", register: "नोंदणी", verify: "प्रमाणपत्र", network: "नेटवर्क", vani: "वाणी", contact: "संपर्क", refund: "परतावो धोरण", privacy: "खाजगीपण धोरण", terms: "वापराच्यो अटी", top: "परत वयर वचात", back: "फाटीं", menu: "मेनू", close: "बंद करात", footer: "पानाच्या तळाचो मेनू", wa: "WhatsApp चेर संपर्क करात", logo: "ACS चें बोधचिन्न" },
    doi: { home: "होम", mission: "मिशन", salah: "सलाह्", udyam: "उद्यम", courses: "कोर्स", register: "रजिस्ट्रेशन", verify: "सर्टिफिकेट", network: "नेटवर्क", vani: "वाणी", contact: "संपर्क", refund: "पैसे वापसी दी नीति", privacy: "निजता नीति", terms: "नियम ते शर्तां", top: "उप्पर जाओ", back: "पिच्छें", menu: "मेनू", close: "बंद करो", footer: "सफे दे हेठ दा मेनू", wa: "WhatsApp राहें संपर्क करो", logo: "ACS दा लोगो" },
    ks: { home: "ہوم", mission: "مِشَن", salah: "صَلاح", udyam: "کاروبار", courses: "کورس", register: "رَجِسٹریشَن", verify: "سَرٹیفِکیٹ", network: "نیٹ وَرک", vani: "وانی", contact: "رابطہٕ", refund: "پٲسہٕ واپَسی پالِسی", privacy: "رازدٲری پالِسی", terms: "قٲیدٕ تہٕ شَرطہٕ", top: "واپَس پیٚٹھ کُن", back: "واپَس", menu: "مینوٗ", close: "بَنٛد کٔرِو", footer: "صَفہٕ کِس آخرَس پیٚٹھ مینوٗ", wa: "WhatsApp پیٚٹھ رابطہٕ کٔرِو", logo: "ACS لوگو" },
    mni: { home: "হোম", mission: "মিসন", salah: "পাউতাক", udyam: "ইন্তরপ্রাইজ", courses: "কোর্স", register: "রেজিস্ত্রেসন", verify: "সর্তিফিকেৎ", network: "নেৎৱার্ক", vani: "ভানী", contact: "কন্তেক্ত", refund: "শেন হন্দোকপগী পোলিসি", privacy: "প্রাইভেসিগী পোলিসি", terms: "শিজিন্নবগী তর্মসশিং", top: "পেজকী মথক", back: "মমাংদা", menu: "মেন্যু", close: "থিংজিনবা", footer: "পেজকী মখাগী মেন্যু", wa: "WhatsApp তা কন্তেক্ত তৌবিয়ু", logo: "ACS কী লোগো" },
    brx: { home: "गुदि बिलाइ", mission: "मिसन", salah: "बोसोन", udyam: "फालांगि", courses: "कर्स", register: "रेबथुमनाय", verify: "फोरमानलाइ", network: "नेटवर्क", vani: "वाणी", contact: "सोमोन्दो", refund: "रां फिराय होनाय खान्थि", privacy: "गावनिल' खान्थि", terms: "बाहायनायनि रादाइफोर", top: "बिलाइनि बिजौ", back: "उनथिं", menu: "मेनु", close: "बन्द खालाम", footer: "बिलाइनि गाहायनि मेनु", wa: "WhatsApp जों सोमोन्दो खालाम", logo: "ACS नि लग'" },
    sat: { home: "ᱢᱩᱬᱩᱛ ᱥᱟᱦᱴᱟ", mission: "ᱢᱤᱥᱚᱱ", salah: "ᱥᱚᱞᱦᱟ", udyam: "ᱵᱮᱯᱟᱨ", courses: "ᱠᱚᱨᱥ", register: "ᱨᱮᱡᱤᱥᱴᱨᱮᱥᱚᱱ", verify: "ᱥᱟᱨᱴᱤᱯᱷᱤᱠᱮᱴ", network: "ᱱᱮᱴᱣᱟᱨᱠ", vani: "ᱣᱟᱱᱤ", contact: "ᱡᱚᱜᱟᱡᱚᱜᱽ", refund: "ᱯᱩᱭᱥᱟᱹ ᱨᱩᱣᱟᱹᱲ ᱱᱤᱛᱤ", privacy: "ᱱᱤᱡᱮᱨᱟᱜ ᱠᱟᱛᱷᱟ ᱨᱩᱠᱷᱤᱭᱟᱹ ᱱᱤᱛᱤ", terms: "ᱵᱮᱵᱷᱟᱨ ᱥᱚᱨᱛᱚ ᱠᱚ", top: "ᱥᱟᱦᱴᱟ ᱪᱮᱛᱟᱱ ᱛᱮ", back: "ᱨᱩᱣᱟᱹᱲ", menu: "ᱢᱮᱱᱩ", close: "ᱵᱚᱸᱫ ᱢᱮ", footer: "ᱥᱟᱦᱴᱟ ᱞᱟᱛᱟᱨ ᱨᱮᱭᱟᱜ ᱢᱮᱱᱩ", wa: "WhatsApp ᱛᱮ ᱡᱚᱜᱟᱡᱚᱜᱽ ᱢᱮ", logo: "ACS ᱨᱮᱭᱟᱜ ᱞᱚᱜᱚ" }
  },

  /* ---------- ख़ास paths (single source) ---------- */
  paths: {
    home: "/", login: "/dashboard/", dashboard: "/dashboard/",
    register: "/join.html", udyam: "/udyam/", courses: "/courses/hi/",
    verify: "/verify/", vani: "/vani/", contact: "/contact/hi/",
    payment: "/payment/hi/", help: "/help/hi/"
  },

  /* ---------- पुराने script.js के लिए: build(lang) ----------
     [{key, icon, href, text}] — text मूल (हिंदी) label;
     दूसरी भाषा का label script.js ख़ुद acs-translate से लेता है। */
  build: function (lang) {
    var en = (lang === "en");
    return this.menu.map(function (m) {
      return { key: m.key, icon: m.icon,
               href: (en && m.href_en) ? m.href_en : m.href,
               text: (en && m.label_en) ? m.label_en : m.label };
    });
  }

};

if (typeof window !== "undefined") window.ACS_LINKS = ACS_LINKS;
if (typeof module !== "undefined") module.exports = ACS_LINKS;
