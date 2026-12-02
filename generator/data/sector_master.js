/* ============================================================
   sector_master.js v1.2 (02-Dec-2026: हर सेक्टर में जल्द-कोर्स का नाम + Google Trends शब्द) · v1.1 (मशरूम-सूची फ़ाइनल, सिर्फ़ RM बदलेगा) · v1.0 (परत-3, 02-Dec-2026, Founder: "इस सूची को वेबसाइट पर आम पब्लिक को हमेशा दिखाना है")
   /sector.html ("24 सेक्टर: एक नज़र में") का अपना data।
   यहाँ सिर्फ़ वह है जो किसी और data-फ़ाइल में नहीं:
     (1) ACS का रास्ता (Founder के 7 कदम, 02-Dec-2026)
     (2) हर सेक्टर का "जल्द आने वाला कोर्स" (2026 की माँग की वेब-खोज से)
     (3) जिन सेक्टरों में नेटवर्क का सर्वे चल रहा है, पर सूची अभी सार्वजनिक नहीं
   बाक़ी सब अपने-अपने घर से आता है (एक चीज़ = एक जगह):
     सेक्टर के नाम = assets/mg_names.js · लाइव कोर्स = assets/courses_data.js
     नेटवर्क की गिनती = assets/network/index.json + generator/data/network/taxonomy.js
   src = माँग का आधार (भीतरी रिकॉर्ड, मास्टर शीट में दिखता है; सार्वजनिक पन्ने पर नहीं छपता)।
   gq  = Google Trends पर खोजने का English शब्द (मास्टर शीट की "Google पर जाँचें" कड़ी: भारत, पिछले 12 महीने)।
   next = null : कोर्स अभी तय नहीं; पन्ने पर "योजना बन रही है"। 02-Dec-2026 (Founder: "सभी सेक्टर में कमसे कम एक
   ट्रेंडिंग कोर्स का नाम बताओगे"): अब हर सेक्टर में नाम है; शिक्षा = NTT, धार्मिक = पुरोहित सहायक (NSQF)।
   ============================================================ */
module.exports = {
  ver: "v1.2",
  flow: [
    "यूजर इनरोल",
    "करियर पहचान",
    "हुनर का विकास",
    "उद्यम शुरू",
    "लेवल 1 से 15",
    "ACS बिजनेस क्लब (₹250 करोड़) सदस्यता",
    "ग्लोबल पहचान"
  ],
  /* नेटवर्क-सूची जो सार्वजनिक नहीं है (chip = पट्टी पर शब्द, t = नीचे की पंक्ति)।
     1 (मशरूम, Founder 02-Dec-2026): "मशरूम वाली सूची को रोक दिया। यही फाइनल है। अब इस सूची को सिर्फ़ RM बदल सकेगा।"
       सर्वे-फ़ाइल ACS-Bihar-Mushroom-Network-Block-Audit-W14 (313 नाम) अंतिम है; कोई नया desk-सर्वे नहीं;
       आगे हर बदलाव सिर्फ़ क्षेत्रीय प्रबंधक (RM) की ज़मीनी जाँच से। सूची अभी पन्ने पर नहीं छपती। */
  survey: {
    1: { chip: "📋 सर्वे पूरा: ज़मीनी जाँच बाक़ी", t: "मशरूम उत्पादकों की सूची तैयार है।<br>अब इसे सिर्फ़ ACS के क्षेत्रीय प्रबंधक (RM) अपनी ज़मीनी जाँच से बदलेंगे।" }
  },
  next: {
    1:  { t: "जैविक खेती (Organic Farming)", src: "https://farmonaut.com/asia/online-farming-course-india-organic-management-2026", gq: "organic farming course" },
    2:  { t: "सहायक खान सर्वेयर (Assistant Mine Surveyor)", src: "https://people.iitism.ac.in/~inmedia/press%20release/32%20PMKVY%204.0%20Trainees%20Receive%20Placement%20Offers%20During%20Job%20Fair%202026.pdf", gq: "mine surveyor course" },
    3:  { t: "इलेक्ट्रिक वाहन तकनीशियन (EV Technician)", src: "https://entri.app/explore/electric-vehicle/how-to-become-an-ev-technician", gq: "ev technician course" },
    4:  { t: "इलेक्ट्रीशियन: घर की वायरिंग (Electrician)", src: "https://digitallabourchowk.com/?p=6435", gq: "electrician course" },
    5:  { t: "फ़ैशन डिज़ाइनिंग (Fashion Designing)", src: "https://aaft.com/blog/fashion-design/top-fashion-design-courses-in-india-fees-duration-and-career/", gq: "fashion designing course" },
    6:  { t: "मरीज़ की देखभाल: जनरल ड्यूटी असिस्टेंट (GDA)", src: "https://www.pw.live/nursing/exams/gda-nursing-course", gq: "gda course" },
    7:  { t: "डिजिटल मार्केटिंग (Digital Marketing)", src: "https://jobaajlearnings.com/blog/most-searched-skills-in-india-google-trends-2026", gq: "digital marketing course" },
    8:  { t: "लॉजिस्टिक्स और गोदाम संचालन (Warehouse Operations)", src: "https://online.jnujaipur.ac.in/blogs/logistics-and-supply-chain-management", gq: "logistics course" },
    9:  { t: "टैली प्राइम और जीएसटी (Tally Prime और GST)", src: "https://www.digitalvidya.com/blog/short-term-courses", gq: "tally course" },
    10: { t: "मेकअप आर्टिस्ट और ब्यूटी पार्लर (Beauty और Makeup)", src: "https://orane.com/?p=77623", gq: "makeup artist course" },
    11: { t: "नर्सरी शिक्षक प्रशिक्षण (NTT)", src: "https://www.extramarks.com/blogs/teachers/teacher-training-program/", gq: "ntt course" },
    12: { t: "मधुबनी पेंटिंग (Madhubani Painting)", src: "https://authindia.com/madhubani-painting-online-course", gq: "madhubani painting course" },
    13: { t: "साबुन और डिटर्जेंट बनाना (Soap और Detergent Making)", src: "https://www.nimsme.gov.in/programme/838af3d6c487ad781c935df4daccc3a8", gq: "soap making course" },
    14: { t: "विदेश में नौकरी की तैयारी (Overseas Job Readiness)", src: "https://www.niti.gov.in/node/2317", gq: "gulf job" },
    15: { t: "जनरेटिव एआई और प्रॉम्प्ट लिखना (Generative AI)", src: "https://yourstory.com/2025/09/ai-india-learners-turn-curiosity-prompt-engineering-skill", gq: "prompt engineering course" },
    16: { t: "पैरालीगल: क़ानूनी सहायक (Paralegal)", src: "https://telanganatoday.com/sector-skill-council-launches-paralegal-course", gq: "paralegal course" },
    17: { t: "सरकारी नौकरी की तैयारी (डाक, रेलवे, बीएसएससी)", src: "https://store.pw.live/blogs/ssc-exams/top-15-upcoming-government-job-vacancy-2026", gq: "sarkari naukri" },
    18: { t: "डेटा एनालिटिक्स: एक्सेल और पावर बीआई (Data Analytics)", src: "https://acciojob.com/blogs/latest/most-in-demand-data-analytics-skills-in-2026-based-on-328-real-job-descriptions", gq: "data analytics course" },
    19: { t: "ड्रोन पायलट (Drone Pilot)", src: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf", gq: "drone pilot course" },
    20: { t: "सोलर पैनल लगाना: सूर्यमित्र (Solar Installer)", src: "https://www.pv-magazine-india.com/2026/10/08/pm-surya-ghar-crosses-60-lakh-mark-2-5-lakh-workers-trained-as-rooftop-solar-drive-accelerates/", gq: "solar installation course" },
    21: { t: "पुरोहित सहायक: कर्मकांड (Purohit Kanishtha Sahayak)", src: "https://msrvvp.ac.in/skill_course/Model_Curriculum_Purohit_Kanishtha_Sahayak.pdf", gq: "karmkand course" },
    22: { t: "फ़िटनेस ट्रेनर (Fitness Trainer)", src: "https://asapkerala.gov.in/course/fitness-trainer-2/", gq: "fitness trainer course" },
    23: { t: "शेयर बाज़ार की शुरुआती समझ और ठगी से बचाव", src: "https://theprint.in/ground-reports/india-new-coaching-industry-trading-stock-markets/2974162/", gq: "share market course" },
    24: { t: "साइबर सुरक्षा की शुरुआत (Cyber Security)", src: "https://www.masaischool.com/blog/cybersecurity-jobs-in-india-demand/", gq: "cyber security course" }
  }
};
