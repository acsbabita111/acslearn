/* English hub और परिचय पन्नों के सेक्टर-शब्द (परत-3)। photo = assets/apt-photo/। check = पैसा लगाने से पहले की 3 बातें। sub = उप-समूहों के English नाम। */
"use strict";
exports.S = {
1: ["tractor_plough", "Test your soil and water before you buy seed or animals.", "Find the buyer and the price before harvest.", "Keep some money aside for bad weather and disease."],
2: ["pani_khoj", "Mining needs a government lease and safety papers.", "Never enter a pit or tunnel without training.", "Buy material only with a legal transit slip."],
3: ["run_machine", "Learn the machine in a working unit before you buy one.", "Get one regular buyer first.", "Guard every moving part and wear safety gear."],
4: ["brick_wall", "Write the price, material and date in an agreement.", "Helmet, shoes and a safety belt come first.", "Do not start building before approval."],
5: ["sewing_machine", "Make a few samples and note every mistake.", "Buy less cloth at first; old stock blocks money.", "Check finish and size before you deliver."],
6: ["fever_check", "Only trained and registered people may treat patients.", "Clean hands, tools and records protect lives.", "Never promise a cure."],
7: ["type_computer", "Solve one real problem for one real user first.", "Protect customer data and passwords.", "Keep learning; tools change every year."],
8: ["bus_drive", "Licence, insurance and permit must be valid.", "Count fuel, repair and rest time before you fix a rate.", "Never drive tired or overloaded."],
9: ["shop_sell", "Write down every sale and every credit.", "Stock what sells in one week, not what looks good.", "Weigh honestly; people return for trust."],
10: ["food_serve", "Do your first five jobs very well; they bring the next fifty.", "Tell the price before the work.", "Be on time and keep your word."],
11: ["teach_kids", "Children's safety comes before everything.", "Check approval rules before you take fees.", "Never promise a job or marks."],
12: ["clay_art", "Learn from a master craftsman for some months.", "Count your own hours in the price.", "Take clear photos in daylight and show them online."],
13: ["soap_make", "Wear gloves, glasses and a mask.", "Follow exact measures and label every pack.", "Take the licence before you sell."],
14: ["world_map", "Learn the papers and rules of one country first.", "Send a small sample before a big order.", "Use a safe payment method through your bank."],
15: ["idea_machine", "This is a new field; learn first, invest later.", "Join a college lab or a good firm.", "Beware of anyone who promises quick profit."],
16: ["judge_friends", "Only qualified and registered people may represent clients.", "Keep every client's papers private.", "Give a receipt for every fee."],
17: ["chitthi_daftar", "Never take or give a bribe.", "Protect people's ID papers.", "Use only official websites and forms."],
18: ["graph_up", "Take permission before you use people's data.", "Check your numbers twice.", "Explain results in simple words."],
19: ["robot_toy", "Begin with a small kit and free software.", "Keep people away from moving machines.", "Test many times before real work."],
20: ["solar_panel", "Check safety rules for gas, power and waste.", "Prove the saving with real numbers.", "Offer service after the sale."],
21: ["temple_seva", "Respect every faith.", "Keep accounts open and clear.", "Never use fear to earn money."],
22: ["balla_gend", "First aid and safe ground come first.", "Check the coach's certificate.", "Say no to banned drugs and betting."],
23: ["count_money", "Money work needs a licence or an authorised company.", "Explain every charge and risk.", "Never share or ask for a PIN or OTP."],
24: ["queue_line", "Get the licence and training first.", "Verify every person you hire.", "Respect people's privacy and rights."]
};
/* जहाँ आम आदमी सीधे शुरू नहीं कर सकता: निवेश की सीढ़ी नहीं, "पहले अनुमति" */
exports.CLOSED = [77, 110, 145, 146, 152, 188, 235, 256, 257, 262, 345, 380, 383, 489, 574, 582, 589, 618, 632, 652, 667, 668, 669, 670, 673, 684, 734, 870, 881, 947, 327, 323, 318, 320, 848];
exports.sub = {
"अनाज, दाल और तेल वाली फसलें":"Grain, pulses and oil crops","नकदी और बाग़ान फसलें":"Cash and plantation crops","फल और बाग़":"Fruit and orchards","मेवे, मसाले और जड़ी-बूटी · सब्ज़ी और फूल":"Nuts, spices, herbs, vegetables and flowers","पशुपालन, डेयरी, मछली और मधुमक्खी":"Animals, dairy, fish and bees","खाद्य प्रसंस्करण, मिठाई और पेय":"Food processing, sweets and drinks","जंगल, लकड़ी और बांस · खेती के साधन, खाद और सेवाएँ":"Forest, wood, bamboo, farm tools and services",
"धातु, रत्न और ख़निज":"Metals, gems and minerals","कोयला, तेल, गैस, पत्थर-मिट्टी और सेवाएँ":"Coal, oil, gas, stone and services",
"धातु और धातु के उत्पाद":"Metal and metal goods","मशीनें और यंत्र":"Machines and tools","वाहन, विमान और जहाज":"Vehicles, aircraft and ships","पैकेजिंग · स्टेशनरी, घरेलू और छोटे उद्योग तथा दूसरे देशों के मॉडल":"Packaging, stationery, small industry and world models",
"मकान, भवन और बस्ती":"Homes and buildings","सड़क, पुल, रेल और बड़ी परियोजनाएँ":"Roads, bridges, rail and big projects","निर्माण-सामग्री":"Building material","मिस्त्री और कारीगर":"Masons and craftsmen",
"धागा, कपड़ा और बुनाई":"Yarn, cloth and weaving","सिलाई, पोशाक और फ़ैशन":"Tailoring, clothes and fashion","चमड़ा और जूते · गहने, घड़ी और रत्न":"Leather, shoes, jewellery and watches",
"दवा और जैव-प्रौद्योगिकी":"Medicine and biotechnology","अस्पताल, इलाज और स्वास्थ्य सेवा":"Hospitals and health care",
"चिप और इलेक्ट्रॉनिक्स बनाना":"Chips and electronics","सॉफ्टवेयर, इंटरनेट, डिजिटल काम और दूरसंचार":"Software, internet, digital work and telecom",
"सड़क परिवहन और वाहन-सेवा":"Road transport and vehicle service","रेल, जहाज़ और हवाई परिवहन":"Rail, ship and air transport","गोदाम, भंडारण और माल-ढुलाई":"Storage and goods movement",
"दुकान और खुदरा व्यापार":"Shops and retail","थोक व्यापार और मंडी":"Wholesale and mandi","ज़मीन, मकान और किराया":"Land, houses and rent",
"पर्यटन और घूमना":"Travel and tourism","खाना-पीना और रेस्तरां":"Food and restaurants","फ़िल्म, संगीत, प्रकाशन और क्रिएटर":"Film, music, publishing and creators","सलाह, भर्ती और कारोबारी सेवा":"Advice, hiring and business services","घर, रिपेयर और रोज़ की सेवाएँ":"Home, repair and daily services",
"स्कूल":"Schools","कॉलेज, विश्वविद्यालय और कोचिंग":"Colleges, universities and coaching","हुनर-प्रशिक्षण और ऑनलाइन पढ़ाई":"Skill training and online learning","शोध और अनुसंधान":"Research",
"बांस, मिट्टी और लकड़ी के शिल्प":"Bamboo, clay and wood craft","बुनाई, कढ़ाई, चित्र और कला · फ़र्नीचर और घर की चीज़ें":"Weaving, art, furniture and home goods",
"खेती और जंगल की चीज़ों का निर्यात":"Export of farm and forest goods","खनिज, ऊर्जा और कारख़ाने का निर्यात":"Export of minerals, energy and factory goods",
"कृत्रिम बुद्धिमत्ता (AI) और रोबोट · अंतरिक्ष":"AI, robots and space","जैव-प्रौद्योगिकी और नया खाना-दवा · नई ऊर्जा, बैटरी और हरित सामग्री":"New food, medicine, energy and green material",
"सौर, पवन और नई ऊर्जा":"Solar, wind and new energy","पानी, कचरा और रिसाइक्लिंग":"Water, waste and recycling","जलवायु, कार्बन और समुद्री काम":"Climate, carbon and sea work",
"बैंक, लोन और बचत":"Bank, loans and savings","बीमा · शेयर, निवेश और डिजिटल मुद्रा":"Insurance, shares and digital money"
};
