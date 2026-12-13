/* ============================================================
   school_subjects.js v1.0 (परत-3, 13-Dec-2026) : स्कूल-स्तर (कक्षा 6-12) के 35 विषय : एकमात्र घर
   इन 35 विषयों के पन्नों (/courses/hi/subject/<slug>.html) पर NCERT की आधिकारिक पाठ्यपुस्तकों की कड़ी है।
   पहले यह सूची generator/build_subject_pages.js के भीतर (SCHOOL_LEVEL) थी; अब दोनों यंत्र यहीं से पढ़ते हैं:
     generator/build_subject_pages.js : किस विषय-पन्ने पर NCERT की कड़ी लगे;
     generator/sudhar_courses_saaf.js : कोर्स-पन्ने (/courses/hi/) के तीसरे बटन "📖 स्कूल की पढ़ाई" के कार्ड (इसी क्रम में);
     generator/data/menu_lang/courses.en.js : English पन्ने (/courses/en/) पर कार्ड के English नाम (en)।
   Founder का फ़ैसला (13-Dec-2026): कोर्स-पन्ने पर तीसरा बड़ा बटन, दबाने पर इन 35 विषयों के कार्ड।
   क्रम: पहले कक्षा 6-10 के आम विषय, फिर विज्ञान, वाणिज्य, कला, और बाक़ी व्यावसायिक विषय।
   slug: assets/subject_slugs.js (हिंदी नाम → पन्ने का पता; एकमात्र घर)।
   ============================================================ */
"use strict";
module.exports = [
  { hi: "गणित", en: "Mathematics" },
  { hi: "विज्ञान", en: "Science" },
  { hi: "सामाजिक विज्ञान", en: "Social Science" },
  { hi: "अंग्रेज़ी", en: "English" },
  { hi: "कला-शिक्षा", en: "Art Education" },
  { hi: "शारीरिक शिक्षा", en: "Physical Education" },
  { hi: "कंप्यूटर एवं कृत्रिम बुद्धिमत्ता", en: "Computers and AI" },
  { hi: "व्यावसायिक शिक्षा", en: "Vocational Education" },
  { hi: "भौतिकी", en: "Physics" },
  { hi: "रसायन विज्ञान", en: "Chemistry" },
  { hi: "जीव विज्ञान", en: "Biology" },
  { hi: "गणित (मानक)", en: "Mathematics (Standard)" },
  { hi: "गणित (उन्नत)", en: "Mathematics (Advanced)" },
  { hi: "गणित (वैकल्पिक)", en: "Mathematics (Optional)" },
  { hi: "कंप्यूटर विज्ञान", en: "Computer Science" },
  { hi: "सूचना प्रौद्योगिकी", en: "Information Technology" },
  { hi: "इलेक्ट्रॉनिक्स एवं हार्डवेयर", en: "Electronics and Hardware" },
  { hi: "लेखाशास्त्र", en: "Accountancy" },
  { hi: "व्यवसाय अध्ययन", en: "Business Studies" },
  { hi: "अर्थशास्त्र", en: "Economics" },
  { hi: "उद्यमिता", en: "Entrepreneurship" },
  { hi: "इतिहास", en: "History" },
  { hi: "भूगोल", en: "Geography" },
  { hi: "राजनीति विज्ञान", en: "Political Science" },
  { hi: "समाजशास्त्र", en: "Sociology" },
  { hi: "मनोविज्ञान", en: "Psychology" },
  { hi: "दर्शनशास्त्र", en: "Philosophy" },
  { hi: "गृह विज्ञान", en: "Home Science" },
  { hi: "चित्रकला", en: "Painting" },
  { hi: "संगीत", en: "Music" },
  { hi: "कृषि", en: "Agriculture" },
  { hi: "डिज़ाइन थिंकिंग एवं नवाचार", en: "Design Thinking and Innovation" },
  { hi: "भू-परिवहन सहयोगी", en: "Transport Associate" },
  { hi: "भौतिक गतिविधि प्रशिक्षक", en: "Physical Activity Trainer" },
  { hi: "शारीरिक शिक्षा एवं कल्याण", en: "Physical Education and Wellness" }
];
