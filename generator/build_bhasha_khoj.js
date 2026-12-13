/* build_bhasha_khoj.js v1.2 · 13-Dec-2026 (ALIAS: ग्रीनलैंडिक = Kalaallisut) · v1.1 · 10-Dec-2026 (ALIAS में लोगों के बोले नाम + PLACE_EXTRA: भारत के राज्य/ज़िले/शहर) · v1.0 · 24-Nov-2026 : भाषा-खोज का सहायक data बनाता है → assets/bhasha_khoj_data.js (परत-3, हाथ से नहीं)।
   हर भाषा-कोर्स (KKB_GROUPS) के लिए:
     c = भाषा-कोड: कोर्स-पन्ने की अपनी data-फ़ाइल के नाम से (assets/kkb_<कोड>_data.js); अंग्रेज़ी = en (उसका पन्ना अलग engine का)।
     a = आम दूसरे नाम (Mandarin = Chinese, Persian = Farsi): नीचे ALIAS।
     p = जगहें: रोज़गार-देश (govt_jobs_embassy.js → KKB_CORRIDORS) अंग्रेज़ी + हिंदी नाम + बड़े शहर (Dubai, Riyadh, Doha),
         और courses_data का "salary" खाना: "(X में काम हेतु)" का X (राज्य, क्षेत्र, शहर)।
   हिंदी देश-नाम नीचे COUNTRY_HI में (सिर्फ़ वही देश जो KKB_CORRIDORS में हैं; नया देश आए तो यहाँ जोड़ो, वरना यह script रुक जाती है)।
   चलाना: node generator/build_bhasha_khoj.js   (दोबारा चलाने पर फ़ाइल वही) */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const R = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const w = {};
new Function("window", "self", "module", R("assets/courses_data.js") + ";window.__P=PRIVATE_JOB_COURSES;")(w, w, {});
new Function("window", "self", "module", R("assets/govt_jobs_embassy.js") + ";window.__C=KKB_CORRIDORS;")(w, w, {});
const L = w.__P, G = w.KKB_GROUPS, C = w.__C;

const COUNTRY_HI = {
  "Argentina": ["अर्जेंटीना"], "Armenia": ["आर्मेनिया"], "Bangladesh": ["बांग्लादेश"], "Brazil": ["ब्राज़ील"], "Canada": ["कनाडा"],
  "China": ["चीन"], "Croatia": ["क्रोएशिया"], "Egypt": ["मिस्र", "इजिप्ट"], "Ethiopia": ["इथियोपिया"], "Finland": ["फ़िनलैंड"],
  "France": ["फ़्रांस", "पेरिस", "Paris"], "Georgia": ["जॉर्जिया"], "Germany": ["जर्मनी", "Deutschland"], "Ghana": ["घाना"], "Greece": ["ग्रीस", "यूनान"],
  "Indonesia": ["इंडोनेशिया"], "Iran": ["ईरान"], "Iraq": ["इराक़"], "Israel": ["इज़राइल", "इसराइल", "इस्राइल", "इज़रायल"], "Italy": ["इटली"],
  "Japan": ["जापान", "Tokyo", "टोक्यो"], "Jordan": ["जॉर्डन"], "Kenya": ["केन्या"], "Lithuania": ["लिथुआनिया"], "Malaysia": ["मलेशिया", "Kuala Lumpur"],
  "Malta": ["माल्टा"], "Mexico": ["मेक्सिको"], "Myanmar": ["म्यांमार", "Burma", "बर्मा"], "Nepal": ["नेपाल", "Kathmandu", "काठमांडू"], "Netherlands": ["नीदरलैंड", "Holland", "हॉलैंड"],
  "Nigeria": ["नाइजीरिया"], "Philippines": ["फ़िलीपींस", "Manila"], "Poland": ["पोलैंड"], "Portugal": ["पुर्तगाल"], "Qatar": ["क़तर", "Doha", "दोहा"],
  "Russia": ["रूस", "Moscow", "मॉस्को"], "Saudi Arabia": ["सऊदी अरब", "Saudi", "सऊदी", "Riyadh", "रियाद", "Jeddah", "जेद्दा"], "Senegal": ["सेनेगल"], "Serbia": ["सर्बिया"], "Singapore": ["सिंगापुर"],
  "Slovakia": ["स्लोवाकिया"], "South Africa": ["दक्षिण अफ़्रीका"], "South Korea": ["दक्षिण कोरिया", "Korea", "कोरिया", "Seoul"], "Spain": ["स्पेन"], "Sri Lanka": ["श्रीलंका"],
  "Sweden": ["स्वीडन"], "Tanzania": ["तंज़ानिया"], "Thailand": ["थाईलैंड", "Bangkok", "बैंकॉक"], "Turkey": ["तुर्की", "Türkiye"], "UAE": ["United Arab Emirates", "संयुक्त अरब अमीरात", "Dubai", "दुबई", "Abu Dhabi", "अबू धाबी", "Sharjah", "शारजाह"],
  "UK": ["United Kingdom", "England", "इंग्लैंड", "Britain", "ब्रिटेन", "London", "लंदन"], "USA": ["America", "अमेरिका", "United States"], "Uganda": ["युगांडा"], "Ukraine": ["यूक्रेन"], "Vietnam": ["वियतनाम"]
};

/* आम बोलचाल के दूसरे नाम (भाषा का अपना नाम कुछ और लिखा हो): सिर्फ़ जाने-माने नाम */
const ALIAS = {
  mandarin: ["Chinese", "Chinese Mandarin", "चाइनीज़", "मंदारिन"], cantonese: ["Chinese Cantonese", "Hong Kong"], persian: ["Farsi"],
  tagalog: ["Filipino", "Pilipino", "फ़िलिपीनो"], malay: ["Bahasa Melayu", "Bahasa Malaysia"], indonesian: ["Bahasa Indonesia", "इंडोनेशियन"],
  bengali: ["Bangla", "बंगाली", "बंगला"], odia: ["Oriya", "ओड़िया"], punjabi: ["Panjabi"], assamese: ["Asamiya", "असमी", "आसामी", "असामी"],
  burmese: ["Myanmar language", "म्यांमारी"], sinhala: ["Sinhalese", "सिंहला"], swahili: ["Kiswahili"], spanish: ["Espanol", "Español", "स्पैनिश"],
  english: ["Angrezi", "इंग्लिश", "इंगलिश"],
  /* v1.1 (10-Dec-2026, Founder: "भाषा सर्च को बहुत सेंसीटिव बना दो"): लोग जो नाम बोलते-लिखते हैं (अंग्रेज़ी नाम हिंदी अक्षरों में, पुराना हिंदी नाम) */
  russian: ["रशियन", "रसियन"], italian: ["इटालियन", "इटैलियन"], japanese: ["जापनीज़", "जैपनीज़"], korean: ["कोरियन"],
  arabic: ["अरेबिक", "अरबिक", "Arbi"], portuguese: ["पोर्तुगीज़", "पुर्तगीज़"], french: ["फ्रांसीसी"],
  hebrew: ["इब्रानी"], greek: ["यूनानी"], vietnamese: ["वियतनामीज़"],
  magahi: ["मगधी"], kannada: ["कन्नड़", "कनड़", "Kannad"],
  /* 13-Dec-2026 (लावारिस-पन्ना सुधार): कालालिसुत = ग्रीनलैंडिक भाषा का अपना नाम; कालालिसुत के पुराने पन्ने अब ग्रीनलैंडिक की पर्ची हैं */
  greenlandic: ["Kalaallisut", "कालालिसुत"]
};
/* v1.1 (10-Dec-2026): भारत के राज्य, ज़िले और बड़े शहर जहाँ यह भाषा बोली जाती है (जाने-माने तथ्य; "बिहार" लिखने पर भोजपुरी, मैथिली, मगही, अंगिका, बज्जिका दिखें) */
const PLACE_EXTRA = {
  maithili: ["बिहार", "दरभंगा", "मधुबनी", "सहरसा", "सुपौल", "समस्तीपुर", "पूर्णिया", "नेपाल", "Bihar", "Darbhanga", "Madhubani"],
  bhojpuri: ["बिहार", "उत्तर प्रदेश", "आरा", "भोजपुर", "छपरा", "सिवान", "गोपालगंज", "बक्सर", "बलिया", "वाराणसी", "बनारस", "गोरखपुर", "मॉरीशस", "Bihar", "Varanasi", "Mauritius"],
  magahi: ["बिहार", "पटना", "गया", "नालंदा", "नवादा", "जहानाबाद", "Bihar", "Patna", "Gaya"],
  angika: ["बिहार", "भागलपुर", "मुंगेर", "बांका", "खगड़िया", "Bihar", "Bhagalpur", "Munger", "Khagaria"],
  bajjika: ["मुज़फ़्फ़रपुर", "वैशाली", "सीतामढ़ी", "शिवहर", "Muzaffarpur", "Vaishali"],
  bengali: ["पश्चिम बंगाल", "कोलकाता", "कलकत्ता", "त्रिपुरा", "West Bengal", "Kolkata"],
  tamil: ["दक्षिण भारत", "South India", "चेन्नई", "मद्रास", "मदुरै", "पुडुचेरी", "Tamil Nadu", "Chennai"],
  telugu: ["दक्षिण भारत", "South India", "आंध्र प्रदेश", "तेलंगाना", "हैदराबाद", "विशाखापत्तनम", "विजयवाड़ा", "Andhra Pradesh", "Telangana", "Hyderabad"],
  kannada: ["दक्षिण भारत", "South India", "बेंगलुरु", "बैंगलोर", "मैसूर", "Karnataka", "Bengaluru", "Bangalore", "Mysore"],
  malayalam: ["दक्षिण भारत", "South India", "केरल", "कोच्चि", "तिरुवनंतपुरम", "कोझिकोड", "Kerala", "Kochi"],
  marathi: ["मुंबई", "बंबई", "पुणे", "नागपुर", "नासिक", "Maharashtra", "Mumbai", "Pune"],
  gujarati: ["गुजरात", "अहमदाबाद", "सूरत", "वडोदरा", "राजकोट", "Gujarat", "Ahmedabad", "Surat"],
  punjabi: ["अमृतसर", "लुधियाना", "जालंधर", "चंडीगढ़", "Punjab", "Amritsar", "Ludhiana"],
  odia: ["उड़ीसा", "भुवनेश्वर", "कटक", "Odisha", "Orissa", "Bhubaneswar"],
  assamese: ["गुवाहाटी", "Assam", "Guwahati"],
  urdu: ["पाकिस्तान", "लखनऊ", "हैदराबाद", "Pakistan", "Lucknow"],
  nepali: ["सिक्किम", "दार्जिलिंग", "Sikkim", "Darjeeling"],
  english: ["ऑस्ट्रेलिया", "Australia", "न्यूज़ीलैंड", "New Zealand", "कनाडा", "Canada", "सिंगापुर", "Singapore", "आयरलैंड", "Ireland"],
  santali: ["झारखंड", "दुमका", "संथाल परगना", "Jharkhand"],
  khortha: ["झारखंड", "धनबाद", "बोकारो", "हज़ारीबाग़", "गिरिडीह", "Jharkhand", "Dhanbad"],
  kurukh: ["छत्तीसगढ़", "Jharkhand"],
  awadhi: ["उत्तर प्रदेश", "लखनऊ", "अयोध्या", "फ़ैज़ाबाद", "Lucknow", "Ayodhya"],
  haryanvi: ["रोहतक", "हिसार", "Haryana"],
  marwari: ["जोधपुर", "बीकानेर", "Rajasthan", "Jodhpur"],
  garhwali: ["गढ़वाल", "देहरादून", "पौड़ी", "Uttarakhand"],
  kumaoni: ["कुमाऊँ", "अल्मोड़ा", "नैनीताल", "Uttarakhand"],
  chhattisgarhi: ["रायपुर", "बिलासपुर", "Chhattisgarh", "Raipur"],
  tulu: ["मंगलुरु", "मैंगलोर", "उडुपी", "Mangaluru", "Udupi"],
  kashmiri: ["श्रीनगर", "Kashmir", "Srinagar"],
  dogri: ["Jammu"],
  manipuri: ["इंफाल", "Manipur", "Imphal"],
  bodo: ["कोकराझार", "Assam"],
  sindhi: ["सिंध", "Sindh"],
  konkani: ["Goa"],
  surjapuri: ["किशनगंज", "पूर्णिया", "अररिया", "बिहार", "Kishanganj", "Purnia"],
  bundeli: ["बुंदेलखंड", "झाँसी", "सागर", "Bundelkhand", "Jhansi"],
  sadri: ["झारखंड", "रांची", "Jharkhand", "Ranchi"],
  kurmali: ["झारखंड", "Jharkhand"],
  /* देश की अपनी भाषा (जाने-माने तथ्य) */
  danish: ["डेनमार्क", "Denmark"], norwegian: ["नॉर्वे", "Norway"], icelandic: ["आइसलैंड", "Iceland"], slovenian: ["स्लोवेनिया", "Slovenia"],
  estonian: ["एस्टोनिया", "Estonia"], latvian: ["लातविया", "Latvia"], albanian: ["अल्बानिया", "Albania"], macedonian: ["मैसेडोनिया", "उत्तर मैसेडोनिया", "North Macedonia"],
  luxembourgish: ["लक्ज़मबर्ग", "Luxembourg"], catalan: ["कैटेलोनिया", "बार्सिलोना", "Catalonia", "Barcelona"], welsh: ["वेल्स", "Wales"],
  irish: ["आयरलैंड", "Ireland"], scottishgaelic: ["स्कॉटलैंड", "Scotland"], faroese: ["फ़रो द्वीप", "Faroe Islands"], greenlandic: ["ग्रीनलैंड", "Greenland"],
  turkmen: ["तुर्कमेनिस्तान", "Turkmenistan"], tetum: ["पूर्वी तिमोर", "East Timor", "Timor-Leste"], fijian: ["फ़िजी", "Fiji"], samoan: ["समोआ", "Samoa"],
  tongan: ["टोंगा", "Tonga"], maori: ["न्यूज़ीलैंड", "New Zealand"], tokpisin: ["पापुआ न्यू गिनी", "Papua New Guinea"], bislama: ["वानुआतु", "Vanuatu"],
  pijin: ["सोलोमन द्वीप", "Solomon Islands"], hawaiian: ["हवाई", "Hawaii"], bosnian: ["बोस्निया", "Bosnia"], rundi: ["बुरुंडी", "Burundi"],
  lingala: ["कांगो", "किंशासा", "Congo", "Kinshasa"], comorian: ["कोमोरोस", "Comoros"], seselwa: ["सेशेल्स", "Seychelles"],
  papiamento: ["अरूबा", "कुराकाओ", "Aruba", "Curacao"], jamaicanpatois: ["जमैका", "Jamaica"], sesotho: ["लेसोथो", "Lesotho"], tswana: ["बोत्सवाना", "Botswana"],
  swati: ["एस्वातिनी", "स्वाज़ीलैंड", "Eswatini", "Swaziland"], krio: ["सिएरा लियोन", "Sierra Leone"], tigre: ["इरिट्रिया", "Eritrea"],
  nauruan: ["नाउरू", "Nauru"], tuvaluan: ["तुवालु", "Tuvalu"], palauan: ["पलाऊ", "Palau"], marshallese: ["मार्शल द्वीप", "Marshall Islands"],
  chamorro: ["गुआम", "Guam"], crimeantatar: ["क्रीमिया", "Crimea"], chechen: ["चेचन्या", "Chechnya"], sango: ["मध्य अफ़्रीकी गणराज्य", "Central African Republic"],
  moore: ["बुर्किना फ़ासो", "Burkina Faso"], fon: ["बेनिन", "Benin"], bemba: ["ज़ाम्बिया", "Zambia"], tumbuka: ["मलावी", "Malawi"],
  ndebele: ["ज़िम्बाब्वे", "Zimbabwe"], kikuyu: ["केन्या", "Kenya"], dholuo: ["केन्या", "Kenya"], frisian: ["फ़्रीसलैंड", "Friesland"],
  corsican: ["कोर्सिका", "Corsica"], sicilian: ["सिसिली", "Sicily"], venetian: ["वेनिस", "Venice"],
  pashto: ["अफ़ग़ानिस्तान", "Afghanistan", "पेशावर", "Peshawar"]
};
const ids = [].concat.apply([], G.map(g => g.ids));
const out = {}; const missing = [];
for (const id of ids) {
  const c = L.find(x => x.id === id);
  if (!c || !c.url) throw new Error("courses_data में नहीं/पता नहीं: " + id);
  const f = path.join(ROOT, c.url.replace(/^\//, ""), "index.html");
  if (!fs.existsSync(f)) throw new Error("कोर्स-पन्ना नहीं: " + c.url);
  const html = fs.readFileSync(f, "utf8");
  const m = html.match(/\/assets\/kkb_([a-z0-9-]+)_data\.js/);
  const slug = c.url.split("/").filter(Boolean).pop();
  const code = m ? m[1] : (slug === "english" ? "en" : "");
  const p = [];
  const addP = s => { s = String(s).trim(); if (s && p.indexOf(s) < 0) p.push(s); };
  (C[slug] || []).forEach(ct => {
    if (!COUNTRY_HI[ct]) missing.push(ct);
    addP(ct); (COUNTRY_HI[ct] || []).forEach(addP);
  });
  const sm = /\(([^)]*?)\s*में काम हेतु/.exec(c.salary || "");
  if (sm) sm[1].split(/[\s,()\-–—]+|\s+व\s+/).forEach(x => { if (x.length > 1 && !/^(व|और|क्षेत्र|तट|भाषी|जगत|शिक्षा|संस्कृति|शास्त्र|सीमित|सीमा|सीमित-शब्दावली)$/.test(x)) addP(x); });
  (PLACE_EXTRA[slug] || []).forEach(addP);
  const e = {}; if (code) e.c = code; if (p.length) e.p = p; if (ALIAS[slug]) e.a = ALIAS[slug];
  out[id] = e;
}
const badAlias = Object.keys(ALIAS).filter(k => !ids.some(id => (L.find(x => x.id === id).url || "").split("/").filter(Boolean).pop() === k));
if (badAlias.length) throw new Error("ALIAS में ऐसी भाषा जो सूची में नहीं: " + badAlias.join(", "));
const badPlace = Object.keys(PLACE_EXTRA).filter(k => !ids.some(id => (L.find(x => x.id === id).url || "").split("/").filter(Boolean).pop() === k));
if (badPlace.length) throw new Error("PLACE_EXTRA में ऐसी भाषा जो सूची में नहीं: " + badPlace.join(", "));
if (missing.length) throw new Error("COUNTRY_HI में हिंदी नाम जोड़ो: " + [...new Set(missing)].join(", "));
const body = "/* bhasha_khoj_data.js : भाषा-खोज का सहायक data (कोड c, जगहें p, दूसरे नाम a)। generator/build_bhasha_khoj.js से बना, हाथ से मत बदलो।\n" +
  "   " + ids.length + " भाषा-कोर्स · कोड " + Object.values(out).filter(e => e.c).length + " · जगह वाले " + Object.values(out).filter(e => e.p).length + " */\n" +
  "window.BHASHA_KHOJ = " + JSON.stringify(out) + ";\n";
const dst = path.join(ROOT, "assets", "bhasha_khoj_data.js");
const old = fs.existsSync(dst) ? fs.readFileSync(dst, "utf8") : "";
if (old !== body) { fs.writeFileSync(dst, body); console.log("✅ लिखा: assets/bhasha_khoj_data.js"); } else console.log("बदलाव नहीं: assets/bhasha_khoj_data.js");
console.log(ids.length + " भाषा-कोर्स · कोड " + Object.values(out).filter(e => e.c).length + " · जगह वाले " + Object.values(out).filter(e => e.p).length);
