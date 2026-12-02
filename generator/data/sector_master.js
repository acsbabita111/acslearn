/* ============================================================
   sector_master.js v1.0 (परत-3, 02-Dec-2026, Founder: "इस सूची को वेबसाइट पर आम पब्लिक को हमेशा दिखाना है")
   /sector.html ("24 सेक्टर: एक नज़र में") का अपना data।
   यहाँ सिर्फ़ वह है जो किसी और data-फ़ाइल में नहीं:
     (1) ACS का रास्ता (Founder के 7 कदम, 02-Dec-2026)
     (2) हर सेक्टर का "जल्द आने वाला कोर्स" (2026 की माँग की वेब-खोज से)
     (3) जिन सेक्टरों में नेटवर्क का सर्वे चल रहा है, पर सूची अभी सार्वजनिक नहीं
   बाक़ी सब अपने-अपने घर से आता है (एक चीज़ = एक जगह):
     सेक्टर के नाम = assets/mg_names.js · लाइव कोर्स = assets/courses_data.js
     नेटवर्क की गिनती = assets/network/index.json + generator/data/network/taxonomy.js
   src = माँग का आधार (भीतरी रिकॉर्ड, मास्टर शीट में दिखता है; सार्वजनिक पन्ने पर नहीं छपता)।
   next = null : कोर्स अभी तय नहीं (Founder का फ़ैसला बाक़ी); पन्ने पर "योजना बन रही है"।
   ============================================================ */
module.exports = {
  ver: "v1.0",
  flow: [
    "यूजर इनरोल",
    "करियर पहचान",
    "हुनर का विकास",
    "उद्यम शुरू",
    "लेवल 1 से 15",
    "ACS बिजनेस क्लब (₹250 करोड़) सदस्यता",
    "ग्लोबल पहचान"
  ],
  /* नेटवर्क का सर्वे चल रहा है, सूची अभी सार्वजनिक नहीं (सर्वे-फ़ाइल में ख़ुद लिखा: Release gate HOLD) */
  survey: {
    1: "मशरूम उत्पादकों का सर्वे चल रहा है"
  },
  next: {
    1:  { t: "जैविक खेती (Organic Farming)", src: "https://farmonaut.com/asia/online-farming-course-india-organic-management-2026" },
    2:  { t: "सहायक खान सर्वेयर (Assistant Mine Surveyor)", src: "https://people.iitism.ac.in/~inmedia/press%20release/32%20PMKVY%204.0%20Trainees%20Receive%20Placement%20Offers%20During%20Job%20Fair%202026.pdf" },
    3:  { t: "इलेक्ट्रिक वाहन तकनीशियन (EV Technician)", src: "https://entri.app/explore/electric-vehicle/how-to-become-an-ev-technician" },
    4:  { t: "इलेक्ट्रीशियन: घर की वायरिंग (Electrician)", src: "https://digitallabourchowk.com/?p=6435" },
    5:  { t: "फ़ैशन डिज़ाइनिंग (Fashion Designing)", src: "https://aaft.com/blog/fashion-design/top-fashion-design-courses-in-india-fees-duration-and-career/" },
    6:  { t: "मरीज़ की देखभाल: जनरल ड्यूटी असिस्टेंट (GDA)", src: "https://www.pw.live/nursing/exams/gda-nursing-course" },
    7:  { t: "डिजिटल मार्केटिंग (Digital Marketing)", src: "https://jobaajlearnings.com/blog/most-searched-skills-in-india-google-trends-2026" },
    8:  { t: "लॉजिस्टिक्स और गोदाम संचालन (Warehouse Operations)", src: "https://online.jnujaipur.ac.in/blogs/logistics-and-supply-chain-management" },
    9:  { t: "टैली प्राइम और जीएसटी (Tally Prime और GST)", src: "https://www.digitalvidya.com/blog/short-term-courses" },
    10: { t: "मेकअप आर्टिस्ट और ब्यूटी पार्लर (Beauty और Makeup)", src: "https://orane.com/?p=77623" },
    11: { t: "भाषा कोर्स का स्तर-2 (बोलचाल में आगे)", src: "ACS की अपनी योजना (Addendum v6.1, A2 स्तर)" },
    12: { t: "मधुबनी पेंटिंग (Madhubani Painting)", src: "https://authindia.com/madhubani-painting-online-course" },
    13: { t: "साबुन और डिटर्जेंट बनाना (Soap और Detergent Making)", src: "https://www.nimsme.gov.in/programme/838af3d6c487ad781c935df4daccc3a8" },
    14: { t: "विदेश में नौकरी की तैयारी (Overseas Job Readiness)", src: "https://www.niti.gov.in/node/2317" },
    15: { t: "जनरेटिव एआई और प्रॉम्प्ट लिखना (Generative AI)", src: "https://yourstory.com/2025/09/ai-india-learners-turn-curiosity-prompt-engineering-skill" },
    16: { t: "पैरालीगल: क़ानूनी सहायक (Paralegal)", src: "https://telanganatoday.com/sector-skill-council-launches-paralegal-course" },
    17: { t: "सरकारी नौकरी की तैयारी (डाक, रेलवे, बीएसएससी)", src: "https://store.pw.live/blogs/ssc-exams/top-15-upcoming-government-job-vacancy-2026" },
    18: { t: "डेटा एनालिटिक्स: एक्सेल और पावर बीआई (Data Analytics)", src: "https://acciojob.com/blogs/latest/most-in-demand-data-analytics-skills-in-2026-based-on-328-real-job-descriptions" },
    19: { t: "ड्रोन पायलट (Drone Pilot)", src: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf" },
    20: { t: "सोलर पैनल लगाना: सूर्यमित्र (Solar Installer)", src: "https://www.pv-magazine-india.com/2026/10/08/pm-surya-ghar-crosses-60-lakh-mark-2-5-lakh-workers-trained-as-rooftop-solar-drive-accelerates/" },
    21: null,
    22: { t: "फ़िटनेस ट्रेनर (Fitness Trainer)", src: "https://asapkerala.gov.in/course/fitness-trainer-2/" },
    23: { t: "शेयर बाज़ार की शुरुआती समझ और ठगी से बचाव", src: "https://theprint.in/ground-reports/india-new-coaching-industry-trading-stock-markets/2974162/" },
    24: { t: "साइबर सुरक्षा की शुरुआत (Cyber Security)", src: "https://www.masaischool.com/blog/cybersecurity-jobs-in-india-demand/" }
  }
};
