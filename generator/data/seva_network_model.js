/* generator/data/seva_network_model.js — v1.1 (02-Dec-2026 रात) · ACS सेवा-नेटवर्क का पीछे का ढाँचा (backend)
   ------------------------------------------------------------------------------------------
   यह फ़ाइल कोई पन्ना या server-काम नहीं चलाती। यह "नक़्शा" है:
     - कौन-से डिब्बे (Firestore collections) बनेंगे, उनमें कौन-से खाने होंगे,
     - कौन किसे पढ़ सकेगा (लिखना हमेशा सिर्फ़ server से, जैसा ACS में पहले से है),
     - सौदे, मोल-भाव, शिकायत, अस्थायी सुरक्षा-रोक और अपील के चक्र, और उनकी सीमाएँ।
   जाँच-रोबोट generator/dev_seva_model_check.js इसी नक़्शे से एक "नमूना-इंजन" चलाकर
   हर नियम को असली हालात में, और ग़लत इरादे वाले व्यक्ति के हालात में भी, परखता है।
   ऐप बनेगा, तो Cloud Functions इसी नक़्शे से लिखे जाएँगे।

   v1.1 में क्या बदला (स्वतंत्र ऑडिट 2-Dec-2026, सुधार-समूह H01 से H04 और H08):
     - हर काम में पहचान server देगा (login का uid), अनुरोध में लिखा नाम कभी नहीं।
     - सौदा, रेटिंग और शिकायत सिर्फ़ सौदे के दोनों पक्ष; बाक़ी के लिए अलग "रिपोर्ट" का रास्ता।
     - नोटिस, फ़ैसला, सुरक्षा-रोक और निजी जानकारी पढ़ना सिर्फ़ अधिकृत टीम-पद, अपने दायरे में।
     - सत्यापन के तीन अलग रिकॉर्ड: RM की पहचान-जाँच, पुलिस-सत्यापन, लाइसेंस; हर एक की मियाद और राज्य।
     - शराब-बंदी और लाइसेंस की जाँच सेवा की जगह (पिन से राज्य) से, बेचने वाले के घर से नहीं।
     - दाम, मियाद और समय-सीमा की पक्की जाँच; मियाद ख़त्म दाम-पंक्ति खोज में नहीं।
     - अस्थायी सुरक्षा-रोक, अपील, शिकायत की समय-खिड़की, निजी जानकारी पढ़ने का लॉग, नंबर-छिपाई।
     - DPDP क़ानून 2023 और DPDP नियम 2025 अलग-अलग, चरणों की तारीख़ों सहित।
     - शुल्क का मिलान: ₹300 की एक दर, उसकी छूटें, और वेबसाइट पर कहाँ लागू है।

   दुनिया के आधार (स्रोत-कड़ियाँ दस्तावेज़ ACS-Seva-Backend-Dhancha में; नई कड़ियाँ नीचे खानों में):
     - सौदे के चार चरण: Beckn Protocol (भारत के ONDC का आधार)।
     - शिकायत के तीन स्तर: ONDC का IGM ढाँचा (मुद्दा, शिकायत, विवाद)।
     - शिकायत की समय-सीमा: उपभोक्ता संरक्षण (ई-कॉमर्स) नियम 2020: 48 घंटे में पावती, 1 महीने में निपटारा।
     - एक माँग पर सीमित जवाब (3): ब्राज़ील का GetNinjas।
     - दाम-इकाई: UN/CEFACT Recommendation 20; दाम का ढाँचा: schema.org UnitPriceSpecification जैसा।
   जो अंक "ACS का शुरुआती मान" लिखे हैं, वे किसी शोध से नहीं, ACS का अपना चुनाव हैं: बाद में बदले जा सकते हैं।
   ------------------------------------------------------------------------------------------ */
"use strict";
const SEVA_NETWORK_MODEL = {
  v: "1.1",
  date: "2026-12-02",

  /* ---------- पैसे और उम्र के पक्के नियम (Founder) ---------- */
  rules: {
    min_age_network: 18,          /* नेटवर्क पर ख़रीदना-बेचना 18+; 18 से कम सिर्फ़ कोर्स पढ़ेगा, घर का काम अभिभावक के नाम से */
    membership_fee_inr: 300,      /* साल का उपयोग-शुल्क; ACS टीम को छोड़कर सबके लिए एक ही दर (शुल्क-मिलान नीचे fee_policy में) */
    commission_percent: 0,        /* ACS कोई कमीशन नहीं लेता */
    payment_through_acs: false,   /* सौदे का पैसा ख़रीदार और बेचने वाले के बीच सीधे */
    identity_from: "server_auth", /* हर काम में पहचान = login का uid (server देता है); अनुरोध में लिखा uid कभी नहीं माना जाएगा */
    free_without_fee: ["registration", "name_in_list", "search_and_view"],
    needs_active_fee: ["offer_publish", "demand_post", "demand_respond", "bargain", "deal", "rating"],
    always_free: ["issue_raise", "report_raise", "help_button", "appeal"],   /* शिकायत, रिपोर्ट, मदद और अपील कभी शुल्क से नहीं रुकेंगी */
    phone_visible_after: "deal_agreed",   /* फ़ोन नंबर सिर्फ़ सौदा-पर्ची बनने के बाद, सिर्फ़ उन दोनों को */
    auto_block_by_machine: false,         /* मशीन अपने-आप किसी को नहीं रोकेगी (Fairwork का "न्यायपूर्ण प्रबंधन") */
    reply_days_before_action: 7,          /* कार्रवाई से पहले कारण बताओ, 7 दिन का जवाब-समय (ACS नियम-पन्ने, अनुशासन वाला भाग) */
    parties_only: ["bargain_counter", "bargain_accept", "bargain_reject", "deal_status", "rating", "issue_raise", "issue_escalate"],
    one_deal_per_bargain: true,           /* सौदा-पर्ची का नंबर मोल-भाव के नंबर से बनता है: दोबारा दबाने पर वही पर्ची, नई नहीं */
    transactions: "हर लिखाई Firestore transaction में: पढ़ो, जाँचो, लिखो; बीच में रुका तो कुछ नहीं लिखा जाएगा",
  },

  /* ---------- दाम और समय की पक्की जाँच (H03) ---------- */
  money_time: {
    price_min_inr: 1,                 /* दाम पूरा, साफ़ अंक हो: 0, ऋणात्मक, NaN या Infinity नहीं */
    price_max_inr: 10000000,          /* ACS का शुरुआती मान: एक इकाई का दाम ₹1 करोड़ से ऊपर नहीं (गड़बड़ अंक की रोक) */
    price_decimals: 2,                /* पैसे तक: दशमलव के बाद ज़्यादा से ज़्यादा 2 अंक */
    valid_days_integer: true,         /* दाम की मियाद पूरे दिनों में, 1 से 90 */
    offer_min_valid_days: 1,
    expired_offer_in_search: false,   /* मियाद ख़त्म दाम-पंक्ति खोज में नहीं दिखेगी, उस पर मोल-भाव शुरू नहीं होगा */
    idle_check_on: ["bargain_counter", "bargain_accept"],   /* 72 घंटे की चुप्पी हर दाम और हर "हाँ" पर जाँची जाएगी */
    expire_marking: "sevaExpireJob",  /* "मियाद ख़त्म" का निशान रोज़ का job लगाएगा; जाँच हर काम पर अलग से */
  },

  /* ---------- सीमाएँ ---------- */
  limits: {
    demand_max_responses: 3,      /* एक माँग पर अधिकतम 3 अलग बेचने वाले जवाब दें (GetNinjas); एक बेचने वाला एक ही बार */
    bargain_rounds_per_side: 3,   /* ACS का शुरुआती मान */
    bargain_idle_hours: 72,       /* ACS का शुरुआती मान: इतने घंटे चुप्पी, तो मोल-भाव बंद */
    demand_open_days: 15,         /* ACS का शुरुआती मान */
    offer_max_valid_days: 90,     /* ACS का शुरुआती मान: दाम हर 3 महीने में दोबारा पक्का */
    rating_window_days: 30,       /* ACS का शुरुआती मान: सौदा पक्का होने के 30 दिन तक रेटिंग */
    rating_edit_days: 7,          /* ACS का शुरुआती मान */
    issue_ack_hours: 48,          /* ई-कॉमर्स नियम 2020 */
    issue_ack_hours_suraksha: 24, /* ACS का शुरुआती मान: सुरक्षा वाली शिकायत की पावती और जल्दी */
    issue_resolve_days: 30,       /* ई-कॉमर्स नियम 2020: 1 महीना */
    issue_window_days_after_close: 90,   /* ACS का शुरुआती मान: सौदा पक्का या रद्द होने के 90 दिन तक ACS में शिकायत; बाहर का रास्ता अलग (नीचे) */
    demands_per_day: 10,          /* ACS का शुरुआती मान: स्पैम-रोक */
    reports_per_day: 10,          /* ACS का शुरुआती मान: स्पैम-रोक */
  },

  /* ---------- सत्यापन: तीन अलग रिकॉर्ड (H04) ----------
     हर रिकॉर्ड: प्रकार, किसने किया, कब तक मान्य, किस राज्य का, सबूत (निजी), स्थिति। */
  verification: {
    types: {
      rm_pehchan: { naam: "RM की पहचान-जाँच", kaun: "उस ज़िले का सक्रिय RM (E1 वाली श्रृंखला)", valid_days: 365, rajya_milan: false },   /* ACS का शुरुआती मान: हर साल दोबारा */
      police:     { naam: "पुलिस-सत्यापन (चरित्र प्रमाण-पत्र)", kaun: "पुलिस का दिया काग़ज़, RM जाँचे", valid_days: 365, rajya_milan: false },  /* ACS का शुरुआती मान: हर साल दोबारा */
      license:    { naam: "लाइसेंस या सरकारी पंजीकरण", kaun: "उस काम का सरकारी विभाग, RM जाँचे", valid_days: null, rajya_milan: true },      /* मियाद लाइसेंस पर लिखी तारीख़ तक; जिस राज्य में सेवा, वहीं का */
    },
    flag_policy: {                /* सेवा-सूची के निशान से कौन-सा सत्यापन ज़रूरी */
      GH: ["rm_pehchan"],               /* घर के अंदर जाने वाली सेवा */
      BA: ["rm_pehchan", "police"],     /* बच्चों से जुड़ी सेवा: पहचान-जाँच के साथ पुलिस-सत्यापन भी */
      LI: ["license"],                  /* लाइसेंस वाला काम */
    },
    checked_at: ["offer_publish", "demand_respond", "search", "bargain_start", "bargain_accept"],   /* मियाद ख़त्म हुई, तो उसी दिन से बिक्री रुकेगी */
    evidence_private: true,       /* सबूत के काग़ज़ सिर्फ़ seva_verifications में, कभी सार्वजनिक नहीं */
  },

  /* ---------- जगह के हिसाब से रोक (H04): सेवा की जगह का पिन, उससे राज्य (पिन-घर) ---------- */
  location_rules: {
    na_states: [
      { rajya: "bihar", naam: "बिहार", niyam: "बिहार मद्य निषेध और उत्पाद अधिनियम 2016", url: "https://state.bihar.gov.in/excise/CitizenHome.html" },
    ],
    na_note: "दूसरे राज्य सिर्फ़ सरकारी स्रोत की कड़ी के साथ जुड़ेंगे, हर साल जाँच। नीरा जैसी छूट सेवा-सूची की पंक्ति में (flag_chhoot) लिखी है।",
    license_state_must_match: true,
  },

  /* ---------- टीम के अधिकार (H01): नोटिस, फ़ैसला, रोक, अपील ----------
     सिर्फ़ सक्रिय टीम-पद (teams रिकॉर्ड active, hold नहीं), अपने दायरे में। */
  moderation: {
    roles: {
      founder:  { star: 4, dayra: "sab" },
      hq_admin: { star: 3, dayra: "sab" },
      zm:       { star: 2, dayra: "rajya" },
      rm:       { star: 1, dayra: "zile" },
    },
    no_self_action: true,         /* कोई अपने ख़िलाफ़ या अपने पर फ़ैसला नहीं */
    decide_options: ["kuch_nahin", "chetavani", "offer_hatao", "nilamban_30din", "khata_band"],
    appeal_days: 15,              /* ACS नियम-पन्ने: "फ़ैसले के ख़िलाफ़ 15 दिन के अंदर अपील" */
    appeal_by: "फ़ैसला करने वाले से ऊँचे पद का, दूसरा व्यक्ति; Founder के फ़ैसले की अपील ACS में नहीं, बाहर का रास्ता",
    safety_hold: {                /* गंभीर सुरक्षा शिकायत पर तुरंत अस्थायी रोक (ACS नियम-पन्नों का आपात-नियम) */
      who: "moderation.roles में से, अपने दायरे में; मशीन कभी नहीं",
      needs_issue_category: ["suraksha"],
      showcause_hours: 24,        /* ACS नियम-पन्ने: "12 से 24 घंटे का संक्षिप्त डिजिटल नोटिस" */
      review_days: 7,             /* ACS का शुरुआती मान: 7 दिन में इंसान की समीक्षा; देर हो तो ऊपर के पद को झंडा */
      effect: ["दाम-पंक्ति खोज से छिपे", "नया मोल-भाव या सौदा नहीं", "पुराने सौदे की शिकायत चलती रहे"],
      machine_lifts: false,       /* मशीन न रोक लगाएगी, न हटाएगी */
    },
    source: "https://acslearn.com/rules-consent-rm.html",
  },

  /* ---------- शिकायत के रास्ते ---------- */
  grievance: {
    deal_issue: "सिर्फ़ सौदे के दोनों पक्ष (seva_issues)",
    report: "कोई भी login वाला किसी प्रोफ़ाइल, दाम-पंक्ति, माँग, रेटिंग या मोल-भाव की रिपोर्ट कर सके (seva_reports); रिपोर्ट करने वाले का नाम सामने वाले को नहीं दिखेगा",
    report_targets: ["profile", "offer", "demand", "rating", "bargain"],
    escalate_by: "सौदे का कोई भी पक्ष, पावती के बाद",
    emergency: { number: "112", url: "https://112.gov.in/about", note: "जान का ख़तरा हो, तो पहले 112; ACS की शिकायत बाद में" },
    bahar_ka_rasta: {
      upbhokta_aayog: "उपभोक्ता आयोग में शिकायत: कारण बनने के 2 साल के अंदर (उपभोक्ता संरक्षण अधिनियम 2019, धारा 69)",
      url: "https://www.indiacode.nic.in/bitstream/123456789/18964/1/cpa.pdf",
    },
  },

  /* ---------- निजता (H04) ---------- */
  privacy: {
    dpdp: {
      kanoon: { naam: "डिजिटल निजी डेटा संरक्षण अधिनियम 2023 (DPDP Act, संख्या 22, 11 अगस्त 2023)", saal: 2023, url: "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf" },
      niyam:  { naam: "डिजिटल निजी डेटा संरक्षण नियम 2025 (DPDP Rules)", adhisoochna: "2025-11-13" },
      charan: [
        { se: "2025-11-13", kya: "नियम 1, 2 और 17 से 21 (डेटा संरक्षण बोर्ड)" },
        { se: "2026-11-13", kya: "नियम 4 (सहमति-प्रबंधक)" },
        { se: "2027-05-13", kya: "नियम 3, 5 से 16, 22 और 23 (सूचना, सुरक्षा, बच्चों का डेटा, मिटाना आदि)" },
      ],
      srot: [
        "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf",
        "https://www.dsci.in/files/content/documents/2025/reasonable-security-safeguards.pdf",
      ],
      acs_abhi_se: "ACS ऐप बनते ही ये नियम पहले दिन से मानेगा, 13 मई 2027 का इंतज़ार नहीं करेगा।",
    },
    retention_days: {             /* कम से कम 1 साल: DPDP नियम 6 (लॉग और डेटा कम से कम 1 साल) */
      access_log: 365, bargains_after_close: 365, deals_after_close: 365, issues_after_close: 365, issue_saboot_after_close: 365, reports_after_close: 365,
    },
    min_retention_days: 365,
    access_log: "Admin या टीम-पद किसी की निजी जानकारी (seva_private) पढ़े, तो कारण लिखना ज़रूरी, और हर बार लॉग: किसने, किसकी, कब, क्यों",
    redact_fields: ["seva_ratings.text", "seva_demands.zaroorat", "seva_issues.vivran"],
    redact_what: ["फ़ोन नंबर", "email"],
    redact_mark: "(हटाया)",
    attachments: "शिकायत के फ़ोटो और काग़ज़ सिर्फ़ दोनों पक्ष और शिकायत सुलझाने वाला देखे; कभी सार्वजनिक नहीं",
  },

  /* ---------- शुल्क का मिलान (H08): एक दर, उसकी छूटें, और वेबसाइट पर स्थिति ---------- */
  fee_policy: {
    ek_dar_inr: 300,
    kiske_liye: "ACS टीम को छोड़कर सब; गाँव, क़स्बा, शहर का भेद नहीं",
    founder_faisla: ["27-Nov-2026: ₹300 की एक ही दर, पुरानी दर निरस्त", "27-Nov-2026: सेवा ख़रीदने या बेचने के लिए ₹300 सालाना ज़रूरी", "2-Dec-2026: ACS कोई कमीशन नहीं लेगा"],
    purani_dar_nirast: "गाँव ₹300, क़स्बा ₹600, महानगर ₹1,000 वाली दर 27-Nov-2026 से निरस्त",
    website_par: [
      "assets/dashboard.js v6.47.0 (27-Nov-2026): बैज की पुष्टि में 'हर जगह एक ही दर', क्षेत्र वाली तालिकाएँ हटीं",
      "assets/dashboard.js v6.48.0 (28-Nov-2026): नियोक्ता और उद्यमी के लिए सदस्यता ज़रूरी, नीला निशान 'सदस्य'",
      "refund.html: 'कोई सेवा ख़रीदने या बेचने के लिए ₹300 की सालाना सदस्यता ज़रूरी है'",
    ],
    chhoot: [
      "मुफ़्त रजिस्ट्रेशन, सूची में नाम, खोजना और देखना",
      "₹100 की एक-परीक्षा राह (सालाना शुल्क के बिना)",
      "अभिरुचि-टेस्ट की मुफ़्त झलक और उद्यम-पन्ने मुफ़्त",
      "18 से कम उम्र के विद्यार्थी के बैज पर उम्र के हिसाब से छूट",
      "शिकायत, रिपोर्ट, मदद और अपील हमेशा मुफ़्त",
    ],
    nishan: { hara: "RM-सत्यापित", gold: "विद्यार्थी", neela: "सदस्य (शुल्क दिया, सत्यापन अलग)" },
  },

  /* ---------- डिब्बे (Firestore collections) ----------
     read: कौन पढ़े (owner = उसी व्यक्ति का, parties = सौदे के दोनों पक्ष, login = कोई भी login वाला,
           admin = Founder और सक्रिय Admin, handler = शिकायत सुलझाने वाला, scope = अपने दायरे का टीम-पद,
           founder = सिर्फ़ Founder)। लिखना: हर डिब्बे में सिर्फ़ server। */
  collections: {
    seva_profiles: { read: ["login"], fields: ["uid", "naam_dikhane_ka", "photo", "pin", "zila", "bhasha", "badge", "seller_verified", "seva_ids", "rating_avg", "rating_count", "uplabdh_samay", "updated_at"], never: ["phone", "email", "pata_poora", "aadhaar", "dob"] },
    seva_private:  { read: ["owner", "scope"], fields: ["uid", "phone", "email", "pata_poora", "dob", "seller_docs"], log_every_read: true },
    seva_verifications: { read: ["owner", "scope"], fields: ["ver_id", "uid", "type", "rajya", "valid_till", "status", "kiya_kisne", "saboot_ref", "at"] },
    seva_offers:   { read: ["login"], fields: ["offer_id", "seller_uid", "seva_id", "card", "mode", "unit", "price_min", "price_max", "currency", "shaamil", "alag_kharcha", "ilaaka_pin", "rajya", "geohash_mota", "valid_till", "status"], never: ["phone"] },
    seva_demands:  { read: ["login"], fields: ["demand_id", "buyer_uid", "seva_id", "zaroorat", "pin", "rajya", "kab", "budget_max", "responses", "status", "created_at", "band_at"], never: ["phone", "pata_poora"] },
    seva_bargains: { read: ["parties", "admin"], fields: ["bargain_id", "buyer_uid", "seller_uid", "seva_id", "offer_id", "demand_id", "rajya", "rounds", "status", "last_at"] },
    seva_deals:    { read: ["parties", "admin"], fields: ["deal_id", "bargain_id", "buyer_uid", "seller_uid", "seva_id", "price", "unit", "matra", "kab", "kahan_pin", "status", "timeline", "closed_at", "bhugtan_note", "amount_declared", "phones_visible"] },
    seva_ratings:  { read: ["login"], fields: ["deal_id", "by", "to", "stars", "text", "at"] },
    seva_issues:   { read: ["parties", "handler", "admin"], fields: ["issue_id", "deal_id", "complainant", "respondent", "category", "vivran", "level", "status", "handler", "opened_at", "ack_by", "resolve_by", "saboot", "faisla"] },
    seva_reports:  { read: ["scope"], fields: ["report_id", "by", "target_type", "target_id", "target_uid", "kaaran", "status", "at"], hidden_from_target: ["by"] },
    seva_actions:  { read: ["scope", "owner"], fields: ["action_id", "target_uid", "kaaran", "notice_at", "reply_by", "reply", "faisla", "by", "by_star", "faisla_at", "appeal"] },
    seva_holds:    { read: ["scope", "owner"], fields: ["hold_id", "target_uid", "issue_id", "kaaran", "by", "at", "showcause_by", "review_by", "status"] },
    seva_access_log: { read: ["founder"], fields: ["log_id", "by", "of_uid", "kaaran", "at"] },
  },
  read_roles: ["owner", "parties", "login", "admin", "handler", "scope", "founder"],

  /* जो पहले से है और दोबारा नहीं बनेगा (एक चीज़ = एक जगह) */
  reuse: {
    pehchan: "registrations (authUid, dob) : एक व्यक्ति = एक पहचान, कई भूमिकाएँ (v3.5 नियम)",
    sadasyata: "payments (बैज-भुगतान, badgeExpiresAt) : ₹300 सदस्यता सक्रिय है या नहीं",
    team: "teams (designation, active, hold, राज्य और ज़िले) : नोटिस, फ़ैसला और रोक का अधिकार यहीं से",
    rm_jaanch: "सेवा-भूमिका की RM-जाँच वाली पहले की श्रृंखला (E1)",
    pin: "पिन-घर (पिन कोड से ज़िला और राज्य अपने-आप)",
    seva_suchi: "assets/seva_suchi.js (382 काम, 24 सेक्टर, 7 सेवा-ढंग, इकाइयाँ, निशान)",
  },

  /* ---------- चक्र (state machines) ---------- */
  states: {
    offer:   { start: "active", moves: { active: ["paused", "expired"], paused: ["active", "expired"], expired: [] } },
    demand:  { start: "open",   moves: { open: ["closed", "expired"], closed: [], expired: [] } },
    bargain: { start: "open",   moves: { open: ["agreed", "rejected", "expired", "cancelled"], agreed: [], rejected: [], expired: [], cancelled: [] } },
    deal:    { start: "agreed", moves: { agreed: ["kaam_shuru", "cancelled"], kaam_shuru: ["kaam_poora", "cancelled", "issue"], kaam_poora: ["confirmed", "issue"], confirmed: [], cancelled: [], issue: ["confirmed", "cancelled"] } },
    issue:   { start: "open",   moves: { open: ["acknowledged"], acknowledged: ["resolved", "escalated"], escalated: ["resolved"], resolved: ["closed", "escalated"], closed: [] } },
    hold:    { start: "lagi",   moves: { lagi: ["hati", "faisla_hua"], hati: [], faisla_hua: [] } },
    action:  { start: "notice", moves: { notice: ["faisla"], faisla: ["appeal"], appeal: ["antim"], antim: [] } },
  },
  issue_levels: { 1: "मुद्दा (दोनों पक्ष आपस में, ACS की मदद से)", 2: "शिकायत (ACS शिकायत-अधिकारी)", 3: "विवाद (बाहर: उपभोक्ता आयोग, क़ानूनी मदद या पुलिस)" },
  issue_categories: ["seva_gunvatta", "daam", "badsalooki", "dhokha", "suraksha", "aur"],

  /* ---------- Beckn के चरणों से मिलान (भविष्य में ONDC से जुड़ना हो तो काम आएगा; अभी तय नहीं) ---------- */
  beckn_map: [
    ["खोज",            "search / on_search",   "sevaSearch"],
    ["चुनाव",           "select / on_select",   "sevaBargainStart"],
    ["मोल-भाव",         "init / on_init",       "sevaBargainCounter"],
    ["सौदा पक्का",       "confirm / on_confirm", "sevaBargainAccept"],
    ["काम की हालत",     "status / update",      "sevaDealStatus"],
    ["रद्द",             "cancel",               "sevaDealStatus"],
    ["रेटिंग",           "rating",               "sevaRate"],
    ["मदद और शिकायत",  "support / IGM issue",  "sevaIssueRaise"],
  ],

  /* ---------- server के काम (Cloud Functions) : ऐप के दौर में बनेंगे ---------- */
  functions: [
    "sevaProfileSave", "sevaOfferSave", "sevaOfferPause", "sevaDemandCreate", "sevaDemandClose",
    "sevaSearch", "sevaDemandRespond", "sevaBargainStart", "sevaBargainStartFromDemand", "sevaBargainCounter", "sevaBargainAccept", "sevaBargainReject",
    "sevaDealStatus", "sevaRate", "sevaIssueRaise", "sevaIssueAck", "sevaIssueRespond", "sevaIssueEscalate", "sevaIssueClose",
    "sevaReport", "sevaHelp", "sevaVerificationSave",
    "sevaModerateNotice", "sevaActionReply", "sevaModerateDecide", "sevaAppeal", "sevaAppealDecide",
    "sevaSafetyHold", "sevaHoldLift", "sevaPrivateRead",
    "sevaExpireJob", "sevaIssueTimerJob", "sevaHoldTimerJob", "sevaYearSummaryJob",
  ],
};
if (typeof module !== "undefined" && module.exports) module.exports = SEVA_NETWORK_MODEL;
