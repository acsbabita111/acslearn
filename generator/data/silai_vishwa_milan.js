/* ============================================================
   silai_vishwa_milan.js: सिलाई कोर्स बनाम दुनिया के 10 नामी फैशन संस्थान + आगे की पढ़ाई (परत-3)
   02-Dec-2026 · Founder-आदेश: "इस चार्ट को परिचय पेज, यानि हीरो इमेज के जस्ट नीचे सेट करना है।"
   "आगे की पढ़ाई के लिए सरकार के ITI, पॉलिटेक्निक, IIT और दुनिया के टॉप 10 संस्था का नाम भी देना है।"
   ------------------------------------------------------------
   v1.1 (02-Dec-2026): पूरा सिलाई कोर्स एक सूची; हर विषय की गिनती कोर्स के सब पाठों से।
   सच्चाई के नियम:
   1. ACS के पाठ-गिनती यहाँ लिखी नहीं जाती। generator उसे पाठ-data से गिनता है (units/ids से)।
      expect सिर्फ़ पहरा है: गिनती बदले तो generator रुकता है और यह फ़ाइल दोबारा जाँचनी पड़ती है।
   2. संस्थानों के ● (schools) उनकी प्रकाशित पहले-साल/फ़ाउंडेशन सूची से हैं (Drexel: पूरी डिग्री-सूची से)।
      Istituto Marangoni की सूची 02-Dec-2026 को दोबारा जाँची: सिलाई, पैटर्न, चित्र, इतिहास वहाँ लिखे नहीं,
      इसलिए उन पंक्तियों से उसका ● हटाया।
   3. हर बाहरी कड़ी इसी फ़ाइल से आती है। generator की जाँच: पन्ने की हर बाहरी href इस सूची में हो।
   4. CEOWORLD 2026 सूची: 1 Parsons, 2 FIT, 3 LCF, 4 Westphal (Drexel), 5 CSM, 6 ESMOD, 7 Royal College of Art,
      8 Polimoda, 9 Paris College of Art, 10 Fashion Design Institut; NIFT 16वाँ।
      7, 9, 10 इस मिलान में नहीं (कारण पन्ने पर)। Marangoni, Bunka, NIFT हमने जोड़े।
   ============================================================ */
"use strict";

const CHECKED = "दिसंबर 2026";

const RANK_SRC = { name: "सीईओवर्ल्ड पत्रिका: दुनिया के सबसे अच्छे फैशन स्कूल 2026",
  url: "https://ceoworld.biz/2026/05/07/best-fashion-schools-in-the-world-for-2026/" };

/* स्तंभ-क्रम = चार्ट का क्रम */
const SCHOOLS = [
  { k: "parsons", name: "Parsons", full: "Parsons School of Design (The New School)", place: "न्यूयॉर्क, अमेरिका",
    rank: "सीईओवर्ल्ड 2026 में दुनिया में 1", url: "https://www.newschool.edu/parsons/first-year-curriculum",
    first: "ड्रॉइंग और इमेजिंग, जगह और सामग्री, टिकाऊ व्यवस्था, वस्तुओं से इतिहास (Objects as History), एकीकृत स्टूडियो।" },
  { k: "fit", name: "FIT", full: "Fashion Institute of Technology (FIT)", place: "न्यूयॉर्क, अमेरिका",
    rank: "सीईओवर्ल्ड 2026 में दुनिया में 2", url: "https://www.fitnyc.edu/academics/academic-divisions/art-and-design/fashion-design/index.php",
    first: "ड्रेपिंग, फ्लैट पैटर्न, सिलाई तकनीक, फैशन चित्र और डिज़ाइन, मॉडल ड्रॉइंग, पश्चिमी कला का इतिहास; फिर कपड़ा-ज्ञान और कंप्यूटर डिज़ाइन।" },
  { k: "lcf", name: "LCF", full: "London College of Fashion (UAL)", place: "लंदन, ब्रिटेन",
    rank: "सीईओवर्ल्ड 2026 में दुनिया में 3", url: "https://www.arts.ac.uk/colleges/london-college-of-fashion/home",
    first: "UAL फ़ाउंडेशन: खोज और शोध, 2D और 3D डिज़ाइन, पैटर्न-कटिंग और सिलाई की वर्कशॉप, पोर्टफोलियो।" },
  { k: "drexel", name: "Drexel", full: "Westphal College, Drexel University", place: "फ़िलाडेल्फ़िया, अमेरिका",
    rank: "सीईओवर्ल्ड 2026 में दुनिया में 4", url: "https://drexel.edu/westphal/academics/undergraduate/FASH",
    first: "(पूरी डिग्री की सूची से) सिलाई, फैशन ड्रॉइंग, कपड़ा-विज्ञान, पैटर्न (ड्राफ्ट और ड्रेप), तकनीकी चित्र, सतह-सज्जा, कंप्यूटर डिज़ाइन, वस्त्र-इतिहास, टिकाऊपन, पोर्टफोलियो।" },
  { k: "csm", name: "CSM", full: "Central Saint Martins (UAL)", place: "लंदन, ब्रिटेन",
    rank: "सीईओवर्ल्ड 2026 में दुनिया में 5", url: "https://www.arts.ac.uk/csm/courses/foundation/foundation-diploma-in-art-and-design/",
    first: "UAL फ़ाउंडेशन: खोज और शोध, 2D और 3D डिज़ाइन, पैटर्न-कटिंग और सिलाई की वर्कशॉप, पोर्टफोलियो।" },
  { k: "esmod", name: "ESMOD", full: "ESMOD Paris", place: "पेरिस, फ़्रांस",
    rank: "सीईओवर्ल्ड 2026 में दुनिया में 6", url: "https://www.esmod.com/en/ecole/paris-9/",
    first: "डिज़ाइन और पैटर्न की बुनियाद, ड्राफ्ट और ड्रेपिंग, स्कर्ट-ब्लाउज-ड्रेस की सिलाई, ड्रॉइंग, कपड़ा-ज्ञान, कंप्यूटर डिज़ाइन, वस्त्र-इतिहास, पोर्टफोलियो, फैशन-व्यवसाय।" },
  { k: "polimoda", name: "Polimoda", full: "Polimoda", place: "फ़्लोरेंस, इटली",
    rank: "सीईओवर्ल्ड 2026 में दुनिया में 8", url: "https://www.polimoda.com/courses/undergraduate/fashion-design/",
    first: "फैशन संस्कृति, फैशन डिज़ाइन, सिलाई-कक्ष (अटेलियर), देखने-सोचने का अभ्यास।" },
  { k: "marangoni", name: "Marangoni", full: "Istituto Marangoni", place: "मिलान, इटली",
    rank: "हमने जोड़ा: इसका फ़ाउंडेशन वर्ष मशहूर है", url: "https://www.istitutomarangoni.com/en/fashion-courses/fashion-design/foundation-programme",
    first: "शोध और खोज के तरीक़े, प्रस्तुति, ग्राहक और ट्रेंड का विश्लेषण, सामग्री और औज़ारों की जाँच, फैशन में नई तकनीक, फैशन-व्यवसाय के विचार, पोर्टफोलियो।" },
  { k: "bunka", name: "Bunka", full: "Bunka Fashion College", place: "टोक्यो, जापान",
    rank: "हमने जोड़ा: सिलाई और पैटर्न की सबसे मज़बूत परंपरा", url: "https://www.bunka-fc.ac.jp/en/",
    first: "हर विद्यार्थी के लिए सिलाई और पैटर्न-कटिंग में माहिर होना ज़रूरी: डिज़ाइन, पैटर्न, सिलाई और फ़िनिशिंग।" },
  { k: "nift", name: "NIFT", full: "National Institute of Fashion Technology (NIFT)", place: "भारत (पटना समेत कई शहर)",
    rank: "सीईओवर्ल्ड 2026 में दुनिया में 16", url: "https://nift.ac.in/node/97",
    first: "दो सेमेस्टर का फ़ाउंडेशन: डिज़ाइन के तत्व, ड्रॉइंग, रंग-सिद्धांत, सामग्री की खोज, विचार से रूप तक, समाज और संस्कृति।" }
];

/* चार्ट की पंक्तियाँ। ACS के पाठ acs.units (पूरी इकाई) और acs.ids (अलग पाठ) से गिने जाते हैं।
   now_note = पाठ के साथ छोटी टिप्पणी (ज़रूरत हो तो)। aage = जहाँ ACS दुनिया के शुरुआती कोर्स से आगे है। */
const ROWS = [
  { key: "design", topic: "डिज़ाइन की बुनियाद (रेखा, आकार, संतुलन, रंग)",
    schools: ["parsons","fit","lcf","drexel","csm","esmod","polimoda","marangoni","bunka","nift"], acs: { units: [], ids: ["TG-L301","TG-L302","TG-L303","TG-L304","TG-L305"] }, expect: 5 },
  { key: "sewing", topic: "सिलाई तकनीक",
    schools: ["fit","lcf","drexel","csm","esmod","polimoda","bunka"], acs: { units: ["U13","U14","U15","U16","U17","U18","U19","U20","U55","U21"], ids: [] }, expect: 57 },
  { key: "pattern", topic: "पैटर्न ड्राफ्ट",
    schools: ["fit","lcf","drexel","csm","esmod","bunka"], acs: { units: ["U09","U10","U11","U54","U12"], ids: [] }, expect: 27 },
  { key: "history", topic: "वस्त्र-इतिहास और संस्कृति",
    schools: ["parsons","fit","drexel","esmod","polimoda","nift"], acs: { units: [], ids: ["TG-L321","TG-L322"] }, expect: 2 },
  { key: "drawing", topic: "फैशन चित्र (आकृति पर कपड़ा)",
    schools: ["parsons","fit","drexel","esmod","nift"], acs: { units: [], ids: ["TG-L307","TG-L308"] }, expect: 2 },
  { key: "fabric", topic: "कपड़ा और सामग्री का ज्ञान",
    schools: ["fit","drexel","esmod","marangoni","nift"], acs: { units: ["U07"], ids: [] }, expect: 6 },
  { key: "research", topic: "शोध, मूड बोर्ड और डिज़ाइन-प्रक्रिया",
    schools: ["parsons","lcf","csm","marangoni","nift"], acs: { units: [], ids: ["TG-L205","TG-L207","TG-L306"] }, expect: 3 },
  { key: "portfolio", topic: "पोर्टफोलियो (अपने काम का संग्रह)",
    schools: ["lcf","drexel","csm","esmod","marangoni"], acs: { units: ["U57"], ids: [] }, expect: 3 },
  { key: "digital", topic: "डिजिटल औज़ार (कंप्यूटर डिज़ाइन, एआई)",
    schools: ["parsons","fit","drexel","esmod","marangoni"], acs: { units: ["U33","U34","U35","U36"], ids: [] }, expect: 24 },
  { key: "drape", topic: "ड्रेपिंग (डमी पर कपड़े से आकार)",
    schools: ["fit","drexel","esmod"], acs: { units: ["U53"], ids: [] }, expect: 3 },
  { key: "sustain", topic: "टिकाऊपन (पर्यावरण और संसाधन)",
    schools: ["parsons","drexel"], acs: { units: ["U26"], ids: [] }, expect: 6 },
  { key: "business", topic: "व्यवसाय, लागत और प्रचार",
    schools: ["esmod","marangoni"], acs: { units: ["U28","U29","U30","U37","U38","U39","U40","U41","U42","U43","U44","U45","U46","U47","U48","U49","U50"], ids: [] }, expect: 102, aage: true },
  { key: "flat", topic: "फ्लैट चित्र और स्पेक-शीट",
    schools: ["drexel"], acs: { units: [], ids: ["TG-L309","TG-L310","TG-L311"] }, expect: 3 },
  { key: "surface", topic: "सतह-सज्जा (कढ़ाई, रंगाई, छपाई)",
    schools: ["drexel"], acs: { units: [], ids: ["TG-L187","TG-L189","TG-L323","TG-L324","TG-L325","TG-L326"] }, expect: 6 },
  { key: "safety", topic: "सुरक्षा, सम्मान और सहमति",
    schools: [], acs: { units: ["U01","U02","U03","U27"], ids: [] }, expect: 24, aage: true },
  { key: "quality", topic: "गुणवत्ता, मरम्मत और डिलीवरी",
    schools: [], acs: { units: ["U22","U23","U24"], ids: [] }, expect: 18, aage: true }
];

/* आगे की पढ़ाई: सीढ़ी */
const LADDER = {
  iti: {
    title: "सरकारी आईटीआई (ITI): 1 साल",
    note: "दाख़िला अपने राज्य के आईटीआई-प्रवेश से। हर ट्रेड का पूरा पाठ्यक्रम डीजीटी (DGT, भारत सरकार) की पीडीएफ़ (PDF) में है।",
    items: [
      { name: "सिलाई तकनीक (Sewing Technology)", detail: "1 साल · 8वीं पास", url: "https://www.dgt.gov.in/sites/default/files/2025-01/Sewing%20Technology_CTS2.0_NSQF-2.5.pdf", link: "पाठ्यक्रम (पीडीएफ़)" },
      { name: "ड्रेस मेकिंग (Dress Making)", detail: "1 साल · 8वीं पास", url: "https://www.dgt.gov.in/sites/default/files/2024-12/Dress%20Making_CTS2.0_NSQF-2.5.pdf", link: "पाठ्यक्रम (पीडीएफ़)" },
      { name: "फैशन डिज़ाइन और टेक्नोलॉजी (Fashion Design & Technology)", detail: "1 साल · 10वीं पास", url: "https://www.dgt.gov.in/sites/default/files/2024-12/Fashion%20Design%20%26%20Technology_CTS2.0_NSQF-3.5.pdf", link: "पाठ्यक्रम (पीडीएफ़)" },
      { name: "सतह-सज्जा तकनीक: कढ़ाई (Surface Ornamentation Techniques)", detail: "1 साल · 8वीं पास", url: "http://www.bharatskills.gov.in/", link: "भारतस्किल्स पर देखें" }
    ],
    more: { name: "भारतस्किल्स (BharatSkills): सरकारी आईटीआई का पाठ्यक्रम और पढ़ाई-सामग्री", url: "http://www.bharatskills.gov.in/" }
  },
  poly: {
    title: "पॉलिटेक्निक डिप्लोमा: 3 साल (उदाहरण: बिहार राज्य तकनीकी शिक्षा बोर्ड)",
    note: "प्रवेश आम तौर पर 10वीं के बाद, राज्य की पॉलिटेक्निक प्रवेश-परीक्षा से। दूसरे राज्यों में भी ऐसे डिप्लोमा हैं: अपने राज्य का तकनीकी शिक्षा बोर्ड देखें।",
    items: [
      { name: "गारमेंट टेक्नोलॉजी (Garment Technology)", detail: "3 साल का डिप्लोमा", url: "https://sbte.bihar.gov.in/uploads/Syllabus/2024-25/S01/Rev%201.2/52.%20Garments%20Technology.pdf", link: "पाठ्यक्रम (पीडीएफ़)" },
      { name: "फैशन और क्लोदिंग टेक्नोलॉजी (Fashion & Clothing Technology)", detail: "3 साल का डिप्लोमा", url: "https://sbte.bihar.gov.in/uploads/Syllabus/2024-25/S01/Rev%201.2/51.%20Fashion%20%26%20Clothing%20Technology.pdf", link: "पाठ्यक्रम (पीडीएफ़)" },
      { name: "कंप्यूटर की मदद से पोशाक-डिज़ाइन और ड्रेस मेकिंग (Computer Aided Costume Design & Dress Making)", detail: "3 साल का डिप्लोमा", url: "https://sbte.bihar.gov.in/uploads/Syllabus/2024-25/S01/Rev%201.2/50.%20Computer%20Aided%20Costume%20Design%20And%20Dress%20Making.pdf", link: "पाठ्यक्रम (पीडीएफ़)" }
    ]
  },
  rashtriya: {
    title: "राष्ट्रीय संस्थान: 4 साल की डिग्री",
    items: [
      { name: "निफ़्ट (NIFT): बी.डेस (B.Des) फैशन डिज़ाइन, टेक्सटाइल डिज़ाइन, एक्सेसरी डिज़ाइन, फैशन कम्युनिकेशन; और बी.एफ़टेक (B.FTech)",
        detail: "4 साल · 12वीं के बाद निफ़्ट की प्रवेश-परीक्षा से (बी.एफ़टेक के लिए 12वीं में भौतिकी, रसायन और गणित) · बिहार में निफ़्ट पटना है · सीईओवर्ल्ड 2026 में दुनिया में 16वाँ",
        url: "https://www.nift.ac.in/patna/", link: "निफ़्ट पटना" },
      { name: "आईआईटी दिल्ली (IIT Delhi): बी.टेक (B.Tech) टेक्सटाइल टेक्नोलॉजी (कपड़ा-इंजीनियरिंग)",
        detail: "4 साल · 12वीं (भौतिकी, रसायन, गणित) के बाद जेईई एडवांस्ड (JEE Advanced) से",
        url: "https://textile.iitd.ac.in/btech", link: "आईआईटी दिल्ली का टेक्सटाइल विभाग",
        honest: "ईमानदार बात: आईआईटी में फैशन डिज़ाइन की डिग्री नहीं है। आईआईटी में कपड़े की पढ़ाई इंजीनियरिंग है: रेशा, धागा, कपड़ा बनाने की मशीन और तकनीक।" }
    ]
  }
};

module.exports = { CHECKED, RANK_SRC, SCHOOLS, ROWS, LADDER, VER: "v1.1", STAMP: "02-Dec-2026" };
