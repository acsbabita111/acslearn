/* generator/build_seva_suchi.js — v1.1 (02-Dec-2026 रात) · सेवा-सूची (परत-3 data) बनाने वाला यंत्र
   v1.1: स्रोत-PDF का निशान (SHA-256) और 56 नए कार्डों का मास्टर-सूची से मिलान (padosi) भी आगे जाता है (ऑडिट H07)।
   ------------------------------------------------------------------------------------------
   क्या बनाता है: assets/seva_suchi.js : ACS सेवा-नेटवर्क की "सेवा-सूची" (382 काम)।
   स्रोत (एक चीज़ = एक जगह):
     1. generator/data/seva_suchi_src.json : ई-श्रम (भारत सरकार) की 382 काम-सूची का
        ACS मिलान (Founder-मंज़ूर v4, 2 दिसंबर 2026)। हर पंक्ति = एक काम।
     2. assets/udyam_data.js (ALL_SECTORS) : उद्यम-कार्डों का एकमात्र घर (नाम, सेक्टर)।
     3. assets/mg_names.js (MG_NAMES) : 24 सेक्टर के नाम।
   कार्ड का नाम इस फ़ाइल में दोबारा नहीं लिखा जाता: ऐप उसे udyam_data.js से पढ़ेगा।
   अपवाद: 56 नए कार्ड (सीरियल 1159 से 1214) अभी website की उद्यम-सूची में नहीं चढ़े।
   इसलिए उनका नाम अस्थायी रूप से "naye_card" खंड में है। वे website पर चढ़ते ही यह खंड
   हटेगा (robot dev_seva_suchi_check.js तब रुककर बताएगा)।
   जाँच-मोड: node generator/build_seva_suchi.js --check (कुछ नहीं लिखता, सिर्फ़ मिलाता है)।

   दुनिया के मानक जिन पर ढाँचा टिका है (ये सिर्फ़ ढाँचे के आधार हैं, ACS इनका सदस्य नहीं):
     - काम का कोड: NCO-2015 (भारत), जो ILO के ISCO-08 से जुड़ा है। कोड सिर्फ़ दिखाने के लिए।
     - सेवा-ढंग: ONDC सेवा-क्षेत्र की दो राहें (ग्राहक की जगह पर, देने वाले की जगह पर) + ACS के बाक़ी 5 ढंग।
     - इकाई: UN/CEFACT Recommendation 20 के कोड (C62, HUR, DAY, MON, KGM, LTR, MTR, KMT, MTK)।
   यह फ़ाइल अभी किसी पन्ने से नहीं जुड़ी: ऐप और नेटवर्क के दौर में जुड़ेगी (Founder: ऐप अभी नहीं)।
   चलाना (repo-रूट से): node generator/build_seva_suchi.js
   जाँच: node generator/dev_seva_suchi_check.js
   ------------------------------------------------------------------------------------------ */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const VER = "v1.1";

function stop(m) { console.error("⛔ " + m); process.exit(1); }

const SRC = JSON.parse(fs.readFileSync(path.join(ROOT, "generator/data/seva_suchi_src.json"), "utf8"));
const ALL = new Function(fs.readFileSync(path.join(ROOT, "assets/udyam_data.js"), "utf8") + ";return ALL_SECTORS;")();
const MGW = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/mg_names.js"), "utf8"))(MGW);
const MG = MGW.MG_NAMES;
if (!MG || Object.keys(MG).length !== 24) stop("mg_names.js में 24 सेक्टर नहीं मिले");
if (!SRC.srot_praman || !/^[0-9a-f]{64}$/.test(SRC.srot_praman.sha256 || "")) stop("स्रोत-PDF का SHA-256 निशान नहीं (srot_praman)");
if (!SRC.milan_jaanch) stop("56 नए कार्डों के मास्टर-मिलान का ब्योरा नहीं (milan_jaanch)");
const CARD = {}; ALL.forEach(a => { CARD[a.n] = a; });

/* ---------- 7 सेवा-ढंग (मोड) ---------- */
const MODES = {
  B: { hi: "ग्राहक की जगह पर बुलाओ", en: "At the buyer's place", aadhar: "ONDC सेवा-क्षेत्र: ग्राहक की चुनी जगह पर सेवा" },
  D: { hi: "देने वाले की दुकान या ठिकाने पर आओ", en: "At the provider's place", aadhar: "ONDC सेवा-क्षेत्र: देने वाले की जगह पर सेवा" },
  S: { hi: "सामान बेचो", en: "Sell goods", aadhar: "schema.org Offer (सामान)" },
  K: { hi: "काम पर रखो (दिहाड़ी या नौकरी)", en: "Hire for work", aadhar: "schema.org JobPosting जैसा" },
  V: { hi: "सवारी या ढुलाई बुक करो", en: "Ride or goods transport", aadhar: "ONDC आवाजाही-क्षेत्र जैसा" },
  E: { hi: "कलाकार या कार्यक्रम बुक करो", en: "Book an artist or event", aadhar: "schema.org Event जैसा" },
  T: { hi: "सीखो या सिखाओ", en: "Learn or teach", aadhar: "schema.org Course जैसा" },
};

/* ---------- इकाइयाँ (UN/CEFACT Rec 20) ---------- */
const UNITS = {
  kaam:       { hi: "प्रति काम",       un: "C62" },
  nag:        { hi: "प्रति नग",        un: "C62" },
  phera:      { hi: "प्रति फेरा",       un: "C62" },
  karyakram:  { hi: "प्रति कार्यक्रम",  un: "C62" },
  ghanta:     { hi: "प्रति घंटा",       un: "HUR" },
  din:        { hi: "प्रति दिन",        un: "DAY" },
  mahina:     { hi: "प्रति महीना",      un: "MON" },
  kilo:       { hi: "प्रति किलो",       un: "KGM" },
  litre:      { hi: "प्रति लीटर",       un: "LTR" },
  meter:      { hi: "प्रति मीटर",       un: "MTR" },
  km:         { hi: "प्रति किलोमीटर",   un: "KMT" },
  varg_meter: { hi: "प्रति वर्ग मीटर",  un: "MTK" },
  varg_foot:  { hi: "प्रति वर्ग फ़ुट",  un: null, to_MTK: 0.09290304, note: "ACS की स्थानीय इकाई: UN-कोड के लिए वर्ग मीटर में बदलें (1 वर्ग फ़ुट = 0.09290304 वर्ग मीटर)" },
};
const MODE_UNITS = {
  B: ["kaam", "ghanta", "din"], D: ["kaam", "nag"], S: ["nag", "kilo", "litre"],
  K: ["din", "mahina"], V: ["phera", "km"], E: ["karyakram", "ghanta"], T: ["ghanta", "mahina"],
};
const AREA = ["varg_foot", "varg_meter"];
const AREA_CARDS = new Set([1107, 1025, 1024, 1030, 996, 1038]);   /* पेंटर, टाइल, राजमिस्त्री, पलस्तर आदि */

/* ---------- सावधानी-निशान ---------- */
const FLAGS = {
  KH: "ख़तरनाक काम: 18 साल से कम पर पूरी मनाही (सीखने का practical भी नहीं)",
  LI: "लाइसेंस या सरकारी पंजीकरण ज़रूरी: बेचने से पहले उसका सबूत",
  NA: "नशा-नियम: शराब-बंदी वाले राज्य में यह काम ऐप पर नहीं दिखेगा",
  TA: "तंबाकू: ACS इसे बढ़ावा नहीं देता",
  PA: "पशु-कल्याण के नियम लागू",
  VA: "वन और वन्यजीव क़ानून लागू: जंगली जीव या उसकी खाल का काम मना",
  GH: "घर के अंदर जाने वाली सेवा: पहचान की जाँच ज़रूरी",
  BA: "बच्चों से जुड़ा काम: बाल-सुरक्षा (POCSO) नियम और पुलिस-सत्यापन",
  PD: "सरकारी या संस्था का पद: ACS से सिर्फ़ नौकरी की राह",
  PM: "PMEGP ऋण नहीं मिलता (सरकार की नकारात्मक सूची)",
  BL: "बंधुआ या बाल-श्रम का जोखिम: कड़ी निगरानी",
};
const KINDS = {
  S: "सीधा: कार्ड यही काम है", R: "धंधे के भीतर की कुर्सी (जॉब-रोल)", P: "सरकारी या संस्था का पद",
  Z: "नया कार्ड बना (Founder-मंज़ूर)", F: "Founder का फ़ैसला: अलग राह",
};
const RUNGS = { r1: "प्रशिक्षु", r2: "सहायक", r3: "कुशल कर्मी", r4: "प्रधान कर्मी", r5: "प्रबंधक", r6: "मालिक" };
const COURSES = {
  TW: "टू-व्हीलर सर्विसिंग कोर्स", DR: "चार पहिया चालक कोर्स", WE: "वेल्डिंग व्यवसाय कोर्स",
  SI: "सिलाई-कटाई कोर्स", BO: "सिलाई व्यवसाय व बुटीक कोर्स", PR: "प्रिंटर मरम्मत कोर्स",
  DM: "डिजिटल मित्र कोर्स", DCA: "डीसीए कोर्स", EC: "ई-कॉमर्स कोर्स", KKB: "भाषा (बोलचाल) कोर्स",
};

/* ---------- पंक्तियाँ ---------- */
const NAYE = {}; SRC.naye_card.forEach(c => { NAYE[c.serial] = c; });
const rows = SRC.rows.map(r => {
  for (const c of r.cards) if (c !== 0 && !CARD[c] && !NAYE[c]) stop(r.id + ": कार्ड " + c + " न udyam_data.js में, न नए कार्डों में");
  if (!MG[r.sector]) stop(r.id + ": सेक्टर " + r.sector + " नहीं");
  if (!MODES[r.mode]) stop(r.id + ": सेवा-ढंग " + r.mode + " नहीं");
  let units = MODE_UNITS[r.mode].slice();
  if (r.sector === 4 || r.cards.some(c => AREA_CARDS.has(c))) units = units.concat(AREA.filter(u => units.indexOf(u) < 0));
  const main = r.cards[0];
  const o = {
    id: r.id, sno: r.sno, nco: r.nco, en: r.en, hi: r.hi, sector: r.sector, kind: r.kind,
    cards: r.cards, kod: main ? (r.sector + "-" + main) : (r.sector + "-0"),
    rung: r.rung, self: r.self, mode: r.mode, units: units,
    courses: r.courses, flags: r.flags, min_age: 18, bazar: r.bazar,
  };
  if (r.naya) o.naya = r.naya;
  if (r.bazar_naam) o.bazar_naam = r.bazar_naam;
  if (r.flag_chhoot) o.flag_chhoot = r.flag_chhoot;
  if (r.bazar_nahin) o.bazar_nahin = r.bazar_nahin;
  if (r.card_khud) o.card_khud = r.card_khud;
  if (r.khel) o.khel = r.khel;
  return o;
});

const OUT = {
  v: VER, date: SRC.date, srot: SRC.srot, srot_praman: SRC.srot_praman, milan_jaanch: SRC.milan_jaanch,
  niyam: [
    "बेचने वाला हमेशा 18 साल या उससे ज़्यादा उम्र का होगा। 18 से कम उम्र वाला सिर्फ़ सीखेगा।",
    "सौदे का भुगतान ख़रीदार और बेचने वाले के बीच सीधे होगा। ACS बीच में पैसा नहीं लेता, और कोई कमीशन नहीं।",
    "सरकारी कोड (NCO) सिर्फ़ दिखाने के लिए है। ACS की पहचान उसका अपना कार्ड-सीरियल है।",
    "जिस पंक्ति पर bazar = false है, वह सेवा-बाज़ार में नहीं दिखेगी। कारण उसी पंक्ति में लिखा है।",
  ],
  modes: MODES, units: UNITS, flags: FLAGS, kinds: KINDS, rungs: RUNGS, courses: COURSES,
  naye_card: SRC.naye_card.map(c => { const o = { key: c.key, serial: c.serial, kod: c.sector + "-" + c.serial, hi: c.hi, en: c.en, sector: c.sector, sthiti: c.sthiti, bina_pankti: c.bina_pankti }; if (c.padosi) o.padosi = c.padosi; return o; }),
  rows: rows,
};

const head =
  "/* assets/seva_suchi.js — " + VER + " (" + SRC.date + ") · ACS सेवा-नेटवर्क की सेवा-सूची (परत-3 data)\n" +
  "   यह फ़ाइल generator/build_seva_suchi.js से बनी है। हाथ से न बदलें: स्रोत generator/data/seva_suchi_src.json।\n" +
  "   382 काम (ई-श्रम सूची) · 24 सेक्टर · 7 सेवा-ढंग · इकाइयाँ UN/CEFACT Rec 20 के कोड से।\n" +
  "   अभी किसी पन्ने से नहीं जुड़ी (ऐप और नेटवर्क के दौर में जुड़ेगी)। इसमें कोई निजी जानकारी या परीक्षा-प्रश्न नहीं। */\n";
const body = "(function (root) {\n  var ACS_SEVA_SUCHI = " + JSON.stringify(OUT) + ";\n" +
  "  if (typeof module !== 'undefined' && module.exports) module.exports = ACS_SEVA_SUCHI;\n" +
  "  if (root) root.ACS_SEVA_SUCHI = ACS_SEVA_SUCHI;\n})(typeof window !== 'undefined' ? window : null);\n";
const OUTFILE = path.join(ROOT, "assets/seva_suchi.js");
// --check: फ़ाइल नहीं लिखता, सिर्फ़ मिलाता है कि repo वाली assets/seva_suchi.js स्रोत से हूबहू बनी है।
if (process.argv.includes("--check")) {
  const cur = fs.existsSync(OUTFILE) ? fs.readFileSync(OUTFILE, "utf8") : "";
  if (cur !== head + body) { console.log("⛔ assets/seva_suchi.js स्रोत से मेल नहीं खाती: node generator/build_seva_suchi.js चलाएँ"); process.exit(1); }
  console.log("✅ assets/seva_suchi.js स्रोत से हूबहू बनी है"); process.exit(0);
}
fs.writeFileSync(OUTFILE, head + body);
const sale = rows.filter(r => r.bazar).length;
console.log("✅ assets/seva_suchi.js: " + rows.length + " काम (" + sale + " बाज़ार में, " + (rows.length - sale) + " बाहर) · नए कार्ड " + OUT.naye_card.length + " · आकार " + (head + body).length + " अक्षर");
