/* generator/dev_acs_adhyay_check.js — v1.1 (02-Dec-2026 रात) · ACS बिजनेस मॉडल अध्याय का जाँच-यंत्र (robot)
   चलाना:  node generator/dev_acs_adhyay_check.js
   परीक्षा-भंडार भी जाँचना हो (सिर्फ़ office laptop पर):
           node generator/dev_acs_adhyay_check.js "C:\Users\INFINIX\Desktop\acs-deploy\functions\acs_vyapar_adhyay_bank.js"
   नियम = robot-नियम: Founder का हर नियम यहाँ जाँच बनकर बैठा है।
   1. 5 पाठ × 5 प्रश्न-उत्तर, हर पाठ में वीडियो-खोज शब्द 5।
   2. हर पाठ में मूल शब्द (शुरुआत + उत्तर) कम-से-कम 1200।
   3. हर उत्तर के साथ कम-से-कम 1 https स्रोत; acslearn.com के हर पन्ने का repo में होना ज़रूरी।
   4. मना शब्द-चिह्न: लंबा डैश, "छेद", "खोल", चौकोर कोष्ठक, "दुनिया बदल दी", Founder का निजी नाम।
   5. राज्य या शहर का नाम पढ़ने वाले पाठ में नहीं (देश के नाम चल सकते हैं)।
   6. एक पंक्ति में अधिकतम 2 पूर्ण-विराम; हर पंक्ति पूरे वाक्य जैसी ख़त्म हो।
   7. ज़रूरी बातें मौजूद: "गारंटी नहीं", "कमीशन", "⏳ जल्द", "18 साल"।
   8. अध्याय में परीक्षा-प्रश्न (MCQ) या उनके उत्तर बिल्कुल नहीं।
   9. भीतरी कूट-नाम (SV001, PJ001, seva_ जैसे) पढ़ने वाले पाठ में नहीं।
  10. (ऑडिट H08) जो सुविधा अभी चालू नहीं, उस पर उसी जगह "⏳ जल्द": शुल्क वाले पाठ की सूची के 4 बिंदु।
  11. (ऑडिट H08) एक दर ₹300 का स्रोत ACS का पैसा-वापसी पन्ना; DPDP क़ानून 2023 और नियम 2025 अलग, तीनों चरण-तारीख़ें;
      आपात 112, सुरक्षा-रोक का 24 घंटे वाला नोटिस, 15 दिन की अपील और उपभोक्ता आयोग के 2 साल। */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const D = require(path.join(ROOT, "generator/data/acs_vyapar_model_adhyay.js"));

let fail = 0, pass = 0;
function ok(cond, msg) { if (cond) pass++; else { fail++; console.log("❌ " + msg); } }

const WORDS = s => String(s).split(/\s+/).filter(Boolean).length;

// ---- मना शब्द-चिह्न ----
const BANNED = [
  ["—", "लंबा डैश (— की जगह : लिखें)"],
  ["छेद", "\"छेद\" (हमेशा \"होल\")"],
  ["खोल", "\"खोल\" वाला शब्द"],
  ["[", "चौकोर कोष्ठक"], ["]", "चौकोर कोष्ठक"],
  ["दुनिया बदल दी", "बड़ा दावा"],
  ["Rambharosh", "Founder का निजी नाम"], ["रामभरोस", "Founder का निजी नाम"],
];
// ---- राज्य व शहर (हिंदी व English) ----
const PLACES = ["बिहार","उत्तर प्रदेश","मध्य प्रदेश","राजस्थान","महाराष्ट्र","गुजरात","पंजाब","हरियाणा","कर्नाटक","केरल",
  "तमिलनाडु","तेलंगाना","आंध्र","ओडिशा","ओड़िशा","बंगाल","असम","झारखंड","छत्तीसगढ़","उत्तराखंड","हिमाचल","गोवा","सिक्किम",
  "मणिपुर","मेघालय","मिज़ोरम","नागालैंड","त्रिपुरा","अरुणाचल","कश्मीर","लद्दाख",
  "पटना","खगड़िया","दिल्ली","मुंबई","कोलकाता","चेन्नई","बेंगलुरु","बेंगलूरु","हैदराबाद","पुणे","लखनऊ","जयपुर","अहमदाबाद",
  "पेरिस","लंदन","न्यूयॉर्क","नैरोबी","साओ पाउलो",
  "Bihar","Uttar Pradesh","Maharashtra","Karnataka","Kerala","Tamil Nadu","Gujarat","Rajasthan","Punjab","Bengal",
  "Patna","Khagaria","Delhi","Mumbai","Kolkata","Chennai","Bengaluru","Bangalore","Hyderabad","Pune","Paris","London","Nairobi"];
const CODENAMES = [/\bSV\d{3}\b/, /\bPJ\d{3}\b/, /\bSE\d{3}\b/, /seva_[a-z]/, /Firestore/i, /\bAVM-0\d\b/];

function textChecks(where, s) {
  for (const [b, why] of BANNED) ok(!s.includes(b), `${where}: मना चिह्न/शब्द ${why}`);
  for (const p of PLACES) ok(!s.includes(p), `${where}: राज्य/शहर का नाम "${p}"`);
  for (const re of CODENAMES) ok(!re.test(s), `${where}: भीतरी कूट-नाम ${re}`);
}
const LINE_END = /([।?!:)]|\.)["”]?$/;
function lineChecks(where, s) {
  String(s).split("\n").forEach((ln, i) => {
    const t = ln.trim();
    ok(t.length > 0, `${where} पंक्ति ${i + 1}: ख़ाली पंक्ति`);
    ok((t.match(/।/g) || []).length <= 2, `${where} पंक्ति ${i + 1}: एक पंक्ति में 2 से ज़्यादा पूर्ण-विराम`);
    ok(LINE_END.test(t), `${where} पंक्ति ${i + 1}: पूरा वाक्य नहीं लगता ("${t.slice(-20)}")`);
  });
}

// ---- 1. ढाँचा ----
ok(D && Array.isArray(D.lessons), "अध्याय में lessons सूची नहीं");
ok(D.lessons.length === 5, `पाठ 5 होने चाहिए, मिले ${D.lessons.length}`);
ok(typeof D.title === "string" && D.title.length > 5, "अध्याय का शीर्षक नहीं");
textChecks("अध्याय-शीर्षक", D.title + "\n" + D.niyam);

const ALLOWED_KEYS = ["id", "n", "title", "en", "intro", "q", "answers", "vqr"];
const allQ = new Set();
let all = "";
D.lessons.forEach((L, i) => {
  const W = `पाठ ${i + 1}`;
  ok(L.id === "AVM-0" + (i + 1), `${W}: id AVM-0${i + 1} होनी चाहिए`);
  ok(L.n === i + 1, `${W}: क्रम-संख्या ग़लत`);
  ok(Object.keys(L).every(k => ALLOWED_KEYS.includes(k)), `${W}: अनजान खाना (MCQ जैसा कुछ?) ${Object.keys(L).join(",")}`);
  ok(L.title && L.en, `${W}: शीर्षक या English शीर्षक नहीं`);
  ok(Array.isArray(L.q) && L.q.length === 5, `${W}: प्रश्न 5 होने चाहिए`);
  ok(Array.isArray(L.answers) && L.answers.length === 5, `${W}: उत्तर 5 होने चाहिए`);
  ok(Array.isArray(L.vqr) && L.vqr.length === 5, `${W}: वीडियो-खोज शब्द 5 होने चाहिए`);

  // 2. शब्द-गिनती
  const core = WORDS(L.intro) + L.answers.reduce((s, a) => s + WORDS(a.text), 0);
  ok(core >= 1200, `${W}: मूल शब्द ${core} (कम-से-कम 1200 चाहिए)`);

  textChecks(`${W} शीर्षक`, L.title + "\n" + L.en);
  textChecks(`${W} शुरुआत`, L.intro); lineChecks(`${W} शुरुआत`, L.intro);
  all += L.intro + "\n";

  L.q.forEach((q, k) => {
    ok(/\?$/.test(q.trim()), `${W} प्रश्न ${k + 1}: प्रश्न-चिह्न से ख़त्म नहीं`);
    ok(!allQ.has(q), `${W} प्रश्न ${k + 1}: दोहराया हुआ प्रश्न`); allQ.add(q);
    textChecks(`${W} प्रश्न ${k + 1}`, q);
  });
  L.answers.forEach((a, k) => {
    const A = `${W} उत्तर ${k + 1}`;
    ok(WORDS(a.text) >= 120, `${A}: बहुत छोटा (${WORDS(a.text)} शब्द)`);
    textChecks(A, a.text); lineChecks(A, a.text);
    all += a.text + "\n";
    // 3. स्रोत
    ok(Array.isArray(a.sources) && a.sources.length >= 1, `${A}: कोई स्रोत नहीं`);
    const seen = new Set();
    (a.sources || []).forEach((s, j) => {
      ok(/^https:\/\/\S+$/.test(s.url), `${A} स्रोत ${j + 1}: https कड़ी नहीं`);
      ok(s.title && s.title.length > 2, `${A} स्रोत ${j + 1}: शीर्षक नहीं`);
      textChecks(`${A} स्रोत-शीर्षक ${j + 1}`, s.title);
      ok(!seen.has(s.url), `${A}: एक ही स्रोत दो बार`); seen.add(s.url);
      const m = /^https:\/\/acslearn\.com\/(.*)$/.exec(s.url);
      if (m) {
        let rel = m[1].split("#")[0].split("?")[0];
        if (rel === "" || rel.endsWith("/")) rel += "index.html";
        ok(fs.existsSync(path.join(ROOT, rel)), `${A}: acslearn.com का पन्ना repo में नहीं (${rel})`);
      }
    });
  });
  L.vqr.forEach((v, k) => {
    ok(v && v.q && v.q.length > 5, `${W} वीडियो-खोज ${k + 1}: ख़ाली`);
    textChecks(`${W} वीडियो-खोज ${k + 1}`, v.q);
  });
});

// 7. ज़रूरी बातें
for (const need of ["गारंटी नहीं", "कमीशन", "⏳ जल्द", "18 साल"]) ok(all.includes(need), `ज़रूरी बात "${need}" अध्याय में नहीं`);
// 10. ⏳ जल्द उसी जगह (शुल्क वाले पाठ की सूची)
const L2 = D.lessons.find(L => L.id === "AVM-02"), L5 = D.lessons.find(L => L.id === "AVM-05");
const fee = L2 ? L2.answers[1].text : "";
for (const item of ["रेट-चार्ट डालना", "ख़रीद-माँग डालना", "मोल-भाव करना", "वाले खेल में खेलना"]) {
  const line = fee.split("\n").find(x => x.includes(item)) || "";
  ok(line.includes("⏳ जल्द"), `AVM-02 उत्तर 2: "${item}" वाली पंक्ति पर "⏳ जल्द" नहीं`);
}
// 11. शुल्क-स्रोत, DPDP और शिकायत के अंक
ok(L2 && L2.answers[1].sources.some(s => s.url === "https://acslearn.com/refund.html"), "AVM-02 उत्तर 2: ₹300 की एक दर का स्रोत (refund.html) नहीं");
const l5 = L5 ? [L5.intro].concat(L5.answers.map(a => a.text)).join("\n") : "";
for (const need of ["क़ानून 2023 में बना", "13 नवंबर 2025", "13 नवंबर 2026", "13 मई 2027", "112", "24 घंटे में", "15 दिन के अंदर अपील", "2 साल के अंदर", "पुलिस-सत्यापन"])
  ok(l5.includes(need), `AVM-05 में ज़रूरी बात "${need}" नहीं`);
ok(!all.includes("क़ानून और उसके नियम 2025 में आए"), "पुरानी ग़लत पंक्ति: DPDP क़ानून 2023 का है, नियम 2025 के");
// 8. MCQ नहीं
for (const bad of ["सही उत्तर:", "विकल्प (क)", "\"o\":", "\"a\":"]) ok(!JSON.stringify(D).includes(bad), `अध्याय में परीक्षा-प्रश्न जैसा चिह्न "${bad}"`);

// ---- परीक्षा-भंडार (सिर्फ़ जब रास्ता दिया जाए; यह फ़ाइल GitHub पर कभी नहीं) ----
const bankPath = process.argv[2];
if (bankPath) {
  const B = require(path.resolve(bankPath));
  ok(Array.isArray(B) && B.length === 50, `भंडार में 50 प्रश्न चाहिए, मिले ${B && B.length}`);
  const per = {}, pos = [0, 0, 0, 0], ts = new Set();
  let longest = 0;
  B.forEach((x, i) => {
    const W = `भंडार प्रश्न ${i + 1}`;
    ok(typeof x.t === "string" && x.t.length > 10, `${W}: प्रश्न-पाठ नहीं`);
    ok(Array.isArray(x.o) && x.o.length === 4, `${W}: 4 विकल्प चाहिए`);
    ok(Number.isInteger(x.a) && x.a >= 0 && x.a <= 3, `${W}: उत्तर-क्रमांक 0 से 3 नहीं`);
    ok(/^AVM-0[1-5]$/.test(x.typ), `${W}: typ AVM-01..05 नहीं`);
    ok(!ts.has(x.t), `${W}: दोहराया प्रश्न`); ts.add(x.t);
    ok(new Set(x.o).size === 4, `${W}: विकल्प दोहराए गए`);
    textChecks(W, x.t + "\n" + x.o.join("\n"));
    for (const bad of ["इनमें से कोई नहीं", "उपरोक्त सभी", "सभी सही"]) ok(!x.o.includes(bad), `${W}: आलसी विकल्प "${bad}"`);
    per[x.typ] = (per[x.typ] || 0) + 1;
    pos[x.a]++;
    const L = x.o.map(s => s.length), mx = Math.max(...L);
    if (L.filter(v => v === mx).length === 1 && L[x.a] === mx) longest++;
  });
  for (let i = 1; i <= 5; i++) ok(per["AVM-0" + i] === 10, `पाठ ${i} के प्रश्न 10 चाहिए, मिले ${per["AVM-0" + i] || 0}`);
  const share = longest / B.length;
  ok(share >= 0.15 && share <= 0.35, `सबसे-लंबा-विकल्प = सही: ${(share * 100).toFixed(0)}% (15% से 35% के बीच चाहिए)`);
  pos.forEach((c, i) => ok(c >= 8 && c <= 17, `सही उत्तर विकल्प ${i + 1} पर ${c} बार (8 से 17 के बीच चाहिए)`));
  console.log(`भंडार: 50 प्रश्न · सबसे-लंबा-सही ${(share * 100).toFixed(0)}% · उत्तर-स्थान ${pos.join("/")}`);
}

const words = D.lessons.map(L => WORDS(L.intro) + L.answers.reduce((s, a) => s + WORDS(a.text), 0));
console.log(`अध्याय: ${D.lessons.length} पाठ · शब्द ${words.join(" / ")} · जाँचें ${pass + fail}`);
if (fail) { console.log(`❌ ${fail} जाँच विफल`); process.exit(1); }
console.log("🏁 ACS बिजनेस मॉडल अध्याय: सब जाँच पास");
