/* ============================================================
   lawaris_chhoot.js v1.0 (परत-3, 13-Dec-2026) : लावारिस-पन्नों की छूट-सूची
   पढ़ता है: generator/dev_orphan_page_check.js।
   यहाँ सिर्फ़ वे पन्ने हैं, जिन तक मुखपृष्ठ से कोई कड़ी नहीं जाती और यह जान-बूझकर है।
   हर समूह के साथ कारण लिखा है। कोई पन्ना जुड़ जाए या मिट जाए, तो जाँच-यंत्र रुकता है और कहता है
   कि उसे यहाँ से हटाओ; इसलिए यह सूची हमेशा सच कहती है। यह सूची कभी कोई पन्ना नहीं मिटाती।
   ============================================================ */
"use strict";
const path = require("path");
const SUBJ = require(path.join(__dirname, "..", "..", "assets", "subject_slugs.js"));
const SCHOOL = new Set(require("./school_subjects.js").map(x => x.hi));

module.exports = {
  groups: [
    {
      why: "generator के साँचे हैं, पढ़ने वाले के लिए पन्ने नहीं। हर पन्ना इन्हीं से बनता है।",
      pages: ["_TEMPLATE.html", "_JOIN_TEMPLATE.html", "dashboard/_DASHBOARD_TEMPLATE.html", "dashboard/_LOGIN_TEMPLATE.html"]
    },
    {
      why: "ग़लत पता खुलने पर GitHub Pages यह पन्ना अपने-आप दिखाता है। इस तक कड़ी की ज़रूरत नहीं।",
      pages: ["404.html"]
    },
    {
      why: "उच्च-शिक्षा और व्यावसायिक विषयों के 60 पन्ने। इन पर अभी पढ़ाई नहीं है, सिर्फ़ \"तैयारी चल रही है\" लिखा है (noindex)। " +
           "असली पढ़ाई आने पर कोर्स-पन्ने से कड़ी जुड़ेगी, तब यह समूह छोटा होगा। स्कूल के 35 विषय 13-Dec-2026 से कोर्स-पन्ने के तीसरे बटन से जुड़े हैं।",
      pages: Object.keys(SUBJ).filter(h => !SCHOOL.has(h)).sort().map(h => "courses/hi/subject/" + SUBJ[h] + ".html")
    }
  ]
};
