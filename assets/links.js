/* ============================================================
   links.js  —  menu + paths का एकमात्र घर (परत 1)
   जगह: /assets/links.js
   ------------------------------------------------------------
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
    { key: "salah",    icon: "🧭", label: "सलाह",         href: "/hi/salah.html", label_en: "Counseling", href_en: "/en/counseling.html" },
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
    label: { hi: "लॉगिन / डैशबोर्ड", en: "Login / Dashboard" }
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
          footer: "قائمة أسفل الصفحة", wa: "تواصل عبر WhatsApp", logo: "شعار ACS" }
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
