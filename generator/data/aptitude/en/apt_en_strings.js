/* ============================================================
   generator/data/aptitude/en/apt_en_strings.js — v1.0 (09-Nov-2026)
   अभिरुचि-झलक इंजन की UI-strings + 24 मास्टर-समूह नाम : English।
   मूल भाषा: हिंदी (/assets/apt_strings.js का hi-block + mg_names.js)।
   कुंजियाँ hi-block से 1:1 : dev_anuvad_check v1.0 पहरा देता है।
   डैश-नियम: नए English पाठ में लंबी रेखा (—) वर्जित।
   "950 उद्यम" का English = enterprise opportunities (v7.9 नियम):
   "industries" या "sectors" कभी नहीं।
   ============================================================ */
module.exports = {
  lang: "en",
  ui: {
    dateLocale: "en-IN",
    faces: ["Not at all", "A little", "Don't know", "Like it", "Love it"],
    imgFail: "🖼️ The picture did not open. The question is complete in words.",
    gateTitle: "🆓 Warm-up Test: 24 questions (free)",
    gateL1: "The test opens full screen, one question at a time.",
    gateL2: "If you close midway, your answers stay saved on your phone.",
    resumePre: "▶ Continue from question ",
    resumeFrom: "",
    btnStart: "🚀 Start the Warm-up Test",
    progQ: "Question ",
    btnClose: "✖ Close",
    /* (23-Dec-2026) नया पर्दा और आवाज़ (assets/apt-ui.js): ये पंक्तियाँ बोली भी जाती हैं */
    listen: "Listen again",
    noVoice: "No English voice was found on this phone. Please read the question and answer.",
    howHead: "Answering is very easy",
    howYes: "If you like the work, press the green button",
    howNo: "If you do not like the work, press the blue button",
    howDk: "If you do not know, press the yellow button",
    howEnd: "To listen again, press the yellow speaker at the top. Now press the green button below to start.",
    howGo: "Start ▶",
    warmEnd: "Well done! The Warm-up Test is complete.",
    fNo: "Don't like",
    fDk: "Don't know",
    fYes: "Like it",
    hint1: "First tap the one you would do first.",
    hint2: "Now tap the one you would do least.",
    hint3: "Done! To change, tap another one.",
    tagFirst: "First",
    tagLast: "Least",
    btnBack: "← Back",
    btnFinish: "🏁 Finish the warm-up",
    btnNext: "Next →",
    doneHead: "✅ Warm-up Test finished (",
    doneP1: "You have finished the 24 questions of the Warm-up Test. It was practice, so it gives no result.",
    doneP2: "After the Full Test of 120 questions you get the names of up to 5 enterprises. Each enterprise comes with its sector.",
    note2: "🎁 The Full Test has 120 questions. It is free too: just register and log in.",
    note3: "📄 The Career Interest Report of the Full Test is saved free until 25 January 2027. No Golden Badge and no ₹125 are needed.",
    note3p: "📄 To save the Career Interest Report of the Full Test you need an active Golden Badge and ₹125. Taking the report or not is your choice.",   /* (22-Dec-2026, V3, UDV2-04) 26-Jan-2027 से */
    btnFull: "🧭 Start the Full Test of 120 questions",   /* (22-Dec-2026, V3, UDV2-07) */
    btnAgain: "🔄 Take the test again",
    btnUdyam: "🌍 See the list of enterprises",
    backDash: "↩ Dashboard"
  },
  mg: {
    1: "Agriculture", 2: "Mining", 3: "Manufacturing", 4: "Construction",
    5: "Textiles", 6: "Health", 7: "Technology", 8: "Transport",
    9: "Trade", 10: "Services", 11: "Education", 12: "Handicrafts",
    13: "Chemicals", 14: "Global", 15: "Future", 16: "Legal",
    17: "Government", 18: "Data", 19: "Robotics", 20: "Climate",
    21: "Religious", 22: "Sports", 23: "Digital Finance", 24: "Security"
  }
};
