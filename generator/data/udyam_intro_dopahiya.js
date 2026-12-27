/* ============================================================
   udyam_intro_dopahiya.js: दोपहिया वाले तीन परिचय पन्नों (132, 140, 1086) के अपने "बड़े नाम" और "बाज़ार-आँकड़े" (परत-3)
   v1.0 · 27-Dec-2026 (Founder: परिचय पन्ने पर लोहा-इस्पात की कंपनियाँ नहीं, दोपहिया की कंपनियाँ रहें)
   एक चीज़ = एक जगह: सूची यहीं बदलें; mg03 और mg08 यहीं से उठाते हैं।
   आँकड़े जाँचे: दिसंबर 2026 · FADA (खुदरा बिक्री, अप्रैल 2025 से मार्च 2026) और SIAM (कंपनी से डीलर तक)
   ============================================================ */
"use strict";
const { LEAD } = require("./udyam_intro_shared.js");
const A = (u, t) => '<a href="' + u + '" target="_blank" rel="noopener">' + t + "</a>";
const FADA = "https://thebikejunction.com/news/fada-two-wheelers-sales-report-fy-26";
const EV = "https://www.autocarpro.in/news/india-e2w-registrations-rise-22-to-14-million-units-in-fy26-penetration-at-65-131923";
const SCOOTER = "https://www.autocarindia.com/bike-news/honda-leads-and-tvs-gains-share-as-scooter-sales-hit-81-million-in-fy2026-439477";
const RANK = "https://www.autopunditz.com/post/global-best-selling-two-wheeler-brands-2025-honda-hero-tvs-bajaj-royal-enfield";
const TVS3 = "https://www.autocarindia.com/industry/tvs-overtakes-yamaha-to-become-third-largest-two-wheeler-manufacturer-globally-439139";
const PIB = "https://pib.gov.in/PressReleasePage.aspx?PRID=2152240";

const BHARAT = [
  ["हीरो मोटोकॉर्प (Hero MotoCorp)", "https://www.heromotocorp.com/", "Hero MotoCorp headquarters New Delhi India", "60.8 लाख गाड़ियाँ; भारत में सबसे ज़्यादा बिक्री"],
  ["होंडा मोटरसाइकिल एंड स्कूटर इंडिया (Honda)", "https://www.honda2wheelersindia.com/", "Honda Motorcycle and Scooter India headquarters Gurugram", "53.6 लाख गाड़ियाँ; स्कूटर में सबसे आगे"],
  ["टीवीएस मोटर (TVS Motor)", "https://www.tvsmotor.com/", "TVS Motor Company headquarters Chennai India", "40.5 लाख गाड़ियाँ; इलेक्ट्रिक दोपहिया में सबसे आगे"],
  ["बजाज ऑटो (Bajaj Auto)", "https://www.bajajauto.com/", "Bajaj Auto headquarters Akurdi Pune India", "22.5 लाख गाड़ियाँ; विदेश भेजने में सबसे आगे"],
  ["सुज़ुकी मोटरसाइकिल इंडिया (Suzuki)", "https://www.suzukimotorcycle.co.in/", "Suzuki Motorcycle India Gurugram", "11.4 लाख गाड़ियाँ"],
  ["रॉयल एनफ़ील्ड (Royal Enfield)", "https://www.royalenfield.com/", "Royal Enfield headquarters Chennai India", "11.1 लाख गाड़ियाँ; भारी मोटरसाइकिल"],
  ["इंडिया यामाहा मोटर (Yamaha)", "https://www.yamaha-motor-india.com/", "India Yamaha Motor headquarters Chennai", "7.2 लाख गाड़ियाँ"],
  ["एथर एनर्जी (Ather Energy)", "https://www.atherenergy.com/", "Ather Energy headquarters Bengaluru India", "2.4 लाख; सिर्फ़ इलेक्ट्रिक स्कूटर"],
  ["ओला इलेक्ट्रिक (Ola Electric)", "https://www.olaelectric.com/", "Ola Electric headquarters Bengaluru India", "1.6 लाख; सिर्फ़ इलेक्ट्रिक"],
  ["एम्पियर, ग्रीव्स इलेक्ट्रिक मोबिलिटी (Ampere)", "https://ampere.greaveselectricmobility.com/", "Greaves Electric Mobility Bengaluru India", "61 हज़ार; इलेक्ट्रिक स्कूटर"],
];
const SOUTH = [
  ["यादिया (Yadea)", "https://www.yadea.com/", "Yadea Group headquarters Wuxi China", "चीन; इलेक्ट्रिक दोपहिया की बहुत बड़ी कंपनी"],
  ["हाओजुए (Haojue)", "https://www.haojue.com/", "Haojue Jiangmen China", "चीन; छोटी, रोज़ चलने वाली मोटरसाइकिल"],
  ["लोंसिन (Loncin)", "https://www.loncinindustries.com/", "Loncin Motor Chongqing China", "चीन; मोटरसाइकिल और इंजन"],
  ["सीएफ़मोटो (CFMOTO)", "https://www.cfmoto.com/", "CFMOTO headquarters Hangzhou China", "चीन; पुर्ज़ों की छोटी इकाई से शुरू हुई"],
  ["इटालिका (Italika)", "https://www.italika.mx/", "Italika Toluca Mexico", "मेक्सिको; लैटिन अमेरिका का बड़ा नाम"],
  ["एकेटी मोटोज़ (AKT Motos)", "https://www.aktmotos.com/", "AKT Motos Envigado Colombia", "कोलंबिया"],
  ["विनफ़ास्ट (VinFast)", "https://vinfastauto.com/", "VinFast Hai Phong Vietnam", "वियतनाम; इलेक्ट्रिक स्कूटर"],
  ["एस्ट्रा होंडा मोटर (Astra Honda Motor)", "https://www.astra-honda.com/", "Astra Honda Motor Jakarta Indonesia", "इंडोनेशिया"],
  ["एटलस होंडा (Atlas Honda)", "https://www.atlashonda.com.pk/", "Atlas Honda Karachi Pakistan", "पाकिस्तान की सबसे बड़ी मोटरसाइकिल कंपनी"],
];
const DUNIYA = [
  ["होंडा (Honda Motor)", "https://global.honda/", "Honda Motor headquarters Tokyo Japan", "जापान; दुनिया की सबसे बड़ी दोपहिया कंपनी"],
  ["यामाहा मोटर (Yamaha Motor)", "https://global.yamaha-motor.com/", "Yamaha Motor headquarters Iwata Japan", "जापान"],
  ["सुज़ुकी (Suzuki Motor)", "https://www.globalsuzuki.com/", "Suzuki Motor headquarters Hamamatsu Japan", "जापान"],
  ["कावासाकी (Kawasaki Motors)", "https://www.global-kawasaki-motors.com/", "Kawasaki Motors Akashi Japan", "जापान; बड़ी मोटरसाइकिल"],
  ["पियाजियो (Piaggio)", "https://www.piaggiogroup.com/", "Piaggio Pontedera Italy", "इटली; वेस्पा स्कूटर"],
  ["बीएमडब्ल्यू मोटरराड (BMW Motorrad)", "https://www.bmw-motorrad.com/", "BMW Motorrad Munich Germany", "जर्मनी"],
  ["केटीएम (KTM)", "https://www.ktm.com/", "KTM Mattighofen Austria", "ऑस्ट्रिया; अब इसमें बजाज का बड़ा हिस्सा है"],
  ["डुकाटी (Ducati)", "https://www.ducati.com/", "Ducati Bologna Italy", "इटली"],
  ["हार्ले-डेविडसन (Harley-Davidson)", "https://www.harley-davidson.com/", "Harley-Davidson Milwaukee USA", "अमेरिका; भारी मोटरसाइकिल"],
  ["ट्रायंफ़ (Triumph)", "https://www.triumphmotorcycles.com/", "Triumph Motorcycles Hinckley UK", "ब्रिटेन; छोटी गाड़ियाँ बजाज के साथ"],
];
const L = (a) => '<ol class="udy-leadlist">' + a.map((x) => LEAD(x[0], x[1], x[2], x[3])).join("") + "</ol>";

const leaders = "<p>ये मोटरसाइकिल और स्कूटर बनाने वाली कंपनियाँ हैं। इन्हीं की गाड़ियाँ रोज़ मरम्मत की दुकान पर आती हैं। हर नाम के साथ उसकी वेबसाइट और नक़्शा है। (बाहरी site: जानकारी ख़ुद जाँच लें।)</p>" +
  "<h3>भारत के 10 बड़े नाम</h3><p>क्रम ग्राहकों तक पहुँची गाड़ियों से है: अप्रैल 2025 से मार्च 2026, " + A(FADA, "FADA के आँकड़े") + "।</p>" + L(BHARAT) +
  "<h3>ग्लोबल साउथ के 10 बड़े नाम</h3><p>यह रैंकिंग नहीं है।</p>" + L(SOUTH) +
  "<h3>दुनिया के 10 बड़े नाम</h3><p>यह रैंकिंग नहीं है।</p>" + L(DUNIYA);

const B = [["हीरो", 60.8], ["होंडा", 53.6], ["टीवीएस", 40.5], ["बजाज", 22.5], ["सुज़ुकी", 11.4]];
const bars = B.map((x, i) => { const y = 30 + i * 28, w = Math.round(x[1] * 2.6); return '<text x="8" y="' + (y + 15) + '" class="bxl">' + x[0] + '</text><rect x="70" y="' + y + '" width="' + w + '" height="20" fill="#1565C0"/><text x="' + (76 + w) + '" y="' + (y + 15) + '" class="bxl">' + x[1] + "</text>"; }).join("");
const bazar = "<p><b>भारत:</b> अप्रैल 2025 से मार्च 2026 के बीच 2 करोड़ 14 लाख नई दोपहिया गाड़ियाँ ग्राहकों तक पहुँचीं। यह अब तक की सबसे बड़ी बिक्री है। स्रोत: " + A(FADA, "FADA के आँकड़े") + "।</p>" +
  "<p><b>स्कूटर:</b> इसी साल कंपनियों ने 81 लाख से ज़्यादा स्कूटर डीलरों को भेजे। यानी जो मैकेनिक सिर्फ़ मोटरसाइकिल जानता है, उसका बहुत-सा काम छूट जाता है। स्रोत: " + A(SCOOTER, "Autocar India") + "।</p>" +
  "<p><b>इलेक्ट्रिक:</b> इसी साल लगभग 14 लाख इलेक्ट्रिक दोपहिया बिके। सौ नई गाड़ियों में यह छह से सात बैठता है। स्रोत: " + A(EV, "Autocar Pro") + "। सरकार का लक्ष्य है कि 2030 तक बिकने वाली सब तरह की गाड़ियों में 30 प्रतिशत इलेक्ट्रिक हों। स्रोत: " + A(PIB, "PIB") + "। लक्ष्य पक्की बात नहीं होता।</p>" +
  "<p><b>दुनिया:</b> 2025 में सबसे ज़्यादा दोपहिया होंडा ने बेचे, और दूसरे नंबर पर भारत की हीरो रही। तीसरे नंबर पर सूचियाँ अलग बात कहती हैं: " + A(TVS3, "एक में टीवीएस है") + ", " + A(RANK, "दूसरी में यामाहा") + "। दोनों सूचियों में भारत की कंपनियाँ आगे हैं।</p>" +
  '<p class="udy-note">📊 आँकड़े दिसंबर 2026 में जाँचे गए। FADA ग्राहकों तक पहुँची गाड़ियाँ गिनता है, कंपनियों की अपनी गिनती थोड़ी अलग होती है। (बाहरी site: जानकारी ख़ुद जाँच लें।)</p>' +
  '<div class="udy-svg-wrap"><svg viewBox="0 0 320 175" role="img" aria-label="भारत में एक साल की बिक्री, लाख गाड़ियाँ: हीरो 60.8, होंडा 53.6, टीवीएस 40.5, बजाज 22.5, सुज़ुकी 11.4"><style>.bxl{font:600 13px sans-serif;fill:#0B1F3A}</style><text x="8" y="16" class="bxl">एक साल की बिक्री (लाख गाड़ियाँ)</text>' + bars + "</svg></div>";

/* सिर्फ़ निर्माण वाले पन्नों (132, 140) के लिए: पुर्ज़ों का बाज़ार */
const ACMA = "https://www.autocarpro.in/news/auto-component-industrys-fy24-turnover-grows-98-to-rs-614-lakh-crore-121660";
const purze = "<p><b>पुर्ज़ों का बाज़ार:</b> भारत का पूरा वाहन-पुर्ज़ा उद्योग 2023-24 में 6 लाख 14 हज़ार करोड़ रुपये का था। इसमें कार, ट्रक और दोपहिया, सबके पुर्ज़े हैं। स्रोत: " + A(ACMA, "ACMA के आँकड़े, Autocar Pro") + "। पूरी गाड़ी बनाना बड़ी कंपनियों का काम है। छोटी इकाई के लिए जगह उन पुर्ज़ों में है, जो सादे हैं और जल्दी बिकते हैं।</p>" +
  "<h3>छोटी इकाई किन पुर्ज़ों से शुरू करे</h3><ul style=\"padding-left:24px\">" + [
    "<b>लेग गार्ड और साड़ी गार्ड:</b> लोहे की नली मोड़ने, जोड़ने और रंगने का काम। नली मोड़ने की मशीन और वेल्डिंग चाहिए।",
    "<b>साइड स्टैंड, मेन स्टैंड और पायदान:</b> ये पुर्ज़े मुड़ते और टूटते रहते हैं। इनमें जोड़ की मज़बूती सबसे बड़ी बात है।",
    "<b>सीट कवर और सीट की गद्दी:</b> सिलाई और फ़ोम का काम। कम जगह और कम पैसे में शुरू हो जाता है।",
    "<b>क्लच, ब्रेक और एक्सीलेटर के तार:</b> तार काटना, सिरा जमाना और खोल चढ़ाना। टूटे तार से दुर्घटना होती है, इसलिए खिंचाव की जाँच ज़रूरी है।",
    "<b>गैस्केट:</b> काग़ज़ या फ़ाइबर की चादर को साँचे से काटना। हर इंजन का साँचा अलग होता है।",
    "<b>नंबर प्लेट का फ़्रेम, सामान का डिब्बा और पिछला कैरियर:</b> चादर मोड़ने और जोड़ने का काम। नंबर प्लेट ख़ुद सिर्फ़ मान्य विक्रेता लगाते हैं।",
    "<b>रबड़ के छोटे पुर्ज़े:</b> मूठ, पायदान की रबड़ और झटका रोकने वाली रबड़। इनके लिए साँचा और दबाव की मशीन लगती है।"
  ].map((x) => "<li>" + x + "</li>").join("") + "</ul>" +
  "<p>ब्रेक शू, ब्रेक पैड और हेलमेट जैसे पुर्ज़ों से शुरुआत न करें। इन पर जान टिकी होती है और इनके लिए सरकारी मानक की जाँच लगती है। पहले किसी चलती इकाई में काम करके सीखें, फिर एक ही पुर्ज़ा चुनें। दस पुर्ज़े आधे-अधूरे बनाने से अच्छा है कि एक पुर्ज़ा ऐसा बने, जिसे दुकानदार दोबारा माँगे।</p>" +
  "<p><b>माल बेचने का पहला रास्ता:</b> अपने ज़िले की मरम्मत की दुकानें और पुर्ज़ों के थोक विक्रेता। उनसे पूछें कि कौन-सा पुर्ज़ा सबसे ज़्यादा बिकता है और किसकी शिकायत सबसे ज़्यादा आती है। वही आपका पहला पुर्ज़ा हो सकता है।</p>";

module.exports = { bazar, leaders, purze };
